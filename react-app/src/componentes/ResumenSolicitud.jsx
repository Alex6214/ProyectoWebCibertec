/*
 * ResumenSolicitud
 * Qué hace: muestra una tarjeta con los datos de la solicitud que pasó todas las validaciones.
 * Reemplaza: la función mostrarResultado(), que escribía el resumen con innerHTML.
 * Recibe (props): solicitud (objeto con nombre, correo, actividad, fecha, personas y mensajeAdicional).
 */
function ResumenSolicitud({ solicitud }) {
  return (
    // role="status" avisa a los lectores de pantalla que apareció información nueva.
    <article className="card mt-3" role="status">
      <div className="card-body">
        <h3 className="h4">Solicitud preparada</h3>
        <p className="h5">{solicitud.nombre}</p>
        {/* Nuevo: React escribe los valores como texto, así que no hace falta armar HTML con innerHTML. */}
        <p><strong>Correo:</strong> {solicitud.correo}</p>
        <p><strong>Experiencia:</strong> {solicitud.actividad}</p>
        <p><strong>Fecha:</strong> {solicitud.fecha}</p>
        <p><strong>Personas:</strong> {solicitud.personas}</p>
        <p className="mb-0"><strong>Mensaje:</strong> {solicitud.mensajeAdicional}</p>
      </div>
    </article>
  )
}

export default ResumenSolicitud
