import PixelButton from './PixelButton'

function OptionsMenu({ backgroundOptions, settings, onChange, onCancel }) {
  return (
    <section className="screen-panel options-screen" aria-label="Opciones">
      <h1 className="menu-heading">Opciones</h1>

      <div className="options-grid">
        <label className="toggle-row">
          <span>Animaciones</span>
          <input
            type="checkbox"
            checked={settings.animations}
            onChange={(event) => onChange('animations', event.target.checked)}
          />
        </label>

        <section className="background-picker" aria-labelledby="background-title">
          <h2 id="background-title">Fondo</h2>
          <div>
            {backgroundOptions.map((background) => (
              <button
                className={settings.background === background.id ? 'selected' : ''}
                key={background.id}
                type="button"
                onClick={() => onChange('background', background.id)}
              >
                <span className="background-preview" aria-hidden="true">
                  <img alt="" src={background.image} />
                </span>
                {background.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="bottom-actions bottom-actions--single">
        <PixelButton onClick={onCancel}>Listo</PixelButton>
      </div>
    </section>
  )
}

export default OptionsMenu
