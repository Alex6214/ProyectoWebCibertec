/*
 * ActividadesAdicionales
 * Qué hace: guarda el destino elegido en el filtro y muestra solo las actividades adicionales de ese destino.
 * Reemplaza: el contenido de paginas/experiencias.html (sitio original) y la función activarFiltros().
 * Recibe (props): destinoInicial (id del destino con el que empieza el filtro, o "todos"),
 *                 reservar (función de App que abre Reserva tu viaje con el destino de la actividad),
 *                 verDestino (función de App que abre Destinos en la tarjeta del destino elegido).
 */
import { useState } from "react"
import actividadesAdicionales from "../datos/actividadesAdicionales.js"
import destinos from "../datos/destinos.js"
import EncabezadoPagina from "../componentes/EncabezadoPagina.jsx"
import FiltroDestinos from "../componentes/FiltroDestinos.jsx"
import TarjetaActividad from "../componentes/TarjetaActividad.jsx"

function ActividadesAdicionales({ destinoInicial, reservar, verDestino }) {
  // "todos" muestra todas las tarjetas, igual que el botón «Todas» de la página original.
  // Nuevo: un prop puede ser el valor inicial de un estado; useState lo usa solo al crear la vista.
  // Después el filtro cambia con sus botones sin importar el prop (la ficha lo trae ya puesto en su destino).
  const [destinoFiltro, setDestinoFiltro] = useState(destinoInicial)

  // Se compara el destinoId de cada actividad con el destino elegido; las que no coinciden no se dibujan.
  const actividadesVisibles = actividadesAdicionales.filter(
    (actividad) => destinoFiltro === "todos" || actividad.destinoId === destinoFiltro,
  )

  // Cuántas tarjetas se ven con el filtro actual; se usa para el texto «N actividades».
  const cantidad = actividadesVisibles.length

  // Devuelve el destino al que pertenece una actividad, para mostrar su nombre y color en la tarjeta.
  function buscarDestino(destinoId) {
    // Nuevo: .find() devuelve el primer elemento que cumple la condición (aquí, el destino con ese id).
    return destinos.find((destino) => destino.id === destinoId)
  }

  return (
    <main>
      <EncabezadoPagina
        etiqueta="ACTIVIDADES ADICIONALES"
        titulo="Elige tu forma"
        tituloResaltado="de vivir Lima."
        descripcion="Planes para quienes buscan naturaleza, emoción y momentos diferentes."
      />
      <section className="container py-5">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
          <div>
            <h2 className="h2 fw-bold mb-1">Encuentra tu actividad</h2>
            <p className="text-secondary mb-0">Filtra las actividades por destino.</p>
          </div>
          {/* Nuevo: se pasa setDestinoFiltro como prop para que el filtro pueda cambiar el estado de esta vista. */}
          <FiltroDestinos destinoActual={destinoFiltro} cambiarDestino={setDestinoFiltro} />
        </div>
        {/* Nuevo: el conteo cambia entre singular y plural con un ternario. */}
        <p className="small text-secondary mb-4">
          {cantidad === 1 ? "1 actividad" : `${cantidad} actividades`}
        </p>
        <div className="row g-4">
          {/* El id sirve de key porque no se repite entre actividades. */}
          {actividadesVisibles.map((actividad) => (
            <div className="col-md-6 col-lg-4" key={actividad.id}>
              {/* reservar y verDestino solo pasan por esta vista: los usa cada botón de la tarjeta. */}
              <TarjetaActividad
                actividad={actividad}
                destino={buscarDestino(actividad.destinoId)}
                reservar={reservar}
                verDestino={verDestino}
              />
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

export default ActividadesAdicionales
