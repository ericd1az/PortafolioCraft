import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function LoadingScreen({ project, onComplete }) {
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          window.clearInterval(interval)
          return 100
        }

        return Math.min(100, current + 2)
      })
    }, 44)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress !== 100) {
      return undefined
    }

    const timeout = window.setTimeout(onComplete, 520)
    return () => window.clearTimeout(timeout)
  }, [onComplete, progress])

  return (
    <motion.section
      animate={{ opacity: 1 }}
      aria-label={`Cargando ${project.name}`}
      className="loading-screen"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="loading-percent"
        initial={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22 }}
      >
        {progress}%
      </motion.div>
      <motion.div
        animate={{ scale: 1 }}
        aria-hidden="true"
        className="chunk-loader"
        initial={{ scale: 0.92 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
      >
        <div className="chunk-loader__map">
          <motion.span
            animate={{ height: `${progress}%`, width: `${progress}%` }}
            className="chunk-loader__fill"
            transition={{ duration: 0.08, ease: 'linear' }}
          />
          <span className="chunk-loader__center" />
          <span className="chunk-loader__border" />
        </div>
      </motion.div>
      <p className="loading-title">Cargando {project.name}</p>
    </motion.section>
  )
}

export default LoadingScreen
