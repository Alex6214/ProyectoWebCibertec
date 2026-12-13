/*
 * pagReservar
 * Qué hace: lleva la solicitud de reserva: llena el destino y el selector de actividades, mantiene el carrito,
 *           valida el formulario al enviar y muestra el resumen si todo está bien.
 * Reemplaza: componentes/FormularioReserva.jsx, SelectorActividades.jsx, CarritoActividades.jsx y ResumenSolicitud.jsx,
 *            y las funciones obtenerDatos(), prepararSolicitud(), mostrarError() y mostrarMensaje() de js/app.js.
 * Se usa en: reservar.html.
 */

// Nuevo: escapar cambia < > & " por sus versiones seguras; así lo que escribe la persona se ve como texto y no como HTML.
function escapar(texto) {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

// Texto «S/ 90.00 × 2 personas»; con una persona usa el singular.
function detalleItem(item) {
  const palabra = item.cantidad === 1 ? "persona" : "personas"
  return `${formatearSoles(item.precio)} × ${item.cantidad} ${palabra}`
}

// Devuelve una fila de actividad. Solo en el formulario (editable) lleva papelera y advertencia si el grupo es menor.
function crearFilaActividad(item, personas, editable) {
  const superaElGrupo = editable && superaGrupo(item, personas)

  const advertencia = superaElGrupo
    ? `<p class="small mb-0 mt-1">
          <i class="bi bi-exclamation-triangle-fill text-warning me-1"></i>
          Esta actividad tiene ${item.cantidad} personas y el grupo es de ${personas}. Ajusta el número de personas o elimina la actividad.
        </p>`
    : ""

  // Nuevo: el id lleva el id de la actividad porque cada fila tiene su propia papelera.
  const papelera = editable
    ? `<td class="text-center">
          <button type="button" id="buttonQuitar-${item.id}" class="btn btn-sm btn-outline-danger" aria-label="Quitar ${item.nombre}">
            <i class="bi bi-trash"></i>
          </button>
        </td>`
    : ""

  return `
    <tr class="${superaElGrupo ? "table-warning" : ""}">
      <td>
        <strong>${item.nombre}</strong>
        <br>
        <small class="text-secondary">${detalleItem(item)}</small>
        ${advertencia}
      </td>
      ${papelera}
      <td class="text-end fw-semibold text-nowrap">${formatearSoles(calcularSubtotal(item))}</td>
    </tr>`
}

// Devuelve la tabla «Actividades agregadas»: traslado, actividades, total y, si hay, el mensaje de error.
// El formulario la usa editable; el resumen, sin papeleras.
function crearTablaCarrito(traslado, actividades, personas, editable, error) {
  // Con la columna de la papelera, las filas de una sola celda necesitan una celda más.
  const columnas = editable ? 3 : 2
  const idTabla = editable ? "tableCarrito" : "tableResumen"
  const idCuerpo = editable ? "tbodyCarrito" : "tbodyResumen"
  // El borde rojo marca la tabla cuando la validación del envío encontró un problema.
  const borde = error !== "" ? "border border-danger" : ""

  const filasActividades =
    actividades.length === 0
      ? `<tr><td colspan="${columnas}" class="text-center text-secondary">Aún no se agregan actividades adicionales</td></tr>`
      : actividades.map((item) => crearFilaActividad(item, personas, editable)).join("")

  const mensajeError = error !== "" ? `<p class="text-danger small mt-2 mb-0">${error}</p>` : ""

  return `
    <div class="table-responsive">
      <table id="${idTabla}" class="table align-middle mb-0 ${borde}">
        <caption class="caption-top fw-bold fs-5 text-body">Actividades agregadas</caption>
        <thead>
          <tr>
            <th scope="col">Detalle</th>
            ${editable ? `<th scope="col" class="text-center">Quitar</th>` : ""}
            <th scope="col" class="text-end">Subtotal</th>
          </tr>
        </thead>
        <tbody id="${idCuerpo}">
          <!-- El traslado siempre está y no tiene papelera: es obligatorio. -->
          <tr>
            <td>
              <strong>${traslado.nombre}</strong>
              <br>
              <small class="text-secondary">
                ${traslado.tieneDestino ? detalleItem(traslado) : "Elige un destino para calcular el traslado"}
              </small>
            </td>
            ${editable ? `<td class="text-center small text-secondary">Obligatorio</td>` : ""}
            <td class="text-end fw-semibold text-nowrap">${formatearSoles(calcularSubtotal(traslado))}</td>
          </tr>
          ${filasActividades}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colspan="${columnas - 1}" class="fs-5">Total a pagar</th>
            <td class="text-end fw-bold fs-5 text-success text-nowrap">${formatearSoles(calcularTotal(traslado, actividades))}</td>
          </tr>
        </tfoot>
      </table>
    </div>
    ${mensajeError}`
}

// Escribe el resumen de una solicitud que pasó todas las validaciones.
function mostrarResumen(solicitud) {
  resumenSolicitud.innerHTML = `
    <!-- role="status" avisa a los lectores de pantalla que apareció información nueva. -->
    <article class="card mt-3" role="status">
      <div class="card-body">
        <h3 class="h4">Solicitud preparada</h3>
        <p class="h5">${escapar(solicitud.nombre)}</p>
        <p class="mb-1"><strong>Correo:</strong> ${escapar(solicitud.correo)}</p>
        <p class="mb-1"><strong>Destino:</strong> ${escapar(solicitud.destino)}</p>
        <p class="mb-1"><strong>Fecha:</strong> ${escapar(solicitud.fecha)}</p>
        <p class="mb-3"><strong>Personas:</strong> ${escapar(solicitud.personas)}</p>

        ${crearTablaCarrito(solicitud.traslado, solicitud.actividades, Number(solicitud.personas), false, "")}

        ${solicitud.mensajeAdicional !== "" ? `<p class="mt-3 mb-0"><strong>Mensaje:</strong> ${escapar(solicitud.mensajeAdicional)}</p>` : ""}
        <p class="small text-secondary mt-3 mb-0">
          <i class="bi bi-info-circle-fill me-1"></i>
          Todos los destinos tienen como actividad mandatoria el traslado, cuyo precio depende del destino seleccionado y
          del número de personas. El traslado incluye el costo del itinerario, con excepción de las actividades adicionales
          en el destino.
        </p>
      </div>
    </article>`
}

// ---------- Estado de la página ----------

// Actividades adicionales que ya están en el carrito. Se cambia con push o filter y después se vuelve a dibujar la tabla.
let actividades = []
// Mensaje de error de la tabla (por ejemplo, «hay actividades con más personas que el grupo»); "" = sin error.
let errorCarrito = ""

// Elementos de la página que se usan varias veces. Se buscan una sola vez al cargar.
const formReserva = document.getElementById("formReserva")
const inputNombre = document.getElementById("inputNombre")
const inputCorreo = document.getElementById("inputCorreo")
const selectDestino = document.getElementById("selectDestino")
const inputFecha = document.getElementById("inputFecha")
const inputPersonas = document.getElementById("inputPersonas")
const textareaMensaje = document.getElementById("textareaMensaje")
const checkboxAcepto = document.getElementById("checkboxAcepto")
const selectActividad = document.getElementById("selectActividad")
const inputCantidadActividad = document.getElementById("inputCantidadActividad")
const buttonAgregarActividad = document.getElementById("buttonAgregarActividad")
const contenedorCarrito = document.getElementById("contenedorCarrito")
const avisoCarrito = document.getElementById("avisoCarrito")
const alertaErrores = document.getElementById("alertaErrores")
const alertaExito = document.getElementById("alertaExito")
const resumenSolicitud = document.getElementById("resumenSolicitud")

// ---------- Errores de los campos ----------

// Muestra u oculta el mensaje de un campo. El div.invalid-feedback está junto al campo en el HTML.
function mostrarError(campo, mensaje) {
  // Nuevo: classList.toggle agrega la clase si la condición es true y la quita si es false.
  campo.classList.toggle("is-invalid", mensaje !== "")
  campo.parentElement.querySelector(".invalid-feedback").textContent = mensaje
}

// true si al menos un campo tiene mensaje de error.
function hayErrores(errores) {
  // Nuevo: Object.values() convierte el objeto en una lista de mensajes; some() pregunta si alguno no está vacío.
  return Object.values(errores).some((mensaje) => mensaje !== "")
}

// Muestra un aviso breve y lo oculta solo a los 3 segundos.
function mostrarAviso(texto) {
  avisoCarrito.textContent = texto
  avisoCarrito.classList.remove("d-none")
  setTimeout(() => avisoCarrito.classList.add("d-none"), 3000)
}

// ---------- Carrito ----------

// Vuelve a dibujar la tabla con los datos actuales: destino, personas y actividades.
function dibujarCarrito() {
  // find() devuelve undefined si no hay destino; crearTraslado sabe usar ese caso.
  const destino = destinos.find((item) => item.id === selectDestino.value)
  const personas = Number(inputPersonas.value)
  const traslado = crearTraslado(destino, personas)

  contenedorCarrito.innerHTML = crearTablaCarrito(traslado, actividades, personas, true, errorCarrito)

  // Los botones de papelera se acaban de crear; por eso sus eventos se agregan ahora.
  actividades.forEach((item) => {
    document.getElementById(`buttonQuitar-${item.id}`).addEventListener("click", () => quitarActividad(item.id))
  })
}

// Quita una actividad del carrito y vuelve a dibujar la tabla.
function quitarActividad(idActividad) {
  // Nuevo: filter() devuelve una lista nueva sin la actividad elegida.
  actividades = actividades.filter((item) => item.id !== idActividad)
  dibujarCarrito()
}

// ---------- Selector de actividades ----------

// Llena la lista de actividades con las del destino elegido. Sin destino, la lista queda deshabilitada.
function llenarSelectActividades(destinoId) {
  const sinDestino = destinoId === ""

  selectActividad.innerHTML =
    `<option value="">${sinDestino ? "Primero elige un destino" : "Selecciona una actividad"}</option>` +
    actividadesAdicionales
      .filter((actividad) => actividad.destinoId === destinoId)
      .map((actividad) => `<option value="${actividad.id}">${actividad.nombre} - ${formatearSoles(actividad.precio)}</option>`)
      .join("")

  selectActividad.disabled = sinDestino
  inputCantidadActividad.disabled = sinDestino
  buttonAgregarActividad.disabled = sinDestino
}

// Limpia la actividad y la cantidad para elegir otra.
function limpiarSelector() {
  selectActividad.value = ""
  inputCantidadActividad.value = "1"
  mostrarError(selectActividad, "")
  mostrarError(inputCantidadActividad, "")
}

// Al pulsar «Agregar»: obtener datos, validar y, si está bien, sumar la actividad al carrito.
function agregarActividad() {
  // 1. Obtener los datos
  const actividadId = selectActividad.value
  const cantidad = inputCantidadActividad.value
  const personas = Number(inputPersonas.value)

  // 2. Validar
  const errores = {
    actividad: validarActividad(actividadId, actividades),
    cantidad: validarCantidad(cantidad, personas),
  }
  mostrarError(selectActividad, errores.actividad)
  mostrarError(inputCantidadActividad, errores.cantidad)
  if (hayErrores(errores)) {
    return
  }

  // 3. Mostrar: se guarda el precio y la cantidad junto con la actividad y se dibuja la tabla.
  const actividad = actividadesAdicionales.find((item) => item.id === actividadId)
  actividades.push({ id: actividad.id, nombre: actividad.nombre, precio: actividad.precio, cantidad: Number(cantidad) })
  limpiarSelector()
  dibujarCarrito()
}

// ---------- Envío del formulario ----------

// Muestra los errores de todos los campos a la vez y la alerta general si hay alguno.
function mostrarErrores(errores) {
  mostrarError(inputNombre, errores.nombre)
  mostrarError(inputCorreo, errores.correo)
  mostrarError(selectDestino, errores.destino)
  mostrarError(inputFecha, errores.fecha)
  mostrarError(inputPersonas, errores.personas)
  mostrarError(checkboxAcepto, errores.acepto)
  errorCarrito = errores.carrito
  dibujarCarrito()
  alertaErrores.classList.toggle("d-none", !hayErrores(errores))
}

function enviarSolicitud(evento) {
  // Evita que el navegador recargue la página y se pierda lo escrito.
  evento.preventDefault()

  // 1. Obtener los datos de cada campo.
  const datos = {
    nombre: inputNombre.value,
    correo: inputCorreo.value,
    destinoId: selectDestino.value,
    fecha: inputFecha.value,
    personas: inputPersonas.value,
    mensajeAdicional: textareaMensaje.value,
    acepto: checkboxAcepto.checked,
  }

  // 2. Validar: validarFormulario revisa todos los campos y el carrito.
  const errores = validarFormulario(datos, actividades)
  mostrarErrores(errores)
  if (hayErrores(errores)) {
    // Se oculta la alerta verde de un envío anterior para no mezclar éxito y error.
    alertaExito.classList.add("d-none")
    return
  }

  // 3. Mostrar el resumen y la alerta verde, que se oculta sola a los 3 segundos.
  const destino = destinos.find((item) => item.id === datos.destinoId)
  mostrarResumen({
    ...datos,
    destino: destino.nombre,
    traslado: crearTraslado(destino, Number(datos.personas)),
    actividades: actividades,
  })
  alertaExito.classList.remove("d-none")
  setTimeout(() => alertaExito.classList.add("d-none"), 3000)
}

// ---------- Inicio de la página ----------

// Nuevo: min bloquea los días pasados en el calendario; se pone al cargar, no en cada cambio.
inputFecha.min = fechaMinimaHoy()

// Llena el destino y deja elegido el de la dirección (?destino=…) si existe; si no, queda vacío.
llenarSelectDestinos(selectDestino, "", "Selecciona una opción")
const destinoPedido = new URLSearchParams(window.location.search).get("destino")
selectDestino.value = destinos.some((destino) => destino.id === destinoPedido) ? destinoPedido : ""
llenarSelectActividades(selectDestino.value)
// El máximo de la cantidad sigue al número de personas, igual que en React.
inputCantidadActividad.max = inputPersonas.value
dibujarCarrito()

// ---------- Eventos ----------

formReserva.addEventListener("submit", enviarSolicitud)

// Al cambiar de destino, las actividades anteriores ya no corresponden: se quitan y se avisa.
selectDestino.addEventListener("change", () => {
  if (actividades.length > 0) {
    actividades = []
    errorCarrito = ""
    mostrarAviso("Se quitaron las actividades adicionales porque pertenecían al destino anterior.")
  }
  llenarSelectActividades(selectDestino.value)
  limpiarSelector()
  dibujarCarrito()
})

// Cambiar las personas cambia el traslado y puede dejar actividades con más personas que el grupo.
inputPersonas.addEventListener("input", () => {
  inputCantidadActividad.max = inputPersonas.value
  dibujarCarrito()
})

buttonAgregarActividad.addEventListener("click", agregarActividad)
