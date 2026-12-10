/*
 * FiltroCategorias
 * Qué hace: muestra los 4 botones de filtro y marca como activo el de la categoría elegida.
 * Reemplaza: los botones con data-filter y la parte de activarFiltros() que movía la clase "active".
 * Recibe (props): categoriaActual, cambiarCategoria.
 */

// "todas" reemplaza a data-filter="all" del sitio original.
const categorias = [
  { valor: "todas", texto: "Todas" },
  { valor: "naturaleza", texto: "Naturaleza" },
  { valor: "agua", texto: "Agua" },
  { valor: "aventura", texto: "Aventura" },
]

function FiltroCategorias({ categoriaActual, cambiarCategoria }) {
  return (
    <div className="btn-group flex-wrap" role="group" aria-label="Filtrar actividades adicionales">
      {categorias.map((categoria) => (
        <button
          key={categoria.valor}
          type="button"
          // Antes classList.toggle("active") buscaba el botón; ahora la clase sale de comparar con el estado.
          className={`btn btn-outline-dark ${categoriaActual === categoria.valor ? "active" : ""}`}
          // Nuevo: el botón no filtra por su cuenta: avisa a ActividadesAdicionales, que es quien guarda el estado.
          onClick={() => cambiarCategoria(categoria.valor)}
        >
          {categoria.texto}
        </button>
      ))}
    </div>
  )
}

export default FiltroCategorias
