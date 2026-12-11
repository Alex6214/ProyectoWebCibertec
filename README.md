<div align="center">
  <img src="imagenes/adrenalima-banner.png" width="100%" alt="AdrenaLima · Vive la aventura. Costa Verde y parapente al atardecer en pixel art.">
  <h1>AdrenaLima</h1>
  <p><strong>Experiencias de aventura de un día en Lima, Perú</strong></p>
  <p>Proyecto del curso <strong>Desarrollo de Entornos Web</strong> · Cibertec, 2026</p>
  <p>
    <a href="#destinos"><img src="https://img.shields.io/badge/EXPLORAR-DESTINOS-0589A4?style=for-the-badge" alt="Explorar destinos"></a>
    <a href="#carrito-de-reservas"><img src="https://img.shields.io/badge/VER-CARRITO-9E037C?style=for-the-badge" alt="Ver carrito de reservas"></a>
    <a href="#abrir-el-sitio"><img src="https://img.shields.io/badge/ABRIR-SITIO-875500?style=for-the-badge" alt="Abrir el sitio"></a>
  </p>
  <p><kbd>HTML</kbd> <kbd>BOOTSTRAP 5.3.3</kbd> <kbd>JAVASCRIPT</kbd> <kbd>EN DESARROLLO</kbd></p>
</div>

---

## Destinos

<table>
  <tr>
    <td width="50%" align="center">
      <img src="imagenes/lomas-de-lucumo.webp" alt="Paisaje de las Lomas de Lúcumo en Pachacámac" width="370"><br>
      <strong>🟩 Lomas de Lúcumo</strong><br>
      <sub>Senderos y vegetación de temporada en Pachacámac.</sub>
    </td>
    <td width="50%" align="center">
      <img src="imagenes/lunahuana.webp" alt="Valle de Lunahuaná rodeado de montañas" width="370"><br>
      <strong>🟦 Lunahuaná</strong><br>
      <sub>Valle y canotaje en el río Cañete.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="imagenes/Costa-Verde.webp" alt="Acantilados y playas urbanas de la Costa Verde" width="370"><br>
      <strong>🟨 Costa Verde</strong><br>
      <sub>Miradores, acantilados y playas urbanas.</sub>
    </td>
    <td width="50%" align="center">
      <img src="imagenes/Valle%20de%20Cieneguilla.webp" alt="Paisaje del valle de Cieneguilla" width="370"><br>
      <strong>🟧 Valle de Cieneguilla</strong><br>
      <sub>Paseos al aire libre y gastronomía campestre.</sub>
    </td>
  </tr>
</table>

## Carrito de reservas

1. Elige una experiencia, una fecha y la cantidad de personas.
2. Agrega la actividad al carrito. Puedes ajustar cantidades, quitar actividades y revisar el total estimado en soles.
3. Completa los datos de contacto y descarga el resumen de la solicitud en formato `.txt`.

El carrito admite de **1 a 15 personas por experiencia y fecha**. La selección se conserva en el navegador mediante `localStorage`. Los datos de contacto se usan para generar el resumen y el visitante puede compartirlo con AdrenaLima para consultar disponibilidad.

| Experiencia | Precio referencial por persona |
| :--- | ---: |
| Canotaje en Lunahuaná | Desde S/ 90 |
| Trekking en Lomas de Lúcumo | Desde S/ 45 |
| Cuatrimotos en Cieneguilla | Desde S/ 120 |
| Parapente en Costa Verde | Desde S/ 250 |
| Ruta fotográfica | Desde S/ 35 |
| Día de playa | Desde S/ 30 |

> Los precios y las actividades son referenciales para el proyecto académico.

## Abrir el sitio

1. Extrae el ZIP completo o abre la carpeta del repositorio.
2. Abre `index.html` en el navegador. También puedes usar **Live Server** en VS Code.
3. Entra a **Reservar** para probar el carrito. La versión empaquetada carga Bootstrap y Bootstrap Icons desde CDN.

## Estructura

| Archivo o carpeta | Contenido |
| :--- | :--- |
| `index.html` | Portada, destinos destacados y acceso a reservas |
| `destinos.html` | Cuatro destinos de Lima y sus alrededores |
| `experiencias.html` | Seis actividades con filtros de agua, naturaleza y aventura |
| `reservas.html` | Selección de actividades, carrito y solicitud |
| `js/app.js` | Año del pie de página, filtros y lógica del carrito |
| `imagenes/` | Logo y fotografías del sitio |

Las cuatro páginas comparten la navegación y el pie de página. Si modificas estos elementos, aplica el cambio en cada HTML.

## JavaScript

| Acción | Implementación en `js/app.js` |
| :--- | :--- |
| Actualizar el año | El script rellena los elementos con `data-year`. |
| Filtrar experiencias | `filterExperiences()` compara `data-filter` con `data-category` y actualiza la visibilidad de las tarjetas. |
| Cargar y agregar experiencias | `cargarExperiencias()` llena el catálogo. `agregarReserva()` valida fecha y cantidad antes de actualizar la selección. |
| Mostrar el carrito | `mostrarReservas()` actualiza las filas. `calcularSubtotal()` y `actualizarTotal()` presentan los importes. |
| Conservar la selección | `guardarCarrito()` guarda las reservas en `localStorage`. |
| Preparar la solicitud | El formulario de contacto genera un resumen descargable. |

## Próximos pasos

- Migrar las cuatro páginas a una SPA con **React**.
- Revisar el desborde horizontal de la portada en pantallas pequeñas y ajustar el espaciado de la fila principal.

El informe y los wireframes están en el [Drive del grupo](https://drive.google.com/open?id=1O8suXa0BqZWtSUtbqyHdLAbKf54Qj0pX&usp=drive_fs).

<div align="center">
  <sub>AdrenaLima · Cibertec 2026</sub>
</div>
