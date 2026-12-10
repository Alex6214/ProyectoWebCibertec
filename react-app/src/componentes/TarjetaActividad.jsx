/*
 * TarjetaActividad
 * Qué hace: dibuja la tarjeta de una actividad adicional con su foto, etiqueta, precio y duración.
 * Reemplaza: las 6 tarjetas escritas a mano en paginas/experiencias.html (sitio original).
 * Recibe (props): actividad (objeto de datos/actividadesAdicionales.js).
 */
function TarjetaActividad({ actividad }) {
  return (
    <article className="card border-0 shadow-sm h-100">
      {/* Bootstrap no tiene una clase para una altura fija de imagen; por eso se usa style. */}
      <img src={actividad.imagen} className="card-img-top" style={{ height: "220px", objectFit: "cover" }} alt={actividad.alt} />
      <div className="card-body">
        <span className={`badge text-bg-${actividad.color} mb-2`}>{actividad.etiqueta}</span>
        <h3 className="h5 fw-bold">{actividad.nombre}</h3>
        <p className="text-secondary">{actividad.descripcion}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold">{actividad.precio}</span>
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
