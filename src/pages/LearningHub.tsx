import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Target, Timer, Zap } from 'lucide-react'

type Course = {
  id: number
  title: string
  progress: number
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  focus: string
}

const initialCourses: Course[] = [
  {
    id: 1,
    title: 'JavaScript Fundamentals',
    progress: 45,
    difficulty: 'Beginner',
    duration: '2h 10m',
    focus: 'Scope, context, and execution flow',
  },
  {
    id: 2,
    title: 'Asynchronous Patterns',
    progress: 20,
    difficulty: 'Intermediate',
    duration: '1h 35m',
    focus: 'Promises, async/await, and event loop behavior',
  },
  {
    id: 3,
    title: 'Performance and Rendering',
    progress: 0,
    difficulty: 'Advanced',
    duration: '2h 50m',
    focus: 'React rendering and optimization strategies',
  },
]

export default function LearningHubPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [studyStreak, setStudyStreak] = useState(6)

  const averageCompletion = useMemo(() => {
    const total = courses.reduce((sum, course) => sum + course.progress, 0)
    return Math.round(total / courses.length)
  }, [courses])

  const completedTracks = useMemo(
    () => courses.filter((course) => course.progress >= 100).length,
    [courses]
  )

  return (
    <div className="p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-6xl"
      >
        <h1 className="mb-4 text-3xl font-bold">Learning Hub</h1>
        <p className="mb-8 text-muted-foreground">
          Track progress interactively and continue each course from where you left off.
        </p>

        <div className="mb-8 grid gap-4 md:grid-cols-4">
          {[
            { icon: BookOpen, label: 'Lessons', value: String(courses.length * 8) },
            { icon: Zap, label: 'Challenges', value: String(courses.length * 4) },
            { icon: Target, label: 'Completion', value: `${averageCompletion}%` },
            { icon: Timer, label: 'Study Streak', value: `${studyStreak} days` },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="glass rounded-xl border border-slate-200/70 p-5 dark:border-slate-700/70">
                <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2">
                  <Icon className="text-primary" size={20} />
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            )
          })}
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setStudyStreak((prev) => prev + 1)}
            className="rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            Add Study Day
          </button>
          <button
            onClick={() => {
              setCourses(initialCourses)
              setStudyStreak(6)
            }}
            className="rounded-lg bg-muted px-3 py-2 text-sm font-medium hover:bg-muted/80"
          >
            Reset Progress
          </button>
          <p className="ml-auto text-sm text-muted-foreground">Completed tracks: {completedTracks}</p>
        </div>

        <div className="grid gap-4">
          {courses.map((course) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-xl border border-slate-200/70 p-6 dark:border-slate-700/70"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">{course.focus}</p>
                </div>
                <div className="rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
                  {course.difficulty}
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold text-primary">{course.progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <div className="text-right text-sm text-muted-foreground">
                  <p>{course.duration}</p>
                  <button
                    onClick={() =>
                      setCourses((prev) =>
                        prev.map((item) =>
                          item.id === course.id
                            ? { ...item, progress: Math.min(100, item.progress + 15) }
                            : item
                        )
                      )
                    }
                    className="mt-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    {course.progress === 0 ? 'Start Track' : course.progress >= 100 ? 'Review' : 'Continue'}
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
