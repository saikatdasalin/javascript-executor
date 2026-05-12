import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'

type EventLoopStep = {
  id: number
  phase: 'idle' | 'checking' | 'executing' | 'rendering'
  label: string
  note: string
  callStack: string[]
  webApis: string[]
  taskQueue: string[]
  microtaskQueue: string[]
}

const scenario: EventLoopStep[] = [
  {
    id: 1,
    phase: 'executing',
    label: 'Synchronous Start',
    note: 'Global script starts, logs Start, registers timer and promise callback.',
    callStack: ['global()'],
    webApis: ['setTimeout(callback, 0)'],
    taskQueue: [],
    microtaskQueue: ['promise.then callback'],
  },
  {
    id: 2,
    phase: 'checking',
    label: 'Sync Code Finished',
    note: 'Call stack is clear. Event loop checks microtasks first before macrotasks.',
    callStack: [],
    webApis: ['setTimeout(callback, 0)'],
    taskQueue: ['timeout callback'],
    microtaskQueue: ['promise.then callback'],
  },
  {
    id: 3,
    phase: 'executing',
    label: 'Microtask Executes',
    note: 'Promise callback is moved to call stack and executed immediately.',
    callStack: ['promise.then callback'],
    webApis: ['setTimeout(callback, 0)'],
    taskQueue: ['timeout callback'],
    microtaskQueue: [],
  },
  {
    id: 4,
    phase: 'checking',
    label: 'Microtasks Empty',
    note: 'Now the event loop can pull the next item from task queue.',
    callStack: [],
    webApis: ['setTimeout(callback, 0)'],
    taskQueue: ['timeout callback'],
    microtaskQueue: [],
  },
  {
    id: 5,
    phase: 'executing',
    label: 'Macrotask Executes',
    note: 'Timeout callback runs from task queue.',
    callStack: ['timeout callback'],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
  },
  {
    id: 6,
    phase: 'idle',
    label: 'Cycle Complete',
    note: 'Queues are empty and the event loop is idle again.',
    callStack: [],
    webApis: [],
    taskQueue: [],
    microtaskQueue: [],
  },
]

function QueueCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg bg-background p-4 text-center">
      <h3 className="mb-2 text-sm font-semibold">{title}</h3>
      <div className="min-h-20 space-y-1 rounded bg-muted/30 p-2 text-xs text-muted-foreground">
        {items.length === 0 ? (
          <p>Empty</p>
        ) : (
          items.map((item) => (
            <p key={item} className="rounded bg-muted/60 px-2 py-1 font-mono text-foreground">
              {item}
            </p>
          ))
        )}
      </div>
    </div>
  )
}

export default function EventLoopPage() {
  const [stepIndex, setStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  const currentStep = scenario[stepIndex]

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    if (stepIndex >= scenario.length - 1) {
      setIsPlaying(false)
      return
    }

    const intervalId = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= scenario.length - 1) {
          setIsPlaying(false)
          return prev
        }

        return prev + 1
      })
    }, 1300 / speed)

    return () => window.clearInterval(intervalId)
  }, [isPlaying, speed, stepIndex])

  const progress = useMemo(
    () => Math.round(((stepIndex + 1) / scenario.length) * 100),
    [stepIndex]
  )

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl"
      >
        <h1 className="mb-4 text-3xl font-bold">Event Loop Visualizer</h1>
        <p className="mb-6 text-muted-foreground">
          Step through a real execution order and watch microtasks run before timeout callbacks.
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            <SkipBack size={14} />
            Prev
          </button>
          <button
            onClick={() => setStepIndex((prev) => Math.min(scenario.length - 1, prev + 1))}
            className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            Next
            <SkipForward size={14} />
          </button>
          <button
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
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
          <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-gradient-to-r from-primary to-secondary transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <QueueCard title="Call Stack" items={currentStep.callStack} />
            <QueueCard title="Web APIs" items={currentStep.webApis} />
            <QueueCard title="Task Queue" items={currentStep.taskQueue} />
            <QueueCard title="Microtask Queue" items={currentStep.microtaskQueue} />
          </div>

          <div className="rounded-lg border border-primary/20 bg-primary/10 p-4">
            <p className="text-sm">
              <span className="font-semibold">Step {stepIndex + 1}/{scenario.length}:</span> {currentStep.label}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{currentStep.note}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.08em] text-primary">Phase: {currentStep.phase}</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
