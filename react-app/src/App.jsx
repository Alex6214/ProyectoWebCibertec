/*
 * App
 * Qué hace: por ahora solo muestra un texto de prueba para comprobar que Bootstrap carga.
 * Reemplaza: en la Fase 2 guardará la vista activa y decidirá qué vista mostrar.
 * Recibe (props): ninguna.
 */
function App() {
  return (
    <main className="container py-5">
      {/* Nuevo: className reemplaza a class porque "class" es palabra reservada en JavaScript. */}
      <h1 className="fw-bold">
        Adrena<span className="text-warning">Lima</span> <i className="bi bi-compass"></i>
      </h1>
      <p className="text-secondary">Fase 1 lista: Bootstrap y Bootstrap Icons cargados.</p>
    </main>
  )
}

export default App
