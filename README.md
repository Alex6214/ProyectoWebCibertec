# AdrenaLima · sitio web de turismo de aventura en Lima

Sitio académico (Cibertec) con 4 páginas HTML, CSS, JavaScript y Bootstrap. No usa npm, Vite ni React.

- **Inicio** (`index.html`): portada y 3 destinos destacados.
- **Destinos** (`destinos.html`): 4 destinos. Los que tienen ficha abren un modal con carrusel, itinerario, recomendaciones y mapa de puntos de recojo.
- **Actividades** (`actividades.html`): actividades adicionales con filtro por destino.
- **Reserva tu viaje** (`reservar.html`): formulario de solicitud con carrito de actividades, validaciones y resumen.

## Cómo abrirlo

- Doble clic en `index.html`, o
- Con la extensión Live Server de VS Code, abriendo la carpeta del proyecto.

## Estructura de carpetas

```
ProyectoWebCibertec/
├── index.html · destinos.html · actividades.html · reservar.html
├── css/
│   ├── bootstrap.min.css · bootstrap-icons.min.css · fonts/
│   └── estilos.css            paleta de colores, degradado de portadas y una regla de ancla
├── js/
│   ├── bootstrap.bundle.min.js   modal, carrusel y menú móvil de Bootstrap
│   ├── datos/                    destinos.js, actividadesAdicionales.js, puntosRecojo.js
│   ├── utilidades/               comunes.js, carrito.js, validaciones.js
│   └── paginas/                  pagInicio.js, pagDestinos.js, pagActividades.js, pagReservar.js
└── imagenes/
```

## Qué hace cada archivo de `js/`

| Archivo | Qué hace |
|---|---|
| `datos/destinos.js` | Lista de destinos: nombre, fotos, descripción, itinerario, recomendaciones y precio del traslado. |
| `datos/actividadesAdicionales.js` | Lista de actividades. Cada una tiene el `destinoId` de su destino. |
| `datos/puntosRecojo.js` | Dirección del mapa de puntos de recojo (es igual para todos los destinos). |
| `utilidades/comunes.js` | Escribe el año del pie y llena la lista de destinos de los formularios. |
| `utilidades/carrito.js` | Cálculos del carrito: traslado, subtotales, total y formato `S/ 0.00`. |
| `utilidades/validaciones.js` | Revisa cada campo del formulario y devuelve su mensaje de error. |
| `paginas/pagInicio.js` | Dibuja los destinos destacados de la portada. |
| `paginas/pagDestinos.js` | Dibuja las tarjetas y llena la ficha emergente con su carrusel. |
| `paginas/pagActividades.js` | Filtra las actividades por destino y dibuja sus tarjetas. |
| `paginas/pagReservar.js` | Maneja el formulario, el carrito, las validaciones y el resumen. |

## Cómo se pasan datos entre páginas

- `destinos.html#destinoLomas`: baja hasta la tarjeta de ese destino («Descubrir» y «Ver destino»).
- `actividades.html?destino=destinoLomas`: abre Actividades con el filtro puesto.
- `reservar.html?destino=destinoLomas`: abre el formulario con el destino elegido («Reservar»).

## Cómo agregar un destino o una actividad

Se edita solo `js/datos/`. No hace falta tocar el HTML.

1. **Destino:** copia un objeto de `js/datos/destinos.js`, dale un `id` nuevo (por ejemplo `destinoChaclacayo`) y cambia sus datos. Si quieres que aparezca en Inicio, pon `destacado: true`. Si tiene ficha, agrega `itinerario` y `carrusel`.
2. **Actividad:** copia un objeto de `js/datos/actividadesAdicionales.js`, dale un `id` nuevo (con prefijo `actividad`) y en `destinoId` pon el `id` del destino al que pertenece.
3. Las fotos van en `imagenes/` y se escriben con ruta relativa: `"imagenes/mi-foto.jpg"`. Nunca con `/` al inicio, porque no funciona al abrir con doble clic.

## Documentos del grupo

El informe y los wireframes están en el [Drive del grupo](https://drive.google.com/open?id=1O8suXa0BqZWtSUtbqyHdLAbKf54Qj0pX&usp=drive_fs).
