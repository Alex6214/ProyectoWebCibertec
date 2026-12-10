/*
 * Reservar
 * Qué hace: muestra el formulario de reserva y, al lado, los pasos y la nota sobre el pago.
 * Reemplaza: el contenido de paginas/reservas.html.
 * Recibe (props): ninguna.
 */
import EncabezadoPagina from "../componentes/EncabezadoPagina.jsx"
import FormularioReserva from "../componentes/FormularioReserva.jsx"

function Reservar() {
  return (
    <main>
      <EncabezadoPagina
        etiqueta="PLANIFICA TU SALIDA"
        titulo="Tu próxima historia"
        tituloResaltado="empieza aquí."
        descripcion="Cuéntanos qué aventura te gustaría vivir."
      />
      <section className="container py-5">
        <div className="row g-4">
          <div className="col-lg-7">
            <article className="card border-0 shadow-sm">
              <div className="card-body p-4 p-lg-5">
                <h2 className="h3 fw-bold mb-1">Solicitud de reserva</h2>
                <p className="text-secondary mb-4">Completa tus datos. Te mostraremos un resumen antes de enviar.</p>
                <FormularioReserva />
              </div>
            </article>
          </div>
          <aside className="col-lg-5">
            <article className="card border-0 shadow-sm mb-4">
              <img src="/imagenes/reservas-costa.jpg" className="card-img-top" style={{ height: "220px", objectFit: "cover" }} alt="Vista de la costa" />
              <div className="card-body p-4">
                <h2 className="h5 fw-bold">¿Cómo funciona?</h2>
                <ol className="list-group list-group-numbered list-group-flush">
                  <li className="list-group-item px-0">Elige tu actividad y fecha.</li>
                  <li className="list-group-item px-0">Completa tus datos de contacto.</li>
                  <li className="list-group-item px-0">Revisa el resumen de tu solicitud.</li>
                </ol>
              </div>
            </article>
            <p className="alert alert-warning border-0">
              <i className="bi bi-info-circle-fill me-2"></i>
              <strong>Nota:</strong> Al enviar tu solicitud, no se realiza ningún cobro. Un asesor de AdrenaLima te contactará por
              WhatsApp en un máximo de 24 horas para confirmar disponibilidad, punto de encuentro y forma de pago. Tu reserva queda
              confirmada solo después de esa confirmación.
            </p>
            {/* El asterisco conecta esta nota con la fila del traslado en el carrito y en el resumen. */}
            <p className="alert alert-warning border-0">
              <i className="bi bi-info-circle-fill me-2"></i>
              <strong>Nota:</strong> Todos los destinos tienen como actividad mandatoria el traslado, cuyo precio depende del
              destino seleccionado y del número de personas. El traslado incluye el costo del itinerario, con excepción de las
              actividades adicionales en el destino.
            </p>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default Reservar
