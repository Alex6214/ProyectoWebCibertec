# Migración de AdrenaLima a Vite + React

## 1. Resumen

El sitio pasó de 4 páginas HTML con Bootstrap y `js/app.js` a una **SPA** (aplicación de una sola página) hecha con **Vite + React**.
El contenido, el diseño y las validaciones son los mismos; ahora la barra, el pie y las tarjetas se escriben una sola vez como componentes y se navega sin recargar.
Los textos de destinos y experiencias están en arreglos de datos, así que agregar uno no exige copiar HTML.

## 2. Antes → después

| Sitio original | En React |
|---|---|
| `index.html`, `paginas/destinos.html`, `experiencias.html`, `reservas.html` | Vistas `Inicio.jsx`, `Destinos.jsx`, `Experiencias.jsx`, `Reservar.jsx`, elegidas por el estado `vista` en `App.jsx` |
| Enlaces `href="paginas/…html"` | Función `cambiarVista(nombre)` en `App.jsx` |
| Enlaces `destinos.html#costa`, `#lomas`, `#lunahuana` | Función `verDestino(id)` + estado `destinoElegido` + `useEffect` en `Destinos.jsx` |
| `<nav>` repetido en las 4 páginas | `componentes/BarraNavegacion.jsx` |
| Menú móvil con `bootstrap.bundle.min.js` | Estado `menuAbierto` en `BarraNavegacion.jsx` (agrega la clase `show`) |
| `<footer>` repetido en las 4 páginas | `componentes/PiePagina.jsx` |
| `ponerAnio()` y `data-year` | `new Date().getFullYear()` dentro de `PiePagina.jsx` |
| `<header>` oscuro de Destinos, Experiencias y Reservas | `componentes/EncabezadoPagina.jsx` |
| Tarjetas de destinos escritas a mano | `datos/destinos.js` + `componentes/TarjetaDestino.jsx` |
| Tarjetas de experiencias escritas a mano | `datos/experiencias.js` + `componentes/TarjetaExperiencia.jsx` |
| Botones `data-filter` | `componentes/FiltroCategorias.jsx` |
| `activarFiltros()` y la clase `d-none` | Estado `categoria` en `Experiencias.jsx` + `.filter()` del arreglo |
| `<form id="bookingForm">` | `componentes/FormularioReserva.jsx` (`id="formReserva"`) |
| `obtenerDatos()` | Estado `datos` en `FormularioReserva.jsx`, actualizado por `manejarCambio` |
| `prepararSolicitud()` | Función `manejarEnvio` en `FormularioReserva.jsx` |
| `validarDatos()`, `validarFecha()` | `utilidades/validaciones.js` (mismas reglas y mensajes) |
| `ponerFechaMinima()` | `fechaMinimaHoy()` en `utilidades/validaciones.js`, usada en `min` del input de fecha |
| `mostrarError()` | Estado `error` → alerta roja |
| `mostrarMensaje()` con `setTimeout` | Estado `exito` → alerta verde que se oculta a los 3 segundos |
| `mostrarResultado()` con `innerHTML` | Estado `solicitud` + `componentes/ResumenSolicitud.jsx` |
| `<link>` a `css/bootstrap.min.css` y `bootstrap-icons.min.css` | `import` en `src/main.jsx` (paquetes de npm) |
| `imagenes/` con espacios y tildes | `public/imagenes/` con nombres en minúsculas, sin tildes ni espacios |

## 3. Cómo fluye la app

```
index.html  →  main.jsx  →  App.jsx  →  vista activa  →  componentes
(div#root)     (Bootstrap)   (estado vista)   (Inicio, Destinos…)   (tarjetas, filtro, formulario)
```

1. `index.html` solo tiene `<div id="root">`; `main.jsx` importa Bootstrap y dibuja `<App />` dentro.
2. `App.jsx` guarda `vista` y `destinoElegido`. Siempre muestra `BarraNavegacion` y `PiePagina`, y en medio solo la vista cuyo nombre coincide con `vista`.
3. Los datos **bajan por props**: `App` le pasa `cambiarVista` a la barra; `Inicio` le pasa cada `destino` a `TarjetaDestino`.
4. Los cambios **suben llamando funciones recibidas por props**: la barra llama a `cambiarVista("destinos")` y así cambia el estado que vive en `App`; `FiltroCategorias` llama a `cambiarCategoria`, que es el `setCategoria` de `Experiencias`.
5. Cada vez que un estado cambia, React vuelve a dibujar solo lo necesario.

## 4. Conceptos nuevos de React

**JSX.** HTML escrito dentro de JavaScript; entre llaves `{ }` se pone cualquier valor de JavaScript.
```jsx
<span>© {anio} AdrenaLima. Proyecto académico.</span>
```

**`className`.** Reemplaza a `class`, que es palabra reservada en JavaScript. Puede armarse con un template literal.
```jsx
<span className={`badge text-bg-${destino.color} mb-2`}>{destino.zona}</span>
```

**`htmlFor`.** Reemplaza a `for` en los `<label>`, por la misma razón.
```jsx
<label htmlFor="inputNombre" className="form-label fw-semibold">Nombre completo</label>
```

**`style` con objeto.** Recibe un objeto de JavaScript con propiedades en camelCase. Lo usamos solo donde Bootstrap no tiene clase.
```jsx
<img style={{ height: "230px", objectFit: "cover" }} src={destino.imagen} alt={destino.alt} />
```

**Props.** Datos que un componente le pasa a otro, como atributos. El componente los recibe como un objeto.
```jsx
<BarraNavegacion vistaActual={vista} cambiarVista={cambiarVista} />
function BarraNavegacion({ vistaActual, cambiarVista }) { … }
```

**`useState`.** Guarda un dato que, al cambiar con su función `set…`, hace que React vuelva a dibujar el componente.
```jsx
const [categoria, setCategoria] = useState("todas")
```

**Eventos.** Se escriben en camelCase y reciben una función, no un texto.
```jsx
<button type="button" onClick={() => cambiarVista("destinos")}>Explorar destinos</button>
<form id="formReserva" noValidate onSubmit={manejarEnvio}>
```

**`.map()` con `key`.** Convierte cada elemento de un arreglo en JSX; `key` es un valor único que ayuda a React a seguir cada elemento.
```jsx
{experienciasVisibles.map((experiencia) => (
  <div className="col-md-6 col-lg-4" key={experiencia.nombre}>
    <TarjetaExperiencia experiencia={experiencia} />
  </div>
))}
```

**Inputs controlados.** El valor del campo sale del estado (`value`) y cada cambio actualiza el estado (`onChange`). Un solo `manejarCambio` sirve para todos gracias al atributo `name`.
```jsx
<input id="inputNombre" name="nombre" value={datos.nombre} onChange={manejarCambio} />
setDatos({ ...datos, [campo]: valor })
```

**Renderizado condicional.** Con `&&` algo se dibuja solo si la condición es verdadera; con el ternario se elige entre dos opciones.
```jsx
{error !== "" && <p className="alert alert-danger mt-3 mb-0" role="alert">{error}</p>}
<div className={`collapse navbar-collapse ${menuAbierto ? "show" : ""}`}>
```

**`useEffect` (uso único).** Ejecuta código después de que React dibuja. Solo se usa en `Destinos.jsx` para bajar a la tarjeta elegida, porque antes de dibujar la vista esa tarjeta no existe.
```jsx
useEffect(() => {
  if (destinoElegido !== "") {
    document.getElementById(destinoElegido).scrollIntoView()
  }
}, [destinoElegido])
```

## 5. Cómo agregar un destino o una experiencia

Solo hay que editar el arreglo en `src/datos/`; las tarjetas se dibujan solas con `.map()`.

**Destino nuevo** (`src/datos/destinos.js`): copia un objeto, cambia sus valores y usa un `id` nuevo con prefijo `destino` (por ejemplo `destinoPachacamac`). Con `destacado: true` también aparece en Inicio, y entonces completa `categoria` y `resumen`.

**Experiencia nueva** (`src/datos/experiencias.js`): copia un objeto y cambia sus valores. `categoria` debe ser `"agua"`, `"naturaleza"` o `"aventura"` para que funcione el filtro. Aparece sola en Experiencias y como opción del formulario de Reservar.

En ambos casos, guarda la foto en `public/imagenes/` (minúsculas, sin tildes ni espacios) y escribe su ruta como `"/imagenes/nombre-de-la-foto.jpg"`.

## 6. Cómo ejecutar

Desde la carpeta `react-app/`:

```bash
npm install      # instala React, Vite y Bootstrap (solo la primera vez)
npm run dev      # abre el servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión final en la carpeta dist/
```
