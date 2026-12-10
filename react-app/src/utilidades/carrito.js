/*
 * carrito.js
 * Qué hace: reúne los cálculos del carrito de Reservar (funciones puras de una sola tarea).
 * Reemplaza: los cálculos que el ejemplo t2/app.js hacía mientras escribía en el DOM
 *            (escribirPedido, actualizarTotal).
 * Recibe (props): no es un componente; TarjetaActividad, SelectorActividades, CarritoActividades,
 *                 FormularioReserva y validaciones.js importan estas funciones.
 *
 * Cada ítem del carrito es un objeto { id, nombre, precio, cantidad }: precio por persona y cantidad de personas.
 */

// Arma la fila obligatoria del traslado con el destino elegido y el número de personas del formulario.
// No se guarda en el carrito: se calcula cada vez que se dibuja la tabla, así siempre está al día.
export function crearTraslado(destino, personas) {
  // destino es undefined mientras el formulario dice «Selecciona una opción».
  if (destino === undefined) {
    return { id: "traslado", nombre: "Traslado al destino (ida - vuelta)", precio: 0, cantidad: personas, tieneDestino: false }
  }
  return { id: "traslado", nombre: "Traslado al destino (ida - vuelta)", precio: destino.precioTraslado, cantidad: personas, tieneDestino: true }
}

// Precio por persona multiplicado por la cantidad de personas.
export function calcularSubtotal(item) {
  return item.precio * item.cantidad
}

// Suma el subtotal del traslado y el de cada actividad adicional.
export function calcularTotal(traslado, actividades) {
  let total = calcularSubtotal(traslado)
  actividades.forEach((item) => {
    total = total + calcularSubtotal(item)
  })
  return total
}

// Devuelve el monto como texto de soles con dos decimales, por ejemplo 90 → "S/ 90.00".
export function formatearSoles(monto) {
  // Nuevo: toFixed(2) siempre escribe dos decimales, así todos los montos se ven completos y alineados.
  return `S/ ${monto.toFixed(2)}`
}

// true si la actividad ya está en el carrito; evita agregarla dos veces.
export function estaEnCarrito(actividades, idActividad) {
  return actividades.some((item) => item.id === idActividad)
}

// true si la actividad tiene más personas que el grupo; lo usan la advertencia de la fila y validarCarrito.
export function superaGrupo(item, personas) {
  return item.cantidad > personas
}
