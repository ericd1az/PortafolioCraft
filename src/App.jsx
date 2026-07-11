import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import './App.css'
import screen1 from './assets/images/backgrounds/screen1.webp'
import screen2 from './assets/images/backgrounds/screen2.webp'
import screen3 from './assets/images/backgrounds/screen3.webp'
import { contactInfo } from './data/contact'
import { profileInfo } from './data/profile'
import { projects } from './data/projects'
import EscapeMenu from './components/EscapeMenu'
import Farewell from './components/Farewell'
import LoadingScreen from './components/LoadingScreen'
import MainMenu from './components/MainMenu'
import Multiplayer from './components/Multiplayer'
import OptionsMenu from './components/OptionsMenu'
import ProfileModal from './components/ProfileModal'
import ProjectBook from './components/ProjectBook'
import ProjectSelection from './components/ProjectSelection'

const initialSettings = {
  animations: true,
  background: 'screen1',
}

const backgroundOptions = [
  { id: 'screen1', label: 'Fondo 1', image: screen1 },
  { id: 'screen2', label: 'Fondo 2', image: screen2 },
  { id: 'screen3', label: 'Fondo 3', image: screen3 },
]

function App() {
  const [screen, setScreen] = useState('menu')
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id)
  const [loadingProject, setLoadingProject] = useState(null)
  const [activeProject, setActiveProject] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [escapeOpen, setEscapeOpen] = useState(false)
  const [settings, setSettings] = useState(initialSettings)

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? projects[0],
    [selectedProjectId],
  )

  const activeBackground =
    backgroundOptions.find((background) => background.id === settings.background) ??
    backgroundOptions[0]

  useEffect(() => {
    if (screen !== 'project') {
      return undefined
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setEscapeOpen((current) => !current)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [screen])

  const openProjectSelection = () => {
    setEscapeOpen(false)
    setScreen('projects')
  }

  const startProjectLoad = () => {
    setLoadingProject(selectedProject)
    setScreen('loading')
  }

  const finishLoading = () => {
    setActiveProject(loadingProject)
    setLoadingProject(null)
    setEscapeOpen(false)
    setScreen('project')
  }

  const returnToMenu = () => {
    setEscapeOpen(false)
    setScreen('menu')
  }

  const updateSetting = (name, value) => {
    setSettings((current) => ({
      ...current,
      [name]: value,
    }))
  }

  return (
    <main
      className={`game-shell game-shell--${settings.background} ${
        settings.animations ? '' : 'game-shell--still'
      }`}
      style={{ '--project-background-image': `url(${activeBackground.image})` }}
    >
      <div className="pixel-project-bg" aria-hidden="true">
        <span className="sky-block sky-block--one" />
        <span className="sky-block sky-block--two" />
        <span className="hill hill--far" />
        <span className="hill hill--near" />
        <span className="water" />
      </div>

      <div className="game-overlay" />

      <AnimatePresence mode="wait">
        {screen === 'menu' && (
          <MainMenu
            key="menu"
            onPlay={openProjectSelection}
            onMultiplayer={() => setScreen('multiplayer')}
            onOptions={() => setScreen('options')}
            onProfile={() => setProfileOpen(true)}
            onQuit={() => setScreen('farewell')}
          />
        )}

        {screen === 'projects' && (
          <ProjectSelection
            key="projects"
            projects={projects}
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            onPlaySelected={startProjectLoad}
            onCancel={returnToMenu}
          />
        )}

        {screen === 'loading' && loadingProject && (
          <LoadingScreen key="loading" project={loadingProject} onComplete={finishLoading} />
        )}

        {screen === 'project' && activeProject && (
          <ProjectBook key="project" project={activeProject} onOpenMenu={() => setEscapeOpen(true)} />
        )}

        {screen === 'multiplayer' && (
          <Multiplayer key="multiplayer" contactInfo={contactInfo} onCancel={returnToMenu} />
        )}

        {screen === 'options' && (
          <OptionsMenu
            key="options"
            backgroundOptions={backgroundOptions}
            settings={settings}
            onChange={updateSetting}
            onCancel={returnToMenu}
          />
        )}

        {screen === 'farewell' && <Farewell key="farewell" onReturn={returnToMenu} />}
      </AnimatePresence>

      <AnimatePresence>
        {screen === 'project' && escapeOpen && (
          <EscapeMenu
            key="escape-menu"
            onResume={() => setEscapeOpen(false)}
            onSaveProject={openProjectSelection}
          />
        )}

        {profileOpen && (
          <ProfileModal
            key="profile"
            profileInfo={profileInfo}
            onClose={() => setProfileOpen(false)}
          />
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
