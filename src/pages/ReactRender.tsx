import { memo, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, RefreshCw } from 'lucide-react'

function useRenderCount(): number {
  const renderRef = useRef(0)
  renderRef.current += 1
  return renderRef.current
}

function RegularChild({ value }: { value: number }) {
  const renderCount = useRenderCount()
  return (
    <div className="rounded-lg border border-rose-300/60 bg-rose-500/10 p-4 dark:border-rose-700/60">
      <h4 className="font-semibold text-rose-500">Regular Child</h4>
      <p className="text-sm text-muted-foreground">Value: {value}</p>
      <p className="font-mono text-sm">Renders: {renderCount}</p>
    </div>
  )
}

const MemoChild = memo(function MemoChild({ value }: { value: number }) {
  const renderCount = useRenderCount()
  return (
    <div className="rounded-lg border border-emerald-300/60 bg-emerald-500/10 p-4 dark:border-emerald-700/60">
      <h4 className="font-semibold text-emerald-500">Memoized Child</h4>
      <p className="text-sm text-muted-foreground">Value: {value}</p>
      <p className="font-mono text-sm">Renders: {renderCount}</p>
    </div>
  )
})

export default function ReactRenderPage() {
  const [counter, setCounter] = useState(0)
  const [input, setInput] = useState('')
  const [childValue, setChildValue] = useState(1)
  const parentRenderCount = useRenderCount()

  const expensiveValue = useMemo(() => {
    let total = 0
    for (let index = 0; index < 120000; index += 1) {
      total += (index * childValue) % 7
    }
    return total
  }, [childValue])

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl"
      >
        <h1 className="mb-4 text-3xl font-bold">React Rendering Visualizer</h1>
        <p className="mb-8 text-muted-foreground">
          Trigger state updates and compare how memoized and non-memoized components re-render.
        </p>

        <section className="glass mb-6 rounded-lg border border-white/10 p-6">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCounter((prev) => prev + 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              <Plus size={14} />
              Increment Parent Counter
            </button>
            <button
              onClick={() => setChildValue((prev) => prev + 1)}
              className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
            >
              <RefreshCw size={14} />
              Change Child Prop
            </button>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type to re-render parent"
              className="ml-auto w-full max-w-64 rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm dark:border-slate-600"
            />
          </div>

          <div className="rounded-lg bg-background p-4 text-sm">
            <p className="font-semibold">Parent state</p>
            <p className="text-muted-foreground">counter: {counter}</p>
            <p className="text-muted-foreground">input: {input || '(empty)'}</p>
            <p className="text-muted-foreground">childValue prop: {childValue}</p>
            <p className="font-mono">Parent renders: {parentRenderCount}</p>
            <p className="font-mono text-xs text-muted-foreground">useMemo result: {expensiveValue}</p>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <RegularChild value={childValue} />
          <MemoChild value={childValue} />
        </div>

        <section className="glass mt-6 rounded-lg border border-white/10 p-6">
          <h3 className="mb-2 font-semibold">What to test</h3>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>Type in the input: parent and regular child re-render; memo child skips if prop is unchanged.</li>
            <li>Change child prop: both children re-render because their `value` prop changed.</li>
            <li>Increment counter: parent and regular child re-render; memo child remains stable.</li>
          </ul>
        </section>
      </motion.div>
    </div>
  )
}
