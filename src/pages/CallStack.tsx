import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'

type StackStep = {
  id: number
  action: 'push' | 'pop'
  description: string
  stack: string[]
  result?: number
}

function factorial(n: number): number {
  if (n <= 1) {
    return 1
  }

  return n * factorial(n - 1)
}

function buildFactorialSteps(value: number): StackStep[] {
  const steps: StackStep[] = []
  const stack: string[] = ['global()']
  let stepId = 1

  steps.push({
    id: stepId++,
    action: 'push',
    description: `Prepare factorial(${value}) call.`,
    stack: [...stack],
  })

  for (let current = value; current >= 1; current -= 1) {
    stack.push(`factorial(${current})`)
    steps.push({
      id: stepId++,
      action: 'push',
      description: `Push factorial(${current}) onto stack.`,
      stack: [...stack],
    })
  }

  for (let current = 1; current <= value; current += 1) {
    steps.push({
      id: stepId++,
      action: 'pop',
      description: `Return from factorial(${current}).`,
      stack: [...stack],
      result: factorial(current),
    })
    stack.pop()
  }

  steps.push({
    id: stepId,
    action: 'pop',
    description: `Execution complete. Result = ${factorial(value)}.`,
    stack: [...stack],
    result: factorial(value),
  })

  return steps
}

export default function CallStackPage() {
  const [inputValue, setInputValue] = useState(4)
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [steps, setSteps] = useState<StackStep[]>(() => buildFactorialSteps(4))

  const currentStep = steps[stepIndex]

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false)
      return
    }

    const intervalId = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false)
          return prev
        }

        return prev + 1
      })
    }, 1000 / speed)

    return () => window.clearInterval(intervalId)
  }, [isPlaying, speed, stepIndex, steps.length])

  const progress = useMemo(
    () => Math.round(((stepIndex + 1) / Math.max(steps.length, 1)) * 100),
    [stepIndex, steps.length]
  )

  const totalResult = useMemo(() => factorial(inputValue), [inputValue])

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl"
      >
        <h1 className="mb-4 text-3xl font-bold">Call Stack Visualizer</h1>
        <p className="mb-6 text-muted-foreground">
          Simulate recursion and inspect each push/pop operation in the stack.
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <label className="text-sm text-muted-foreground" htmlFor="factorial-input">
            Factorial Input
          </label>
          <input
            id="factorial-input"
            type="number"
            min={1}
            max={8}
            value={inputValue}
            onChange={(event) => setInputValue(Math.max(1, Math.min(8, Number(event.target.value) || 1)))}
            className="w-20 rounded-lg border border-slate-300 bg-background px-2 py-1 text-sm dark:border-slate-600"
          />
          <button
            onClick={() => {
              setIsPlaying(false)
              setSteps(buildFactorialSteps(inputValue))
              setStepIndex(0)
            }}
            className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Build Simulation
          </button>

          <button
            onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            <SkipBack size={14} />
            Prev
          </button>
          <button
            onClick={() => setStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            Next
            <SkipForward size={14} />
          </button>
          <button
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false)
              setStepIndex(0)
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            <RotateCcw size={14} />
            Reset
          </button>

          <div className="ml-auto inline-flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Speed</span>
            <select
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
              className="rounded-lg border border-slate-300 bg-background px-2 py-1 text-sm dark:border-slate-600"
            >
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={2}>2x</option>
            </select>
          </div>
        </div>

        <div className="glass rounded-lg border border-white/10 p-8">
          <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-gradient-to-r from-primary to-secondary transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="grid gap-6 md:grid-cols-[320px_1fr]">
            <div className="space-y-2">
              <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground">Stack (top first)</h2>
              {currentStep.stack.length === 0 && <p className="text-sm text-muted-foreground">Empty stack.</p>}
              {[...currentStep.stack].reverse().map((frame, index) => (
                <motion.div
                  key={`${frame}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="rounded-lg border border-blue-500/30 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 p-3 font-mono text-sm"
                >
                  {frame}
                </motion.div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200/70 bg-background p-4 dark:border-slate-700/70">
              <p className="text-sm">
                <span className="font-semibold">Step {stepIndex + 1}/{steps.length}:</span> {currentStep.description}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Operation: <span className="font-medium text-foreground">{currentStep.action.toUpperCase()}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                factorial({inputValue}) = <span className="font-semibold text-primary">{totalResult}</span>
              </p>
              {typeof currentStep.result === 'number' && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Current return value: <span className="font-semibold text-foreground">{currentStep.result}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
