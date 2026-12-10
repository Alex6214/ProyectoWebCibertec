/*
 * FormularioReserva
 * Qué hace: guarda lo que se escribe en el formulario y el carrito de actividades, lo valida al enviar
 *           y muestra el error o el resumen.
 * Reemplaza: el <form id="bookingForm"> y las funciones obtenerDatos(), prepararSolicitud(),
 *            mostrarError() y mostrarMensaje() de js/app.js; el arreglo pedidos del ejemplo t2.
 * Recibe (props): ninguna.
 */
import { useState } from "react"
import destinos from "../datos/destinos.js"
import { crearTraslado } from "../utilidades/carrito.js"
import { validarDatos, validarFecha, validarCarrito, fechaMinimaHoy } from "../utilidades/validaciones.js"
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

function FormularioReserva() {
  // Un solo objeto guarda todos los campos; así no hace falta un useState por cada input.
  const [datos, setDatos] = useState(datosIniciales)
  const [error, setError] = useState("") // "" significa que no hay error que mostrar.
  const [exito, setExito] = useState(false) // true muestra la alerta verde.
  const [solicitud, setSolicitud] = useState(null) // null significa que aún no hay resumen.
  // Nuevo: el carrito es un arreglo en estado; empieza vacío porque las actividades adicionales son opcionales.
  const [actividades, setActividades] = useState([])
  const [aviso, setAviso] = useState("") // Aviso breve cuando se vacía el carrito al cambiar de destino.
  const [errorCarrito, setErrorCarrito] = useState("") // Mensaje de validarCarrito al enviar; "" sin error.

  // Se calculan en cada dibujo, así el traslado cambia solo cuando cambian el destino o las personas.
  const destinoElegido = destinos.find((destino) => destino.id === datos.destinoId) // undefined si no hay destino.
  const numeroPersonas = Number(datos.personas)
  const traslado = crearTraslado(destinoElegido, numeroPersonas)

  // Una sola función para todos los campos: el atributo name dice qué propiedad de datos cambiar.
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
      setErrorCarrito("")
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

    // 1. Obtener los datos: ya están en el estado datos (antes obtenerDatos() los leía del DOM).

    // 2. Validar los datos
    const validacion = validarDatos(datos)
    // El carrito se revisa siempre, así la tabla se marca o se desmarca en cada envío.
    const mensajeCarrito = validarCarrito(actividades, numeroPersonas)
    setErrorCarrito(mensajeCarrito)

    if (validacion === "vacio") {
      mostrarError("Complete todos los campos")
      return
    }

    if (validacion === "nombre") {
      mostrarError("El nombre debe tener al menos 3 letras")
      return
    }

    if (validacion === "correo") {
      mostrarError("Ingresa un correo válido")
      return
    }

    if (validacion === "personas") {
      mostrarError("Las personas deben estar entre 1 y 15")
      return
    }

    // 2.1 Validar fecha
    if (!validarFecha(datos.fecha)) {
      mostrarError("La fecha no puede ser anterior a hoy")
      return
    }

    // 2.2 Validar que ninguna actividad tenga más personas que el grupo
    if (mensajeCarrito !== "") {
      mostrarError(mensajeCarrito)
      return
    }

    // 2.3 Validar casilla de confirmación
    if (!datos.acepto) {
      mostrarError("Debes confirmar que los datos son correctos")
      return
    }

    // 3. Mostrar el resultado y el mensaje temporal
    // El estado guarda el id del destino; para el resumen se usa el nombre de destinoElegido.
    setError("")
    setSolicitud({ ...datos, destino: destinoElegido.nombre })
    setExito(true)
    // A los 3 segundos se oculta la alerta verde, igual que antes; el resumen se queda.
    setTimeout(() => setExito(false), 3000)
  }

  function mostrarError(texto) {
    setError(texto)
    // Antes el error reemplazaba al mensaje verde en el mismo <div>; aquí se oculta el verde.
    setExito(false)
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
              className="form-control form-control-lg"
              placeholder="Tu nombre"
              value={datos.nombre}
              onChange={manejarCambio}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="inputCorreo" className="form-label fw-semibold">Correo electrónico</label>
            <input
              id="inputCorreo"
              name="correo"
              type="email"
              className="form-control form-control-lg"
              placeholder="nombre@correo.com"
              value={datos.correo}
              onChange={manejarCambio}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="selectDestino" className="form-label fw-semibold">Destino</label>
            <select
              id="selectDestino"
              name="destinoId"
              className="form-select form-select-lg"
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
          </div>
          <div className="col-md-6">
            <label htmlFor="inputFecha" className="form-label fw-semibold">Fecha preferida</label>
            {/* min bloquea los días pasados en el calendario; reemplaza a ponerFechaMinima(). */}
            <input
              id="inputFecha"
              name="fecha"
              type="date"
              className="form-control form-control-lg"
              min={fechaMinimaHoy()}
              value={datos.fecha}
              onChange={manejarCambio}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="inputPersonas" className="form-label fw-semibold">Número de personas</label>
            <input
              id="inputPersonas"
              name="personas"
              type="number"
              className="form-control form-control-lg"
              value={datos.personas}
              onChange={manejarCambio}
            />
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
              error={errorCarrito}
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
              className="form-check-input"
              type="checkbox"
              id="checkboxAcepto"
              name="acepto"
              checked={datos.acepto}
              onChange={manejarCambio}
            />
            <label className="form-check-label" htmlFor="checkboxAcepto">
              Confirmo que los datos ingresados son correctos.
            </label>
          </div>
          <div className="col-12">
            <button className="btn btn-warning btn-lg fw-bold w-100" type="submit">
              <i className="bi bi-send me-2"></i>Preparar mi solicitud
            </button>
          </div>
        </div>
      </form>

      {/* Nuevo: renderizado condicional: cada bloque aparece solo cuando su estado lo indica. */}
      {error !== "" && <p className="alert alert-danger mt-3 mb-0" role="alert">{error}</p>}
      {exito && <p className="alert alert-success mt-3 mb-0" role="status">¡Se registró correctamente!</p>}
      {solicitud !== null && <ResumenSolicitud solicitud={solicitud} />}
    </>
  )
}

export default FormularioReserva
