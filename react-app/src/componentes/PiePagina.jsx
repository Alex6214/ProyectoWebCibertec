/*
 * PiePagina
 * Qué hace: muestra el logo, los enlaces a las vistas y el año actual.
 * Reemplaza: el <footer> repetido en las 4 páginas HTML y la función ponerAnio().
 * Recibe (props): cambiarVista.
 */
function PiePagina({ cambiarVista }) {
  // Se calcula al dibujar el pie, así ya no hace falta buscar [data-year] como hacía ponerAnio().
  const anio = new Date().getFullYear()

  function irA(event, nombreVista) {
    // Evita que el href="#" recargue la posición de la página por su cuenta.
    event.preventDefault()
    cambiarVista(nombreVista)
  }

  return (
    <footer className="adrena-ink text-white-50 py-5 mt-5">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-6 d-flex align-items-center gap-3">
            <img src="/imagenes/logo.png" width="58" height="58" alt="AdrenaLima" />
            <div>
              <p className="h5 text-white fw-bold mb-1">
                Adrena<span className="text-warning">Lima</span>
              </p>
              <p className="mb-0 small">Descubre Lima. Siente la aventura.</p>
            </div>
          </div>
          <nav className="col-md-6 text-md-end" aria-label="Enlaces del pie de página">
            <a className="text-white-50 text-decoration-none me-3" href="#" onClick={(event) => irA(event, "destinos")}>
              Destinos
            </a>
            <a className="text-white-50 text-decoration-none me-3" href="#" onClick={(event) => irA(event, "actividadesAdicionales")}>
              Actividades
            </a>
            <a className="text-white-50 text-decoration-none" href="#" onClick={(event) => irA(event, "reservar")}>
              Reserva tu viaje
            </a>
          </nav>
        </div>
        <hr className="border-secondary my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between gap-2 small">
          {/* Nuevo: {anio} muestra el valor de una variable dentro del JSX. */}
          <span>© {anio} AdrenaLima. Proyecto académico.</span>
          <span>Hecho para explorar Lima, Perú.</span>
        </div>
      </div>
    </footer>
  )
}

export default PiePagina
