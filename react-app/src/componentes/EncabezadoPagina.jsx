/*
 * EncabezadoPagina
 * Qué hace: muestra la franja oscura con etiqueta, título de dos líneas y descripción.
 * Reemplaza: el <header> escrito a mano en destinos.html, experiencias.html y reservas.html (sitio original).
 * Recibe (props): etiqueta, titulo, tituloResaltado, descripcion.
 */
function EncabezadoPagina({ etiqueta, titulo, tituloResaltado, descripcion }) {
  return (
    // Nuevo: adrena-portada pone el degradado verde de estilos.css; la línea amarilla es border-warning.
    <header className="adrena-portada text-white py-5 border-bottom border-4 border-warning">
      <div className="container py-3">
        <span className="badge text-bg-warning text-dark mb-3">{etiqueta}</span>
        <h1 className="display-4 fw-bold">
          {titulo}
          {/* Nuevo: en JSX las etiquetas vacías se cierran con barra: <br />. */}
          <br />
          <span className="text-warning">{tituloResaltado}</span>
        </h1>
        {/* Nuevo: maxWidth va en camelCase porque style es un objeto de JavaScript. */}
        <p className="lead text-white-50 mb-0" style={{ maxWidth: "650px" }}>
          {descripcion}
        </p>
      </div>
    </header>
  )
}

export default EncabezadoPagina
