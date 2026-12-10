/*
 * Destinos
 * Qué hace: muestra los 4 destinos completos, baja hasta el elegido si se llegó desde «Descubrir» o
 *           «Ver destino», y abre la ficha «Ver itinerario» del destino que se pulse.
 * Reemplaza: el contenido de paginas/destinos.html y los enlaces destinos.html#costa, #lomas, #lunahuana.
 * Recibe (props): destinoElegido (id del destino o "" si se entró desde el menú),
 *                 verActividades (función de App que se pasa a la ficha para abrir Actividades adicionales filtradas).
 */
import { useEffect, useState } from "react"
import destinos from "../datos/destinos.js"
import EncabezadoPagina from "../componentes/EncabezadoPagina.jsx"
import TarjetaDestino from "../componentes/TarjetaDestino.jsx"
import FichaDestino from "../componentes/FichaDestino.jsx"

function Destinos({ destinoElegido, verActividades }) {
  // Id del destino cuya ficha está abierta; "" significa que no hay ninguna ficha abierta.
  // Reemplaza a bootstrap.bundle.js, igual que menuAbierto en la barra.
  const [fichaAbierta, setFichaAbierta] = useState("")

  // undefined si no hay ficha abierta; por eso FichaDestino se dibuja solo cuando hay un destino.
  const destinoFicha = destinos.find((destino) => destino.id === fichaAbierta)

  // Nuevo: useEffect ejecuta código después de que React dibuja la vista.
  // Es necesario aquí: la tarjeta no existe en la página hasta que la vista se dibuja, y recién ahí se puede bajar hasta ella.
  useEffect(() => {
    if (destinoElegido !== "") {
      document.getElementById(destinoElegido).scrollIntoView()
    }
  }, [destinoElegido]) // El arreglo indica que solo se repite si cambia destinoElegido.

  return (
    <main>
      {/* Nuevo: los props de texto se pasan como atributos HTML. */}
      <EncabezadoPagina
        etiqueta="DESTINOS PARA EXPLORAR"
        titulo="Lima tiene mucho"
        tituloResaltado="por descubrir."
        descripcion="Una selección de lugares turísticos de Lima Metropolitana y sus alrededores."
      />
      <section className="container py-5">
        <div className="row g-4">
          {destinos.map((destino) => (
            // scrollMarginTop deja espacio para la barra fija; sin él, la barra taparía el inicio de la tarjeta.
            <div className="col-lg-6" id={destino.id} key={destino.id} style={{ scrollMarginTop: "90px" }}>
              <TarjetaDestino destino={destino} resumida={false} alVerItinerario={setFichaAbierta} />
            </div>
          ))}
        </div>
        <aside className="alert alert-info mt-4 mb-0">
          <i className="bi bi-info-circle me-2"></i>
          Las fotografías son ilustrativas. Verifica accesos, temporadas y condiciones de visita antes de viajar.
        </aside>
      </section>
      {destinoFicha && (
        <FichaDestino destino={destinoFicha} cerrar={() => setFichaAbierta("")} verActividades={verActividades} />
      )}
    </main>
  )
}

export default Destinos
