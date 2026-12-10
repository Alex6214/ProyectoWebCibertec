/*
 * CarritoActividades
 * Qué hace: dibuja la tabla «Actividades agregadas»: el traslado obligatorio, las actividades
 *           adicionales con su subtotal y el total a pagar.
 * Reemplaza: la lista de pedidos, sinPedidos() y actualizarTotal() del ejemplo t2/app.js.
 * Recibe (props): traslado (fila calculada con crearTraslado), actividades (arreglo del carrito),
 *                 personas (número del grupo), eliminarActividad (función), error (mensaje o ""),
 *                 editable (true en el formulario; false en el resumen, sin papeleras ni advertencias).
 */
import { calcularSubtotal, calcularTotal, formatearSoles, superaGrupo } from "../utilidades/carrito.js"

// Arma el texto «S/ 90.00 × 2 personas»; con 1 persona usa el singular.
function detalleItem(item) {
  const palabra = item.cantidad === 1 ? "persona" : "personas"
  return `${formatearSoles(item.precio)} × ${item.cantidad} ${palabra}`
}

function CarritoActividades({ traslado, actividades, personas, eliminarActividad, error, editable }) {
  // Con la columna de la papelera, las filas que ocupan todo el ancho necesitan una celda más.
  const columnas = editable ? 3 : 2

  return (
    <>
      {/* table-responsive agrega scroll solo dentro de la tabla si no entra; así la página no se desborda. */}
      <div className="table-responsive">
        {/* El borde rojo marca la tabla cuando validarCarrito encontró un problema al enviar. */}
        {/* Un id no puede repetirse en la página: la copia del resumen usa tableResumen y tbodyResumen. */}
        <table id={editable ? "tableCarrito" : "tableResumen"} className={`table align-middle mb-0 ${error !== "" ? "border border-danger" : ""}`}>
          {/* caption-top pone el título arriba; caption es el título accesible de la tabla. */}
          <caption className="caption-top fw-bold fs-5 text-body">Actividades agregadas</caption>
          <thead>
            <tr>
              <th scope="col">Detalle</th>
              {editable && <th scope="col" className="text-center">Quitar</th>}
              <th scope="col" className="text-end">Subtotal</th>
            </tr>
          </thead>
          <tbody id={editable ? "tbodyCarrito" : "tbodyResumen"}>
            {/* El traslado siempre está y no tiene papelera: es obligatorio. */}
            <tr>
              <td>
                <strong>{traslado.nombre}</strong>
                <br />
                <small className="text-secondary">
                  {traslado.tieneDestino ? detalleItem(traslado) : "Elige un destino para calcular el traslado"}
                </small>
              </td>
              {editable && <td className="text-center small text-secondary">Obligatorio</td>}
              <td className="text-end fw-semibold text-nowrap">{formatearSoles(calcularSubtotal(traslado))}</td>
            </tr>

            {/* Mismo mensaje que «Aún no se registran pedidos» del ejemplo t2. */}
            {actividades.length === 0 && (
              <tr>
                <td colSpan={columnas} className="text-center text-secondary">
                  Aún no se agregan actividades adicionales
                </td>
              </tr>
            )}

            {actividades.map((item) => (
              // table-warning pinta la fila de amarillo cuando la actividad tiene más personas que el grupo.
              <tr key={item.id} className={editable && superaGrupo(item, personas) ? "table-warning" : ""}>
                <td>
                  <strong>{item.nombre}</strong>
                  <br />
                  <small className="text-secondary">{detalleItem(item)}</small>
                  {/* La advertencia se calcula al dibujar: desaparece sola cuando el grupo vuelve a alcanzar. */}
                  {editable && superaGrupo(item, personas) && (
                    <p className="small mb-0 mt-1">
                      <i className="bi bi-exclamation-triangle-fill text-warning me-1"></i>
                      Esta actividad tiene {item.cantidad} personas y el grupo es de {personas}. Ajusta el número de personas o
                      elimina la actividad.
                    </p>
                  )}
                </td>
                {editable && (
                  <td className="text-center">
                    {/* aria-label nombra la actividad porque el botón solo muestra un ícono. */}
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      aria-label={`Quitar ${item.nombre}`}
                      onClick={() => eliminarActividad(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                )}
                <td className="text-end fw-semibold text-nowrap">{formatearSoles(calcularSubtotal(item))}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={columnas - 1} className="fs-5">Total a pagar</th>
              <td className="text-end fw-bold fs-5 text-success text-nowrap">{formatearSoles(calcularTotal(traslado, actividades))}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      {error !== "" && <p className="text-danger small mt-2 mb-0">{error}</p>}
    </>
  )
}

export default CarritoActividades
