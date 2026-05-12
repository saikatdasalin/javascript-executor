import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowRight, Code, Zap, BookOpen, GitBranch, Layers, Circle } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Code,
      title: 'Live Playground',
      description: 'Execute JavaScript with step-by-step visualization',
      link: '/playground',
    },
    {
      icon: GitBranch,
      title: 'Event Loop',
      description: 'Understand the JavaScript event loop in real-time',
      link: '/event-loop',
    },
    {
      icon: Layers,
      title: 'Call Stack',
      description: 'Visualize function execution and stack frames',
      link: '/call-stack',
    },
    {
      icon: Zap,
      title: 'Async JavaScript',
      description: 'Learn about promises, async/await, and timing',
      link: '/async',
    },
    {
      icon: Circle,
      title: 'Closures & Scope',
      description: 'Explore scope chains and closure behavior',
      link: '/closures',
    },
    {
      icon: BookOpen,
      title: 'Learning Hub',
      description: 'Interactive lessons and challenges',
      link: '/learning',
    },
  ]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 12, stiffness: 100 },
    },
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        
        <div className="relative max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl">
              JavaScript Execution Visualizer
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Understand how JavaScript works under the hood with interactive visualizations of the event loop, call stack, memory management, and more.
            </p>
            <Link
              to="/playground"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-8 py-3 font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Start Exploring <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="border-t border-slate-200/70 px-4 py-20 dark:border-slate-700/70 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Explore Our Visualizers</h2>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Link to={feature.link}>
                    <div className="group glass h-full cursor-pointer rounded-xl border border-slate-200/70 p-6 transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:shadow-lg dark:border-slate-700/70">
                      <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="text-primary" size={24} />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
                      <div className="flex items-center gap-2 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                        <span>Explore</span>
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-slate-200/70 px-4 py-16 dark:border-slate-700/70 sm:px-6 lg:px-8">
        <div className="glass mx-auto max-w-4xl rounded-xl border border-slate-200/70 p-12 text-center dark:border-slate-700/70">
          <h2 className="text-2xl font-bold mb-4">Ready to Master JavaScript?</h2>
          <p className="text-muted-foreground mb-6">
            Join thousands of developers learning JavaScript internals through interactive visualization
          </p>
          <Link
            to="/learning"
            className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-primary/20 hover:bg-primary/30 text-primary font-semibold transition-all"
          >
            <BookOpen size={20} />
            Start Learning
          </Link>
        </div>
      </section>
    </div>
  )
}
