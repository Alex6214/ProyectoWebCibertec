/*
 * FiltroDestinos
 * Qué hace: muestra un <select> con la etiqueta «Destino», la opción «Todos los destinos» y una opción por destino.
 * Reemplaza: el grupo de botones por destino; un <select> ocupa menos espacio y se lee mejor en celular.
 * Recibe (props): destinoActual ("todos" o el id de un destino), cambiarDestino.
 */
import destinos from "../datos/destinos.js"

function FiltroDestinos({ destinoActual, cambiarDestino }) {
  return (
    // Nuevo: el <select> es un campo controlado: su value sale del estado y onChange lo cambia.
    <div className="d-flex flex-column gap-1">
      <label htmlFor="selectDestino" className="form-label fw-semibold mb-0">
        Destino
      </label>
      <select
        id="selectDestino"
        className="form-select"
        value={destinoActual}
        onChange={(event) => cambiarDestino(event.target.value)}
      >
        <option value="todos">Todos los destinos</option>
        {/* Las opciones salen de destinos.js: si se agrega un destino, aparece aquí sin tocar este archivo. */}
        {destinos.map((destino) => (
          <option key={destino.id} value={destino.id}>
            {destino.nombre}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FiltroDestinos
