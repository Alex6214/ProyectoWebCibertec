/*
 * SelectorActividades
 * Qué hace: muestra la sección «Seleccionar actividades adicionales» con la lista de actividades
 *           del destino elegido y el campo Cantidad.
 * Reemplaza: la lista de bebidas y el campo de cantidad del ejemplo t2 (allí se llenaban con createElement).
 * Recibe (props): destinoId (id del destino elegido o ""), personas (número de personas del formulario).
 *
 * En la Fase 5 se agrega el botón «Agregar» que envía la actividad al carrito.
 */
import { useState } from "react"
import actividadesAdicionales from "../datos/actividadesAdicionales.js"
import { formatearSoles } from "../utilidades/carrito.js"

function SelectorActividades({ destinoId, personas }) {
  // La actividad y la cantidad solo importan aquí hasta pulsar «Agregar»; por eso el estado vive en este componente.
  const [actividadId, setActividadId] = useState("")
  const [cantidad, setCantidad] = useState("1")

  // Solo las actividades del destino elegido: es el mismo campo destinoId que usa el filtro de tarjetas.
  const actividadesDelDestino = actividadesAdicionales.filter((actividad) => actividad.destinoId === destinoId)
  const sinDestino = destinoId === ""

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
            className="form-select form-select-lg"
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
        </div>
        <div className="col-md-6">
          <label htmlFor="inputCantidadActividad" className="form-label fw-semibold">Cantidad de personas</label>
          {/* max avisa al navegador el tope: la cantidad no puede superar el número de personas del grupo. */}
          <input
            id="inputCantidadActividad"
            type="number"
            min="1"
            max={personas}
            className="form-control form-control-lg"
            value={cantidad}
            onChange={(event) => setCantidad(event.target.value)}
            disabled={sinDestino}
          />
        </div>
      </div>
    </fieldset>
  )
}

export default SelectorActividades
