/*
 * validaciones.js
 * Qué hace: reúne las funciones que revisan los datos del formulario y calculan la fecha mínima.
 * Reemplaza: validarDatos(), validarFecha() y ponerFechaMinima() de js/app.js.
 * Recibe (props): no es un componente; FormularioReserva.jsx y SelectorActividades.jsx importan estas funciones.
 *
 * Son funciones puras: solo usan lo que reciben por parámetro y no leen ni cambian la página.
 * Cada función revisa UN campo y devuelve su mensaje de error o "" si está bien.
 * validarFormulario las llama a todas y junta los resultados en el objeto errores.
 */
import { estaEnCarrito, superaGrupo } from "./carrito.js"

// Revisa todos los campos de una vez y devuelve un mensaje por campo ("" = sin error).
// Antes validarDatos se detenía en el primer error; así se pueden marcar todos los campos a la vez.
export function validarFormulario(datos, actividades) {
  return {
    nombre: validarNombre(datos.nombre),
    correo: validarCorreo(datos.correo),
    destino: validarDestino(datos.destinoId),
    fecha: validarFecha(datos.fecha),
    personas: validarPersonas(datos.personas),
    // Number convierte el texto del input en número para compararlo con la cantidad de cada actividad.
    carrito: validarCarrito(actividades, Number(datos.personas)),
    acepto: validarAcepto(datos.acepto),
  }
}

export function validarNombre(nombre) {
  if (nombre.trim() === "") {
    return "Escribe tu nombre completo."
  }
  if (nombre.trim().length < 3) {
    return "El nombre debe tener al menos 3 letras"
  }
  return ""
}

export function validarCorreo(correo) {
  if (correo.trim() === "" || correo.indexOf("@") === -1 || correo.indexOf(".") === -1) {
    return "Ingresa un correo válido"
  }
  return ""
}

export function validarDestino(destinoId) {
  if (destinoId === "") {
    return "Selecciona un destino."
  }
  return ""
}

// personas llega como texto desde el input; "" significa que el campo quedó vacío.
export function validarPersonas(personas) {
  const numero = Number(personas)
  if (personas === "" || numero < 1 || numero > 15) {
    return "Las personas deben estar entre 1 y 15"
  }
  return ""
}

export function validarAcepto(acepto) {
  if (!acepto) {
    return "Debes confirmar que los datos son correctos"
  }
  return ""
}

// La fecha debe estar elegida y ser hoy o un día futuro.
export function validarFecha(fecha) {
  if (fecha === "") {
    return "Selecciona una fecha."
  }

  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)
  const fechaElegida = new Date(fecha + "T00:00:00")
  /*
  Es una regla de JavaScript: si el texto tiene solo la fecha, lo toma como UTC.
  Si además tiene la hora, lo toma como hora local. Al agregar "T00:00:00", la
  fecha deja de leerse en UTC y queda el día correcto: medianoche en la hora local
  de la computadora.
  */

  if (fechaElegida < hoy) {
    return "La fecha no puede ser anterior a hoy"
  }

  return ""
}

// Devuelve la fecha de hoy en hora local con el formato "AAAA-MM-DD" que exige el atributo min.
export function fechaMinimaHoy() {
  const hoy = new Date()

  // toISOString() escribe la fecha en UTC. Si no se resta la diferencia horaria
  // (getTimezoneOffset, 300 minutos en Lima, por 60000 para pasarla a milisegundos),
  // de noche en Lima ya sería "mañana" en UTC y no se podría elegir el día de hoy.
  // slice(0, 10) se queda con los primeros 10 caracteres, por ejemplo "2026-12-05".
  return new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

// Al pulsar «Agregar»: la actividad debe estar elegida y no repetirse en el carrito.
export function validarActividad(actividadId, actividades) {
  if (actividadId === "") {
    return "Selecciona una actividad."
  }
  if (estaEnCarrito(actividades, actividadId)) {
    return "Esa actividad ya fue agregada"
  }
  return ""
}

// Al pulsar «Agregar»: la cantidad va de 1 al número de personas del grupo.
export function validarCantidad(cantidad, personas) {
  if (personas < 1) {
    return "Primero indica el número de personas del grupo."
  }
  const numero = Number(cantidad)
  if (cantidad === "" || numero < 1 || numero > personas) {
    return `La cantidad debe estar entre 1 y ${personas}`
  }
  return ""
}

// Al enviar la solicitud: ninguna actividad puede tener más personas que el grupo.
// Un carrito sin actividades adicionales es válido: el traslado basta.
export function validarCarrito(actividades, personas) {
  if (actividades.some((item) => superaGrupo(item, personas))) {
    return "Hay actividades con más personas que el grupo. Ajusta el número de personas o elimina esas actividades."
  }
  return ""
}
