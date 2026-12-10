/*
 * Experiencias
 * Qué hace: guarda la categoría elegida y muestra solo las experiencias de esa categoría.
 * Reemplaza: el contenido de paginas/experiencias.html y la función activarFiltros().
 * Recibe (props): ninguna.
 */
import { useState } from "react"
import experiencias from "../datos/experiencias.js"
import EncabezadoPagina from "../componentes/EncabezadoPagina.jsx"
import FiltroCategorias from "../componentes/FiltroCategorias.jsx"
import TarjetaExperiencia from "../componentes/TarjetaExperiencia.jsx"

function Experiencias() {
  // Empieza en "todas" porque así abría la página original (botón «Todas» activo).
  const [categoria, setCategoria] = useState("todas")

  // Antes se ocultaban tarjetas con la clase d-none; ahora las que no coinciden simplemente no se dibujan.
  const experienciasVisibles = experiencias.filter(
    (experiencia) => categoria === "todas" || experiencia.categoria === categoria,
  )

  return (
    <main>
      <EncabezadoPagina
        etiqueta="EXPERIENCIAS"
        titulo="Elige tu forma"
        tituloResaltado="de vivir Lima."
        descripcion="Planes para quienes buscan naturaleza, emoción y momentos diferentes."
      />
      <section className="container py-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <h2 className="h2 fw-bold mb-1">Encuentra tu experiencia</h2>
            <p className="text-secondary mb-0">Filtra las actividades por categoría.</p>
          </div>
          {/* Nuevo: se pasa setCategoria como prop para que el filtro pueda cambiar el estado de esta vista. */}
          <FiltroCategorias categoriaActual={categoria} cambiarCategoria={setCategoria} />
        </div>
        <div className="row g-4">
          {/* El nombre sirve de key porque no se repite entre experiencias. */}
          {experienciasVisibles.map((experiencia) => (
            <div className="col-md-6 col-lg-4" key={experiencia.nombre}>
              <TarjetaExperiencia experiencia={experiencia} />
            </div>
          ))}
        </div>
        <p className="small text-secondary mt-4">
          Precios y actividades referenciales para el proyecto académico; no constituyen una oferta comercial vigente.
        </p>
      </section>
    </main>
  )
}

export default Experiencias
