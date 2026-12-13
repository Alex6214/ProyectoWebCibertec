# Migración de AdrenaLima a Vite + React

## 1. Resumen

El sitio pasó de 4 páginas HTML con Bootstrap y `js/app.js` a una **SPA** (aplicación de una sola página) hecha con **Vite + React**.
El contenido, el diseño y las validaciones se conservaron; ahora la barra, el pie y las tarjetas se escriben una sola vez como componentes y se navega sin recargar.
Los textos de destinos y actividades adicionales están en arreglos de datos, así que agregar uno no exige copiar HTML. Después de la migración se agregaron un carrito en Reservar, la ficha «Ver itinerario» de los destinos y el Cañón de Autisha en lugar de Costa Verde (ver sección 7).

> Los nombres de archivo del sitio original (por ejemplo `paginas/experiencias.html`) se mantienen tal cual en este documento porque así se llaman en esa carpeta.

## 2. Antes → después

| Sitio original | En React |
|---|---|
| `index.html`, `paginas/destinos.html`, `experiencias.html`, `reservas.html` | Vistas `Inicio.jsx`, `Destinos.jsx`, `ActividadesAdicionales.jsx`, `Reservar.jsx`, elegidas por el estado `vista` en `App.jsx` |
| Enlaces `href="paginas/…html"` | Función `cambiarVista(nombre)` en `App.jsx` |
| Enlaces `destinos.html#costa`, `#lomas`, `#lunahuana` | Función `verDestino(id)` + estado `destinoElegido` + `useEffect` en `Destinos.jsx` |
| `<nav>` repetido en las 4 páginas | `componentes/BarraNavegacion.jsx` (enlaces Inicio, Destinos, Actividades y botón «Reserva tu viaje») |
| Menú móvil con `bootstrap.bundle.min.js` | Estado `menuAbierto` en `BarraNavegacion.jsx` (agrega la clase `show`) |
| `<footer>` repetido en las 4 páginas | `componentes/PiePagina.jsx` |
| `ponerAnio()` y `data-year` | `new Date().getFullYear()` dentro de `PiePagina.jsx` |
| `<header>` oscuro de Destinos, Experiencias y Reservas | `componentes/EncabezadoPagina.jsx` |
| Tarjetas de destinos escritas a mano | `datos/destinos.js` + `componentes/TarjetaDestino.jsx` (con el botón «Ver itinerario») |
| — (no existía) | Ficha emergente `componentes/FichaDestino.jsx` + carrusel `componentes/CarruselFotos.jsx` |
| Tarjetas de `experiencias.html` escritas a mano | `datos/actividadesAdicionales.js` + `componentes/TarjetaActividad.jsx` |
| Botones `data-filter` (por categoría) | `componentes/FiltroDestinos.jsx` (un botón por destino, generado desde `destinos.js`) |
| `activarFiltros()` y la clase `d-none` | Estado `destinoFiltro` en `ActividadesAdicionales.jsx` + `.filter()` por `destinoId` |
| `<form id="bookingForm">` | `componentes/FormularioReserva.jsx` (`id="formReserva"`) |
| `<select>` de experiencias escrito a mano | Lista **Destino** desde `destinos.js` y lista **Actividad** en `SelectorActividades.jsx`, filtrada por destino |
| `obtenerDatos()` | Estado `datos` en `FormularioReserva.jsx`, actualizado por `manejarCambio` |
| `prepararSolicitud()` | Función `manejarEnvio` en `FormularioReserva.jsx` |
| `validarDatos()` (se detenía en el primer error) | Una función por campo + `validarFormulario()` en `utilidades/validaciones.js`, que devuelve el objeto `errores` |
| `validarFecha()` | `validarFecha()` en `utilidades/validaciones.js` (ahora devuelve el mensaje o `""`) |
| `ponerFechaMinima()` | `fechaMinimaHoy()` en `utilidades/validaciones.js`, usada en `min` del input de fecha |
| `mostrarError()` | Estado `errores` → cada campo en rojo con `invalid-feedback` + alerta «Revisa los campos marcados en rojo» |
| `mostrarMensaje()` con `setTimeout` | Estado `exito` → alerta verde que se oculta a los 3 segundos |
| `mostrarResultado()` con `innerHTML` | Estado `solicitud` + `componentes/ResumenSolicitud.jsx` (con la tabla y el total) |
| `<link>` a `css/bootstrap.min.css` y `bootstrap-icons.min.css` | `import` en `src/main.jsx` (paquetes de npm) |
| `imagenes/` con espacios y tildes | `public/imagenes/` con nombres en minúsculas, sin tildes ni espacios |

## 3. Cómo fluye la app

```
index.html  →  main.jsx  →  App.jsx  →  vista activa  →  componentes
(div#root)     (Bootstrap)   (estado vista)   (Inicio, Destinos,          (tarjetas, filtro, formulario,
                                               ActividadesAdicionales,      selector, carrito, resumen)
                                               Reservar)
```

1. `index.html` solo tiene `<div id="root">`; `main.jsx` importa Bootstrap y dibuja `<App />` dentro.
2. `App.jsx` guarda `vista` y `destinoElegido`. Siempre muestra `BarraNavegacion` y `PiePagina`, y en medio solo la vista cuyo nombre coincide con `vista` (`"inicio"`, `"destinos"`, `"actividadesAdicionales"` o `"reservar"`).
3. Los datos **bajan por props**: `App` le pasa `cambiarVista` a la barra; `Inicio` le pasa cada `destino` a `TarjetaDestino`; `ActividadesAdicionales` le pasa cada `actividad` y su `destino` a `TarjetaActividad`.
4. Los cambios **suben llamando funciones recibidas por props**: la barra llama a `cambiarVista("destinos")` y así cambia el estado que vive en `App`; `FiltroDestinos` llama a `cambiarDestino`, que es el `setDestinoFiltro` de `ActividadesAdicionales`.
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
const [destinoFiltro, setDestinoFiltro] = useState("todos")
```

**Eventos.** Se escriben en camelCase y reciben una función, no un texto.
```jsx
<button type="button" onClick={() => cambiarVista("destinos")}>Explorar destinos</button>
<form id="formReserva" noValidate onSubmit={manejarEnvio}>
```

**`.map()` con `key`.** Convierte cada elemento de un arreglo en JSX; `key` es un valor único que ayuda a React a seguir cada elemento.
```jsx
{actividadesVisibles.map((actividad) => (
  <div className="col-md-6 col-lg-4" key={actividad.id}>
    <TarjetaActividad actividad={actividad} destino={buscarDestino(actividad.destinoId)} />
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
{exito && <p className="alert alert-success mt-3 mb-0" role="status">¡Se registró correctamente!</p>}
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

## 5. Cómo agregar un destino, su ficha o una actividad adicional

Solo hay que editar el arreglo en `src/datos/`; las tarjetas, los filtros, la ficha y las listas del formulario se dibujan solos con `.map()`. La guía paso a paso (con Claude Code o editando el código, con Autisha como ejemplo) está en [ACTUALIZAR_FICHA_DESTINO_Y_ACTIVIDADES.md](ACTUALIZAR_FICHA_DESTINO_Y_ACTIVIDADES.md).

**Destino nuevo** (`src/datos/destinos.js`): copia un objeto, cambia sus valores, usa un `id` nuevo con prefijo `destino` (por ejemplo `destinoPachacamac`) y define su `precioTraslado`. Con `destacado: true` también aparece en Inicio, y entonces completa `categoria` y `resumen`. Para que tenga ficha «Ver itinerario», agrega `itinerario`, `carrusel`, `recomendaciones`, `puntosRecojo`, `ubicacion`, `comoLlegar`, `duracion` y `edadMinima`.

**Actividad nueva** (`src/datos/actividadesAdicionales.js`): copia un objeto, usa un `id` nuevo con prefijo `actividad`, escribe en `destinoId` el `id` del destino al que pertenece y su `precio` como número. Aparece sola en Actividades adicionales (con el filtro de su destino) y en la lista **Actividad** del formulario.

En ambos casos, guarda la foto en `public/imagenes/` (minúsculas, sin tildes ni espacios) y escribe su ruta como `"/imagenes/nombre-de-la-foto.jpg"`.

## 6. Cómo ejecutar

Desde la carpeta `react-app/`:

```bash
npm install      # instala React, Vite y Bootstrap (solo la primera vez)
npm run dev      # abre el servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión final en la carpeta dist/
npm run lint     # revisa el código con ESLint
```

## 7. Cambios posteriores a la migración

### 7.1 Carrito: los 6 cambios

1. **Un solo acceso a Reservar en la barra.** Se quitó el enlace «Reservar» y quedó solo el botón **«Reserva tu viaje»**, que se marca activo (`active` + borde blanco) cuando la vista es Reservar. El pie y el botón «Organizar mi aventura» de Inicio siguen llevando a Reservar.
2. **Experiencias → Actividades adicionales.** Se renombraron con `git mv` la vista (`ActividadesAdicionales.jsx`, vista `"actividadesAdicionales"`), la tarjeta (`TarjetaActividad.jsx`) y los datos (`actividadesAdicionales.js`). En la barra y el pie el enlace dice solo «Actividades» para que entre en la barra; el id `selectExperiencia` pasó a `selectActividad`.
3. **Filtro por destino.** `FiltroCategorias.jsx` pasó a ser `FiltroDestinos.jsx`: el botón «Todos» más uno por destino, generados desde `destinos.js`. Cada actividad guarda su `destinoId` y la etiqueta de la tarjeta muestra el nombre y el color de su destino.
4. **Listas dinámicas en Reservar.** **Destino** sale de `destinos.js`; **Actividad** muestra solo las actividades cuyo `destinoId` es el destino elegido y está deshabilitada («Primero elige un destino») mientras no haya destino.
5. **Carrito.** La tabla «Actividades agregadas» siempre muestra el **traslado** (obligatorio, sin papelera, `S/ 0.00` si no hay destino), las actividades agregadas con su subtotal y el **total a pagar**. Una actividad no se repite, su cantidad va de 1 al número de personas, y si el grupo se reduce la fila se marca en amarillo. Cambiar de destino vacía el carrito y muestra un aviso breve.
6. **Errores por campo.** Al pulsar «Preparar mi solicitud» se revisan todos los campos a la vez; cada campo con error se pinta de rojo (`is-invalid`) con su mensaje debajo (`invalid-feedback`), y sobre el botón aparece «Revisa los campos marcados en rojo». Los errores no cambian mientras se escribe, solo al volver a enviar.

### 7.2 Cómo fluyen los datos en Reservar

```
FormularioReserva  (estado: datos, actividades, errores, aviso, exito, solicitud)
 ├── SelectorActividades   recibe destinoId, personas, actividades, agregarActividad
 │                         estado propio: actividadId, cantidad, errores del selector
 │                         al pulsar «Agregar» valida y llama a agregarActividad(item)  ──┐
 ├── CarritoActividades    recibe traslado, actividades, personas, eliminarActividad,      │ el carrito
 │                         error, editable                                                 │ vive en
 │                         la papelera llama a eliminarActividad(id)  ─────────────────────┤ FormularioReserva
 └── ResumenSolicitud      recibe solicitud (copia de datos + traslado + actividades)      │
                           reutiliza CarritoActividades con editable={false}  ◄────────────┘
```

- `FormularioReserva` es el único dueño del carrito: `SelectorActividades` y `CarritoActividades` no lo modifican, solo **llaman a las funciones** que reciben por props.
- El **traslado no se guarda**: se calcula en cada dibujo con `crearTraslado(destinoElegido, numeroPersonas)`, por eso cambia solo cuando cambian el destino o el número de personas.
- Todos los cálculos están en `utilidades/carrito.js` (`crearTraslado`, `calcularSubtotal`, `calcularTotal`, `formatearSoles`, `estaEnCarrito`, `superaGrupo`) y las reglas en `utilidades/validaciones.js`.
- `SelectorActividades` recibe `key={datos.destinoId}`: al cambiar de destino, React lo crea desde cero y se borra la actividad elegida antes.

### 7.3 Conceptos nuevos

**Arreglos en estado.** Para agregar se crea un arreglo nuevo con lo anterior más el ítem; React solo vuelve a dibujar si recibe otro arreglo (con `push` modificaría el mismo).
```jsx
const [actividades, setActividades] = useState([])
setActividades([...actividades, item])
```

**`.filter()` para eliminar.** Devuelve un arreglo nuevo sin el ítem elegido; reemplaza a `splice` y `removeChild` del ejemplo `t2`.
```jsx
setActividades(actividades.filter((item) => item.id !== idActividad))
```

**Objeto `errores`.** Un mensaje por campo; `""` significa sin error. Lo arma `validarFormulario` y el JSX lo usa para pintar cada campo.
```jsx
const nuevosErrores = validarFormulario(datos, actividades)
setErrores(nuevosErrores)
className={clasesCampo("form-control form-control-lg", errores.nombre)}
{errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
```

**`Object.values(...).some(...)`.** Convierte el objeto en un arreglo con sus valores y pregunta si alguno cumple la condición; así se sabe si hay algún error sin revisar campo por campo.
```jsx
return Object.values(errores).some((mensaje) => mensaje !== "")
```

**`toFixed(2)`.** Escribe un número con dos decimales, para que todos los montos se vean completos.
```jsx
return `S/ ${monto.toFixed(2)}`   // 90 → "S/ 90.00"
```

**`disabled`.** Con `disabled={true}` el campo no se puede usar; aquí evita elegir una actividad antes que el destino.
```jsx
<select id="selectActividad" disabled={sinDestino}>
```

**`.find()`.** Devuelve el primer elemento que cumple la condición; se usa para obtener el destino de una actividad.
```jsx
return destinos.find((destino) => destino.id === destinoId)
```

**`key` para reiniciar un componente.** Si la `key` cambia, React descarta el componente y crea uno nuevo con su estado inicial.
```jsx
<SelectorActividades key={datos.destinoId} destinoId={datos.destinoId} … />
```

### 7.4 Ficha «Ver itinerario», botones nuevos y Autisha

1. **Autisha reemplaza a Costa Verde.** En `destinos.js`, `destinoCosta` pasó a ser `destinoAutisha` (traslado S/ 120, destacado en Inicio con la categoría «Cañón»), y sus 3 actividades se reemplazaron por `actividadPuentingAutisha` (S/ 100, con `requisitos`). Los datos salen de la hoja «Autisha» de `fichas destinos/Fichas.xlsx`; las fotos que dejaron de usarse se eliminaron con `git rm`.
2. **Botón «Ver destino»** en cada tarjeta de actividad: reutiliza `verDestino(idDestino)` de `App.jsx`, que baja hasta la tarjeta del destino. Funciona también al repetirlo, porque `cambiarVista` limpia `destinoElegido` y la vista Destinos se crea de nuevo cada vez.
3. **Botón «Ver itinerario»** en la tarjeta completa del destino: solo se dibuja si el destino tiene `itinerario`.
4. **Ficha emergente** (`FichaDestino.jsx`): clases del modal de Bootstrap sin `bootstrap.bundle.js`. Contiene el carrusel (`CarruselFotos.jsx`), la descripción, la tabla Itinerario con la nota (\*), el botón «Ver actividades adicionales», las recomendaciones y el mapa de puntos de recojo (`URL_MAPA_RECOJO` en `datos/puntosRecojo.js`). Se cierra con «×», «Cerrar» o un clic en el fondo.
5. **«Ver actividades adicionales»** abre esa vista con el filtro ya puesto en el destino de la ficha.

```
App (estado: vista, destinoElegido, filtroActividades)
├── Destinos ← destinoElegido, verActividades          (estado: fichaAbierta)
│   ├── TarjetaDestino ← destino, alVerItinerario       → setFichaAbierta(destino.id)
│   └── FichaDestino ← destino, cerrar, verActividades  → verActividades(destino.id)
│       └── CarruselFotos ← fotos                        (estado: indice)
└── ActividadesAdicionales ← destinoInicial, verDestino (estado: destinoFiltro)
    └── TarjetaActividad ← actividad, destino, verDestino → verDestino(actividad.destinoId)
```

### 7.5 Conceptos nuevos de la ficha

**Modal controlado con estado.** En lugar de `bootstrap.bundle.js`, la vista guarda qué ficha está abierta; con `""` no se dibuja ninguna. Cerrar es volver a `""`.
```jsx
const [fichaAbierta, setFichaAbierta] = useState("")
const destinoFicha = destinos.find((destino) => destino.id === fichaAbierta)
{destinoFicha && <FichaDestino destino={destinoFicha} cerrar={() => setFichaAbierta("")} verActividades={verActividades} />}
```

**Cerrar con el fondo: `evento.target` y `evento.currentTarget`.** `target` es donde se hizo clic y `currentTarget` el elemento con el `onClick`; si son el mismo, el clic fue en el fondo y no dentro de la ficha.
```jsx
if (evento.target === evento.currentTarget) {
  cerrar()
}
```

**Índice del carrusel con `%` y ternario.** El estado guarda la posición de la foto visible; `%` (resto de la división) vuelve a 0 después de la última y el ternario salta a la última desde la primera.
```jsx
setIndice((indice + 1) % fotos.length)                  // con 6 fotos: (5 + 1) % 6 = 0
setIndice(indice === 0 ? fotos.length - 1 : indice - 1)
<div className={`carousel-item ${posicion === indice ? "active" : ""}`} key={foto.imagen}>
```

**Un prop como valor inicial de un estado.** `useState` usa `destinoInicial` solo al crear la vista; después el filtro cambia con sus botones. `App` decide ese valor: el destino de la ficha o `"todos"` al entrar desde el menú.
```jsx
const [destinoFiltro, setDestinoFiltro] = useState(destinoInicial)
<ActividadesAdicionales destinoInicial={filtroActividades} verDestino={verDestino} />
```

**`useEffect` con limpieza.** Bloquea el scroll del `<body>` (que está fuera de React) mientras la ficha existe; la función que devuelve se ejecuta al cerrarla y lo desbloquea. El `[]` indica que solo se ejecuta al abrir.
```jsx
useEffect(() => {
  document.body.classList.add("overflow-hidden")
  return () => document.body.classList.remove("overflow-hidden")
}, [])
```

**`<iframe>` en JSX.** Muestra el mapa de Google dentro de la ficha; en JSX lleva `className` y `loading="lazy"` hace que cargue solo cuando se va a ver.
```jsx
<iframe src={URL_MAPA_RECOJO} title="Puntos de recojo AdrenaLima" loading="lazy" className="w-100 border-0 rounded"></iframe>
```

### 7.6 Fichas de Lomas de Lúcumo, Lunahuaná y Valle de Cieneguilla

Las tres fichas usan los mismos campos que Autisha (carrusel, itinerario, recomendaciones y puntos de recojo) y no necesitaron código nuevo: solo datos y fotos. Por eso la lista de destinos del filtro y las tarjetas de actividades se actualizaron solas.

**Un `<select>` controlado en lugar de botones.** El valor del campo sale del estado y `onChange` lo cambia. La vista de Actividades usa este mismo patrón.
```jsx
<select id="selectDestino" className="form-select" value={destinoActual} onChange={(event) => cambiarDestino(event.target.value)}>
  <option value="todos">Todos los destinos</option>
  {destinos.map((destino) => (
    <option key={destino.id} value={destino.id}>{destino.nombre}</option>
  ))}
</select>
```

**El conteo con singular y plural.** Un ternario elige la forma del texto según la cantidad.
```jsx
{cantidad === 1 ? "1 actividad" : `${cantidad} actividades`}
```

### 7.7 Nuevo diseño (paleta de Arly)

**Variables CSS en `src/estilos.css`.** Las variables se definen una sola vez en `:root` y se usan con `var()`. Así, si cambia un color, se edita en un solo lugar.
```css
:root {
  --adrena-ink: #122228;
  --adrena-sand: #f7f5ef;
}
.adrena-ink {
  background-color: var(--adrena-ink);
}
```
Bootstrap no tiene estos colores, por eso es el único CSS propio del proyecto. `estilos.css` se importa en `main.jsx` después de Bootstrap; así sus reglas ganan cuando hay empate.

**Degradado en la portada.** Bootstrap no tiene un degradado de dos colores, así que la clase `adrena-portada` usa `linear-gradient` con las variables. La línea amarilla bajo la portada sí sale de Bootstrap: `border-bottom border-4 border-warning`.

**Enlace activo con subrayado.** Con una condición en el `className`, la página actual va blanca con subrayado amarillo y las demás van en blanco tenue.
```jsx
className={vistaActual === enlace.vista ? "nav-link active text-white border-bottom border-2 border-warning" : "nav-link text-white-50"}
```

**Un prop como valor inicial del formulario.** El botón «Reservar» de una tarjeta llama a `reservarActividad(idDestino)`. `App` guarda ese destino y lo pasa a `Reservar`, que lo entrega al formulario. El formulario lo usa solo al crearse, igual que el filtro de Actividades. Desde la barra o el pie, el valor es `""` y el formulario empieza sin destino.
```jsx
const [datos, setDatos] = useState({ ...datosIniciales, destinoId: destinoInicial })
```

**Dos botones por tarjeta con ids propios.** Como la tarjeta se repite, el id lleva el id de la actividad: `buttonReservar-actividadTrekking` y `buttonVerDestino-actividadTrekking`.
