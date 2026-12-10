# AdrenaLima · Vite + React

Sitio de turismo de aventura en Lima, Perú (proyecto académico de Cibertec). Es la versión en **React** del sitio hecho con HTML, Bootstrap y JavaScript: tiene las mismas 4 vistas (**Inicio, Destinos, Actividades adicionales y Reservar**) en una sola página que se navega sin recargar.

## Estructura de `src/`

```
src/
├── main.jsx          # importa Bootstrap y dibuja <App />
├── App.jsx           # guarda la vista activa y decide qué vista mostrar
├── datos/            # destinos.js y actividadesAdicionales.js: arreglos con el contenido de las tarjetas
├── utilidades/       # validaciones.js: validarDatos, validarFecha, fechaMinimaHoy
├── componentes/      # BarraNavegacion, PiePagina, EncabezadoPagina, TarjetaDestino,
│                     # TarjetaActividad, FiltroCategorias, FormularioReserva, ResumenSolicitud
└── vistas/           # Inicio, Destinos, ActividadesAdicionales, Reservar
```

Las imágenes están en `public/imagenes/`. La explicación de cada cambio y de los conceptos de React está en [docs/MIGRACION.md](docs/MIGRACION.md).

## Comandos

```bash
npm install      # instala las dependencias (solo la primera vez)
cd react-app     # nos situamos en la carpeta con las dependencias del sitio web
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # versión final en dist/
npm run lint     # revisa el código con ESLint
```

## Documentos del grupo

El informe y los wireframes están en el [Drive del grupo](https://drive.google.com/open?id=1O8suXa0BqZWtSUtbqyHdLAbKf54Qj0pX&usp=drive_fs).
