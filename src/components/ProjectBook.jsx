import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const pageVariants = {
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
  },
  enter: (direction) => ({
    opacity: 0,
    rotateY: direction > 0 ? -8 : 8,
    x: direction > 0 ? 22 : -22,
  }),
  exit: (direction) => ({
    opacity: 0,
    rotateY: direction > 0 ? 8 : -8,
    x: direction > 0 ? -22 : 22,
  }),
}

function ProjectBook({ project, onOpenMenu }) {
  const [page, setPage] = useState(1)
  const [direction, setDirection] = useState(1)
  const hasGallery = Boolean(project.gallery?.length)
  const totalPages = hasGallery ? 3 : 2

  const changePage = (nextPage) => {
    setDirection(nextPage > page ? 1 : -1)
    setPage(nextPage)
  }

  return (
    <motion.section
      animate={{ opacity: 1, scale: 1 }}
      aria-label={project.name}
      className="project-screen"
      exit={{ opacity: 0, scale: 0.98 }}
      initial={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="book"
        initial={{ opacity: 0, y: 18 }}
        transition={{ delay: 0.08, duration: 0.32, ease: 'easeOut' }}
      >
        <div className="book__rings" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>

        <div className="book__page">
          <div className="book__page-count">
            Pagina {page} de {totalPages}
          </div>

          <AnimatePresence custom={direction} mode="wait">
            {page === 1 ? (
              <motion.article
                animate="center"
                className="book-copy"
                custom={direction}
                exit="exit"
                initial="enter"
                key="page-1"
                transition={{ duration: 0.22, ease: 'easeOut' }}
                variants={pageVariants}
              >
                <h1>{project.name}</h1>
                <p>{project.long.whatIDid}</p>
                <h2>Tecnologias</h2>
                <p>{project.technologies.join(', ')}</p>
                <h2>Problema resuelto</h2>
                <p>{project.long.problem}</p>
              </motion.article>
            ) : page === 2 ? (
              <motion.article
                animate="center"
                className="book-copy"
                custom={direction}
                exit="exit"
                initial="enter"
                key="page-2"
                transition={{ duration: 0.22, ease: 'easeOut' }}
                variants={pageVariants}
              >
                <h1>{project.name}</h1>
                <h2>Funciones principales</h2>
                <ul>
                  {project.long.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <h2>Aprendizajes</h2>
                <p>{project.long.learnings}</p>
              </motion.article>
            ) : (
              <motion.article
                animate="center"
                className="book-copy book-copy--gallery"
                custom={direction}
                exit="exit"
                initial="enter"
                key="page-3"
                transition={{ duration: 0.22, ease: 'easeOut' }}
                variants={pageVariants}
              >
                <h1>{project.name}</h1>
                <h2>Capturas del proyecto</h2>
                <div className="book-gallery">
                  {project.gallery.map((image, index) => (
                    <img
                      alt={`${project.subtitle} captura ${index + 1}`}
                      key={image}
                      src={image}
                    />
                  ))}
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        <button
          aria-label="Pagina anterior"
          className="book-arrow book-arrow--prev"
          disabled={page === 1}
          type="button"
          onClick={() => changePage(page - 1)}
        >
          &lt;
        </button>
        <button
          aria-label="Pagina siguiente"
          className="book-arrow book-arrow--next"
          disabled={page === totalPages}
          type="button"
          onClick={() => changePage(page + 1)}
        >
          &gt;
        </button>
      </motion.div>

      <button className="project-exit-hint" type="button" onClick={onOpenMenu}>
        <span className="project-exit-hint__desktop">Presiona ESC para salir del proyecto</span>
        <span className="project-exit-hint__mobile">Toca aqui para salir del proyecto</span>
      </button>
    </motion.section>
  )
}

export default ProjectBook
