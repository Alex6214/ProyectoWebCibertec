/*
 * TarjetaActividad
 * Qué hace: dibuja la tarjeta de una actividad adicional con su foto, destino, precio por persona, duración,
 *           requisitos (si los tiene), el botón amarillo «Reservar» y el enlace «Ver destino».
 * Reemplaza: las tarjetas escritas a mano en paginas/experiencias.html (sitio original).
 * Recibe (props): actividad (objeto de datos/actividadesAdicionales.js), destino (su destino en datos/destinos.js),
 *                 reservar (función de App que abre Reserva tu viaje con el destino de la actividad ya elegido),
 *                 verDestino (función de App que abre Destinos en la tarjeta de ese destino).
 */
import { formatearSoles } from "../utilidades/carrito.js"

function TarjetaActividad({ actividad, destino, reservar, verDestino }) {
  return (
    <article className="card border-0 shadow-sm h-100">
      {/* Bootstrap no tiene una clase para una altura fija de imagen; por eso se usa style. */}
      <img src={actividad.imagen} className="card-img-top" style={{ height: "220px", objectFit: "cover" }} alt={actividad.alt} />
      {/* d-flex flex-column + mt-auto en los botones: quedan alineados abajo aunque los textos midan distinto. */}
      <div className="card-body d-flex flex-column">
        {/* La etiqueta usa el nombre y el color del destino, así coincide con su tarjeta en Destinos. */}
        <span className={`badge text-bg-${destino.color} mb-2 align-self-start`}>{destino.nombre}</span>
        <h3 className="h5 fw-bold">{actividad.nombre}</h3>
        <p className="text-secondary">{actividad.descripcion}</p>
        {/* Nuevo: hr separa el texto del precio; así «por persona» queda en su propia línea. */}
        <hr className="my-2" />
        {/* El precio se guarda como número; el texto «Desde S/ ...» se arma aquí para mostrarlo. */}
        <p className="mb-1">
          <span className="fw-bold">Desde {formatearSoles(actividad.precio)}</span> por persona
        </p>
        <p className="small text-secondary mb-2">
          <i className="bi bi-clock me-1"></i>
          {actividad.duracion}
        </p>
        {/* Solo algunas actividades tienen requisitos; con && no se dibuja nada si el campo no existe. */}
        {actividad.requisitos && (
          <p className="small text-secondary mb-3">
            <i className="bi bi-exclamation-circle me-1"></i>
            {actividad.requisitos}
          </p>
        )}
        <div className="mt-auto">
          {/* El id lleva el id de la actividad porque hay un botón por tarjeta y los id no se pueden repetir. */}
          <button
            type="button"
            id={`buttonReservar-${actividad.id}`}
            className="btn btn-warning fw-semibold w-100"
            onClick={() => reservar(actividad.destinoId)}
          >
            <i className="bi bi-calendar-check me-1"></i>
            Reservar
          </button>
          {/* Nuevo: btn-link da aspecto de enlace con clases de Bootstrap; link-dark lo mantiene oscuro. */}
          <button
            type="button"
            id={`buttonVerDestino-${actividad.id}`}
            className="btn btn-link link-dark p-0 mt-2 small"
            onClick={() => verDestino(actividad.destinoId)}
          >
            Ver destino
          </button>
        </div>
      </div>
    </article>
  )
}

export default TarjetaActividad
