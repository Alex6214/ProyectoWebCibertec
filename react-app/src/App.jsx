/*
 * App
 * Qué hace: guarda qué vista está activa y decide cuál mostrar entre la barra y el pie.
 * Reemplaza: las 4 páginas HTML separadas; ahora todo vive en una sola página sin recargar.
 * Recibe (props): ninguna.
 */
import { useState } from "react"
import BarraNavegacion from "./componentes/BarraNavegacion.jsx"
import PiePagina from "./componentes/PiePagina.jsx"

function App() {
  // Nuevo: useState devuelve el valor actual (vista) y la función para cambiarlo (setVista).
  // Empieza en "inicio" porque es la página que antes abría index.html.
  const [vista, setVista] = useState("inicio")

  function cambiarVista(nombre) {
    setVista(nombre)
    // Al cambiar de vista la página no se recarga, así que el navegador se quedaría a mitad de scroll.
    window.scrollTo(0, 0)
  }

  return (
    <>
      {/* Nuevo: <> </> (fragmento) agrupa varios elementos sin agregar un <div> extra a la página. */}
      {/* Nuevo: cambiarVista se pasa como prop para que la barra pueda cambiar el estado de App. */}
      <BarraNavegacion vistaActual={vista} cambiarVista={cambiarVista} />

      {/* Temporal: en las Fases 3, 4 y 5 este bloque se reemplaza por las vistas reales. */}
      <main className="container py-5">
        <h1 className="h3 fw-bold">Vista actual: {vista}</h1>
        <p className="text-secondary">El contenido de esta vista se agregará en las siguientes fases.</p>
      </main>

      <PiePagina cambiarVista={cambiarVista} />
    </>
  )
}

export default App
