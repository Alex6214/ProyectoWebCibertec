/*
 * carrito.js
 * Qué hace: reúne los cálculos del carrito de Reservar (funciones puras de una sola tarea).
 * Reemplaza: utilidades/carrito.js de React y los cálculos del ejemplo t2/app.js (escribirPedido, actualizarTotal).
 * Se usa en: actividades.html (formatearSoles para el precio) y reservar.html (traslado, subtotales y total).
 *
 * Nuevo: sin export; cada función queda como variable global para los demás scripts de la página.
 *
 * Cada ítem del carrito es un objeto { id, nombre, precio, cantidad }: precio por persona y cantidad de personas.
 */

// Arma la fila obligatoria del traslado con el destino elegido y el número de personas del formulario.
// No se guarda en el carrito: se calcula cada vez que se dibuja la tabla, así siempre está al día.
function crearTraslado(destino, personas) {
  // destino es undefined mientras el formulario dice «Selecciona una opción».
  if (destino === undefined) {
    return { id: "traslado", nombre: "Traslado al destino (ida - vuelta)", precio: 0, cantidad: personas, tieneDestino: false }
  }
  return { id: "traslado", nombre: "Traslado al destino (ida - vuelta)", precio: destino.precioTraslado, cantidad: personas, tieneDestino: true }
}

// Precio por persona multiplicado por la cantidad de personas.
function calcularSubtotal(item) {
  return item.precio * item.cantidad
}

// Suma el subtotal del traslado y el de cada actividad adicional.
function calcularTotal(traslado, actividades) {
  let total = calcularSubtotal(traslado)
  actividades.forEach((item) => {
    total = total + calcularSubtotal(item)
  })
  return total
}

// Devuelve el monto como texto de soles con dos decimales, por ejemplo 90 → "S/ 90.00".
function formatearSoles(monto) {
  // Nuevo: toFixed(2) siempre escribe dos decimales, así todos los montos se ven completos y alineados.
  return `S/ ${monto.toFixed(2)}`
}

// true si la actividad ya está en el carrito; evita agregarla dos veces.
function estaEnCarrito(actividades, idActividad) {
  return actividades.some((item) => item.id === idActividad)
}

// true si la actividad tiene más personas que el grupo; lo usan la advertencia de la fila y validarCarrito.
function superaGrupo(item, personas) {
  return item.cantidad > personas
}
