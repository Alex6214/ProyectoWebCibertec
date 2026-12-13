<<<<<<< HEAD
# AdrenaLima · Sitio web

Maquetación estática del sitio **AdrenaLima** (excursiones y paquetes de aventura de un día en Lima), construida a partir del documento *Wireframes de AdrenaLima* para el curso Desarrollo de entornos web — Cibertec.

> Etapa actual: **solo HTML + CSS con Bootstrap 5.3**. No hay JavaScript todavía.

## Estructura

```
Proyecto Web Cibertec/
├── index.html                  # 01 · Inicio (/)
├── pages/
│   ├── excursiones.html        # 02 · Excursiones (/excursiones)
│   ├── excursion-detalle.html  # 03 · Detalle de excursión (/excursiones/:id)
│   ├── paquetes.html           # 04 · Paquetes turísticos (/paquetes)
│   ├── paquete-detalle.html    # 05 · Detalle de paquete (/paquetes/:id)
│   ├── reservar.html           # 06 · Reservar (/reservar)
│   ├── login.html              # 07 · Iniciar sesión / Registro (/login)
│   ├── confirmacion.html       # 08 · Confirmación (protegida)
│   ├── mis-reservas.html       # 09 · Mis reservas (protegida)
│   └── reserva-detalle.html    # 10 · Detalle de reserva (protegida)
├── css/
│   └── styles.css              # Estilos propios (variables de marca + componentes)
├── js/                         # Reservado para la siguiente etapa
└── images/                     # Logo e ilustraciones SVG (aire, agua, tierra, naturaleza, hero, mapa)
```

## Tecnologías

- [Bootstrap 5.3.3](https://getbootstrap.com/) (solo CSS, por CDN)
- [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/)
- Google Fonts: **Poppins** (títulos) e **Inter** (texto)

## Guía visual (variables en `css/styles.css`)

| Token | Color | Uso |
|---|---|---|
| `--al-petroleo` | `#12343b` | Header, footer, títulos, botón primario |
| `--al-terracota` | `#b0472a` | Acción principal (Reservar, Confirmar) |
| `--al-ambar` | `#e8a65a` | Acentos, "Lima" del logo, enlaces de cuenta |
| `--al-menta` | `#7fb8a8` | Detalles e ilustraciones |
| `--al-menta-claro` | `#e6f0ed` | Fondos de encabezados y secciones |
| `--al-crema` | `#f7f5f0` | Fondo general |

## Componentes sin JavaScript

- **Menú móvil:** usa un `checkbox` + `label` y el selector CSS `:checked`.
- **Acordeones** (detalle de excursión): elementos nativos `<details>` / `<summary>`.
- Los estados de error, vacío y éxito de los wireframes se muestran de forma estática como ejemplo.

Cuando se agregue JavaScript se puede incluir `bootstrap.bundle.min.js` y reemplazar el menú por el `collapse` de Bootstrap.

## Cómo verlo

Abre `index.html` en el navegador, o levanta un servidor local:

```bash
python3 -m http.server 5500
```

y entra a <http://localhost:5500>.

> Todos los precios, fechas, cupos y contactos son datos de muestra.
# ProyectoWebCibertec
=======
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
>>>>>>> JavaScript
