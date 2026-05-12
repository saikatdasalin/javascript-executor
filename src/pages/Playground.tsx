import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Check, Copy, Play, RotateCcw, Trash2 } from 'lucide-react'
import type { RootState } from '../store'
import { setCode } from '../store/slices/editorSlice'
import { setExecution } from '../store/slices/executionSlice'
import { EXAMPLE_SNIPPETS } from '../constants'
import type { CodeExecution, ExecutionOutput } from '../types'

const defaultSnippet = EXAMPLE_SNIPPETS.eventLoop.code

function stringifyValue(value: unknown): string {
  if (typeof value === 'string') {
    return value
  }

  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

export default function PlaygroundPage() {
  const dispatch = useDispatch()
  const code = useSelector((state: RootState) => state.editor.code)
  const execution = useSelector((state: RootState) => state.execution.execution)

  const [output, setOutput] = useState<ExecutionOutput[]>([])
  const [activeSnippet, setActiveSnippet] = useState('eventLoop')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!code.trim()) {
      dispatch(setCode(defaultSnippet))
    }
  }, [code, dispatch])

  const buildExecution = useCallback(
    (result: ExecutionOutput[], runTimeMs: number, status: CodeExecution['status']): CodeExecution => {
      const lines = code.split('\n')
      const fnNames = Array.from(
        new Set(Array.from(code.matchAll(/function\s+([A-Za-z_$][\w$]*)/g)).map((match) => match[1]))
      )

      const frames = [
        {
          id: 'global',
          functionName: 'global',
          variables: {},
          lineNumber: 1,
          createdAt: Date.now(),
        },
        ...fnNames.slice(0, 6).map((name, index) => ({
          id: `${name}-${index}`,
          functionName: `${name}()`,
          variables: {},
          lineNumber: Math.max(
            1,
            lines.findIndex((line) => line.includes(`function ${name}`)) + 1
          ),
          createdAt: Date.now() + index,
        })),
      ]

      return {
        id: `exec-${Date.now()}`,
        code,
        status,
        output: result,
        executionTime: runTimeMs,
        speed: 1,
        currentLine: lines.length,
        callStack: {
          frames,
          maxDepth: 100,
        },
        memoryHeap: {
          objects: [],
          totalSize: 0,
        },
        eventLoop: {
          callStack: {
            frames,
            maxDepth: 100,
          },
          taskQueue: [],
          microtaskQueue: [],
          webApis: [],
          eventLoop: status === 'error' ? 'idle' : 'executing',
        },
      }
    },
    [code]
  )

  const handleExecute = useCallback(() => {
    if (!code.trim()) {
      return
    }

    const runOutput: ExecutionOutput[] = []
    const startedAt = performance.now()

    const addOutput = (type: ExecutionOutput['type'], args: unknown[]) => {
      runOutput.push({
        id: `${type}-${Date.now()}-${runOutput.length}`,
        type,
        message: args.map((arg) => stringifyValue(arg)).join(' '),
        timestamp: Date.now(),
      })
    }

    const safeConsole = {
      log: (...args: unknown[]) => addOutput('log', args),
      warn: (...args: unknown[]) => addOutput('warn', args),
      error: (...args: unknown[]) => addOutput('error', args),
      info: (...args: unknown[]) => addOutput('info', args),
    }

    let status: CodeExecution['status'] = 'completed'

    try {
      new Function('console', 'setTimeout', 'Promise', `"use strict";\n${code}`)(
        safeConsole,
        setTimeout,
        Promise
      )
    } catch (error) {
      status = 'error'
      addOutput('error', [error instanceof Error ? error.message : 'Unknown runtime error'])
    }

    if (runOutput.length === 0 && status === 'completed') {
      addOutput('info', ['Execution finished with no console output.'])
    }

    const runTimeMs = performance.now() - startedAt
    const executionPayload = buildExecution(runOutput, runTimeMs, status)
    setOutput(runOutput)
    dispatch(setExecution(executionPayload))
  }, [buildExecution, code, dispatch])

  const handleClearOutput = useCallback(() => {
    setOutput([])
  }, [])

  const handleResetCode = useCallback(() => {
    dispatch(setCode(defaultSnippet))
    setActiveSnippet('eventLoop')
    setOutput([])
  }, [dispatch])

  const handleCopyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {
      setCopied(false)
    }
  }, [code])

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const hasCtrl = event.ctrlKey || event.metaKey

      if (hasCtrl && event.key === 'Enter') {
        event.preventDefault()
        handleExecute()
      }

      if (hasCtrl && event.key.toLowerCase() === 'l') {
        event.preventDefault()
        handleClearOutput()
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleClearOutput, handleExecute])

  const statusLabel = useMemo(() => {
    if (!execution) {
      return 'Ready'
    }

    return execution.status === 'error' ? 'Error' : 'Completed'
  }, [execution])

  return (
    <div className="flex h-full flex-col">
      <div className="glass border-b border-slate-200/70 px-4 py-4 sm:px-6 dark:border-slate-700/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">JavaScript Playground</h1>
            <p className="text-sm text-muted-foreground">
              Edit code, run instantly, and inspect output and function context in one place.
            </p>
          </div>
          <div className="rounded-full bg-muted/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
            Status: {statusLabel}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        <div className="grid h-full gap-4 lg:grid-cols-2">
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-700/70"
          >
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/70 px-4 py-3 dark:border-slate-700/70">
              <select
                value={activeSnippet}
                onChange={(event) => {
                  const key = event.target.value as keyof typeof EXAMPLE_SNIPPETS
                  setActiveSnippet(key)
                  dispatch(setCode(EXAMPLE_SNIPPETS[key].code))
                }}
                className="rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm dark:border-slate-600"
              >
                {Object.entries(EXAMPLE_SNIPPETS).map(([key, snippet]) => (
                  <option key={key} value={key}>
                    {snippet.title}
                  </option>
                ))}
              </select>

              <button
                onClick={handleCopyCode}
                className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium transition-colors hover:bg-muted/80"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>

              <button
                onClick={handleResetCode}
                className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium transition-colors hover:bg-muted/80"
              >
                <RotateCcw size={14} />
                Reset
              </button>

              <button
                onClick={handleExecute}
                className="ml-auto inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Play size={14} />
                Run (Ctrl+Enter)
              </button>
            </div>

            <textarea
              value={code}
              onChange={(event) => dispatch(setCode(event.target.value))}
              className="min-h-[280px] flex-1 resize-none bg-transparent p-4 font-mono text-sm leading-6 text-foreground outline-none"
              placeholder="// Write your JavaScript here..."
              spellCheck={false}
            />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-700/70"
          >
            <div className="flex flex-wrap items-center justify-between border-b border-slate-200/70 px-4 py-3 dark:border-slate-700/70">
              <h2 className="font-semibold">Execution Output</h2>
              <button
                onClick={handleClearOutput}
                className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium transition-colors hover:bg-muted/80"
              >
                <Trash2 size={14} />
                Clear (Ctrl+L)
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-auto p-4">
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  Console
                </h3>
                <div className="rounded-lg bg-slate-900 p-3 font-mono text-sm text-slate-100">
                  {output.length === 0 && (
                    <p className="text-slate-400">Run code to see logs, warnings, and errors here.</p>
                  )}
                  {output.map((line) => (
                    <div
                      key={line.id}
                      className={`mb-1 border-l-2 pl-2 ${
                        line.type === 'error'
                          ? 'border-rose-400 text-rose-300'
                          : line.type === 'warn'
                            ? 'border-amber-400 text-amber-200'
                            : line.type === 'info'
                              ? 'border-sky-400 text-sky-200'
                              : 'border-emerald-400 text-emerald-200'
                      }`}
                    >
                      {line.message}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  Detected Function Frames
                </h3>
                <div className="space-y-2 rounded-lg bg-muted/60 p-3">
                  {(execution?.callStack.frames ?? []).slice(0, 6).map((frame) => (
                    <div key={frame.id} className="rounded-md border border-slate-300/70 bg-background px-3 py-2 text-sm dark:border-slate-600/70">
                      <p className="font-mono font-medium text-foreground">{frame.functionName}</p>
                      <p className="text-xs text-muted-foreground">Line {frame.lineNumber}</p>
                    </div>
                  ))}
                  {!execution && <p className="text-sm text-muted-foreground">No stack frames yet.</p>}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200/80 bg-background p-3 text-sm text-muted-foreground dark:border-slate-700/80">
                <p>
                  Tip: Use snippets to compare execution order in sync code vs. promises and timers.
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

