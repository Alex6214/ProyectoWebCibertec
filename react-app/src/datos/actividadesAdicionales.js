/*
 * actividadesAdicionales.js
 * Qué hace: guarda los datos de cada actividad adicional en un arreglo de objetos.
 * Reemplaza: las 6 tarjetas escritas a mano en paginas/experiencias.html (sitio original) y las opciones del <select> de reservas.html.
 * Recibe (props): no es un componente; ActividadesAdicionales.jsx y FormularioReserva.jsx importan este arreglo.
 *
 * Campos de cada actividad:
 *   id        → identificador único con prefijo "actividad"; lo usará el carrito para no repetirla.
 *   destinoId → id del destino en datos/destinos.js. Es el ÚNICO lugar donde se dice a qué destino
 *               pertenece la actividad: el filtro de tarjetas y el formulario leen este mismo campo.
 *   precio    → número en soles por persona; el texto «Desde S/ 90.00» se arma al mostrarlo.
 */
const actividadesAdicionales = [
  {
    id: "actividadCanotaje",
    nombre: "Canotaje en Lunahuaná",
    destinoId: "destinoLunahuana",
    precio: 90,
    imagen: "/imagenes/canotaje-en-lunahuana.jpg",
    alt: "Río en un valle",
    descripcion: "Desciende por tramos habilitados del río Cañete acompañado por operadores especializados.",
    duracion: "Medio día",
  },
  {
    id: "actividadTrekking",
    nombre: "Trekking en Lomas de Lúcumo",
    destinoId: "destinoLomas",
    precio: 45,
    imagen: "/imagenes/trekking-en-lomas-de-lucumo.jpg",
    alt: "Sendero entre montañas",
    descripcion: "Recorre senderos, observa el paisaje y disfruta una jornada de caminata.",
    duracion: "4–5 horas",
  },
  {
    id: "actividadCuatrimotos",
    nombre: "Cuatrimotos en Cieneguilla",
    destinoId: "destinoCieneguilla",
    precio: 120,
    imagen: "/imagenes/cuatrimotos-en-cieneguilla.png",
    alt: "Paisaje abierto para aventura",
    descripcion: "Explora rutas autorizadas en una experiencia guiada al aire libre.",
    duracion: "2 horas",
  },
  {
    id: "actividadParapente",
    nombre: "Parapente en Costa Verde",
    destinoId: "destinoCosta",
    precio: 250,
    imagen: "/imagenes/parapente-en-costa-verde.png",
    alt: "Costa del Pacífico",
    descripcion: "Contempla la costa desde el aire con un piloto y proveedor autorizado.",
    duracion: "Según clima",
  },
  {
    id: "actividadRutaFotografica",
    nombre: "Ruta fotográfica",
    destinoId: "destinoCosta",
    precio: 35,
    imagen: "/imagenes/ruta-fotografica.png",
    alt: "Fauna en paisaje natural",
    descripcion: "Descubre rincones naturales y practica fotografía de paisaje.",
    duracion: "3 horas",
  },
  {
    id: "actividadDiaPlaya",
    nombre: "Día de playa",
    destinoId: "destinoCosta",
    precio: 30,
    imagen: "/imagenes/dia-de-playa.jpg",
    alt: "Olas del océano",
    descripcion: "Disfruta el litoral limeño y sus paisajes costeros.",
    duracion: "Medio día",
  },
]

export default actividadesAdicionales
