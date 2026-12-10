/*
 * FichaDestino
 * Qué hace: muestra la ficha emergente («Ver itinerario») de un destino encima de la vista Destinos.
 * Reemplaza: no existía en el sitio original; usa las clases del modal de Bootstrap, pero sin bootstrap.bundle.js.
 * Recibe (props): destino (objeto de datos/destinos.js), cerrar (función que oculta la ficha).
 */
import { useEffect } from "react"

function FichaDestino({ destino, cerrar }) {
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
            <header className="modal-header">
              <h2 className="modal-title h4 fw-bold" id="tituloFichaDestino">
                {destino.nombre}
              </h2>
              <button type="button" className="btn-close" aria-label="Cerrar ficha" onClick={cerrar}></button>
            </header>
            <div className="modal-body">
              <p className="text-secondary mb-0">El contenido de la ficha se agrega en la siguiente fase.</p>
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
