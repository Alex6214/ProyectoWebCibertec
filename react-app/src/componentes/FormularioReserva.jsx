/*
 * FormularioReserva
 * Qué hace: guarda lo que se escribe en el formulario y el carrito de actividades, lo valida al enviar,
 *           marca en rojo cada campo con error y, si todo está bien, muestra el resumen.
 * Reemplaza: el <form id="bookingForm"> y las funciones obtenerDatos(), prepararSolicitud(),
 *            mostrarError() y mostrarMensaje() de js/app.js; el arreglo pedidos del ejemplo t2.
 * Recibe (props): destinoInicial (id del destino con el que empieza el formulario, o "").
 */
import { useState } from "react"
import destinos from "../datos/destinos.js"
import { crearTraslado } from "../utilidades/carrito.js"
import { validarFormulario, fechaMinimaHoy } from "../utilidades/validaciones.js"
import CarritoActividades from "./CarritoActividades.jsx"
import ResumenSolicitud from "./ResumenSolicitud.jsx"
import SelectorActividades from "./SelectorActividades.jsx"

// Valores con los que empieza el formulario; personas empieza en "2" como en el sitio original.
const datosIniciales = {
  nombre: "",
  correo: "",
  destinoId: "",
  fecha: "",
  personas: "2",
  mensajeAdicional: "",
  acepto: false,
}

// Un mensaje por campo; "" significa sin error. Mismas claves que devuelve validarFormulario.
const erroresIniciales = {
  nombre: "",
  correo: "",
  destino: "",
  fecha: "",
  personas: "",
  carrito: "",
  acepto: "",
}

// Devuelve true si al menos un campo tiene mensaje de error.
function hayErrores(errores) {
  // Nuevo: Object.values() convierte el objeto en un arreglo con sus valores, y some() pregunta
  // si alguno cumple la condición; así no hay que revisar campo por campo con muchos if.
  return Object.values(errores).some((mensaje) => mensaje !== "")
}

// Agrega "is-invalid" a las clases del campo si tiene mensaje; Bootstrap lo pinta de rojo.
function clasesCampo(clasesBase, mensaje) {
  return mensaje !== "" ? `${clasesBase} is-invalid` : clasesBase
}

function FormularioReserva({ destinoInicial = "" }) {
  // Un solo objeto guarda todos los campos; así no hace falta un useState por cada input.
  // Nuevo: destinoId empieza con el destino de la actividad elegida; con "" el formulario empieza sin destino.
  const [datos, setDatos] = useState({ ...datosIniciales, destinoId: destinoInicial })
  const [errores, setErrores] = useState(erroresIniciales) // Solo cambia al pulsar «Preparar mi solicitud».
  const [exito, setExito] = useState(false) // true muestra la alerta verde.
  const [solicitud, setSolicitud] = useState(null) // null significa que aún no hay resumen.
  // Nuevo: el carrito es un arreglo en estado; empieza vacío porque las actividades adicionales son opcionales.
  const [actividades, setActividades] = useState([])
  const [aviso, setAviso] = useState("") // Aviso breve cuando se vacía el carrito al cambiar de destino.

  // Se calculan en cada dibujo, así el traslado cambia solo cuando cambian el destino o las personas.
  const destinoElegido = destinos.find((destino) => destino.id === datos.destinoId) // undefined si no hay destino.
  const numeroPersonas = Number(datos.personas)
  const traslado = crearTraslado(destinoElegido, numeroPersonas)

  // Una sola función para todos los campos: el atributo name dice qué propiedad de datos cambiar.
  // Aquí no se valida: los mensajes de error solo cambian al enviar.
  function manejarCambio(event) {
    const campo = event.target.name
    // La casilla guarda true/false en checked; los demás campos guardan texto en value.
    const valor = event.target.type === "checkbox" ? event.target.checked : event.target.value

    // Nuevo: ...datos copia todas las propiedades y [campo] reemplaza solo la que cambió.
    // React exige un objeto nuevo para notar el cambio; por eso no se modifica datos directamente.
    setDatos({ ...datos, [campo]: valor })

    // Las actividades pertenecen al destino anterior; si se cambia de destino, ya no corresponden.
    if (campo === "destinoId" && actividades.length > 0) {
      setActividades([])
      // Sin actividades, el error del carrito ya no describe nada de la tabla; por eso se borra.
      setErrores({ ...errores, carrito: "" })
      setAviso("Se quitaron las actividades adicionales porque pertenecían al destino anterior.")
      setTimeout(() => setAviso(""), 3000)
    }
  }

  function agregarActividad(item) {
    // Nuevo: [...actividades, item] crea un arreglo nuevo con lo anterior más el ítem.
    // React solo nota el cambio si recibe otro arreglo; con push modificaría el mismo y no se volvería a dibujar.
    setActividades([...actividades, item])
  }

  function eliminarActividad(idActividad) {
    // Nuevo: .filter() devuelve un arreglo nuevo sin el ítem elegido (reemplaza a splice y removeChild de t2).
    setActividades(actividades.filter((item) => item.id !== idActividad))
  }

  function manejarEnvio(event) {
    // Evita que el navegador recargue la página y se pierda lo escrito.
    event.preventDefault()

    // 1. Obtener los datos: ya están en el estado datos y en el carrito actividades.

    // 2. Validar todos los campos a la vez; cada uno recibe su mensaje o "".
    const nuevosErrores = validarFormulario(datos, actividades)
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) {
      // Se oculta la alerta verde de un envío anterior para no mezclar éxito y error.
      setExito(false)
      return
    }

    // 3. Mostrar el resultado y el mensaje temporal
    // El estado guarda el id del destino; para el resumen se usa el nombre de destinoElegido.
    // Se guarda una copia del traslado y del carrito: el resumen no cambia si luego se edita el formulario.
    setSolicitud({ ...datos, destino: destinoElegido.nombre, traslado: traslado, actividades: actividades })
    setExito(true)
    // A los 3 segundos se oculta la alerta verde, igual que antes; el resumen se queda.
    setTimeout(() => setExito(false), 3000)
  }

  return (
    <>
      {/* Nuevo: en JSX los atributos de varias palabras van en camelCase: noValidate, onSubmit. */}
      {/* noValidate desactiva los avisos del navegador para que se vean nuestros mensajes. */}
      <form id="formReserva" noValidate onSubmit={manejarEnvio}>
        <div className="row g-3">
          <div className="col-md-6">
            {/* Nuevo: htmlFor reemplaza a for porque "for" es palabra reservada en JavaScript. */}
            <label htmlFor="inputNombre" className="form-label fw-semibold">Nombre completo</label>
            {/* Nuevo: input controlado: muestra lo que hay en el estado (value) y lo actualiza al escribir (onChange). */}
            <input
              id="inputNombre"
              name="nombre"
              className={clasesCampo("form-control form-control-lg", errores.nombre)}
              placeholder="Tu nombre"
              value={datos.nombre}
              onChange={manejarCambio}
            />
            {/* El div se escribe en el JSX (no con createElement) y aparece solo si hay mensaje. */}
            {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
          </div>
          <div className="col-md-6">
            <label htmlFor="inputCorreo" className="form-label fw-semibold">Correo electrónico</label>
            <input
              id="inputCorreo"
              name="correo"
              type="email"
              className={clasesCampo("form-control form-control-lg", errores.correo)}
              placeholder="nombre@correo.com"
              value={datos.correo}
              onChange={manejarCambio}
            />
            {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
          </div>
          <div className="col-md-6">
            <label htmlFor="selectDestino" className="form-label fw-semibold">Destino</label>
            <select
              id="selectDestino"
              name="destinoId"
              className={clasesCampo("form-select form-select-lg", errores.destino)}
              value={datos.destinoId}
              onChange={manejarCambio}
            >
              <option value="">Selecciona una opción</option>
              {/* Las opciones salen de destinos.js: si se agrega un destino, aparece aquí sin tocar este archivo. */}
              {destinos.map((destino) => (
                <option key={destino.id} value={destino.id}>
                  {destino.nombre}
                </option>
              ))}
            </select>
            {errores.destino && <div className="invalid-feedback">{errores.destino}</div>}
          </div>
          <div className="col-md-6">
            <label htmlFor="inputFecha" className="form-label fw-semibold">Fecha preferida</label>
            {/* min bloquea los días pasados en el calendario; reemplaza a ponerFechaMinima(). */}
            <input
              id="inputFecha"
              name="fecha"
              type="date"
              className={clasesCampo("form-control form-control-lg", errores.fecha)}
              min={fechaMinimaHoy()}
              value={datos.fecha}
              onChange={manejarCambio}
            />
            {errores.fecha && <div className="invalid-feedback">{errores.fecha}</div>}
          </div>
          <div className="col-md-6">
            <label htmlFor="inputPersonas" className="form-label fw-semibold">Número de personas</label>
            <input
              id="inputPersonas"
              name="personas"
              type="number"
              className={clasesCampo("form-control form-control-lg", errores.personas)}
              value={datos.personas}
              onChange={manejarCambio}
            />
            {errores.personas && <div className="invalid-feedback">{errores.personas}</div>}
          </div>
          <div className="col-12 mt-4">
            {/* Nuevo: al cambiar la key, React crea el selector desde cero; así se borra la actividad del destino anterior. */}
            <SelectorActividades
              key={datos.destinoId}
              destinoId={datos.destinoId}
              personas={numeroPersonas}
              actividades={actividades}
              agregarActividad={agregarActividad}
            />
          </div>
          <div className="col-12">
            {aviso !== "" && <p className="alert alert-info py-2 mb-2" role="status">{aviso}</p>}
            <CarritoActividades
              traslado={traslado}
              actividades={actividades}
              personas={numeroPersonas}
              eliminarActividad={eliminarActividad}
              error={errores.carrito}
              editable={true}
            />
          </div>
          <div className="col-12">
            <label htmlFor="textareaMensaje" className="form-label fw-semibold">Mensaje adicional</label>
            {/* Nuevo: en React el textarea usa value en vez de escribir el texto entre sus etiquetas. */}
            <textarea
              id="textareaMensaje"
              name="mensajeAdicional"
              rows="3"
              className="form-control"
              placeholder="Cuéntanos algún detalle (opcional)"
              value={datos.mensajeAdicional}
              onChange={manejarCambio}
            ></textarea>
          </div>
          <div className="col-12 form-check ms-2">
            {/* Nuevo: en la casilla, el estado se conecta con checked en lugar de value. */}
            <input
              className={clasesCampo("form-check-input", errores.acepto)}
              type="checkbox"
              id="checkboxAcepto"
              name="acepto"
              checked={datos.acepto}
              onChange={manejarCambio}
            />
            <label className="form-check-label" htmlFor="checkboxAcepto">
              Confirmo que los datos ingresados son correctos.
            </label>
            {errores.acepto && <div className="invalid-feedback">{errores.acepto}</div>}
          </div>
          {/* Alerta general corta sobre el botón; los detalles están junto a cada campo. */}
          {hayErrores(errores) && (
            <div className="col-12">
              <p className="alert alert-danger mb-0" role="alert">
                <i className="bi bi-exclamation-circle-fill me-2"></i>Revisa los campos marcados en rojo
              </p>
            </div>
          )}
          <div className="col-12">
            <button className="btn btn-warning btn-lg fw-bold w-100" type="submit">
              <i className="bi bi-send me-2"></i>Preparar mi solicitud
            </button>
          </div>
        </div>
      </form>

      {/* Nuevo: renderizado condicional: cada bloque aparece solo cuando su estado lo indica. */}
      {exito && <p className="alert alert-success mt-3 mb-0" role="status">¡Se registró correctamente!</p>}
      {solicitud !== null && <ResumenSolicitud solicitud={solicitud} />}
    </>
  )
}

export default FormularioReserva
