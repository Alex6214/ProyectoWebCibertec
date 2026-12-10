/*
 * SelectorActividades
 * Qué hace: muestra la sección «Seleccionar actividades adicionales»: la lista de actividades del
 *           destino elegido, el campo Cantidad y el botón «Agregar», que revisa los datos antes de agregar.
 * Reemplaza: el formulario de bebidas del ejemplo t2 (cargarBebidas, obtenerDatos, validarDatos y agregarPedido).
 * Recibe (props): destinoId (id del destino elegido o ""), personas (número del grupo),
 *                 actividades (arreglo del carrito), agregarActividad (función que suma un ítem al carrito).
 */
import { useState } from "react"
import actividadesAdicionales from "../datos/actividadesAdicionales.js"
import { formatearSoles } from "../utilidades/carrito.js"
import { validarActividad, validarCantidad } from "../utilidades/validaciones.js"

function SelectorActividades({ destinoId, personas, actividades, agregarActividad }) {
  // La actividad y la cantidad solo importan aquí hasta pulsar «Agregar»; por eso el estado vive en este componente.
  const [actividadId, setActividadId] = useState("")
  const [cantidad, setCantidad] = useState("1")
  // Un mensaje por campo; "" significa sin error. Solo cambia al pulsar «Agregar», no mientras se escribe.
  const [errores, setErrores] = useState({ actividad: "", cantidad: "" })

  // Solo las actividades del destino elegido: es el mismo campo destinoId que usa el filtro de tarjetas.
  const actividadesDelDestino = actividadesAdicionales.filter((actividad) => actividad.destinoId === destinoId)
  const sinDestino = destinoId === ""

  function manejarAgregar() {
    // 1. Obtener los datos: actividadId y cantidad ya están en el estado.
    // 2. Validar
    const nuevosErrores = {
      actividad: validarActividad(actividadId, actividades),
      cantidad: validarCantidad(cantidad, personas),
    }
    setErrores(nuevosErrores)
    if (nuevosErrores.actividad !== "" || nuevosErrores.cantidad !== "") {
      return
    }

    // 3. Mostrar: se arma el ítem con los datos de la actividad y se envía al carrito del formulario.
    const actividad = actividadesAdicionales.find((item) => item.id === actividadId)
    agregarActividad({ id: actividad.id, nombre: actividad.nombre, precio: actividad.precio, cantidad: Number(cantidad) })
    // Se limpian los campos para elegir otra actividad.
    setActividadId("")
    setCantidad("1")
  }

  return (
    // fieldset agrupa campos relacionados dentro del formulario; legend es su título.
    <fieldset>
      <legend className="h5 fw-bold mb-3">Seleccionar actividades adicionales</legend>
      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="selectActividad" className="form-label fw-semibold">Actividad</label>
          {/* Nuevo: disabled={true} desactiva la lista; así no se elige una actividad antes que el destino. */}
          <select
            id="selectActividad"
            className={`form-select form-select-lg ${errores.actividad !== "" ? "is-invalid" : ""}`}
            value={actividadId}
            onChange={(event) => setActividadId(event.target.value)}
            disabled={sinDestino}
          >
            <option value="">{sinDestino ? "Primero elige un destino" : "Selecciona una actividad"}</option>
            {actividadesDelDestino.map((actividad) => (
              <option key={actividad.id} value={actividad.id}>
                {actividad.nombre} - {formatearSoles(actividad.precio)}
              </option>
            ))}
          </select>
          {/* invalid-feedback solo se ve debajo de un campo con is-invalid; el mensaje aparece solo si existe. */}
          {errores.actividad && <div className="invalid-feedback">{errores.actividad}</div>}
        </div>
        <div className="col-md-6">
          <label htmlFor="inputCantidadActividad" className="form-label fw-semibold">Cantidad de personas</label>
          {/* max avisa al navegador el tope: la cantidad no puede superar el número de personas del grupo. */}
          <input
            id="inputCantidadActividad"
            type="number"
            min="1"
            max={personas}
            className={`form-control form-control-lg ${errores.cantidad !== "" ? "is-invalid" : ""}`}
            value={cantidad}
            onChange={(event) => setCantidad(event.target.value)}
            disabled={sinDestino}
          />
          {errores.cantidad && <div className="invalid-feedback">{errores.cantidad}</div>}
        </div>
        <div className="col-12 text-center">
          {/* type="button": dentro del formulario, un botón sin type enviaría toda la solicitud. */}
          <button
            type="button"
            id="buttonAgregarActividad"
            className="btn btn-dark px-5"
            onClick={manejarAgregar}
            disabled={sinDestino}
          >
            <i className="bi bi-plus-lg me-1"></i>Agregar
          </button>
        </div>
      </div>
    </fieldset>
  )
}

export default SelectorActividades
