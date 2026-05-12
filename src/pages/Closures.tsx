import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, RotateCcw } from 'lucide-react'

type CounterInstance = {
  id: string
  label: string
  count: number
}

const scopeLevels = [
  { level: 'Global Scope', indent: '', color: 'text-sky-400', description: 'Accessible from anywhere in the file' },
  { level: 'Function Scope', indent: 'ml-4', color: 'text-teal-400', description: 'Created when a function is called' },
  { level: 'Block Scope', indent: 'ml-8', color: 'text-amber-400', description: 'Created by braces with let/const declarations' },
]

export default function ClosuresPage() {
  const [instances, setInstances] = useState<CounterInstance[]>([
    { id: 'counter-a', label: 'counterA', count: 0 },
    { id: 'counter-b', label: 'counterB', count: 0 },
  ])
  const [history, setHistory] = useState<string[]>([])

  const incrementCounter = (id: string) => {
    setInstances((prev) =>
      prev.map((item) => {
        if (item.id !== id) {
          return item
        }

        const nextCount = item.count + 1
        setHistory((logs) => [`${item.label}() -> ${nextCount}`, ...logs].slice(0, 8))
        return { ...item, count: nextCount }
      })
    )
  }

  const createCounter = () => {
    const label = `counter${String.fromCharCode(65 + instances.length)}`
    setInstances((prev) => [...prev, { id: `counter-${Date.now()}`, label, count: 0 }])
    setHistory((logs) => [`${label} created with count = 0`, ...logs].slice(0, 8))
  }

  const totalCount = useMemo(
    () => instances.reduce((sum, instance) => sum + instance.count, 0),
    [instances]
  )

  return (
    <div className="p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl"
      >
        <h1 className="mb-4 text-3xl font-bold">Closures and Scope Visualizer</h1>
        <p className="mb-8 text-muted-foreground">
          Create independent closure instances and verify each one keeps its own captured state.
        </p>

        <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
          <div className="glass rounded-xl border border-slate-200/70 p-5 dark:border-slate-700/70 sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Scope Chain</h3>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Total count: {totalCount}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              {scopeLevels.map((scope) => (
                <div key={scope.level} className={`${scope.indent} ${scope.color}`}>
                  <p className="font-mono">{scope.level}</p>
                  <p className="text-xs text-muted-foreground">{scope.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3">
              {instances.map((instance) => (
                <div
                  key={instance.id}
                  className="rounded-md border border-slate-300/70 p-3 dark:border-slate-600/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-foreground">{instance.label}</p>
                      <p className="font-mono text-sm text-muted-foreground">captured count = {instance.count}</p>
                    </div>
                    <button
                      onClick={() => incrementCounter(instance.id)}
                      className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                    >
                      Invoke
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                onClick={createCounter}
                className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
              >
                <Plus size={14} />
                New Closure
              </button>
              <button
                onClick={() => {
                  setInstances([
                    { id: 'counter-a', label: 'counterA', count: 0 },
                    { id: 'counter-b', label: 'counterB', count: 0 },
                  ])
                  setHistory([])
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>
          </div>

          <div className="glass rounded-xl border border-slate-200/70 p-5 dark:border-slate-700/70 sm:p-8">
            <h3 className="mb-3 font-semibold">Closure Execution Log</h3>
            <div className="min-h-80 space-y-2 rounded-lg bg-slate-900 p-4 font-mono text-sm text-slate-100">
              {history.length === 0 && <p className="text-slate-400">Invoke a closure to inspect captured updates.</p>}
              {history.map((line, index) => (
                <p key={`${line}-${index}`} className="border-l-2 border-emerald-400 pl-2">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
