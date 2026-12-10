/*
 * validaciones.js
 * Qué hace: reúne las funciones que revisan los datos del formulario y calculan la fecha mínima.
 * Reemplaza: validarDatos(), validarFecha() y ponerFechaMinima() de js/app.js.
 * Recibe (props): no es un componente; FormularioReserva.jsx importa estas funciones.
 *
 * Son funciones puras: solo usan lo que reciben por parámetro y no leen ni cambian la página.
 */

// Devuelve "vacio", "nombre", "correo", "personas" u "ok", igual que en el sitio original.
export function validarDatos(datos) {
  // personas llega como texto desde el input; "" significa que el campo quedó vacío.
  // Antes se leía document.getElementById("personas").value; ahora el dato llega por parámetro.
  if (
    datos.nombre.trim() === "" ||
    datos.correo.trim() === "" ||
    datos.actividad === "" ||
    datos.fecha === "" ||
    datos.personas === ""
  ) {
    return "vacio"
  }

  if (datos.nombre.trim().length < 3) {
    return "nombre"
  }

  if (datos.correo.indexOf("@") === -1 || datos.correo.indexOf(".") === -1) {
    return "correo"
  }

  // Number convierte el texto del input en número para poder compararlo.
  const personas = Number(datos.personas)
  if (personas < 1 || personas > 15) {
    return "personas"
  }

  return "ok"
}

// Devuelve true si la fecha elegida es hoy o un día futuro.
export function validarFecha(fecha) {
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
    return false
  }

  return true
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
