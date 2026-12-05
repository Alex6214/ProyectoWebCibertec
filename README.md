# AdrenaLima · Website

Sitio web para descubrir y solicitar experiencias de aventura de un día en Lima. Proyecto del curso **Desarrollo de Entornos Web** (Cibertec, 2026).

> **En desarrollo.** Versión actual: HTML + Bootstrap 5.3.3 + JavaScript. La siguiente etapa es migrar el sitio a una SPA con **React**.

📁 **Informe del proyecto y wireframes:** están en el [Drive del grupo](https://drive.google.com/open?id=1O8suXa0BqZWtSUtbqyHdLAbKf54Qj0pX&usp=drive_fs).

## Estructura

```
├── index.html               # Inicio: portada, 3 destinos destacados y enlace a Reservar
├── paginas/
│   ├── destinos.html        # 4 tarjetas de destinos y aviso de temporadas
│   ├── experiencias.html    # 6 experiencias con filtro por categoría
│   └── reservas.html        # Formulario de solicitud de reserva
├── css/
│   ├── bootstrap.min.css        # Bootstrap 5.3.3 (local, sin CDN)
│   ├── bootstrap-icons.min.css  # Bootstrap Icons 1.13.2
│   └── fonts/                   # Fuentes de los íconos
├── js/
│   ├── bootstrap.bundle.min.js  # Librería de Bootstrap (menú móvil)
│   └── app.js                   # Lógica propia del sitio
└── imagenes/                # Logo y fotos de destinos y experiencias
```

Las 4 páginas comparten la misma barra de navegación y el mismo pie de página. Si cambias uno, cámbialo en todas.

## JavaScript (`js/app.js`)

Un solo archivo para todas las páginas. Al cargar el HTML (`DOMContentLoaded`) se ejecuta:

| Función | Página | Qué hace |
|---|---|---|
| `ponerAnio()` | Todas | Escribe el año actual en los elementos con `data-year` (pie de página). |
| `activarFiltros()` | Experiencias | Los botones con `data-filter` ocultan con `d-none` las tarjetas cuyo `data-category` no coincide. |
| `ponerFechaMinima()` | Reservar | Pone la fecha de hoy como mínimo en `#fecha`. |

Al enviar `#bookingForm` se cancela la recarga (`preventDefault`) y corre `prepararSolicitud()`:

```
obtenerDatos() → validarDatos() / validarFecha() → mostrarError()  ó  mostrarResultado() + mostrarMensaje()
```

- **Validaciones:** campos vacíos, nombre de al menos 3 letras, correo con `@` y `.`, entre 1 y 15 personas, fecha no pasada y casilla `#acepto` marcada.
- **Salida:** los errores y el aviso de éxito van en `#mensaje`; el resumen, en `#bookingResult` (se le quita `d-none`).
- El formulario **no envía ni guarda datos**: todo queda en el navegador.

> `app.js` busca los elementos por su `id` o atributo `data-*`. Si cambias alguno en el HTML, actualízalo también en `app.js`.

## Cómo verlo

Abre `index.html` en el navegador (o usa Live Server en VS Code).

## Pendientes

- Migrar las 4 páginas a componentes de React.
- Corregir el desborde horizontal de `index.html` en celular (`row g-5` → `row g-4 g-lg-5`).
- Corregir el favicon de las páginas internas (`assets/logo.svg` no existe).

> Precios y actividades son referenciales (proyecto académico).
