/*
 * CarruselFotos
 * Qué hace: muestra una foto a la vez con flechas para pasar a la anterior o a la siguiente.
 * Reemplaza: no existía en el sitio original; usa las clases del carrusel de Bootstrap, pero sin bootstrap.bundle.js.
 * Recibe (props): fotos (arreglo de { imagen, alt }).
 */
import { useState } from "react"

function CarruselFotos({ fotos }) {
  // Posición de la foto visible en el arreglo: 0 es la primera.
  const [indice, setIndice] = useState(0)

  function verAnterior() {
    // En la primera foto, la flecha izquierda salta a la última.
    setIndice(indice === 0 ? fotos.length - 1 : indice - 1)
  }

  function verSiguiente() {
    // Nuevo: % (resto de la división) vuelve a 0 al pasar la última foto: con 6 fotos, (5 + 1) % 6 = 0.
    setIndice((indice + 1) % fotos.length)
  }

  return (
    <>
      {/* El contador va fuera de .carousel: las flechas ocupan todo su alto y lo taparían. */}
      <section className="carousel" aria-label="Fotos del destino">
        <div className="carousel-inner rounded">
          {/* Se dibujan todas las fotos, pero Bootstrap solo muestra la que tiene la clase active. */}
          {fotos.map((foto, posicion) => (
            // La ruta de la imagen sirve de key porque no se repite.
            <div className={`carousel-item ${posicion === indice ? "active" : ""}`} key={foto.imagen}>
              {/* Altura fija para que la ficha no salte de tamaño entre fotos horizontales y verticales. */}
              <img src={foto.imagen} className="d-block w-100" style={{ height: "320px", objectFit: "cover" }} alt={foto.alt} />
            </div>
          ))}
        </div>
        <button type="button" className="carousel-control-prev" onClick={verAnterior}>
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Foto anterior</span>
        </button>
        <button type="button" className="carousel-control-next" onClick={verSiguiente}>
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Foto siguiente</span>
        </button>
      </section>
      <p className="small text-secondary text-center mt-2 mb-0">
        Foto {indice + 1} de {fotos.length}
      </p>
    </>
  )
}

export default CarruselFotos
