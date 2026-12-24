import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const PageLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => onComplete(), 400)
          return 100
        }
        const increment = Math.random() * 8 + 2
        return Math.min(prev + increment, 100)
      })
    }, 60)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-[0.75rem] tracking-[0.2em] uppercase text-white/40 mb-8">
          Connecting
        </p>

        <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-white"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>

        <p className="text-[0.75rem] tracking-[0.15em] text-white/60 mt-4 tabular-nums">
          {Math.round(progress)}%
        </p>
      </motion.div>
    </motion.div>
  )
}

export default PageLoader
