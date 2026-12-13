/*
 * destinos.js
 * Qué hace: guarda los datos de cada destino en un arreglo de objetos.
 * Reemplaza: el arreglo destinos de React (datos/destinos.js) y las tarjetas escritas a mano en index.html y destinos.html.
 * Se usa en: index.html, destinos.html, actividades.html y reservar.html. Cada página lo lee como variable global.
 *
 * Nuevo: sin export ni import; al ser un script clásico, la variable destinos queda disponible para los demás scripts.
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
 *                 Ya tienen ficha Autisha, Lomas de Lúcumo, Lunahuaná y Valle de Cieneguilla; los demás destinos aún no tienen ficha.
 */
const destinos = [
  {
    // Datos tomados de la hoja «Autisha» de fichas destinos/Fichas.xlsx (sección «1. Destino»).
    id: "destinoAutisha",
    nombre: "Cañón de Autisha",
    imagen: "imagenes/autisha-portada.png",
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
      { imagen: "imagenes/autisha-portada.png", alt: "Visitante con casco frente a la cascada subterránea Sheque, que cae a una poza turquesa dentro del cañón" },
      { imagen: "imagenes/autisha-basico-1.png", alt: "Dos visitantes con casco y arnés, de espaldas y con los brazos abiertos, frente al valle de Santa Eulalia" },
      { imagen: "imagenes/autisha-basico-2.png", alt: "Grupo con cascos y linternas subiendo por las escaleras de piedra de la antigua mina" },
      { imagen: "imagenes/autisha-basico-3.png", alt: "Visitantes descendiendo en rápel por una pared del cañón mientras el grupo observa desde abajo" },
      { imagen: "imagenes/autisha-basico-4.png", alt: "Dos personas con casco y arnés bajando en rápel por la roca del cañón" },
      { imagen: "imagenes/puenting-autisha-1.png", alt: "Salto de puenting de cabeza junto a la pared de roca, con espectadores en el puente" },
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
    imagen: "imagenes/lomas-portada.png",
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
      { imagen: "imagenes/lomas-portada.png", alt: "Formaciones rocosas cubiertas de musgo y plantas en las lomas verdes, con el valle cubierto de neblina al fondo" },
      { imagen: "imagenes/lomas-basico-1.jpg", alt: "Visitantes caminando por un sendero de tierra entre laderas verdes y rocas, bajo un cielo nublado" },
      { imagen: "imagenes/lomas-basico-2.jpg", alt: "Grupo de visitantes posando en un mirador de lomas verdes con la ciudad al fondo" },
      { imagen: "imagenes/lomas-trekking-portada.jpg", alt: "Excursionistas caminando por un sendero entre lomas cubiertas de flores amarillas" },
      { imagen: "imagenes/lomas-ciclismo-portada.jpg", alt: "Grupo de ciclistas con casco y bicicletas de montaña en un camino de tierra frente a un valle verde" },
      { imagen: "imagenes/lomas-basico-3.jpg", alt: "Cartel del Mirador de las Lechuzas con excursionistas subiendo una ladera verde" },
    ],
    // Sección «2. Itinerario» del Excel. Las filas 7 y 8 "Adicional" son opciones: se elige una.
    itinerario: [
      { numero: 1, tipo: "Básico", horario: "06:30 – 07:05", actividad: "Recojo en Plaza Norte (06:30) y en La Rambla San Borja (07:05)." },
      { numero: 2, tipo: "Básico", horario: "07:05 – 08:30", actividad: "Viaje por la Panamericana Sur hacia Pachacámac y la comunidad de Quebrada Verde." },
      { numero: 3, tipo: "Básico", horario: "08:30 – 09:00", actividad: "Llegada al centro de visitantes, registro, charla de seguridad y calentamiento." },
      { numero: 4, tipo: "Básico", horario: "09:00 – 10:30", actividad: "Caminata guiada por el circuito principal de las lomas hasta el mirador." },
      { numero: 5, tipo: "Básico", horario: "10:30 – 11:30", actividad: "Descenso por la quebrada observando las formaciones rocosas y la flora de temporada." },
      { numero: 6, tipo: "Básico", horario: "11:30 – 12:30", actividad: "Pausa para almorzar en la zona de picnic (consumo por cuenta del visitante)." },
      { numero: 7, tipo: "Adicional", horario: "12:30 – 13:30", actividad: "Trekking extendido a la parte alta de las lomas (opción 1)." },
      { numero: 8, tipo: "Adicional", horario: "12:30 – 13:30", actividad: "Ciclismo de montaña por los caminos de Quebrada Verde (opción 2, mayores de 14 años)." },
      { numero: 9, tipo: "Básico", horario: "13:30 – 14:30", actividad: "Observación de aves y flora de las lomas con guía." },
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
    // Datos tomados de la hoja «Lunahuaná» de fichas destinos (rama junior, commit 082b35c).
    id: "destinoLunahuana",
    nombre: "Lunahuaná",
    imagen: "imagenes/lunahuana.jpg",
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
    edadMinima: "8 años (canotaje: 14 años)",
    carrusel: [
      { imagen: "imagenes/lunahuana.jpg", alt: "Valle de Lunahuaná rodeado de montañas y atravesado por el río Cañete" },
      { imagen: "imagenes/lunahuana-02.png", alt: "Visitante realizando canopy sobre el valle y el río de Lunahuaná" },
      { imagen: "imagenes/lunahuana-tour.jpg", alt: "Grupo de visitantes junto al letrero de Lunahuaná" },
      { imagen: "imagenes/lunahuana-basico-1.jpg", alt: "Visitante de pie junto al letrero de Lunahuaná, frente a la iglesia naranja y un bus" },
      { imagen: "imagenes/lunahuana-basico-2.jpg", alt: "Visitante con casco haciendo canopy sobre los árboles del valle" },
      { imagen: "imagenes/lunahuana-basico-3.jpg", alt: "Grupo de visitantes con cascos y chalecos en una balsa azul por el río Cañete" },
      { imagen: "imagenes/canotaje-en-lunahuana.jpg", alt: "Grupo equipado para canotaje descendiendo por los rápidos del río Cañete" },
    ],
    itinerario: [
      { numero: 1, tipo: "Básico", horario: "05:00 – 05:45", actividad: "Recojo en Plaza Norte (05:00) y en La Rambla San Borja (05:45)." },
      { numero: 2, tipo: "Básico", horario: "05:45 – 08:30", actividad: "Viaje hacia el sur por la Panamericana Sur rumbo al valle de Lunahuaná." },
      { numero: 3, tipo: "Básico", horario: "08:30 – 09:15", actividad: "Parada en Cerro Azul o Cañete para desayunar y usar servicios (consumo por cuenta del visitante)." },
      { numero: 4, tipo: "Básico", horario: "09:30 – 10:30", actividad: "Visita a una vitivinícola artesanal para degustación gratuita de vinos, piscos y macerados." },
      { numero: 5, tipo: "Adicional", horario: "10:45 – 12:15", actividad: "Canotaje en Lunahuaná: charla de seguridad, entrega de equipo y descenso guiado por el río Cañete." },
      { numero: 6, tipo: "Básico", horario: "12:15 – 13:15", actividad: "Canopy sobre el río." },
      { numero: 7, tipo: "Básico", horario: "13:30 – 15:00", actividad: "Pausa para almorzar platos típicos como camarones o sopa seca (consumo por cuenta del visitante)." },
      { numero: 8, tipo: "Básico", horario: "15:00 – 16:30", actividad: "Recorrido por la Plaza de Armas de Lunahuaná, iglesia colonial y puente colgante de Catapalla." },
      { numero: 9, tipo: "Básico", horario: "16:30 – 17:15", actividad: "Visita a apícola local para conocer el proceso de la miel y degustar productos naturales." },
      { numero: 10, tipo: "Básico", horario: "17:15 – 20:30", actividad: "Regreso a Lima y llegada a los puntos de recojo (la hora puede variar por el tráfico)." },
    ],
    recomendaciones: [
      { momento: "En el punto de recojo", texto: "Confirma el punto y la hora con el operador, llega con anticipación y lleva tu DNI o pasaporte." },
      { momento: "En el trayecto", texto: "Lleva agua, algo de efectivo y una casaca ligera; el tiempo de viaje puede variar según el tráfico." },
      { momento: "En el destino", texto: "Usa protector solar, gorra y calzado cómodo. Para el canotaje, sigue las indicaciones del guía y utiliza el equipo de seguridad entregado." },
      { momento: "Al retorno a Lima", texto: "Si realizarás actividades en el río, lleva ropa de cambio y guarda tus pertenencias en una bolsa impermeable." },
    ],
    puntosRecojo:
      "El recojo es a las 05:00 en Plaza Norte (Av. Tomás Valle con Panamericana Norte, Independencia) y a las 05:45 en La Rambla San Borja (Av. Javier Prado Este 2010, San Borja). El retorno a ambos puntos es aproximadamente a las 20:30 y puede variar por el tráfico.",
  },
  {
    // Datos tomados de la hoja «Valle de Cieneguilla» de fichas destino pendiente Cieneguilla/Fichas.xlsx (secciones «1. Destino», «2. Itinerario» y «4-5»).
    id: "destinoCieneguilla",
    nombre: "Valle de Cieneguilla",
    imagen: "imagenes/cieneguilla-portada.jpg",
    alt: "Plaza de Armas de Cieneguilla vista desde arriba, con jardines, una piscina y un bus",
    color: "primary",
    precioTraslado: 70,
    zona: "Cieneguilla",
    descripcion:
      "Descubre el valle del río Lurín entre paisajes campestres, miradores, iglesias, arte comunitario y vestigios prehispánicos. Recorre la historia del Qhapaq Ñan, visita Huaycán de Cieneguilla y disfruta de la gastronomía local.",
    iconos: [
      { icono: "bi-signpost-split", texto: "Caminata" },
      { icono: "bi-bank", texto: "Patrimonio cultural" },
    ],
    // No aparece en Inicio, igual que en el Excel (destacado = 0).
    destacado: false,
    categoria: "",
    resumen: "Paisajes del valle, cultura viva y caminos ancestrales a poca distancia de Lima.",
    ubicacion: "Distrito de Cieneguilla, provincia y departamento de Lima; valle del río Lurín, Perú.",
    comoLlegar: "Desde Lima por Av. Javier Prado Este, Av. La Molina y la carretera hacia Cieneguilla. Considerar 1 a 2 horas, según tráfico.",
    duracion: "Día completo (12 horas y 30 minutos, referencial)",
    edadMinima: "6 años (propuesta del operador); caminata en Chontay: desde 12 años, con adulto responsable.",
    // Fotos de la ficha: portada, una por parada del itinerario (6 a 8) y la del tramo de Chontay (actividad adicional).
    carrusel: [
      { imagen: "imagenes/cieneguilla-portada.jpg", alt: "Plaza de Armas de Cieneguilla vista desde arriba, con jardines, una piscina y un bus" },
      { imagen: "imagenes/cieneguilla-basico-1.png", alt: "Fachada roja y amarilla de la Iglesia San José con sus dos torres" },
      { imagen: "imagenes/cieneguilla-basico-2.png", alt: "Grupo de visitantes frente a un arco en forma de sol sobre el valle" },
      { imagen: "imagenes/cieneguilla-basico-3.jpg", alt: "Altar dorado del Santuario Señor de Huanca bajo una cúpula celeste" },
      { imagen: "imagenes/cieneguilla-basico-4.png", alt: "Grupo de visitantes recorriendo un sitio arqueológico de muros de piedra y adobe" },
      { imagen: "imagenes/cieneguilla-basico-5.png", alt: "Muros de adobe y piedra de un recinto arqueológico con cordones de protección" },
      { imagen: "imagenes/cieneguilla-basico-6.jpg", alt: "Grupo de visitantes frente a un mural colorido con figuras andinas" },
      { imagen: "imagenes/cieneguilla-chontay-portada.png", alt: "Vista de andenes y senderos del Camino Inca de Chontay en la ladera del valle" },
    ],
    // Sección «2. Itinerario» del Excel. La fila 9 "Adicional" es la caminata de Chontay (se cobra aparte).
    itinerario: [
      { numero: 1, tipo: "Básico", horario: "06:30 – 07:15", actividad: "Recojo en Plaza Norte (06:30) y La Rambla San Borja (07:15)." },
      { numero: 2, tipo: "Básico", horario: "07:15 – 08:45", actividad: "Traslado a Cieneguilla por La Molina. Breve parada para desayuno y servicios (consumo por cuenta del visitante)." },
      { numero: 3, tipo: "Básico", horario: "08:45 – 09:45", actividad: "Plaza de Armas de Cieneguilla, Iglesia San José y Camino Real: recorrido cultural, fotografías e interpretación histórica." },
      { numero: 4, tipo: "Básico", horario: "09:45 – 11:15", actividad: "Mirador San Pedro, Mirador La Cruz y Santuario Señor de Huanca: paradas panorámicas y visita religiosa, según accesibilidad y apertura." },
      { numero: 5, tipo: "Básico", horario: "11:15 – 12:00", actividad: "Sitio Arqueológico Villa Toledo y Sitio Arqueológico Molle: interpretación desde puntos exteriores autorizados, sin ingresar a áreas restringidas." },
      { numero: 6, tipo: "Básico", horario: "12:00 – 13:15", actividad: "Zona Arqueológica Monumental Huaycán de Cieneguilla: circuito oficial por recintos, patios y arquitectura prehispánica. Entrada incluida en la propuesta de traslado; confirmar tarifa." },
      { numero: 7, tipo: "Básico", horario: "13:15 – 14:00", actividad: "Plaza Cultural de Huaycán, Murales Culturales de Huaycán y Mirador de Huaycán de Cieneguilla: identidad local y vistas del valle, según acceso." },
      { numero: 8, tipo: "Básico", horario: "14:00 – 15:00", actividad: "Almuerzo libre en restaurante campestre de Cieneguilla (consumo no incluido)." },
      { numero: 9, tipo: "Adicional", horario: "15:00 – 16:45", actividad: "Traslado a Santa Rosa de Chontay y caminata interpretativa por el Tramo Camino Inca Chontay, previa validación del acceso. Quienes no contraten pueden permanecer en zona segura de descanso coordinada." },
      { numero: 10, tipo: "Básico", horario: "16:45 – 19:00", actividad: "Retorno a Lima, con descenso en La Rambla San Borja y Plaza Norte; hora de llegada sujeta al tráfico." },
    ],
    // Sección «4. Recomendaciones» del Excel.
    recomendaciones: [
      { momento: "En el punto de recojo", texto: "Llega 10 minutos antes con DNI o pasaporte, ropa ligera, casaca, agua y efectivo para consumos. Confirma el punto y la hora con el operador." },
      { momento: "En el trayecto", texto: "Usa cinturón de seguridad. Prevé entre 1 y 2 horas de traslado desde Lima, según tráfico; lleva refrigerio y una bolsa para residuos." },
      { momento: "En el destino", texto: "Lleva calzado cerrado, gorra, protector solar y agua. Respeta templos, murales y sitios arqueológicos; no trepes muros ni retires piezas. Sigue senderos autorizados y al guía; evita quebradas si llueve." },
      { momento: "Al retorno a Lima", texto: "Reúnete con el grupo a la hora indicada, revisa tus pertenencias y no dejes residuos. Considera posibles demoras por tráfico." },
    ],
    // Sección «5. Puntos de recojo» del Excel.
    puntosRecojo:
      "El recojo es a las 06:30 en Plaza Norte (Av. Tomás Valle con Panamericana Norte, Independencia) y a las 07:15 en La Rambla San Borja (Av. Javier Prado Este 2010, San Borja). El retorno a ambos puntos es aproximadamente a las 19:00, según el tráfico.",
  },
]


