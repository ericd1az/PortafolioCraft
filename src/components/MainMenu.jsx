import { motion } from 'framer-motion'
import playerSkin from '../assets/images/skin/pupudin.png'
import PixelButton from './PixelButton'
import PlayerSkin from './PlayerSkin'

function MainMenu({ onPlay, onMultiplayer, onOptions, onProfile, onQuit }) {
  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      aria-label="Menu principal"
      className="main-menu"
      exit={{ opacity: 0, y: -16 }}
      initial={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.26, ease: 'easeOut' }}
    >
      <div className="title-zone">
        <h1 className="game-title" aria-label="Software Developer">
          Software Developer
        </h1>
        <p className="splash-text">Si lo puedes pensar, lo puedes programar</p>
      </div>

      <div className="menu-layout">
        <nav className="menu-buttons" aria-label="Navegacion del portafolio">
          <PixelButton onClick={onPlay}>Proyectos</PixelButton>
          <PixelButton onClick={onMultiplayer}>Contacto y habilidades</PixelButton>
          <div className="menu-row">
            <PixelButton onClick={onOptions}>Opciones</PixelButton>
            <PixelButton onClick={onQuit}>Salir</PixelButton>
          </div>
        </nav>

        <button className="profile-tab" type="button" onClick={onProfile}>
          <span className="profile-face" aria-hidden="true">
            <span />
          </span>
          <span>Perfil</span>
        </button>

        <PlayerSkin skinSrc={playerSkin} name="zzqid" />
      </div>
    </motion.section>
  )
}

export default MainMenu
