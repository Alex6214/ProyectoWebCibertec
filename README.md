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

1. Usa **Reservar** en una tarjeta de Experiencias para abrir el carrito con esa actividad preseleccionada. También puedes elegirla directamente en Reservar. Indica la fecha y la cantidad de personas.
2. Agrega la actividad al carrito. Puedes ajustar cantidades, quitar actividades y revisar el total estimado en soles.
3. Completa los datos de contacto y descarga el resumen de la solicitud en formato `.txt`.

El presupuesto se puede imprimir antes de completar los datos de contacto. El carrito admite de **1 a 15 personas por experiencia y fecha**. La selección se conserva en el navegador mediante `localStorage`. Los datos de contacto se usan para generar el resumen y el visitante puede compartirlo con AdrenaLima para consultar disponibilidad.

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
3. Entra a **Reservar** para probar el carrito. Bootstrap 5.3.3 y Bootstrap Icons 1.13.2 se cargan desde los archivos incluidos en el proyecto.

## Estructura

| Archivo o carpeta | Contenido |
| :--- | :--- |
| `index.html` | Portada, destinos destacados y acceso a reservas |
| `paginas/destinos.html` | Cinco destinos y fichas con carrusel e itinerario |
| `paginas/actividades.html` | Catorce actividades con filtros por destino y categoría |
| `paginas/reservar.html` | Selección de actividades, carrito y solicitud |
| `css/` | Bootstrap, Bootstrap Icons, fuentes y estilos visuales de AdrenaLima |
| `js/bootstrap.bundle.min.js` | Menú móvil de Bootstrap |
| `js/catalogo.js` | Datos centralizados de destinos y actividades |
| `js/componentes.js` | Fichas, carruseles y catálogo con React |
| `js/app.js` | Validación, carrito, impresión y descarga |
| `imagenes/` | Logo y fotografías del sitio |

Las cuatro páginas comparten la navegación y el pie de página. Si modificas estos elementos, aplica el cambio en cada HTML.

## React y JavaScript

React 18 se carga localmente en Destinos y Actividades. Los componentes administran el estado de los filtros y el carrusel de la ficha. El formulario dependiente de destino y actividad y el carrito se ejecutan con JavaScript en Reservar.

La carta de Atushita es una propuesta académica pendiente de validación territorial. Los horarios, precios y puntos de encuentro del prototipo son referenciales.

Los documentos actualizados se incluyen con la entrega. Los materiales de referencia iniciales están en el [Drive del grupo](https://drive.google.com/open?id=1O8suXa0BqZWtSUtbqyHdLAbKf54Qj0pX&usp=drive_fs).

<div align="center">
  <sub>AdrenaLima · Cibertec 2026</sub>
</div>
