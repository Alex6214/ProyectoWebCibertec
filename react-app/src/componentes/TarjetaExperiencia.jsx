/*
 * TarjetaExperiencia
 * Qué hace: dibuja la tarjeta de una experiencia con su foto, etiqueta, precio y duración.
 * Reemplaza: las 6 tarjetas escritas a mano en paginas/experiencias.html.
 * Recibe (props): experiencia (objeto de datos/experiencias.js).
 */
function TarjetaExperiencia({ experiencia }) {
  return (
    <article className="card border-0 shadow-sm h-100">
      {/* Bootstrap no tiene una clase para una altura fija de imagen; por eso se usa style. */}
      <img src={experiencia.imagen} className="card-img-top" style={{ height: "220px", objectFit: "cover" }} alt={experiencia.alt} />
      <div className="card-body">
        <span className={`badge text-bg-${experiencia.color} mb-2`}>{experiencia.etiqueta}</span>
        <h3 className="h5 fw-bold">{experiencia.nombre}</h3>
        <p className="text-secondary">{experiencia.descripcion}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold">{experiencia.precio}</span>
          <span className="small text-secondary">
            <i className="bi bi-clock me-1"></i>
            {experiencia.duracion}
          </span>
        </div>
      </div>
    </article>
  )
}

export default TarjetaExperiencia
