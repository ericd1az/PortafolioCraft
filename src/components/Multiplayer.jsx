import PixelButton from './PixelButton'

function Multiplayer({ contactInfo, onCancel }) {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contactInfo.email,
  )}`

  return (
    <section className="screen-panel multiplayer-screen" aria-label="Contacto">
      <h1 className="menu-heading">Contacto y habilidades</h1>

      <div className="server-list">
        <article className="server-card server-card--active">
          <div>
            <h2>{contactInfo.name}</h2>
            <p>{contactInfo.role}</p>
          </div>
          <span className="server-bars" aria-label="Disponible">
            <i />
            <i />
            <i />
            <i />
          </span>
        </article>

        <div className="contact-grid">
          <section className="contact-section">
            <h2>Contacto</h2>
            <a href={gmailUrl} target="_blank" rel="noreferrer">
              {contactInfo.email}
            </a>
            {contactInfo.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </section>

          <section className="contact-section">
            <h2>Habilidades tecnicas</h2>
            <ul className="pixel-list">
              {contactInfo.technicalSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>

          <section className="contact-section">
            <h2>Habilidades blandas</h2>
            <ul className="pixel-list">
              {contactInfo.softSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="bottom-actions bottom-actions--single">
        <PixelButton onClick={onCancel}>Cancelar</PixelButton>
      </div>
    </section>
  )
}

export default Multiplayer
