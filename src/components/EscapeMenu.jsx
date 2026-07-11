import { motion } from 'framer-motion'
import PixelButton from './PixelButton'

function EscapeMenu({ onResume, onSaveProject }) {
  return (
    <motion.section
      animate={{ opacity: 1 }}
      aria-label="Menu de pausa"
      className="pause-layer"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <motion.div
        animate={{ scale: 1, y: 0 }}
        className="pause-menu"
        exit={{ scale: 0.94, y: 10 }}
        initial={{ scale: 0.94, y: 10 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <h2>Menu de pausa</h2>
        <PixelButton onClick={onResume}>Volver al proyecto</PixelButton>
        <PixelButton onClick={onSaveProject}>Guardar Proyecto</PixelButton>
      </motion.div>
    </motion.section>
  )
}

export default EscapeMenu
