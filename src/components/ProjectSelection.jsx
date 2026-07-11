import { motion } from 'framer-motion'
import PixelButton from './PixelButton'

function ProjectSelection({
  projects,
  selectedProjectId,
  onSelectProject,
  onPlaySelected,
  onCancel,
}) {
  const selectedProject = projects.find((project) => project.id === selectedProjectId)

  return (
    <motion.section
      animate={{ opacity: 1, y: 0 }}
      aria-label="Seleccionar proyecto"
      className="project-selection-screen"
      exit={{ opacity: 0, y: -14 }}
      initial={{ opacity: 0, y: 14 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <h1 className="menu-heading">Seleccionar Proyecto</h1>

      <div className="project-list" role="listbox" aria-label="Proyectos">
        {projects.map((project) => (
          <button
            aria-selected={selectedProjectId === project.id}
            className={`project-item ${selectedProjectId === project.id ? 'selected' : ''}`}
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project.id)}
          >
            <span className="project-thumbnail" aria-hidden="true">
              {project.thumbnail ? <img alt="" src={project.thumbnail} /> : <i />}
            </span>
            <span className="project-meta">
              <strong>{project.name}</strong>
              <span>{project.subtitle}</span>
              <span>{project.type}</span>
              <span>{project.technologies.join(' / ')}</span>
              <em>{project.shortDescription}</em>
            </span>
          </button>
        ))}
      </div>

      <div className="selected-summary">
        <strong>{selectedProject?.name}</strong>
        <span>{selectedProject?.shortDescription}</span>
      </div>

      <div className="bottom-actions bottom-actions--project">
        <PixelButton onClick={onPlaySelected}>Abrir Proyecto Seleccionado</PixelButton>
        <PixelButton onClick={onCancel}>Cancelar</PixelButton>
      </div>
    </motion.section>
  )
}

export default ProjectSelection
