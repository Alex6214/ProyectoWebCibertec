# AdrenaLima · Vite + React

Sitio de turismo de aventura en Lima, Perú (proyecto académico de Cibertec). Es la versión en **React** del sitio hecho con HTML, Bootstrap y JavaScript, con 4 vistas en una sola página que se navega sin recargar:

- **Inicio** · portada y destinos destacados.
- **Destinos** · los 4 destinos con su descripción.
- **Actividades adicionales** («Actividades» en el menú) · tarjetas filtradas por destino.
- **Reserva tu viaje** · formulario con carrito: traslado obligatorio, actividades adicionales del destino elegido, total a pagar y errores junto a cada campo.

## Estructura de `src/`

```
src/
├── main.jsx          # importa Bootstrap y dibuja <App />
├── App.jsx           # guarda la vista activa y decide qué vista mostrar
├── datos/            # destinos.js y actividadesAdicionales.js (cada actividad guarda su destinoId)
├── utilidades/       # carrito.js (traslado, subtotales, total) y validaciones.js (un mensaje por campo)
├── componentes/      # BarraNavegacion, PiePagina, EncabezadoPagina, TarjetaDestino, TarjetaActividad,
│                     # FiltroDestinos, FormularioReserva, SelectorActividades, CarritoActividades,
│                     # ResumenSolicitud
└── vistas/           # Inicio, Destinos, ActividadesAdicionales, Reservar
```

Las imágenes están en `public/imagenes/`.

## Documentación

- [docs/MIGRACION.md](docs/MIGRACION.md): qué cambió respecto al sitio original, cómo fluye la app, los conceptos de React usados y los cambios posteriores (carrito y actividades por destino).
- [docs/ACTUALIZAR_ACTIVIDADES.md](docs/ACTUALIZAR_ACTIVIDADES.md): cómo agregar, mover, quitar o cambiar el precio de una actividad y cómo agregar un destino.

## Comandos

```bash
cd react-app     # entra a la carpeta del sitio, donde está package.json
npm install      # instala las dependencias (solo la primera vez)
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # versión final en dist/
npm run lint     # revisa el código con ESLint
```

## Documentos del grupo

El informe y los wireframes están en el [Drive del grupo](https://drive.google.com/open?id=1O8suXa0BqZWtSUtbqyHdLAbKf54Qj0pX&usp=drive_fs).
