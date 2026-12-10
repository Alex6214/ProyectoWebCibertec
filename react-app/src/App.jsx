/*
 * App
 * Qué hace: guarda qué vista está activa y decide cuál mostrar entre la barra y el pie.
 * Reemplaza: las 4 páginas HTML separadas; ahora todo vive en una sola página sin recargar.
 * Recibe (props): ninguna.
 */
import { useState } from "react"
import BarraNavegacion from "./componentes/BarraNavegacion.jsx"
import PiePagina from "./componentes/PiePagina.jsx"
import Inicio from "./vistas/Inicio.jsx"
import Destinos from "./vistas/Destinos.jsx"
import ActividadesAdicionales from "./vistas/ActividadesAdicionales.jsx"
import Reservar from "./vistas/Reservar.jsx"

function App() {
  // Nuevo: useState devuelve el valor actual (vista) y la función para cambiarlo (setVista).
  // Empieza en "inicio" porque es la página que antes abría index.html.
  const [vista, setVista] = useState("inicio")
  // Guarda el id del destino elegido con «Descubrir»; "" significa que no hay que bajar a ninguna tarjeta.
  const [destinoElegido, setDestinoElegido] = useState("")
  // Destino con el que se abre el filtro de Actividades adicionales; "todos" muestra todas las actividades.
  const [filtroActividades, setFiltroActividades] = useState("todos")

  function cambiarVista(nombre) {
    setVista(nombre)
    // Se limpia para que, al volver a Destinos desde el menú, no baje a una tarjeta elegida antes.
    setDestinoElegido("")
    // Desde el menú, Actividades adicionales siempre se abre con todas las actividades.
    setFiltroActividades("todos")
    // Al cambiar de vista la página no se recarga, así que el navegador se quedaría a mitad de scroll.
    window.scrollTo(0, 0)
  }

  function verDestino(idDestino) {
    setDestinoElegido(idDestino)
    // No se sube al inicio: la vista Destinos se encarga de bajar hasta la tarjeta elegida.
    setVista("destinos")
  }

  // La usa «Ver actividades adicionales» de la ficha: abre la vista con el filtro puesto en ese destino.
  function verActividades(idDestino) {
    setFiltroActividades(idDestino)
    setDestinoElegido("")
    setVista("actividadesAdicionales")
    window.scrollTo(0, 0)
  }

  return (
    <>
      {/* Nuevo: <> </> (fragmento) agrupa varios elementos sin agregar un <div> extra a la página. */}
      {/* Nuevo: cambiarVista se pasa como prop para que la barra pueda cambiar el estado de App. */}
      <BarraNavegacion vistaActual={vista} cambiarVista={cambiarVista} />

      {/* Nuevo: con && se dibuja la vista solo si la condición es verdadera (renderizado condicional). */}
      {vista === "inicio" && <Inicio cambiarVista={cambiarVista} verDestino={verDestino} />}
      {vista === "destinos" && <Destinos destinoElegido={destinoElegido} verActividades={verActividades} />}
      {/* Se reutiliza verDestino: «Ver destino» de cada actividad hace lo mismo que «Descubrir» en Inicio. */}
      {vista === "actividadesAdicionales" && (
        <ActividadesAdicionales destinoInicial={filtroActividades} verDestino={verDestino} />
      )}
      {vista === "reservar" && <Reservar />}

      <PiePagina cambiarVista={cambiarVista} />
    </>
  )
}

export default App
