import { useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, X, MessageCircle, Keyboard, Rocket } from 'lucide-react'

export default function FloatingControlPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const execution = useSelector((state: RootState) => state.execution.execution)

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="glass absolute bottom-16 right-0 mb-2 w-72 rounded-xl border border-slate-200/70 p-4 shadow-xl dark:border-slate-700/70"
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold">Session Controls</h3>
                <p className="mt-1 text-xs text-muted-foreground">Use shortcuts to move faster in the playground.</p>
              </div>

              {execution && (
                <div className="space-y-2 rounded-lg bg-muted/60 p-3 text-sm">
                  <p className="text-muted-foreground">
                    Status: <span className="font-semibold capitalize text-primary">{execution.status}</span>
                  </p>
                  <p className="text-muted-foreground">
                    Last runtime: <span className="font-mono">{(execution.executionTime / 1000).toFixed(2)}s</span>
                  </p>
                  <p className="text-muted-foreground">
                    Speed: <span className="font-semibold">{execution.speed}x</span>
                  </p>
                </div>
              )}

              <div className="space-y-2 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Keyboard size={14} />
                  <span className="font-semibold text-foreground">Shortcuts</span>
                </div>
                <p>
                  <span className="font-mono">Ctrl + Enter</span> run code
                </p>
                <p>
                  <span className="font-mono">Ctrl + L</span> clear output
                </p>
              </div>

              <div className="border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
                <button
                  onClick={() => setShowChat(!showChat)}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted/70"
                >
                  <MessageCircle size={16} />
                  <span>Learning Assistant</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {showChat && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="glass absolute bottom-32 right-0 w-80 overflow-hidden rounded-xl border border-slate-200/70 shadow-xl dark:border-slate-700/70"
          >
            <div className="flex items-center justify-between border-b border-slate-200/70 bg-gradient-to-r from-primary/20 to-secondary/20 p-4 dark:border-slate-700/70">
              <h3 className="font-semibold text-sm">AI Assistant</h3>
              <button onClick={() => setShowChat(false)} className="p-1 hover:bg-white/10 rounded">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3 p-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 text-foreground">
                <Rocket size={14} />
                <span className="font-medium">What this will include</span>
              </div>
              <p>Explain console output line by line.</p>
              <p>Suggest debugging steps for runtime errors.</p>
              <p>Recommend the next concept based on your activity.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="glass flex h-14 w-14 items-center justify-center rounded-full border border-slate-200/70 shadow-xl transition-colors hover:bg-muted/70 dark:border-slate-700/70"
      >
        {isOpen ? <X size={24} /> : <Settings size={24} />}
      </motion.button>
    </div>
  )
}
