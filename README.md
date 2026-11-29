# AdrenaLima · Website

Maquetación estática del website **AdrenaLima** (excursiones y paquetes de aventura de un día en Lima), construida a partir del documento *Wireframes de AdrenaLima* para el curso Desarrollo de entornos web de Cibertec.

> Etapa actual: **solo HTML + Bootstrap 5.3**. No hay JavaScript propio todavía; solo se carga la librería de Bootstrap.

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
│   ├── bootstrap.min.css       # Bootstrap 5.3.9 (descargar, ver abajo)
│   ├── bootstrap-icons.min.css # Bootstrap Icons (descargar, ver abajo)
│   ├── fonts/                  # Fuentes de Bootstrap Icons (.woff2 y .woff)
│   └── styles.css              # Solo variables de Bootstrap con los colores de la guía
├── js/
│   └── bootstrap.bundle.min.js # Librería de Bootstrap 5.3.9 (descargar, ver abajo)
└── images/                     # Logo e ilustraciones SVG
```

## Archivos de Bootstrap que hay que descargar

Las páginas enlazan Bootstrap desde las carpetas `css` y `js`, no desde el CDN.

1. **Bootstrap 5.3.9**: descarga el *Compiled CSS and JS* desde <https://getbootstrap.com/docs/5.3/getting-started/download/>.
   - Copia `css/bootstrap.min.css` a la carpeta `css/` del proyecto.
   - Copia `js/bootstrap.bundle.min.js` a la carpeta `js/` del proyecto.
2. **Bootstrap Icons**: descarga el zip desde <https://github.com/twbs/icons/releases/latest>.
   - Copia `font/bootstrap-icons.min.css` a `css/`.
   - Copia la carpeta `font/fonts/` (con `bootstrap-icons.woff2` y `bootstrap-icons.woff`) a `css/fonts/`.

## Tecnologías

- Bootstrap 5.3.9 (CSS y `bootstrap.bundle.min.js`) en archivos locales
- Bootstrap Icons en archivos locales
- Google Fonts: **Poppins** para títulos; el texto usa la fuente del sistema (`system-ui`), como pide la guía visual

## Colores (variables en `css/styles.css`)

`styles.css` no crea componentes: solo cambia variables de Bootstrap para que sus clases usen la paleta de la guía.

| Clase de Bootstrap | Color de la guía | Uso |
|---|---|---|
| `primary` | Petróleo `#0F4C54` | Enlaces, botón primario, insignias |
| `dark` | Petróleo profundo `#11343A` | Barra, portada y pie |
| `warning` | Ámbar `#E6A65C` | Acentos sobre fondo oscuro, dificultad moderada |
| `success` | Verde ladera `#2F6B4F` | Fácil, confirmada |
| `danger` | `#9B2C20` | Errores, exigente, cancelada |
| `bg-body-tertiary` | Bruma `#EBF1EF` | Fondos suaves |
| `btn-terracota` | Terracota `#AA4C2C` (hover `#8F3F24`) | Única acción principal por pantalla |

## Componentes de Bootstrap usados

- **Menú móvil:** `navbar` + `collapse`.
- **Acordeón** (detalle de excursión): `accordion`.
- **Aviso de éxito** (Mis reservas): `alert-dismissible` con `btn-close`.
- Los estados de error, vacío y éxito de los wireframes se muestran de forma estática como ejemplo.

## Cómo verlo

Abre `index.html` en el navegador, o levanta un servidor local:

```bash
python3 -m http.server 5500
```

y entra a <http://localhost:5500>.

> Todos los precios, fechas, cupos y contactos son datos de muestra.
