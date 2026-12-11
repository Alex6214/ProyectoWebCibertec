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
  {
    // Datos tomados de la hoja «Lomas de Lúcumo» de fichas destinos/Fichas.xlsx (sección «3. Actividad adicional», 1 de 3).
    // Conserva el id que ya tenía para no romper el carrito.
    id: "actividadTrekking",
    nombre: "Trekking extendido en Lomas de Lúcumo",
    destinoId: "destinoLomas",
    precio: 45,
    imagen: "/imagenes/trekking-lomas-portada.png",
    alt: "Grupo de excursionistas subiendo una ladera verde de las lomas entre la neblina",
    descripcion: "Continúa la caminata hasta la parte alta de las lomas, con vistas al valle de Lurín y a las formaciones rocosas.",
    duracion: "2 horas",
    requisitos: "Buena condición física. Mayores de 12 años.",
  },
  {
    // Sección «3. Actividad adicional», 2 de 3.
    id: "actividadCiclismoLomas",
    nombre: "Ciclismo de montaña en Quebrada Verde",
    destinoId: "destinoLomas",
    precio: 60,
    imagen: "/imagenes/ciclismo-lomas-portada.png",
    alt: "Dos ciclistas con casco junto a sus bicicletas de montaña en un camino de tierra frente a un valle verde",
    descripcion: "Recorre en bicicleta de montaña los caminos de tierra de Quebrada Verde, con casco y guía.",
    duracion: "2 horas",
    requisitos: "Mayores de 14 años. Saber manejar bicicleta.",
  },
  {
    // Sección «3. Actividad adicional», 3 de 3 (sin requisitos).
    id: "actividadAvesLomas",
    nombre: "Observación de aves y flora en las lomas",
    destinoId: "destinoLomas",
    precio: 35,
    imagen: "/imagenes/aves-lomas-portada.png",
    alt: "Persona observando con binoculares un ave pequeña posada en una rama al amanecer",
    descripcion: "Recorrido tranquilo con guía y binoculares para reconocer aves y plantas propias de las lomas costeras.",
    duracion: "2 horas",
  },
]

export default actividadesAdicionales
