/*
 * TarjetaActividad
 * Qué hace: dibuja la tarjeta de una actividad adicional con su foto, destino, precio, duración,
 *           requisitos (si los tiene) y el botón «Ver destino».
 * Reemplaza: las tarjetas escritas a mano en paginas/experiencias.html (sitio original).
 * Recibe (props): actividad (objeto de datos/actividadesAdicionales.js), destino (su destino en datos/destinos.js),
 *                 verDestino (función de App que abre Destinos en la tarjeta de ese destino).
 */
import { formatearSoles } from "../utilidades/carrito.js"

function TarjetaActividad({ actividad, destino, verDestino }) {
  return (
    <article className="card border-0 shadow-sm h-100">
      {/* Bootstrap no tiene una clase para una altura fija de imagen; por eso se usa style. */}
      <img src={actividad.imagen} className="card-img-top" style={{ height: "220px", objectFit: "cover" }} alt={actividad.alt} />
      {/* d-flex flex-column + mt-auto en el botón: así los botones quedan alineados abajo aunque los textos midan distinto. */}
      <div className="card-body d-flex flex-column">
        {/* La etiqueta usa el nombre y el color del destino, así coincide con su tarjeta en Destinos. */}
        <span className={`badge text-bg-${destino.color} mb-2`}>{destino.nombre}</span>
        <h3 className="h5 fw-bold">{actividad.nombre}</h3>
        <p className="text-secondary">{actividad.descripcion}</p>
        <div className="d-flex justify-content-between align-items-center mb-3">
          {/* El precio se guarda como número; el texto se arma aquí para mostrarlo. */}
          <span className="fw-bold">Desde {formatearSoles(actividad.precio)}</span>
          <span className="small text-secondary">
            <i className="bi bi-clock me-1"></i>
            {actividad.duracion}
          </span>
        </div>
        {/* Solo algunas actividades tienen requisitos; con && no se dibuja nada si el campo no existe. */}
        {actividad.requisitos && (
          <p className="small text-secondary mt-n2 mb-3">
            <i className="bi bi-exclamation-circle me-1"></i>
            {actividad.requisitos}
          </p>
        )}
        {/* El id lleva el id de la actividad porque hay un botón por tarjeta y los id no se pueden repetir. */}
        <button
          type="button"
          id={`buttonVerDestino-${actividad.id}`}
          className="btn btn-outline-dark mt-auto w-100"
          onClick={() => verDestino(actividad.destinoId)}
        >
          <i className="bi bi-geo-alt me-1"></i>
          Ver destino
        </button>
      </div>
    </article>
  )
}

export default TarjetaActividad
