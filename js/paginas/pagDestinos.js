/*
 * pagDestinos
 * Qué hace: dibuja las 4 tarjetas de destino y, al pulsar «Ver itinerario», llena la ficha con los datos
 *           del destino (carrusel, datos, itinerario, recomendaciones y mapa) y la muestra.
 * Reemplaza: vistas/Destinos.jsx, componentes/TarjetaDestino.jsx (versión completa), FichaDestino.jsx y CarruselFotos.jsx.
 * Se usa en: destinos.html.
 */

// Devuelve el HTML de una tarjeta completa. Solo los destinos con itinerario tienen el botón «Ver itinerario».
function crearTarjetaDestino(destino) {
  // Nuevo: el id del div es el destino (destinoLomas...); así un enlace #destinoLomas lleva a esta tarjeta.
  // La clase ancla-destino deja espacio para la barra fija (ver estilos.css).
  const botonItinerario = destino.itinerario
    ? `<button type="button" id="buttonVerItinerario-${destino.id}" class="btn btn-outline-primary">
          <i class="bi bi-map me-1"></i>Ver itinerario
        </button>`
    : ""

  return `
    <div class="col-lg-6 ancla-destino" id="${destino.id}">
      <article class="card border-0 shadow-sm h-100">
        <div class="ratio ratio-16x9">
          <img src="${destino.imagen}" class="card-img-top object-fit-cover" alt="${destino.alt}">
        </div>
        <div class="card-body p-4">
          <span class="badge text-bg-${destino.color} mb-2">${destino.zona}</span>
          <h2 class="h3 fw-bold">${destino.nombre}</h2>
          <p class="text-secondary">${destino.descripcion}</p>
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div class="d-flex gap-3 small text-secondary">
              ${destino.iconos.map((item) => `<span><i class="bi ${item.icono} me-1"></i>${item.texto}</span>`).join("")}
            </div>
            ${botonItinerario}
          </div>
        </div>
      </article>
    </div>`
}

// Devuelve el HTML del carrusel de fotos y el contador «Foto 1 de N». Bootstrap pasa de foto con los botones.
function crearCarrusel(fotos) {
  // Nuevo: en cada foto, active marca la que se ve primero; las demás quedan ocultas hasta que el carrusel las muestre.
  const fotosHtml = fotos
    .map((foto, posicion) => `
      <div class="carousel-item ${posicion === 0 ? "active" : ""}">
        <div class="ratio ratio-16x9">
          <img src="${foto.imagen}" class="object-fit-cover" alt="${foto.alt}">
        </div>
      </div>`)
    .join("")

  // data-bs-target y data-bs-slide hacen que Bootstrap cambie de foto sin escribir JavaScript para los botones.
  return `
    <div class="carousel slide" id="carruselFotos" aria-label="Fotos del destino">
      <div class="carousel-inner rounded">${fotosHtml}</div>
      <button class="carousel-control-prev" type="button" data-bs-target="#carruselFotos" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Foto anterior</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#carruselFotos" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Foto siguiente</span>
      </button>
    </div>
    <p class="small text-secondary text-center mt-2 mb-0" id="pContadorFotos">Foto 1 de ${fotos.length}</p>`
}

// Devuelve una fila de la tabla del itinerario; «Adicional» se marca con una etiqueta amarilla.
function crearFilaItinerario(fila) {
  const tipo = fila.tipo === "Adicional" ? `<span class="badge text-bg-warning">Adicional</span>` : fila.tipo
  return `
    <tr>
      <td>${fila.numero}</td>
      <td>${tipo}</td>
      <td class="text-nowrap">${fila.horario}</td>
      <td>${fila.actividad}</td>
    </tr>`
}

// Devuelve el contenido completo de la ficha de un destino (encabezado, cuerpo y pie).
function crearFicha(destino) {
  // Nuevo: la ficha se arma como texto y se escribe de una vez; por eso no hace falta un useState para cada parte.
  const carrusel = destino.carrusel ? crearCarrusel(destino.carrusel) : ""

  const recomendaciones = destino.recomendaciones
    ? `
      <section class="mb-4">
        <h3 class="h5 fw-bold">Recomendaciones</h3>
        <ol class="mb-0">
          ${destino.recomendaciones.map((r) => `<li class="mb-2"><strong>${r.momento}:</strong> ${r.texto}</li>`).join("")}
        </ol>
      </section>`
    : ""

  return `
    <header class="modal-header align-items-start">
      <div>
        <span class="badge text-bg-${destino.color} mb-2">${destino.zona}</span>
        <h2 class="modal-title h4 fw-bold" id="tituloFichaDestino">${destino.nombre}</h2>
      </div>
      <!-- data-bs-dismiss="modal" hace que Bootstrap cierre la ficha; no hace falta escribir una función. -->
      <button type="button" class="btn-close" aria-label="Cerrar ficha" data-bs-dismiss="modal"></button>
    </header>

    <div class="modal-body">
      ${carrusel}

      <p class="text-secondary mt-3">${destino.descripcion}</p>
      <div class="d-flex gap-3 small text-secondary mb-3">
        ${destino.iconos.map((item) => `<span><i class="bi ${item.icono} me-1"></i>${item.texto}</span>`).join("")}
      </div>

      <ul class="list-inline small mb-4">
        <li class="list-inline-item me-3"><i class="bi bi-geo-alt me-1"></i>${destino.ubicacion}</li>
        <li class="list-inline-item me-3"><i class="bi bi-bus-front me-1"></i>${destino.comoLlegar}</li>
        <li class="list-inline-item me-3"><i class="bi bi-clock me-1"></i>${destino.duracion}</li>
        <li class="list-inline-item"><i class="bi bi-person-check me-1"></i>Edad mínima: ${destino.edadMinima}</li>
      </ul>

      <section class="mb-4">
        <div class="table-responsive">
          <table class="table table-sm table-striped align-middle caption-top" id="tableItinerario">
            <caption class="fs-5 fw-bold text-body">Itinerario</caption>
            <thead>
              <tr>
                <th scope="col">N°</th>
                <th scope="col">Tipo*</th>
                <th scope="col">Horario</th>
                <th scope="col">Actividad</th>
              </tr>
            </thead>
            <tbody>
              ${destino.itinerario.map(crearFilaItinerario).join("")}
            </tbody>
          </table>
        </div>
        <p class="small text-secondary">
          (*) Básico o adicional. Las actividades adicionales se cobran por separado al traslado.
        </p>
        <!-- Como la ficha es un enlace, al hacer clic el navegador abre la otra página; no hace falta cerrar el modal. -->
        <a id="buttonVerActividades" class="btn btn-primary" href="actividades.html?destino=${destino.id}">
          <i class="bi bi-compass me-1"></i>Ver actividades adicionales
        </a>
      </section>

      ${recomendaciones}

      <section>
        <h3 class="h5 fw-bold">Puntos de recojo</h3>
        ${destino.puntosRecojo ? `<p>${destino.puntosRecojo}</p>` : ""}
        <!-- loading="lazy" hace que el mapa se cargue solo cuando la ficha lo va a mostrar. -->
        <iframe src="${URL_MAPA_RECOJO}" title="Puntos de recojo AdrenaLima" width="640" height="480" loading="lazy" class="w-100 border-0 rounded"></iframe>
      </section>
    </div>

    <footer class="modal-footer">
      <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
    </footer>`
}

// Muestra la ficha de un destino: la llena con sus datos y luego la abre con la API de Bootstrap.
function abrirFicha(destino) {
  document.getElementById("contenidoFichaDestino").innerHTML = crearFicha(destino)

  // Nuevo: getOrCreateInstance busca el modal de Bootstrap de esta página o lo crea; show() lo muestra.
  // Se llena antes de abrirlo para que el usuario nunca vea una ficha vacía.
  const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modalFichaDestino"))
  modal.show()

  // Nuevo: el carrusel avisa con el evento slid.bs.carousel cada vez que termina de cambiar de foto.
  // relatedTarget es la foto que quedó visible; su posición en la lista da el número del contador.
  if (destino.carrusel) {
    const carrusel = document.getElementById("carruselFotos")
    carrusel.addEventListener("slid.bs.carousel", (evento) => {
      const fotos = carrusel.querySelectorAll(".carousel-item")
      const posicion = Array.from(fotos).indexOf(evento.relatedTarget)
      document.getElementById("pContadorFotos").textContent = `Foto ${posicion + 1} de ${fotos.length}`
    })
  }
}

// Dibuja las 4 tarjetas en la lista. map() + join("") arma el HTML de todas de una vez.
document.getElementById("listaDestinos").innerHTML = destinos.map(crearTarjetaDestino).join("")

// Los botones se crean con innerHTML, así que el evento se agrega después de dibujarlos.
// Solo los destinos con itinerario tienen botón, por eso se filtran antes.
destinos
  .filter((destino) => destino.itinerario)
  .forEach((destino) => {
    document.getElementById(`buttonVerItinerario-${destino.id}`).addEventListener("click", () => abrirFicha(destino))
  })
