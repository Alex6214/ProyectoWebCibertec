# CLAUDE.md

Reglas para trabajar en AdrenaLima, un sitio de 4 páginas HTML (MPA) con HTML, CSS, JavaScript y Bootstrap. Responde siempre en español.

## Reglas de código (obligatorias)

Mi nivel es inicial; el código debe poder explicarlo cualquier integrante.

- Solo HTML, CSS, JavaScript y Bootstrap (con Bootstrap Icons). **Sin** React, Vite, npm, módulos (`import`/`export`) ni librerías extra.
- Estilos: **clases de Bootstrap primero**. `css/estilos.css` solo tiene la paleta `--adrena-*`, el degradado de las portadas (`.adrena-portada`), los colores de la barra y el pie (`.adrena-ink`) y la regla `.ancla-destino`. Cualquier CSS nuevo va en ese archivo y con un comentario que diga por qué es imprescindible. No uses `style=""` en el HTML.
- Colores: usa las variables `--adrena-*`. Para el amarillo y el texto blanco, usa `text-warning`, `border-warning` y `text-white`.
- Scripts clásicos con `defer`, en este orden: Bootstrap, datos, utilidades y el script de la página. Los datos son constantes globales (`const destinos = [...]`).
- Usa: `getElementById`, `querySelector`, `addEventListener`, `let/const`, `if/else`, `return`, ternario, `map`, `filter`, `find`, `some`, `every`, `Number`, `trim`, template literals, `innerHTML` para dibujar listas, `URLSearchParams` para `?destino=` y `location.hash` para `#id`.
- Para los botones creados con `innerHTML`, agrega sus eventos **después** de dibujarlos. Nunca uses `onclick` dentro del HTML.
- Modal, carrusel y menú móvil: atributos `data-bs-*` de Bootstrap. Si hace falta su API, usa `bootstrap.Modal.getOrCreateInstance(...)`.
- **Evita:** clases, módulos, `async/await`, `fetch`, `localStorage`, `sessionStorage`, `onclick` en el HTML y librerías distintas de Bootstrap.
- HTML semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `label`, `ol`, `table` con `caption`). `div` solo para la cuadrícula de Bootstrap o cuando Bootstrap lo exija.
- `id` descriptivos con prefijo del elemento: `formReserva`, `inputNombre`, `inputCorreo`, `selectDestino`, `inputFecha`, `inputPersonas`, `selectActividad`, `inputCantidadActividad`, `buttonAgregarActividad`, `tableCarrito`, `tbodyCarrito`, `textareaMensaje`, `checkboxAcepto`, `modalFichaDestino`, `tituloFichaDestino`, `tableItinerario`, `buttonVerActividades`.
- Si un botón se repite en varias tarjetas, su id termina en el id del destino o de la actividad: `buttonVerItinerario-destinoAutisha`, `buttonVerDestino-actividadPuentingAutisha`, `buttonReservar-<idActividad>`, `buttonQuitar-<idActividad>`.
- Mantén el flujo del formulario: **obtener datos → validar → mostrar**.

## Datos y rutas

- Los destinos están en `js/datos/destinos.js` y las actividades en `js/datos/actividadesAdicionales.js`. Cada actividad pertenece a un destino por su `destinoId`.
- Las rutas de imagen son **relativas** (`imagenes/…`). Nunca empiecen con `/`, porque no funcionan al abrir el sitio con doble clic.

## Comentarios en el código

- Al inicio de cada archivo `.js` y `.css`, un bloque corto:
  ```js
  /*
   * pagInicio
   * Qué hace: dibuja los 3 destinos destacados de la portada.
   * Reemplaza: vistas/Inicio.jsx (su .map() de destacados).
   * Se usa en: index.html.
   */
  ```
- Dentro del código, comentarios cortos en español que expliquen **por qué**, no qué.
- Cada concepto que no estaba en el sitio original o en la versión de React se marca así (máximo 2 líneas):
  `// Nuevo: className reemplaza a class porque "class" es palabra reservada en JavaScript.`
