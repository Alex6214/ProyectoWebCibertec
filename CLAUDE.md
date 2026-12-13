# CLAUDE.md

Reglas para trabajar en la migración de AdrenaLima a Vite + React. Responde siempre en español.

## Reglas de código (obligatorias)

Mi nivel es inicial; el código debe poder explicarlo cualquier integrante.

- Componentes **funcionales**, uno por archivo `.jsx`, nombre en PascalCase.
- Solo estas herramientas de React: `props`, `useState`, eventos de JSX (`onClick`, `onChange`, `onSubmit`), renderizado condicional (`&&` y ternario), listas con `.map()` y `key`, inputs controlados. `useEffect` solo si es imprescindible y explicando por qué.
- JavaScript simple: `let/const`, funciones de una sola tarea con datos por parámetros, `if/else`, `return`, ternario, `every/some`, `Number`, `trim`, template literals.
- **Evita:** clases, TypeScript, React Router, Context, `useReducer`, hooks personalizados, `fetch`, `async/await`, `localStorage`, PropTypes y librerías extra. La única dependencia nueva permitida es Bootstrap (y Bootstrap Icons).
- Estilos: **solo clases de Bootstrap**. CSS propio solo si es imprescindible, en un único archivo y con un comentario que diga por qué. Ese archivo es `src/estilos.css` (variables `--adrena-*`, fondo crema y degradado de las portadas).
- Colores: usa las variables `--adrena-*` de `estilos.css` en lugar de colores sueltos. Para el amarillo y el texto blanco, usa las clases de Bootstrap (`text-warning`, `border-warning`, `text-white`).
- HTML semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `label`, `ol`); `div` solo para la cuadrícula de Bootstrap o cuando Bootstrap lo exija.
- `id` descriptivos con prefijo del elemento: `formReserva`, `inputNombre`, `inputCorreo`, `selectDestino`, `inputFecha`, `inputPersonas`, `selectActividad`, `inputCantidadActividad`, `buttonAgregarActividad`, `tableCarrito`, `tbodyCarrito`, `textareaMensaje`, `checkboxAcepto`, `modalFichaDestino`, `tituloFichaDestino`, `tableItinerario`, `buttonVerActividades`. Si un botón se repite en varias tarjetas, su id lleva al final el id del destino o de la actividad: `buttonVerItinerario-destinoAutisha`, `buttonVerDestino-actividadPuentingAutisha`. Ids del diseño y de las tarjetas nuevas: `selectDestino` (filtro de Actividades), `buttonReservar-<idActividad>` y `buttonVerDestino-<idActividad>`.
- Mantén el flujo del formulario: **obtener datos → validar → mostrar**.

## Comentarios en el código

- Al inicio de cada archivo, un bloque corto:
  ```jsx
  /*
   * BarraNavegacion
   * Qué hace: muestra el logo, los enlaces y el botón «Reserva tu viaje».
   * Reemplaza: el <nav> repetido en las 4 páginas HTML.
   * Recibe (props): vistaActual, cambiarVista.
   */
  ```
- Dentro del código, comentarios cortos en español que expliquen **por qué**, no qué.
- Cada vez que aparezca algo de React que no existía en el sitio original, márcalo así (máximo 2 líneas):
  `// Nuevo: className reemplaza a class porque "class" es palabra reservada en JavaScript.`
