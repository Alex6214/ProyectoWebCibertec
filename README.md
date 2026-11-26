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
