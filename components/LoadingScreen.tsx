'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setLoading(false), 300)
          return 100
        }
        return prev + 2
      })
    }, 25)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="loading-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Neural orb */}
          <div className="relative mb-10">
            <motion.div
              className="w-24 h-24 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(0,229,255,0.8) 0%, rgba(0,229,255,0.1) 60%, transparent 100%)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                boxShadow: [
                  '0 0 20px rgba(0,229,255,0.3)',
                  '0 0 80px rgba(0,229,255,0.8)',
                  '0 0 20px rgba(0,229,255,0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Orbit ring */}
            <motion.div
              className="absolute inset-0 rounded-full border border-accent/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              style={{ margin: '-12px' }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-accent/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{ margin: '-24px' }}
            />
          </div>

          {/* Logo text */}
          <motion.h1
            className="text-3xl font-bold gradient-text mb-2 tracking-widest"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            AARADHYA AI
          </motion.h1>
          <motion.p
            className="text-muted-text text-sm mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Initializing your AI companion…
          </motion.p>

          {/* Progress bar */}
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00E5FF, #00FFFF)',
                width: `${progress}%`,
              }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <p className="text-muted-text text-xs mt-3">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
