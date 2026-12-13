/*
 * pagActividades
 * Qué hace: llena el filtro de destinos, lee ?destino= de la dirección y dibuja solo las actividades de ese destino.
 * Reemplaza: vistas/ActividadesAdicionales.jsx, la parte de tarjetas de TarjetaActividad.jsx y el filtro de FiltroDestinos.jsx.
 * Se usa en: actividades.html.
 */

// Devuelve el HTML de una tarjeta de actividad. «Reservar» y «Ver destino» son enlaces: no necesitan eventos.
function crearTarjetaActividad(actividad, destino) {
  // Nuevo: los ids llevan el id de la actividad porque hay un botón por tarjeta y no pueden repetirse.
  const requisitos = actividad.requisitos
    ? `<p class="small text-secondary mb-3">
          <i class="bi bi-exclamation-circle me-1"></i>${actividad.requisitos}
        </p>`
    : ""

  return `
    <div class="col-md-6 col-lg-4">
      <article class="card border-0 shadow-sm h-100">
        <div class="ratio ratio-16x9">
          <img src="${actividad.imagen}" class="card-img-top object-fit-cover" alt="${actividad.alt}">
        </div>
        <div class="card-body d-flex flex-column">
          <span class="badge text-bg-${destino.color} mb-2 align-self-start">${destino.nombre}</span>
          <h3 class="h5 fw-bold">${actividad.nombre}</h3>
          <p class="text-secondary">${actividad.descripcion}</p>
          <hr class="my-2">
          <p class="mb-1"><span class="fw-bold">Desde ${formatearSoles(actividad.precio)}</span> por persona</p>
          <p class="small text-secondary mb-2"><i class="bi bi-clock me-1"></i>${actividad.duracion}</p>
          ${requisitos}
          <!-- mt-auto empuja los botones hasta abajo, así quedan alineados aunque los textos midan distinto. -->
          <div class="mt-auto">
            <a id="buttonReservar-${actividad.id}" class="btn btn-warning fw-semibold w-100" href="reservar.html?destino=${actividad.destinoId}">
              <i class="bi bi-calendar-check me-1"></i>Reservar
            </a>
            <a id="buttonVerDestino-${actividad.id}" class="btn btn-link link-dark p-0 mt-2 small" href="destinos.html#${actividad.destinoId}">Ver destino</a>
          </div>
        </div>
      </article>
    </div>`
}

// Busca el destino al que pertenece una actividad; se usa para su nombre, color y enlace.
function buscarDestino(destinoId) {
  // Nuevo: find() devuelve el primer destino cuyo id coincide.
  return destinos.find((destino) => destino.id === destinoId)
}

// Dibuja solo las actividades del destino elegido («todos» muestra todas) y actualiza el conteo.
function pintarActividades(destinoElegido) {
  // Nuevo: filter() deja las actividades que cumplen la condición; las demás no se dibujan.
  const visibles = actividadesAdicionales.filter(
    (actividad) => destinoElegido === "todos" || actividad.destinoId === destinoElegido,
  )

  // El conteo cambia entre singular y plural con un ternario.
  const cantidad = visibles.length
  document.getElementById("pCantidadActividades").textContent = cantidad === 1 ? "1 actividad" : `${cantidad} actividades`

  document.getElementById("listaActividades").innerHTML = visibles
    .map((actividad) => crearTarjetaActividad(actividad, buscarDestino(actividad.destinoId)))
    .join("")
}

// Nuevo: URLSearchParams lee los datos de la dirección; ?destino=destinoLomas da "destinoLomas".
const parametros = new URLSearchParams(window.location.search)
const destinoPedido = parametros.get("destino")

// Si el destino de la dirección no existe (por ejemplo ?destino=xyz), se muestran todas las actividades.
const destinoInicial = destinos.some((destino) => destino.id === destinoPedido) ? destinoPedido : "todos"

// Llena el filtro con «Todos los destinos» y un destino por opción, y lo deja en el destino inicial.
const selectDestino = document.getElementById("selectDestino")
llenarSelectDestinos(selectDestino, "todos", "Todos los destinos")
selectDestino.value = destinoInicial

pintarActividades(destinoInicial)

// Al cambiar el filtro se vuelve a dibujar la lista con el valor nuevo.
selectDestino.addEventListener("change", () => pintarActividades(selectDestino.value))
