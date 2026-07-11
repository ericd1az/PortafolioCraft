import PixelButton from './PixelButton'

function Farewell({ onReturn }) {
  return (
    <section className="screen-panel farewell-screen" aria-label="Salida">
      <p className="small-title">Salir</p>
      <h1>Gracias por visitar mi portafolio</h1>
      <p>
        El mundo queda guardado para cuando quieras volver a explorar proyectos,
        contacto y perfil.
      </p>
      <PixelButton onClick={onReturn}>Volver al menu principal</PixelButton>
    </section>
  )
}

export default Farewell
