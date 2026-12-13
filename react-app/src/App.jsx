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
  // Destino que llega al formulario de Reserva desde el botón «Reservar» de una actividad; "" = sin destino.
  const [destinoReserva, setDestinoReserva] = useState("")

  function cambiarVista(nombre) {
    setVista(nombre)
    // Se limpia para que, al volver a Destinos desde el menú, no baje a una tarjeta elegida antes.
    setDestinoElegido("")
    // Desde el menú, Actividades adicionales siempre se abre con todas las actividades.
    setFiltroActividades("todos")
    // Desde la barra o el pie, Reserva empieza sin destino elegido.
    setDestinoReserva("")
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

  // La usa el botón «Reservar» de cada tarjeta: abre el formulario con el destino de la actividad ya elegido.
  function reservarActividad(idDestino) {
    setDestinoReserva(idDestino)
    setVista("reservar")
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
        <ActividadesAdicionales destinoInicial={filtroActividades} reservar={reservarActividad} verDestino={verDestino} />
      )}
      {/* Nuevo: destinoInicial llega al formulario como valor de partida; luego el usuario puede cambiarlo. */}
      {vista === "reservar" && <Reservar destinoInicial={destinoReserva} />}

      <PiePagina cambiarVista={cambiarVista} />
    </>
  )
}

export default App
