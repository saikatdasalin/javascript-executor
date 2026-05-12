import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, RotateCcw } from 'lucide-react'

type HoistDemo = {
  id: string
  title: string
  summary: string
  code: string
}

type RunResult = {
  type: 'log' | 'error'
  message: string
}

const demos: HoistDemo[] = [
  {
    id: 'function',
    title: 'Function Declarations',
    summary: 'Function declaration works before its line because the full function is hoisted.',
    code: `sayHello();
function sayHello() {
  console.log("Hello from hoisted function");
}`,
  },
  {
    id: 'var',
    title: 'var Hoisting',
    summary: '`var` declarations are hoisted and initialized as undefined.',
    code: `console.log(message);
var message = "Hello from var";
console.log(message);`,
  },
  {
    id: 'let',
    title: 'let / const TDZ',
    summary: '`let` and `const` are hoisted but inaccessible before declaration (Temporal Dead Zone).',
    code: `console.log(score);
let score = 100;`,
  },
]

function runCode(code: string): RunResult[] {
  const result: RunResult[] = []
  const safeConsole = {
    log: (...args: unknown[]) => {
      result.push({ type: 'log', message: args.map((arg) => String(arg)).join(' ') })
    },
  }

  try {
    new Function('console', `"use strict";\n${code}`)(safeConsole)
  } catch (error) {
    result.push({
      type: 'error',
      message: error instanceof Error ? error.message : 'Unknown error',
    })
  }

  return result
}

export default function HoistingPage() {
  const [selectedDemoId, setSelectedDemoId] = useState(demos[0].id)
  const [results, setResults] = useState<RunResult[]>([])

  const selectedDemo = useMemo(
    () => demos.find((demo) => demo.id === selectedDemoId) ?? demos[0],
    [selectedDemoId]
  )

  return (
    <div className="p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl"
      >
        <h1 className="mb-4 text-3xl font-bold">Hoisting Visualizer</h1>
        <p className="mb-8 text-muted-foreground">
          Run declaration examples and inspect concrete output and runtime errors.
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <select
            value={selectedDemo.id}
            onChange={(event) => {
              setSelectedDemoId(event.target.value)
              setResults([])
            }}
            className="rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm dark:border-slate-600"
          >
            {demos.map((demo) => (
              <option key={demo.id} value={demo.id}>
                {demo.title}
              </option>
            ))}
          </select>

          <button
            onClick={() => setResults(runCode(selectedDemo.code))}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            <Play size={14} />
            Run Example
          </button>

          <button
            onClick={() => setResults([])}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            <RotateCcw size={14} />
            Clear
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="glass rounded-xl border border-slate-200/70 p-6 dark:border-slate-700/70">
            <h3 className="mb-2 text-lg font-semibold">{selectedDemo.title}</h3>
            <p className="mb-4 text-sm text-muted-foreground">{selectedDemo.summary}</p>
            <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100">
              <code>{selectedDemo.code}</code>
            </pre>
          </section>

          <section className="glass rounded-xl border border-slate-200/70 p-6 dark:border-slate-700/70">
            <h3 className="mb-3 text-lg font-semibold">Runtime Result</h3>
            <div className="min-h-44 space-y-2 rounded-lg bg-slate-900 p-4 font-mono text-xs text-slate-100">
              {results.length === 0 && <p className="text-slate-400">Run the selected example to see output.</p>}
              {results.map((entry, index) => (
                <p
                  key={`${entry.message}-${index}`}
                  className={`border-l-2 pl-2 ${
                    entry.type === 'error' ? 'border-rose-400 text-rose-300' : 'border-emerald-400 text-emerald-300'
                  }`}
                >
                  {entry.message}
                </p>
              ))}
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
