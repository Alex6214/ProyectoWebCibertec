/*
 * comunes.js
 * Qué hace: funciones que usan varias páginas: escribe el año del pie y llena las listas de destinos.
 * Reemplaza: ponerAnio() y el atributo data-year del pie del sitio original, y FiltroDestinos.jsx y el <select> de destinos.
 * Se usa en: index.html, destinos.html, actividades.html y reservar.html (todas la cargan).
 * Necesita: js/datos/destinos.js cargado antes que este archivo.
 */

// Escribe el año actual en el <span id="spanAnio"> del pie de página.
function ponerAnio() {
  // Nuevo: textContent escribe el texto dentro del <span>, así el año siempre es el del día en que se abre la página.
  document.getElementById("spanAnio").textContent = new Date().getFullYear()
}

// Llena un <select> con una primera opción (por ejemplo «Todos los destinos») y una opción por cada destino.
function llenarSelectDestinos(select, valorPrimera, textoPrimera) {
  // Nuevo: map() convierte cada destino en una <option>; join("") las une en un solo texto para innerHTML.
  const opciones = destinos.map((destino) => `<option value="${destino.id}">${destino.nombre}</option>`).join("")
  // Se reescribe todo el select: así, si se llama otra vez, no se repiten las opciones.
  select.innerHTML = `<option value="${valorPrimera}">${textoPrimera}</option>` + opciones
}

// Se llama aquí (y no en cada página) porque todas las páginas cargan este archivo; así el año no se olvida en ninguna.
ponerAnio()
