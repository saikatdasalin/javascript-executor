import { motion } from 'framer-motion'
import { Code, Mail, Share2, Sparkles } from 'lucide-react'

const highlights = [
  'Interactive visualizations of JavaScript internals',
  'Live code execution with guided output feedback',
  'Hands-on learning tracks for real interview and production patterns',
  'Focused concept pages covering async flow, scope, and rendering',
]

export default function AboutPage() {
  return (
    <div className="p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-4xl"
      >
        <h1 className="mb-4 text-3xl font-bold">About JS Executor</h1>

        <div className="space-y-6">
          <section className="glass rounded-xl border border-slate-200/70 p-6 dark:border-slate-700/70 sm:p-8">
            <h2 className="mb-4 text-2xl font-bold">Our Mission</h2>
            <p className="leading-relaxed text-muted-foreground">
              JS Executor is an interactive educational platform built to help developers understand what JavaScript is
              doing behind the scenes. We turn abstract concepts like the event loop, call stack, and execution
              context into concrete visual feedback you can experiment with.
            </p>
          </section>

          <section className="glass rounded-xl border border-slate-200/70 p-6 dark:border-slate-700/70 sm:p-8">
            <h2 className="mb-4 text-2xl font-bold">What You Get</h2>
            <ul className="space-y-3 text-muted-foreground">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Sparkles className="mt-1 text-primary" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass rounded-xl border border-slate-200/70 p-6 dark:border-slate-700/70 sm:p-8">
            <h2 className="mb-4 text-2xl font-bold">Built With</h2>
            <div className="grid gap-4 text-muted-foreground md:grid-cols-2">
              <div>
                <h3 className="mb-2 font-semibold text-foreground">Frontend</h3>
                <ul className="space-y-1 text-sm">
                  <li>React 19+</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Framer Motion</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-foreground">Tools and Libraries</h3>
                <ul className="space-y-1 text-sm">
                  <li>Redux Toolkit</li>
                  <li>Monaco Editor (planned integration)</li>
                  <li>React Flow</li>
                  <li>Recharts</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="glass rounded-xl border border-slate-200/70 p-6 dark:border-slate-700/70 sm:p-8">
            <h2 className="mb-4 text-2xl font-bold">Connect</h2>
            <div className="flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-muted p-3 transition-colors hover:bg-muted/70"
                title="GitHub"
              >
                <Code size={22} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-muted p-3 transition-colors hover:bg-muted/70"
                title="Twitter"
              >
                <Share2 size={22} />
              </a>
              <a
                href="mailto:contact@jsexecutor.com"
                className="rounded-lg bg-muted p-3 transition-colors hover:bg-muted/70"
                title="Email"
              >
                <Mail size={22} />
              </a>
            </div>
          </section>

          <div className="text-center text-sm text-muted-foreground">
            <p>JS Executor v1.1</p>
            <p>© 2026 JS Executor. All rights reserved.</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
