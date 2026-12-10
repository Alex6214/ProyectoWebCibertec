/*
 * destinos.js
 * Qué hace: guarda los datos de cada destino en un arreglo de objetos.
 * Reemplaza: las tarjetas escritas a mano en index.html y en paginas/destinos.html.
 * Recibe (props): no es un componente; Inicio.jsx y Destinos.jsx importan este arreglo.
 *
 * Campos de cada destino:
 *   id          → id del HTML; permite bajar hasta la tarjeta desde «Descubrir».
 *   color       → color de Bootstrap para la etiqueta (info, success, warning, primary).
 *   zona, descripcion, iconos → se usan en la vista Destinos (tarjeta completa).
 *   destacado, categoria, resumen → se usan en Inicio (tarjeta resumida).
 */
const destinos = [
  {
    id: "destinoCosta",
    nombre: "Costa Verde",
    imagen: "/imagenes/costa-verde.webp",
    alt: "Vista panorámica de la costa de Lima",
    color: "info",
    zona: "Miraflores y Barranco",
    descripcion:
      "Un recorrido junto al océano Pacífico, con miradores, parques y playas urbanas. Ideal para caminar, tomar fotografías y contemplar el atardecer.",
    iconos: [
      { icono: "bi-camera", texto: "Miradores" },
      { icono: "bi-water", texto: "Mar" },
    ],
    destacado: true,
    categoria: "Costa",
    resumen: "Acantilados, mar y atardeceres para disfrutar la ciudad desde otra perspectiva.",
  },
  {
    id: "destinoLomas",
    nombre: "Lomas de Lúcumo",
    imagen: "/imagenes/lomas-de-lucumo.jpg",
    alt: "Paisaje de lomas verdes",
    color: "success",
    zona: "Pachacámac",
    descripcion:
      "Un espacio natural perfecto para practicar trekking, observar formaciones rocosas y disfrutar de la vegetación de temporada.",
    iconos: [
      { icono: "bi-signpost-split", texto: "Senderismo" },
      { icono: "bi-tree", texto: "Naturaleza" },
    ],
    destacado: true,
    categoria: "Naturaleza",
    resumen: "Caminos naturales, formaciones rocosas y vistas para respirar aire puro.",
  },
  {
    id: "destinoLunahuana",
    nombre: "Lunahuaná",
    imagen: "/imagenes/lunahuana.jpg",
    alt: "Valle con río y montañas",
    color: "warning",
    zona: "Cañete",
    descripcion:
      "Valle conocido por sus paisajes, viñedos y actividades de aventura en el río Cañete, como el canotaje en zonas habilitadas.",
    iconos: [
      { icono: "bi-water", texto: "Río" },
      { icono: "bi-compass", texto: "Aventura" },
    ],
    destacado: true,
    categoria: "Aventura",
    resumen: "Un destino ideal para combinar río, campo, gastronomía y adrenalina.",
  },
  {
    id: "destinoCieneguilla",
    nombre: "Valle de Cieneguilla",
    imagen: "/imagenes/valle-de-cieneguilla.png",
    alt: "Paisaje natural de montaña",
    color: "primary",
    zona: "Cieneguilla",
    descripcion:
      "Un entorno de valle y campo para disfrutar de paseos, gastronomía campestre y actividades al aire libre.",
    iconos: [
      { icono: "bi-sun", texto: "Aire libre" },
      { icono: "bi-egg-fried", texto: "Gastronomía" },
    ],
    // No aparece en Inicio, igual que en el sitio original.
    destacado: false,
    categoria: "",
    resumen: "",
  },
]

export default destinos
