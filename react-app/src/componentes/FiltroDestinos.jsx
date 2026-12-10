/*
 * FiltroDestinos
 * Qué hace: muestra el botón «Todos» y un botón por destino, y marca como activo el elegido.
 * Reemplaza: los botones con data-filter (por categoría) y la parte de activarFiltros() que movía la clase "active".
 * Recibe (props): destinoActual ("todos" o el id de un destino), cambiarDestino.
 */
import destinos from "../datos/destinos.js"

function FiltroDestinos({ destinoActual, cambiarDestino }) {
  return (
    <div className="btn-group flex-wrap" role="group" aria-label="Filtrar actividades adicionales por destino">
      <button
        type="button"
        className={`btn btn-outline-dark ${destinoActual === "todos" ? "active" : ""}`}
        onClick={() => cambiarDestino("todos")}
      >
        Todos
      </button>
      {/* Los botones salen de destinos.js: si se agrega un destino, su botón aparece sin tocar este archivo. */}
      {destinos.map((destino) => (
        <button
          key={destino.id}
          type="button"
          // Antes classList.toggle("active") buscaba el botón; ahora la clase sale de comparar con el estado.
          className={`btn btn-outline-dark ${destinoActual === destino.id ? "active" : ""}`}
          // Nuevo: el botón no filtra por su cuenta: avisa a ActividadesAdicionales, que es quien guarda el estado.
          onClick={() => cambiarDestino(destino.id)}
        >
          {destino.nombre}
        </button>
      ))}
    </div>
  )
}

export default FiltroDestinos
