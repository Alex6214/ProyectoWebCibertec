/*
 * carrito.js
 * Qué hace: reúne los cálculos de precios del carrito de Reservar (funciones puras de una sola tarea).
 * Reemplaza: los cálculos que el ejemplo t2/app.js hacía mientras escribía en el DOM.
 * Recibe (props): no es un componente; TarjetaActividad.jsx (y luego el carrito) importan estas funciones.
 *
 * En la Fase 5 se agregan crearTraslado, calcularSubtotal, calcularTotal, estaEnCarrito y superaGrupo.
 */

// Devuelve el monto como texto de soles con dos decimales, por ejemplo 90 → "S/ 90.00".
export function formatearSoles(monto) {
  // toFixed(2) siempre escribe dos decimales, así todos los montos se ven alineados y completos.
  return `S/ ${monto.toFixed(2)}`
}
