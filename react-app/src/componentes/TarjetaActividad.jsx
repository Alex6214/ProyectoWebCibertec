/*
 * TarjetaActividad
 * Qué hace: dibuja la tarjeta de una actividad adicional con su foto, destino, precio y duración.
 * Reemplaza: las 6 tarjetas escritas a mano en paginas/experiencias.html (sitio original).
 * Recibe (props): actividad (objeto de datos/actividadesAdicionales.js), destino (su destino en datos/destinos.js).
 */
import { formatearSoles } from "../utilidades/carrito.js"

function TarjetaActividad({ actividad, destino }) {
  return (
    <article className="card border-0 shadow-sm h-100">
      {/* Bootstrap no tiene una clase para una altura fija de imagen; por eso se usa style. */}
      <img src={actividad.imagen} className="card-img-top" style={{ height: "220px", objectFit: "cover" }} alt={actividad.alt} />
      <div className="card-body">
        {/* La etiqueta usa el nombre y el color del destino, así coincide con su tarjeta en Destinos. */}
        <span className={`badge text-bg-${destino.color} mb-2`}>{destino.nombre}</span>
        <h3 className="h5 fw-bold">{actividad.nombre}</h3>
        <p className="text-secondary">{actividad.descripcion}</p>
        <div className="d-flex justify-content-between align-items-center">
          {/* El precio se guarda como número; el texto se arma aquí para mostrarlo. */}
          <span className="fw-bold">Desde {formatearSoles(actividad.precio)}</span>
          <span className="small text-secondary">
            <i className="bi bi-clock me-1"></i>
            {actividad.duracion}
          </span>
        </div>
      </div>
    </article>
  )
}

export default TarjetaActividad
