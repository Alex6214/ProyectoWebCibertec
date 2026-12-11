/*
 * destinos.js
 * Qué hace: guarda los datos de cada destino en un arreglo de objetos.
 * Reemplaza: las tarjetas escritas a mano en index.html y en paginas/destinos.html.
 * Recibe (props): no es un componente; Inicio.jsx, Destinos.jsx, ActividadesAdicionales.jsx y
 *                 FiltroDestinos.jsx importan este arreglo.
 *
 * Campos de cada destino:
 *   id          → id del HTML; permite bajar hasta la tarjeta desde «Descubrir». Las actividades
 *                 lo usan en su campo destinoId: si se cambia aquí, hay que cambiarlo también allá.
 *   color       → color de Bootstrap para la etiqueta (danger, success, warning, primary); también
 *                 colorea la etiqueta de las tarjetas de actividades de este destino.
 *   precioTraslado → número en soles por persona (ida y vuelta, referencial); lo usa el carrito.
 *   zona, descripcion, iconos → se usan en la vista Destinos (tarjeta completa).
 *   destacado, categoria, resumen → se usan en Inicio (tarjeta resumida).
 *   ubicacion, comoLlegar, duracion, edadMinima → texto para la ficha «Ver itinerario».
 *   itinerario  → arreglo de { numero, tipo, horario, actividad }; tipo es "Básico" o "Adicional".
 *                 Si un destino no tiene este campo, su tarjeta no muestra el botón «Ver itinerario».
 *   carrusel    → arreglo de { imagen, alt } con las fotos de la ficha (portada, actividades básicas y adicionales).
 *   recomendaciones → arreglo de { momento, texto }; un consejo por momento del viaje.
 *   puntosRecojo → texto con los puntos y horas de recojo (el mapa está en datos/puntosRecojo.js).
 *                 Por ahora solo los tienen Autisha y Lomas de Lúcumo; los demás destinos aún no tienen ficha.
 */
const destinos = [
  {
    // Datos tomados de la hoja «Autisha» de fichas destinos/Fichas.xlsx (sección «1. Destino»).
    id: "destinoAutisha",
    nombre: "Cañón de Autisha",
    imagen: "/imagenes/autisha-portada.png",
    alt: "Visitante con casco frente a la cascada subterránea Sheque, que cae a una poza turquesa dentro del cañón",
    color: "danger",
    precioTraslado: 120,
    zona: "Huarochirí",
    descripcion:
      "Cañón de paredes de más de 200 metros en el valle de Santa Eulalia, con túneles, una cueva de murciélagos y la cascada subterránea Sheque. Ideal para caminar, hacer rápel y vivir un día de aventura cerca de Lima.",
    iconos: [
      { icono: "bi-signpost-split", texto: "Caminata" },
      { icono: "bi-arrow-down-circle", texto: "Rápel" },
    ],
    // Destacado para que Inicio siga mostrando 3 destinos (ocupa el lugar del destino de la costa que reemplazó).
    destacado: true,
    categoria: "Cañón",
    resumen: "Paredes de roca, túneles y una cascada subterránea a tres horas de Lima.",
    ubicacion: "Valle de Santa Eulalia, provincia de Huarochirí, Lima",
    comoLlegar: "Unas 3 horas por la Carretera Central, pasando por Chaclacayo y Chosica.",
    duracion: "Día completo (unas 13 horas)",
    edadMinima: "15 años (puenting: 18 años)",
    // Fotos de la ficha: portada, actividades básicas (basico 1 a 4) y la adicional (puenting).
    carrusel: [
      { imagen: "/imagenes/autisha-portada.png", alt: "Visitante con casco frente a la cascada subterránea Sheque, que cae a una poza turquesa dentro del cañón" },
      { imagen: "/imagenes/autisha-basico-1.png", alt: "Dos visitantes con casco y arnés, de espaldas y con los brazos abiertos, frente al valle de Santa Eulalia" },
      { imagen: "/imagenes/autisha-basico-2.png", alt: "Grupo con cascos y linternas subiendo por las escaleras de piedra de la antigua mina" },
      { imagen: "/imagenes/autisha-basico-3.png", alt: "Visitantes descendiendo en rápel por una pared del cañón mientras el grupo observa desde abajo" },
      { imagen: "/imagenes/autisha-basico-4.png", alt: "Dos personas con casco y arnés bajando en rápel por la roca del cañón" },
      { imagen: "/imagenes/puenting-autisha-1.png", alt: "Salto de puenting de cabeza junto a la pared de roca, con espectadores en el puente" },
    ],
    // Sección «2. Itinerario» del Excel. Las filas "Adicional" se cobran aparte del traslado.
    itinerario: [
      { numero: 1, tipo: "Básico", horario: "04:20 – 04:55", actividad: "Recojo en Plaza Norte (04:20) y en La Rambla San Borja (04:55)." },
      { numero: 2, tipo: "Básico", horario: "05:00 – 07:00", actividad: "Viaje por la Carretera Central hacia el valle de Santa Eulalia." },
      { numero: 3, tipo: "Básico", horario: "07:00 – 07:30", actividad: "Parada en Chosica para desayunar y comprar productos locales (consumo por cuenta del visitante)." },
      { numero: 4, tipo: "Básico", horario: "07:30 – 08:30", actividad: "Llegada a Autisha, charla de seguridad, entrega de equipo y caminata de 15 minutos a la entrada del cañón." },
      { numero: 5, tipo: "Básico", horario: "08:30 – 10:00", actividad: "Descenso en rápel de unos 30 metros con instructor." },
      { numero: 6, tipo: "Básico", horario: "10:00 – 11:45", actividad: "Recorrido por túneles, cueva de los murciélagos y cascada subterránea Sheque." },
      { numero: 7, tipo: "Básico", horario: "11:45 – 12:45", actividad: "Ascenso por una antigua mina, con escaleras y pasadizos (esfuerzo moderado)." },
      { numero: 8, tipo: "Básico", horario: "12:45 – 13:45", actividad: "Pausa para almorzar (consumo por cuenta del visitante)." },
      { numero: 9, tipo: "Adicional", horario: "13:45 – 15:15", actividad: "Puenting en el puente Autisha (mayores de 18 años)." },
      { numero: 10, tipo: "Básico", horario: "15:15 – 19:00", actividad: "Regreso a Lima y llegada a los puntos de recojo (la hora puede variar por el tráfico)." },
    ],
    // Sección «4. Recomendaciones» del Excel.
    recomendaciones: [
      { momento: "En el punto de recojo", texto: "Llega 10 minutos antes y lleva tu DNI o pasaporte. Sales de madrugada: usa ropa cómoda de media estación y una casaca." },
      { momento: "En el trayecto", texto: "El viaje dura unas 3 horas por la Carretera Central, con curvas. Lleva agua y efectivo para el desayuno en Chosica." },
      { momento: "En el destino", texto: "Usa calzado cerrado con buena tracción (no sandalias ni crocs), protector solar y gorra. Hay tramos sin señal de celular: sigue siempre al guía. De diciembre a marzo hay tramos húmedos y resbaladizos. No se recomienda a personas con claustrofobia o vértigo." },
      { momento: "Al retorno a Lima", texto: "Lleva ropa de cambio y una toalla por si te mojas en la cascada. No dejes residuos en el cañón." },
    ],
    // Sección «5. Puntos de recojo» del Excel.
    puntosRecojo:
      "El recojo es a las 04:20 en Plaza Norte (Av. Tomás Valle con Panamericana Norte, Independencia) y a las 04:55 en La Rambla San Borja (Av. Javier Prado Este 2010, San Borja). El retorno a ambos puntos es aproximadamente a las 19:00, según el tráfico de la Carretera Central.",
  },
  {
    // Datos tomados de la hoja «Lomas de Lúcumo» de fichas destinos/Fichas.xlsx (sección «1. Destino»).
    id: "destinoLomas",
    nombre: "Lomas de Lúcumo",
    imagen: "/imagenes/lomas-portada.png",
    alt: "Formaciones rocosas cubiertas de musgo y plantas en las lomas verdes, con el valle cubierto de neblina al fondo",
    color: "success",
    precioTraslado: 35,
    zona: "Pachacámac",
    descripcion:
      "Lomas costeras en la comunidad de Quebrada Verde que se cubren de verde con la neblina del invierno. Un espacio natural perfecto para practicar trekking, observar formaciones rocosas y disfrutar de la vegetación de temporada a poco más de una hora de Lima.",
    iconos: [
      { icono: "bi-signpost-split", texto: "Senderismo" },
      { icono: "bi-tree", texto: "Naturaleza" },
      { icono: "bi-bicycle", texto: "Ciclismo" },
    ],
    destacado: true,
    // El Excel no tiene la fila categoria: se conserva la que ya tenía el destino.
    categoria: "Naturaleza",
    resumen: "Caminos naturales, formaciones rocosas y vistas para respirar aire puro.",
    ubicacion: "Comunidad de Quebrada Verde, distrito de Pachacámac, Lima",
    comoLlegar: "Alrededor de 1 hora y media por la Panamericana Sur hasta el pueblo de Pachacámac y luego hacia Quebrada Verde.",
    duracion: "Medio día largo (unas 9 horas)",
    edadMinima: "8 años (ciclismo de montaña: 14 años)",
    // Fotos de la ficha: portada, actividades básicas (basico 1 y 2) y una por cada actividad adicional.
    carrusel: [
      { imagen: "/imagenes/lomas-portada.png", alt: "Formaciones rocosas cubiertas de musgo y plantas en las lomas verdes, con el valle cubierto de neblina al fondo" },
      { imagen: "/imagenes/lomas-basico-1.png", alt: "Visitantes caminando por un sendero de tierra entre laderas verdes y rocas, bajo un cielo nublado" },
      { imagen: "/imagenes/lomas-basico-2.png", alt: "Grupo con mochilas caminando en fila entre grandes formaciones rocosas y pasto verde" },
      { imagen: "/imagenes/trekking-lomas-portada.png", alt: "Grupo de excursionistas subiendo una ladera verde de las lomas entre la neblina" },
      { imagen: "/imagenes/ciclismo-lomas-portada.png", alt: "Dos ciclistas con casco junto a sus bicicletas de montaña en un camino de tierra frente a un valle verde" },
      { imagen: "/imagenes/aves-lomas-portada.png", alt: "Persona observando con binoculares un ave pequeña posada en una rama al amanecer" },
    ],
    // Sección «2. Itinerario» del Excel. Las 3 filas "Adicional" son opciones a elegir en la tarde.
    itinerario: [
      { numero: 1, tipo: "Básico", horario: "06:30 – 07:05", actividad: "Recojo en Plaza Norte (06:30) y en La Rambla San Borja (07:05)." },
      { numero: 2, tipo: "Básico", horario: "07:05 – 08:30", actividad: "Viaje por la Panamericana Sur hacia Pachacámac y la comunidad de Quebrada Verde." },
      { numero: 3, tipo: "Básico", horario: "08:30 – 09:00", actividad: "Llegada al centro de visitantes, registro, charla de seguridad y calentamiento." },
      { numero: 4, tipo: "Básico", horario: "09:00 – 10:30", actividad: "Caminata guiada por el circuito principal de las lomas hasta el mirador." },
      { numero: 5, tipo: "Básico", horario: "10:30 – 11:30", actividad: "Descenso por la quebrada observando las formaciones rocosas y la flora de temporada." },
      { numero: 6, tipo: "Básico", horario: "11:30 – 12:30", actividad: "Pausa para almorzar en la zona de picnic (consumo por cuenta del visitante)." },
      { numero: 7, tipo: "Adicional", horario: "12:30 – 14:30", actividad: "Trekking extendido a la parte alta de las lomas (opción 1, a elegir)." },
      { numero: 8, tipo: "Adicional", horario: "12:30 – 14:30", actividad: "Ciclismo de montaña por los caminos de Quebrada Verde (opción 2, mayores de 14 años)." },
      { numero: 9, tipo: "Adicional", horario: "12:30 – 14:30", actividad: "Observación de aves y flora de las lomas con guía (opción 3, a elegir)." },
      { numero: 10, tipo: "Básico", horario: "14:30 – 16:00", actividad: "Regreso a Lima y llegada a los puntos de recojo (la hora puede variar por el tráfico)." },
    ],
    // Sección «4. Recomendaciones» del Excel.
    recomendaciones: [
      { momento: "En el punto de recojo", texto: "Llega 10 minutos antes y lleva tu DNI o pasaporte. En la mañana hay neblina y frío: usa ropa en capas y una casaca ligera." },
      { momento: "En el trayecto", texto: "El viaje dura alrededor de 1 hora y media por la Panamericana Sur. Desayuna antes de salir y lleva agua." },
      { momento: "En el destino", texto: "Usa zapatillas de trekking o calzado cerrado con buena tracción, protector solar y gorra aunque esté nublado. Los senderos pueden estar húmedos y resbaladizos. No arranques plantas ni salgas de los caminos señalizados. La mejor temporada para ver las lomas verdes es de julio a octubre." },
      { momento: "Al retorno a Lima", texto: "Lleva ropa de cambio y una bolsa para tus residuos: no dejes basura en las lomas." },
    ],
    // Sección «5. Puntos de recojo» del Excel.
    puntosRecojo:
      "El recojo es a las 06:30 en Plaza Norte (Av. Tomás Valle con Panamericana Norte, Independencia) y a las 07:05 en La Rambla San Borja (Av. Javier Prado Este 2010, San Borja). El retorno a ambos puntos es aproximadamente a las 16:00, según el tráfico de la Panamericana Sur.",
  },
  {
    id: "destinoLunahuana",
    nombre: "Lunahuaná",
    imagen: "/imagenes/lunahuana.jpg",
    alt: "Valle con río y montañas",
    color: "warning",
    precioTraslado: 80,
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
    precioTraslado: 40,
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
