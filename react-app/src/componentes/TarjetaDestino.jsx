/*
 * TarjetaDestino
 * Qué hace: dibuja la tarjeta de un destino, en versión resumida (Inicio) o completa (Destinos).
 * Reemplaza: las 3 tarjetas de index.html y las 4 de paginas/destinos.html, escritas a mano.
 * Recibe (props): destino (objeto de datos/destinos.js), resumida (true/false), alDescubrir (función, solo en Inicio),
 *                 alVerItinerario (función, solo en Destinos: abre la ficha del destino).
 */
function TarjetaDestino({ destino, resumida, alDescubrir, alVerItinerario }) {
  // Versión resumida: la de Inicio, con categoría, resumen y botón «Descubrir».
  if (resumida) {
    return (
      <article className="card h-100 border-0 shadow-sm">
        {/* Nuevo: style recibe un objeto; Bootstrap no tiene clases para una altura fija de imagen. */}
        <img src={destino.imagen} className="card-img-top" style={{ height: "230px", objectFit: "cover" }} alt={destino.alt} />
        <div className="card-body">
          {/* Nuevo: con un template literal armamos la clase según el color guardado en los datos. */}
          <span className={`badge text-bg-${destino.color} mb-2`}>{destino.categoria}</span>
          <h3 className="h5 fw-bold">{destino.nombre}</h3>
          <p className="text-secondary">{destino.resumen}</p>
          {/* Se usa <button> porque no lleva a otra dirección: solo avisa a App qué destino se eligió. */}
          <button
            type="button"
            className="btn btn-link link-primary fw-semibold text-decoration-none p-0"
            onClick={() => alDescubrir(destino.id)}
          >
            Descubrir <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </article>
    )
  }

  // Versión completa: la de la vista Destinos, con zona, descripción, íconos y el botón «Ver itinerario».
  return (
    <article className="card border-0 shadow-sm h-100">
      <img src={destino.imagen} className="card-img-top" style={{ height: "300px", objectFit: "cover" }} alt={destino.alt} />
      <div className="card-body p-4">
        <span className={`badge text-bg-${destino.color} mb-2`}>{destino.zona}</span>
        <h2 className="h3 fw-bold">{destino.nombre}</h2>
        <p className="text-secondary">{destino.descripcion}</p>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div className="d-flex gap-3 small text-secondary">
            {/* Nuevo: .map() dibuja un <span> por cada ícono; el texto sirve de key porque no se repite. */}
            {destino.iconos.map((item) => (
              <span key={item.texto}>
                <i className={`bi ${item.icono} me-1`}></i>
                {item.texto}
              </span>
            ))}
          </div>
          {/* Solo los destinos con itinerario tienen ficha; así ningún botón abre una ficha vacía. */}
          {destino.itinerario && (
            <button
              type="button"
              id={`buttonVerItinerario-${destino.id}`}
              className="btn btn-outline-primary"
              onClick={() => alVerItinerario(destino.id)}
            >
              <i className="bi bi-map me-1"></i>
              Ver itinerario
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default TarjetaDestino
