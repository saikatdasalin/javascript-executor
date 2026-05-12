import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, RotateCcw } from 'lucide-react'

type DemoType = 'setTimeout' | 'promise' | 'asyncAwait' | 'raf'
type LogType = 'info' | 'microtask' | 'macrotask' | 'render'

type AsyncLog = {
  id: string
  type: LogType
  message: string
  elapsedMs: number
}

const demoOptions: { value: DemoType; label: string; summary: string }[] = [
  {
    value: 'setTimeout',
    label: 'setTimeout',
    summary: 'Observe macrotask scheduling and execution order.',
  },
  {
    value: 'promise',
    label: 'Promises',
    summary: 'Compare microtasks from Promise.then with setTimeout macrotasks.',
  },
  {
    value: 'asyncAwait',
    label: 'async/await',
    summary: 'See where async functions yield and resume in microtask queue.',
  },
  {
    value: 'raf',
    label: 'requestAnimationFrame',
    summary: 'Schedule work just before browser paint.',
  },
]

export default function AsyncJavaScriptPage() {
  const [selectedDemo, setSelectedDemo] = useState<DemoType>('setTimeout')
  const [logs, setLogs] = useState<AsyncLog[]>([])
  const [pendingOps, setPendingOps] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const timeoutIds = useRef<number[]>([])
  const rafId = useRef<number | null>(null)
  const startedAt = useRef<number>(0)

  const clearScheduledWork = useCallback(() => {
    timeoutIds.current.forEach((id) => window.clearTimeout(id))
    timeoutIds.current = []

    if (rafId.current !== null) {
      window.cancelAnimationFrame(rafId.current)
      rafId.current = null
    }
  }, [])

  useEffect(() => {
    return () => {
      clearScheduledWork()
    }
  }, [clearScheduledWork])

  const addLog = useCallback((type: LogType, message: string) => {
    const elapsedMs = Math.round(performance.now() - startedAt.current)
    setLogs((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        type,
        message,
        elapsedMs,
      },
    ])
  }, [])

  const finishRun = useCallback(() => {
    setPendingOps([])
    setIsRunning(false)
  }, [])

  const runDemo = useCallback(() => {
    clearScheduledWork()
    setLogs([])
    setPendingOps([])
    setIsRunning(true)
    startedAt.current = performance.now()

    if (selectedDemo === 'setTimeout') {
      addLog('info', 'Script start')
      setPendingOps(['timer callback'])
      addLog('info', 'Timer registered (350ms)')
      addLog('info', 'Script end')

      const timerId = window.setTimeout(() => {
        addLog('macrotask', 'setTimeout callback executed')
        finishRun()
      }, 350)
      timeoutIds.current.push(timerId)
      return
    }

    if (selectedDemo === 'promise') {
      addLog('info', 'Script start')
      setPendingOps(['promise.then callback', 'timer callback'])

      Promise.resolve()
        .then(() => {
          addLog('microtask', 'Promise.then callback executed')
          setPendingOps(['timer callback'])
        })
        .catch(() => undefined)

      const timerId = window.setTimeout(() => {
        addLog('macrotask', 'setTimeout callback executed')
        finishRun()
      }, 220)
      timeoutIds.current.push(timerId)
      addLog('info', 'Script end')
      return
    }

    if (selectedDemo === 'asyncAwait') {
      setPendingOps(['async function resume'])
      addLog('info', 'async function called')

      const runAsyncExample = async () => {
        addLog('info', 'before await')
        await Promise.resolve()
        addLog('microtask', 'after await (microtask)')
        finishRun()
      }

      runAsyncExample().catch(() => {
        addLog('info', 'Unexpected async error')
        finishRun()
      })
      addLog('info', 'sync code after async call')
      return
    }

    setPendingOps(['animation frame callback'])
    addLog('info', 'Frame requested')

    rafId.current = window.requestAnimationFrame(() => {
      addLog('render', 'requestAnimationFrame callback before paint')
      finishRun()
      rafId.current = null
    })
  }, [addLog, clearScheduledWork, finishRun, selectedDemo])

  const selectedSummary = useMemo(
    () => demoOptions.find((option) => option.value === selectedDemo)?.summary ?? '',
    [selectedDemo]
  )

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl"
      >
        <h1 className="mb-4 text-3xl font-bold">Async JavaScript Visualizer</h1>
        <p className="mb-6 text-muted-foreground">
          Run asynchronous scenarios and inspect exact execution order in real time.
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <select
            value={selectedDemo}
            onChange={(event) => setSelectedDemo(event.target.value as DemoType)}
            className="rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm dark:border-slate-600"
          >
            {demoOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            onClick={runDemo}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
          >
            <Play size={14} />
            {isRunning ? 'Running...' : 'Run Demo'}
          </button>

          <button
            onClick={() => {
              clearScheduledWork()
              setLogs([])
              setPendingOps([])
              setIsRunning(false)
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        <div className="mb-6 rounded-lg border border-slate-200/70 bg-background p-4 text-sm text-muted-foreground dark:border-slate-700/70">
          {selectedSummary}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="glass rounded-lg border border-white/10 p-6">
            <h2 className="mb-3 font-semibold">Pending Queue Snapshot</h2>
            <div className="min-h-28 space-y-2 rounded-lg bg-muted/40 p-3 text-sm">
              {pendingOps.length === 0 && <p className="text-muted-foreground">No pending async operation.</p>}
              {pendingOps.map((operation) => (
                <p key={operation} className="rounded bg-background px-2 py-1 font-mono text-foreground">
                  {operation}
                </p>
              ))}
            </div>
          </section>

          <section className="glass rounded-lg border border-white/10 p-6">
            <h2 className="mb-3 font-semibold">Execution Timeline</h2>
            <div className="min-h-28 space-y-2 rounded-lg bg-slate-900 p-3 font-mono text-xs text-slate-100">
              {logs.length === 0 && <p className="text-slate-400">Run a demo to populate timeline logs.</p>}
              {logs.map((entry) => (
                <p key={entry.id} className="border-l-2 border-sky-400 pl-2">
                  [{entry.elapsedMs}ms] {entry.type}: {entry.message}
                </p>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
