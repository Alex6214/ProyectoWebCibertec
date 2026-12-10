/*
 * FichaDestino
 * Qué hace: muestra la ficha emergente («Ver itinerario») de un destino encima de la vista Destinos:
 *           carrusel, datos del destino, itinerario, recomendaciones y puntos de recojo con el mapa.
 * Reemplaza: no existía en el sitio original; usa las clases del modal de Bootstrap, pero sin bootstrap.bundle.js.
 * Recibe (props): destino (objeto de datos/destinos.js), cerrar (función que oculta la ficha),
 *                 verActividades (función de App que abre Actividades adicionales filtradas por un destino).
 */
import { useEffect } from "react"
import CarruselFotos from "./CarruselFotos.jsx"
import { URL_MAPA_RECOJO } from "../datos/puntosRecojo.js"

function FichaDestino({ destino, cerrar, verActividades }) {
  // Nuevo: este useEffect es imprescindible porque el <body> está fuera de lo que dibuja React.
  // Bloquea el scroll de la página de fondo mientras la ficha existe; la función que devuelve lo desbloquea al cerrarla.
  useEffect(() => {
    document.body.classList.add("overflow-hidden")
    return () => document.body.classList.remove("overflow-hidden")
  }, [])

  // El fondo oscuro es el propio div.modal: solo se cierra si el clic fue en él y no dentro de la ficha.
  function manejarClicFondo(evento) {
    // Nuevo: evento.target es donde se hizo clic; evento.currentTarget es el elemento que tiene el onClick.
    if (evento.target === evento.currentTarget) {
      cerrar()
    }
  }

  return (
    <>
      {/* d-block reemplaza lo que haría bootstrap.bundle.js: la ficha existe solo mientras está abierta. */}
      <div
        className="modal d-block"
        id="modalFichaDestino"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tituloFichaDestino"
        onClick={manejarClicFondo}
      >
        {/* modal-dialog-scrollable: la ficha se desplaza por dentro y el encabezado queda siempre a la vista. */}
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <article className="modal-content">
            {/* La zona y el nombre van en el encabezado fijo para que siempre se sepa qué destino se está viendo. */}
            <header className="modal-header align-items-start">
              <div>
                <span className={`badge text-bg-${destino.color} mb-2`}>{destino.zona}</span>
                <h2 className="modal-title h4 fw-bold" id="tituloFichaDestino">
                  {destino.nombre}
                </h2>
              </div>
              <button type="button" className="btn-close" aria-label="Cerrar ficha" onClick={cerrar}></button>
            </header>

            <div className="modal-body">
              {/* Con && la ficha no falla si un destino aún no tiene fotos. */}
              {destino.carrusel && <CarruselFotos fotos={destino.carrusel} />}

              <p className="text-secondary mt-3">{destino.descripcion}</p>
              <div className="d-flex gap-3 small text-secondary mb-3">
                {destino.iconos.map((item) => (
                  <span key={item.texto}>
                    <i className={`bi ${item.icono} me-1`}></i>
                    {item.texto}
                  </span>
                ))}
              </div>
              {/* Datos prácticos del viaje en una línea; en celular pasan a varias líneas solos. */}
              <ul className="list-inline small mb-4">
                <li className="list-inline-item me-3">
                  <i className="bi bi-geo-alt me-1"></i>
                  {destino.ubicacion}
                </li>
                <li className="list-inline-item me-3">
                  <i className="bi bi-bus-front me-1"></i>
                  {destino.comoLlegar}
                </li>
                <li className="list-inline-item me-3">
                  <i className="bi bi-clock me-1"></i>
                  {destino.duracion}
                </li>
                <li className="list-inline-item">
                  <i className="bi bi-person-check me-1"></i>
                  Edad mínima: {destino.edadMinima}
                </li>
              </ul>

              <section className="mb-4">
                <div className="table-responsive">
                  <table className="table table-sm table-striped align-middle caption-top" id="tableItinerario">
                    <caption className="fs-5 fw-bold text-body">Itinerario</caption>
                    <thead>
                      <tr>
                        <th scope="col">N°</th>
                        <th scope="col">Tipo*</th>
                        <th scope="col">Horario</th>
                        <th scope="col">Actividad</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* El número de la fila no se repite; por eso sirve de key. */}
                      {destino.itinerario.map((fila) => (
                        <tr key={fila.numero}>
                          <td>{fila.numero}</td>
                          <td>
                            {/* La etiqueta resalta lo que se cobra aparte del traslado. */}
                            {fila.tipo === "Adicional" ? <span className="badge text-bg-warning">Adicional</span> : fila.tipo}
                          </td>
                          {/* text-nowrap evita que el horario se parta en dos líneas. */}
                          <td className="text-nowrap">{fila.horario}</td>
                          <td>{fila.actividad}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="small text-secondary">
                  (*) Básico o adicional. Las actividades adicionales se cobran por separado al traslado.
                </p>
                {/* Al cambiar de vista, Destinos desaparece y con ella la ficha: no hace falta llamar a cerrar. */}
                <button
                  type="button"
                  id="buttonVerActividades"
                  className="btn btn-primary"
                  onClick={() => verActividades(destino.id)}
                >
                  <i className="bi bi-compass me-1"></i>
                  Ver actividades adicionales
                </button>
              </section>

              {destino.recomendaciones && (
                <section className="mb-4">
                  <h3 className="h5 fw-bold">Recomendaciones</h3>
                  <ol className="mb-0">
                    {/* El momento no se repite entre recomendaciones; por eso sirve de key. */}
                    {destino.recomendaciones.map((recomendacion) => (
                      <li className="mb-2" key={recomendacion.momento}>
                        <strong>{recomendacion.momento}:</strong> {recomendacion.texto}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <section>
                <h3 className="h5 fw-bold">Puntos de recojo</h3>
                {destino.puntosRecojo && <p>{destino.puntosRecojo}</p>}
                {/* Nuevo: <iframe> muestra otra página (el mapa de Google) dentro de la nuestra.
                    En JSX se escribe className y loading="lazy" hace que el mapa cargue solo cuando se va a ver. */}
                <iframe
                  src={URL_MAPA_RECOJO}
                  title="Puntos de recojo AdrenaLima"
                  width="640"
                  height="480"
                  loading="lazy"
                  className="w-100 border-0 rounded"
                ></iframe>
              </section>
            </div>

            <footer className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={cerrar}>
                Cerrar
              </button>
            </footer>
          </article>
        </div>
      </div>
      {/* Bootstrap dibuja el fondo oscuro con este div aparte; show le da la transparencia. */}
      <div className="modal-backdrop show"></div>
    </>
  )
}

export default FichaDestino
