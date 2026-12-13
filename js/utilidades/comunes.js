/*
 * comunes.js
 * Qué hace: funciones que usan varias páginas. Por ahora, escribe el año actual en el pie.
 * Reemplaza: la función ponerAnio() y el atributo data-year del pie en el sitio original y en PiePagina.jsx.
 * Se usa en: index.html, destinos.html, actividades.html y reservar.html (todas la cargan).
 */

// Escribe el año actual en el <span id="spanAnio"> del pie de página.
function ponerAnio() {
  // Nuevo: textContent escribe el texto dentro del <span>, así el año siempre es el del día en que se abre la página.
  document.getElementById("spanAnio").textContent = new Date().getFullYear()
}

// Se llama aquí (y no en cada página) porque todas las páginas cargan este archivo; así el año no se olvida en ninguna.
ponerAnio()
