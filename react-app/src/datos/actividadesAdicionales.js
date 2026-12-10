/*
 * actividadesAdicionales.js
 * Qué hace: guarda los datos de cada actividad adicional en un arreglo de objetos.
 * Reemplaza: las tarjetas escritas a mano en paginas/experiencias.html (sitio original) y las opciones del <select> de reservas.html.
 * Recibe (props): no es un componente; ActividadesAdicionales.jsx y FormularioReserva.jsx importan este arreglo.
 *
 * Campos de cada actividad:
 *   id        → identificador único con prefijo "actividad"; lo usará el carrito para no repetirla.
 *   destinoId → id del destino en datos/destinos.js. Es el ÚNICO lugar donde se dice a qué destino
 *               pertenece la actividad: el filtro de tarjetas y el formulario leen este mismo campo.
 *   precio    → número en soles por persona; el texto «Desde S/ 90.00» se arma al mostrarlo.
 *   requisitos → texto opcional (edad, salud); solo algunas actividades lo tienen.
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
    // Datos tomados de la hoja «Autisha» de fichas destinos/Fichas.xlsx (sección «3. Actividad adicional»).
    id: "actividadPuentingAutisha",
    nombre: "Puenting en el puente Autisha",
    destinoId: "destinoAutisha",
    precio: 100,
    imagen: "/imagenes/puenting-autisha-portada.png",
    alt: "Persona saltando en puenting desde el puente Autisha mientras los instructores la sueltan desde la baranda",
    descripcion: "Salta desde el puente Autisha con arnés y cuerdas, bajo la supervisión de instructores.",
    duracion: "1 hora y media",
    requisitos: "Mayores de 18 años. No apto para personas con problemas de salud o discapacidad grave.",
  },
]

export default actividadesAdicionales
