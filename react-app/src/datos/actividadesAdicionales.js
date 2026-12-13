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
    imagen: "/imagenes/lomas-trekking-portada.jpg",
    alt: "Excursionistas caminando por un sendero entre lomas cubiertas de flores amarillas",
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
    imagen: "/imagenes/lomas-ciclismo-portada.jpg",
    alt: "Grupo de ciclistas con casco y bicicletas de montaña en un camino de tierra frente a un valle verde",
    descripcion: "Recorre en bicicleta de montaña los caminos de tierra de Quebrada Verde, con casco y guía.",
    duracion: "2 horas",
    requisitos: "Mayores de 14 años. Saber manejar bicicleta.",
  },
  {
    // Datos tomados de la hoja «Valle de Cieneguilla» de Fichas.xlsx (sección «3. Actividad adicional»).
    // El precio es propuesto por el equipo, no una tarifa oficial.
    id: "actividadCaminataChontay",
    nombre: "Caminata por el Camino Inca de Chontay",
    destinoId: "destinoCieneguilla",
    precio: 20,
    imagen: "/imagenes/cieneguilla-chontay-portada.png",
    alt: "Vista de andenes y senderos del Camino Inca de Chontay en la ladera del valle",
    descripcion: "Explora, con acompañamiento local, un tramo del Qhapaq Ñan en Santa Rosa de Chontay. Conoce su función histórica y observa el paisaje del valle, sin salir de los senderos habilitados.",
    duracion: "45 a 60 minutos de caminata (1 h 45 min con traslados, referencial)",
    requisitos: "Desde 12 años (propuesta), menores acompañados; calzado con agarre, agua y condición física compatible con terreno irregular. Sujeto a clima, acceso y autorización.",
  },
]

export default actividadesAdicionales
