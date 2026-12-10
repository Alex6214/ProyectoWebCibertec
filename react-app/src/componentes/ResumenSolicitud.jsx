/*
 * ResumenSolicitud
 * Qué hace: muestra una tarjeta con la solicitud que pasó todas las validaciones: datos personales,
 *           destino, fecha, personas, la tabla de actividades con el total, el mensaje y la nota del traslado.
 * Reemplaza: la función mostrarResultado(), que escribía el resumen con innerHTML.
 * Recibe (props): solicitud (objeto con nombre, correo, destino, fecha, personas, mensajeAdicional,
 *                 traslado y actividades).
 */
import CarritoActividades from "./CarritoActividades.jsx"

function ResumenSolicitud({ solicitud }) {
  return (
    // role="status" avisa a los lectores de pantalla que apareció información nueva.
    <article className="card mt-3" role="status">
      <div className="card-body">
        <h3 className="h4">Solicitud preparada</h3>
        <p className="h5">{solicitud.nombre}</p>
        {/* Nuevo: React escribe los valores como texto, así que no hace falta armar HTML con innerHTML. */}
        <p className="mb-1"><strong>Correo:</strong> {solicitud.correo}</p>
        <p className="mb-1"><strong>Destino:</strong> {solicitud.destino}</p>
        <p className="mb-1"><strong>Fecha:</strong> {solicitud.fecha}</p>
        <p className="mb-3"><strong>Personas:</strong> {solicitud.personas}</p>

        {/* Se reutiliza la tabla del formulario; editable={false} oculta las papeleras y las advertencias. */}
        <CarritoActividades
          traslado={solicitud.traslado}
          actividades={solicitud.actividades}
          personas={Number(solicitud.personas)}
          error=""
          editable={false}
        />

        {/* El mensaje es opcional: si quedó vacío, no se muestra la línea. */}
        {solicitud.mensajeAdicional !== "" && (
          <p className="mt-3 mb-0"><strong>Mensaje:</strong> {solicitud.mensajeAdicional}</p>
        )}
        <p className="small text-secondary mt-3 mb-0">
          <i className="bi bi-info-circle-fill me-1"></i>
          Todos los destinos tienen como actividad mandatoria el traslado, cuyo precio depende del destino seleccionado y
          del número de personas. El traslado incluye el costo del itinerario, con excepción de las actividades adicionales
          en el destino.
        </p>
      </div>
    </article>
  )
}

export default ResumenSolicitud
