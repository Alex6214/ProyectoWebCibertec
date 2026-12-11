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
 *                 Por ahora solo los tiene Autisha; los demás destinos aún no tienen ficha.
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
    id: "destinoLomas",
    nombre: "Lomas de Lúcumo",
    imagen: "/imagenes/lomas-de-lucumo.jpg",
    alt: "Paisaje de lomas verdes",
    color: "success",
    precioTraslado: 35,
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
    alt: "Valle de Lunahuaná rodeado de montañas y atravesado por el río Cañete",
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
    ubicacion: "Distrito de Lunahuaná, provincia de Cañete, departamento de Lima",
    comoLlegar: "Desde Lima, por la Panamericana Sur hasta Cañete y luego por la ruta hacia el valle del río Cañete.",
    duracion: "Día completo (05:00 a 20:30; el retorno puede variar por el tráfico)",
    edadMinima: "Por confirmar con el operador; consultar especialmente para canotaje",
    carrusel: [
      { imagen: "/imagenes/lunahuana.jpg", alt: "Valle de Lunahuaná rodeado de montañas y atravesado por el río Cañete" },
      { imagen: "/imagenes/lunahuana-02.png", alt: "Visitante realizando canopy sobre el valle y el río de Lunahuaná" },
      { imagen: "/imagenes/Lunahuana-tour.jpg", alt: "Grupo de visitantes junto al letrero de Lunahuaná" },
      { imagen: "/imagenes/basic1-lunahuana.jpg", alt: "Visitante con casco deslizándose en canopy sobre el valle de Lunahuaná" },
      { imagen: "/imagenes/basic2-lunahuana.jpg", alt: "Grupo de visitantes navegando en una balsa por el río Cañete" },
      { imagen: "/imagenes/basic3-lunahuana.jpg", alt: "Iglesia y plaza del pueblo de Lunahuaná junto a las montañas" },
      { imagen: "/imagenes/canotaje-en-lunahuana.jpg", alt: "Grupo equipado para canotaje descendiendo por los rápidos del río Cañete" },
    ],
    itinerario: [
      { numero: 1, tipo: "Básico", horario: "05:00 - 05:45", actividad: "Recojo en Plaza Norte (05:00) y en La Rambla San Borja (05:45)." },
      { numero: 2, tipo: "Básico", horario: "05:45 - 08:30", actividad: "Viaje hacia el sur por la Panamericana Sur rumbo al valle de Lunahuaná." },
      { numero: 3, tipo: "Básico", horario: "08:30 - 09:15", actividad: "Parada en Cerro Azul o Cañete para desayunar y usar servicios (consumo por cuenta del visitante)." },
      { numero: 4, tipo: "Básico", horario: "09:30 - 10:30", actividad: "Visita a una vitivinícola artesanal para degustación gratuita de vinos, piscos y macerados." },
      { numero: 5, tipo: "Básico", horario: "10:45 - 12:15", actividad: "Canotaje en el río Cañete (charla de seguridad, entrega de equipo y descenso guiado)." },
      { numero: 6, tipo: "Básico", horario: "12:15 - 13:15", actividad: "Paseo en cuatrimotos por rutas rurales del valle o canopy sobre el río." },
      { numero: 7, tipo: "Básico", horario: "13:30 - 15:00", actividad: "Pausa para almorzar platos típicos como camarones o sopa seca (consumo por cuenta del visitante)." },
      { numero: 8, tipo: "Básico", horario: "15:00 - 16:30", actividad: "Recorrido por la Plaza de Armas de Lunahuaná, iglesia colonial y puente colgante de Catapalla." },
      { numero: 9, tipo: "Básico", horario: "16:30 - 17:15", actividad: "Visita a apícola local para conocer el proceso de la miel y degustar productos naturales." },
      { numero: 10, tipo: "Adicional", horario: "17:15 - 20:30", actividad: "Regreso a Lima y llegada a los puntos de recojo (la hora puede variar por el tráfico)." },
    ],
    recomendaciones: [
      { momento: "En el punto de recojo", texto: "Confirma el punto y la hora con el operador, llega con anticipación y lleva tu DNI o pasaporte." },
      { momento: "En el trayecto", texto: "Lleva agua, algo de efectivo y una casaca ligera; el tiempo de viaje puede variar según el tráfico." },
      { momento: "En el destino", texto: "Usa protector solar, gorra y calzado cómodo. Para el canotaje, sigue las indicaciones del guía y utiliza el equipo de seguridad entregado." },
      { momento: "Al retorno a Lima", texto: "Si realizarás actividades en el río, lleva ropa de cambio y guarda tus pertenencias en una bolsa impermeable." },
    ],
    puntosRecojo:
      "El recojo es a las 05:00 en Plaza Norte y a las 05:45 en La Rambla San Borja. El retorno a ambos puntos es aproximadamente a las 20:30 y puede variar por el tráfico.",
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
