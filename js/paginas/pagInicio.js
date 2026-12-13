/*
 * pagInicio
 * Qué hace: dibuja las tarjetas de los destinos destacados de la portada, con los datos de js/datos/destinos.js.
 * Reemplaza: vistas/Inicio.jsx (su .map() de destacados) y la versión resumida de TarjetaDestino.jsx.
 * Se usa en: index.html.
 */

// Devuelve el HTML de una tarjeta resumida; con texto se pueden dibujar todas de una vez con innerHTML.
function crearTarjetaResumida(destino) {
  return `
    <div class="col-md-6 col-lg-4">
      <article class="card h-100 border-0 shadow-sm">
        <!-- Nuevo: ratio-16x9 reserva un marco con proporción fija; object-fit-cover recorta la foto sin deformarla. -->
        <div class="ratio ratio-16x9">
          <img src="${destino.imagen}" class="card-img-top object-fit-cover" alt="${destino.alt}">
        </div>
        <div class="card-body">
          <span class="badge text-bg-${destino.color} mb-2">${destino.categoria}</span>
          <h3 class="h5 fw-bold">${destino.nombre}</h3>
          <p class="text-secondary">${destino.resumen}</p>
          <a class="btn btn-link link-primary fw-semibold text-decoration-none p-0" href="destinos.html#${destino.id}">
            Descubrir <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </article>
    </div>`
}

// Nuevo: filter() deja solo los destinos con destacado: true; map() convierte cada uno en HTML y join("") los une.
// Se llama aquí porque defer hace que el HTML ya exista cuando corre este script.
const destacados = destinos.filter((destino) => destino.destacado)
document.getElementById("listaDestacados").innerHTML = destacados.map(crearTarjetaResumida).join("")
