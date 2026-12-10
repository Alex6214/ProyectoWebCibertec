/*
 * actividadesAdicionales.js
 * Qué hace: guarda los datos de cada actividad adicional en un arreglo de objetos.
 * Reemplaza: las 6 tarjetas escritas a mano en paginas/experiencias.html (sitio original) y las opciones del <select> de reservas.html.
 * Recibe (props): no es un componente; ActividadesAdicionales.jsx y FormularioReserva.jsx importan este arreglo.
 *
 * Campos de cada actividad:
 *   categoria → valor que usa el filtro ("agua", "naturaleza" o "aventura"); antes era data-category.
 *   etiqueta  → texto que se ve en la tarjeta ("Agua", "Naturaleza", "Aventura").
 *   color     → color de Bootstrap para la etiqueta (info, success, warning).
 */
const actividadesAdicionales = [
  {
    nombre: "Canotaje en Lunahuaná",
    categoria: "agua",
    etiqueta: "Agua",
    color: "info",
    imagen: "/imagenes/canotaje-en-lunahuana.jpg",
    alt: "Río en un valle",
    descripcion: "Desciende por tramos habilitados del río Cañete acompañado por operadores especializados.",
    precio: "Desde S/ 90",
    duracion: "Medio día",
  },
  {
    nombre: "Trekking en Lomas de Lúcumo",
    categoria: "naturaleza",
    etiqueta: "Naturaleza",
    color: "success",
    imagen: "/imagenes/trekking-en-lomas-de-lucumo.jpg",
    alt: "Sendero entre montañas",
    descripcion: "Recorre senderos, observa el paisaje y disfruta una jornada de caminata.",
    precio: "Desde S/ 45",
    duracion: "4–5 horas",
  },
  {
    nombre: "Cuatrimotos en Cieneguilla",
    categoria: "aventura",
    etiqueta: "Aventura",
    color: "warning",
    imagen: "/imagenes/cuatrimotos-en-cieneguilla.png",
    alt: "Paisaje abierto para aventura",
    descripcion: "Explora rutas autorizadas en una experiencia guiada al aire libre.",
    precio: "Desde S/ 120",
    duracion: "2 horas",
  },
  {
    nombre: "Parapente en Costa Verde",
    categoria: "aventura",
    etiqueta: "Aventura",
    color: "warning",
    imagen: "/imagenes/parapente-en-costa-verde.png",
    alt: "Costa del Pacífico",
    descripcion: "Contempla la costa desde el aire con un piloto y proveedor autorizado.",
    precio: "Desde S/ 250",
    duracion: "Según clima",
  },
  {
    nombre: "Ruta fotográfica",
    categoria: "naturaleza",
    etiqueta: "Naturaleza",
    color: "success",
    imagen: "/imagenes/ruta-fotografica.png",
    alt: "Fauna en paisaje natural",
    descripcion: "Descubre rincones naturales y practica fotografía de paisaje.",
    precio: "Desde S/ 35",
    duracion: "3 horas",
  },
  {
    nombre: "Día de playa",
    categoria: "agua",
    etiqueta: "Agua",
    color: "info",
    imagen: "/imagenes/dia-de-playa.jpg",
    alt: "Olas del océano",
    descripcion: "Disfruta el litoral limeño y sus paisajes costeros.",
    precio: "Desde S/ 30",
    duracion: "Medio día",
  },
]

export default actividadesAdicionales
