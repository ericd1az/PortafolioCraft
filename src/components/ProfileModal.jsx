import { useEffect } from 'react'
import PixelButton from './PixelButton'

function ProfileModal({ profileInfo, onClose }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <section
      className="modal-backdrop"
      aria-label="Perfil"
      role="dialog"
      aria-modal="true"
      onMouseDown={onClose}
    >
      <div className="profile-modal" onMouseDown={(event) => event.stopPropagation()}>
        <header>
          <div className="profile-face profile-face--large" aria-hidden="true">
            <span />
          </div>
          <div>
            <p className="small-title">Perfil</p>
            <h2>{profileInfo.name}</h2>
          </div>
        </header>

        <dl className="profile-data">
          <div>
            <dt>Edad</dt>
            <dd>{profileInfo.age}</dd>
          </div>
          <div>
            <dt>Quien soy</dt>
            <dd>{profileInfo.about}</dd>
          </div>
          <div>
            <dt>Areas</dt>
            <dd>{profileInfo.areas.join(', ')}</dd>
          </div>
          <div>
            <dt>Hobbies</dt>
            <dd>{profileInfo.hobbies.join(', ')}</dd>
          </div>
          <div>
            <dt>Tecnologias</dt>
            <dd>{profileInfo.technologies.join(', ')}</dd>
          </div>
        </dl>

        <div className="profile-modal__actions">
          <PixelButton onClick={onClose}>Listo</PixelButton>
        </div>
      </div>
    </section>
  )
}

export default ProfileModal
