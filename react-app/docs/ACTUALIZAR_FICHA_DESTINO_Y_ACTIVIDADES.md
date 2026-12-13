# Cómo agregar la ficha «Ver itinerario» de un destino y actualizar sus actividades

Esta es la guía para completar la ficha de los destinos que aún no la tienen y para cambiar sus actividades adicionales. Hay dos formas de hacerlo: la **vía A** con Claude Code y la **vía B** editando el código a mano. Las dos terminan con la misma **lista de verificación** (sección 4).

> **Regla principal:** solo se editan los archivos de `src/datos/` y las fotos de `public/imagenes/`. Los componentes y las vistas no se tocan.

## 1. Antes de empezar

### Qué es la ficha

En la vista **Destinos**, la tarjeta de un destino con ficha muestra el botón **«Ver itinerario»**. Al pulsarlo se abre una ventana emergente que contiene, en este orden:

1. Un carrusel de fotos.
2. La descripción, los íconos y una línea con la ubicación, cómo llegar, la duración y la edad mínima.
3. La tabla **Itinerario**, con la nota (\*) y el botón **«Ver actividades adicionales»**.
4. Las **Recomendaciones**.
5. Los **Puntos de recojo** con el mapa.

### Qué destinos ya la tienen

| Destino | `id` | ¿Tiene ficha? |
|---|---|---|
| Cañón de Autisha | `destinoAutisha` | **Sí** (es el ejemplo de esta guía) |
| Lomas de Lúcumo | `destinoLomas` | **Sí** (vía B, código de Alexander) |
| Lunahuaná | `destinoLunahuana` | **Sí** (vía B, código de Junior) |
| Valle de Cieneguilla | `destinoCieneguilla` | **Sí** (vía A, Excel y fotos del equipo) |

### Qué se actualiza solo al cambiar los datos

| Parte del sitio | Se actualiza al… |
|---|---|
| Botón **«Ver itinerario»** de la tarjeta del destino | Agregar el campo `itinerario` al destino (sin ese campo, el botón no aparece) |
| Botones del **filtro** de Actividades adicionales | Agregar o quitar un destino |
| **Tarjetas filtradas** de Actividades adicionales | Agregar, mover o quitar una actividad (campo `destinoId`) |
| Botón **«Ver destino»** de cada actividad | Cambiar el `destinoId` de la actividad (lleva a la tarjeta de su destino) |
| Lista **Actividad** de «Reserva tu viaje» | Agregar, mover o quitar una actividad, o cambiar su `precio` |
| Traslado del carrito | Cambiar el `precioTraslado` del destino |

## 2. Vía A · Actualización con IA (Claude Code)

### Paso 1 · Completar el Excel

1. Abre `fichas destinos/Fichas.xlsx`.
2. Copia la hoja **Autisha** (clic derecho en la pestaña → *Mover o copiar* → *Crear una copia*).
3. Renombra la copia con el nombre del destino, por ejemplo **Lunahuaná**.
4. Reemplaza los valores de sus 5 secciones. La hoja **Guía** explica cada sección.

| Sección de la hoja | Qué escribir |
|---|---|
| **1. Destino** | `id`, nombre, zona, color, descripción, íconos, `destacado`, resumen, `precioTraslado`, ubicación, cómo llegar, duración y edad mínima. Los íconos se escriben como `bi-nombre · Texto`, separados por `\|`. Elige los íconos en [icons.getbootstrap.com](https://icons.getbootstrap.com). |
| **2. Itinerario** | Una fila por actividad del día: N°, Tipo (`Básico` o `Adicional`), Horario (`07:00 – 07:30`) y Actividad. |
| **3. Actividad adicional** | Por cada actividad: `id`, nombre, `destinoId`, descripción, precio, duración y requisitos. Si hay más de una, copia el bloque debajo. |
| **4. Recomendaciones** | Un consejo por momento: en el punto de recojo, en el trayecto, en el destino y al retorno a Lima. |
| **5. Puntos de recojo** | Normalmente no cambia, porque son los mismos para todos los destinos. Solo cambia el texto si las horas son distintas. |

**Valores que deben coincidir exactamente** (mayúsculas, tildes y espacios incluidos):

- El `id` del destino tiene que ser **el mismo que ya existe** en `src/datos/destinos.js`: `destinoLomas`, `destinoLunahuana` o `destinoCieneguilla`. Si cambia, se rompen el filtro, el carrito y «Descubrir».
- El `destinoId` de cada actividad tiene que ser **igual** al `id` del destino.
- El `id` de cada actividad empieza con `actividad` y no se repite, por ejemplo `actividadCanotaje`.
- En la columna Tipo solo puede ir `Básico` o `Adicional`. Las filas `Adicional` llevan una etiqueta amarilla en la ficha.
- El `precio` y el `precioTraslado` van como números, sin «S/» (`90`, no `S/ 90`).
- El `color` es un color de Bootstrap: `primary`, `secondary`, `success`, `danger`, `warning`, `info` o `dark`.

### Paso 2 · Preparar las fotos

Crea la carpeta `fichas destinos/Fotos <Nombre del destino>/`, por ejemplo `fichas destinos/Fotos Lunahuaná/`. Guarda en ella las fotos en **PNG**, con los mismos nombres que en `Fotos Autisha`:

| Nombre del archivo | Qué foto va | Dónde se ve |
|---|---|---|
| `destino-portada.png` | La foto más representativa del destino, horizontal | Tarjeta del destino y primera foto del carrusel |
| `basico1.png`, `basico2.png`, `basico3.png`… | Una foto por actividad **básica** del itinerario (las que incluye el traslado) | Carrusel de la ficha |
| `adicional-portada.png` | Foto principal de la actividad adicional, horizontal | Tarjeta de la actividad en Actividades adicionales |
| `adicional1.png`, `adicional2.png`… | Otras fotos de las actividades adicionales | Carrusel de la ficha |

Si el destino tiene más de una actividad adicional, usa `adicional2-portada.png` para la segunda, `adicional3-portada.png` para la tercera, y así sucesivamente.

**Formato de las fotos:**
- Las fotos horizontales se ven mejor.
- Las verticales se recortan por arriba y por abajo, porque el carrusel tiene una altura fija de 320 px.
- Procura que cada foto pese menos de 2 MB.

### Paso 3 · Pedírselo a Claude Code

Abre Claude Code en la carpeta del proyecto (`ProyectoWebCibertec_React`) y copia este prompt. Cambia `<Nombre del destino>` y `<idDestino>`:

```
Lee CLAUDE.md y react-app/docs/ACTUALIZAR_FICHA_DESTINO_Y_ACTIVIDADES.md (vía B).
Después lee la hoja «<Nombre del destino>» de fichas destinos/Fichas.xlsx y mira cada foto
de fichas destinos/Fotos <Nombre del destino>/.

Actualiza el destino <idDestino> siguiendo la vía B, paso a paso:
1. Copia las fotos a react-app/public/imagenes/ con nombres en minúsculas, sin tildes ni
   espacios, como se hizo con Autisha. Escribe el texto alternativo (alt) de cada foto
   describiendo lo que se ve en ella.
2. En react-app/src/datos/destinos.js, actualiza los campos de la tarjeta y agrega los de la
   ficha: carrusel, itinerario, recomendaciones, puntosRecojo, ubicacion, comoLlegar, duracion
   y edadMinima. Copia los valores del Excel tal como están.
3. En react-app/src/datos/actividadesAdicionales.js, deja como actividades de ese destino
   solo las de la sección «3. Actividad adicional», con su precio, duracion y requisitos.
4. Elimina con git rm las imágenes que dejen de usarse, solo después de comprobar con grep
   que nada las usa.

No modifiques componentes ni vistas, y no cambies el id del destino.
Al terminar, ejecuta npm run lint y npm run build dentro de react-app, revisa la lista de
verificación de la sección 4 de la guía y dime qué archivos cambiaste.
No hagas commit hasta que yo lo apruebe.
```

### Paso 4 · Qué revisar cuando la IA termine

1. Lee el resumen de cambios: solo deberían aparecer `src/datos/destinos.js`, `src/datos/actividadesAdicionales.js` y archivos de `public/imagenes/`.
2. Compara un par de valores con el Excel, por ejemplo `precioTraslado`, el precio de una actividad y el horario de una fila del itinerario.
3. Lee los textos alternativos (`alt`) y corrige los que no describan bien su foto.
4. Recorre la **lista de verificación** de la sección 4 en el navegador.
5. Si todo está bien, aprueba el commit.

### Lecciones de Lomas de Lúcumo, Lunahuaná y Valle de Cieneguilla

- **Nombres de foto:** siempre en minúsculas, con el prefijo del destino. Revisa la carpeta de fotos del equipo: un nombre con errores de escritura (como «Mrador») no debe pasar a `public/imagenes/`.
- **Precios como número:** el Excel dice `"S/ 70.00"`, pero en `destinos.js` y `actividadesAdicionales.js` se escribe `70`. El texto «S/» lo agrega el código.
- **Textos alternativos según la foto:** en las tres fichas, varios `alt` describían una foto distinta de la que se usaba (por ejemplo, un ciclismo con «dos ciclistas» cuando salía un grupo). Abre cada foto y describe lo que se ve.
- **Sin datos «por confirmar»:** solo se publica lo que está confirmado. Si un dato falta, conviene pedirlo al operador antes de publicarlo. Lunahuaná aún tiene `edadMinima` con «Por confirmar con el operador»; queda pendiente.
- **Pesos:** si una foto pasa de 1 MB, avisa antes de agregarla. Varias fotos de las fichas pesan entre 1 y 4 MB.
## 3. Vía B · Actualización en código

En cada paso, el ejemplo es Autisha.

### Paso 1 · `public/imagenes/`: nombrar y copiar las fotos

Copia las fotos de `fichas destinos/Fotos <Destino>/` a `react-app/public/imagenes/` y cámbiales el nombre:
- en minúsculas, sin tildes, sin espacios y con guiones;
- empezando por el nombre del destino o de la actividad.

| Foto original (`Fotos Autisha/`) | Nombre en `public/imagenes/` |
|---|---|
| `destino-portada.png` | `autisha-portada.png` |
| `basico1.png` … `basico4.png` | `autisha-basico-1.png` … `autisha-basico-4.png` |
| `adicional-portada.png` | `puenting-autisha-portada.png` |
| `adicional1.png` | `puenting-autisha-1.png` |

En el código, la ruta siempre empieza por `/imagenes/`, por ejemplo `"/imagenes/autisha-portada.png"`.

Las fichas nuevas siguieron la misma regla. Por ejemplo, en Lomas de Lúcumo la foto de la actividad de trekking se llama `lomas-trekking-portada.jpg` (prefijo del destino, no de la actividad) y la foto de aves, que corresponde a una parada básica, `lomas-basico-3.jpg`. Un nombre como `trekking-lomas-portada.png` no sigue la regla.

### Paso 2 · `src/datos/destinos.js`: tarjeta y ficha

**Campos de la tarjeta** (todos los destinos los tienen):

```js
// Antes (el destino que había en ese lugar)
    id: "destinoCosta",
    nombre: "Costa Verde",
    imagen: "/imagenes/costa-verde.webp",
    color: "info",
    precioTraslado: 20,
    zona: "Miraflores y Barranco",

// Después
    id: "destinoAutisha",
    nombre: "Cañón de Autisha",
    imagen: "/imagenes/autisha-portada.png",
    alt: "Visitante con casco frente a la cascada subterránea Sheque, que cae a una poza turquesa dentro del cañón",
    color: "danger",
    precioTraslado: 120,
    zona: "Huarochirí",
    descripcion: "Cañón de paredes de más de 200 metros en el valle de Santa Eulalia, …",
    iconos: [
      { icono: "bi-signpost-split", texto: "Caminata" },
      { icono: "bi-arrow-down-circle", texto: "Rápel" },
    ],
    destacado: true,          // true = también aparece en Inicio (deben ser 3 destacados)
    categoria: "Cañón",       // etiqueta en Inicio; solo si destacado es true
    resumen: "Paredes de roca, túneles y una cascada subterránea a tres horas de Lima.",
```

Para Lomas, Lunahuaná y Cieneguilla no cambies el `id`; solo actualiza los demás valores. El Excel no tiene la fila `categoria`: si el destino es `destacado`, conserva la que ya tiene en el código.

**Campos de la ficha** (se agregan debajo de los anteriores, dentro del mismo objeto):

```js
// Antes: el destino termina en resumen y no tiene botón «Ver itinerario».
    resumen: "…",
  },

// Después
    resumen: "…",
    ubicacion: "Valle de Santa Eulalia, provincia de Huarochirí, Lima",
    comoLlegar: "Unas 3 horas por la Carretera Central, pasando por Chaclacayo y Chosica.",
    duracion: "Día completo (unas 13 horas)",
    edadMinima: "15 años (puenting: 18 años)",
    carrusel: [
      { imagen: "/imagenes/autisha-portada.png", alt: "Visitante con casco frente a la cascada …" },
      { imagen: "/imagenes/autisha-basico-1.png", alt: "Dos visitantes con casco y arnés …" },
      // … una línea por foto, en el orden en que se quieren mostrar
    ],
    itinerario: [
      { numero: 1, tipo: "Básico", horario: "04:20 – 04:55", actividad: "Recojo en Plaza Norte (04:20) y en La Rambla San Borja (04:55)." },
      // …
      { numero: 9, tipo: "Adicional", horario: "13:45 – 15:15", actividad: "Puenting en el puente Autisha (mayores de 18 años)." },
      { numero: 10, tipo: "Básico", horario: "15:15 – 19:00", actividad: "Regreso a Lima y llegada a los puntos de recojo (la hora puede variar por el tráfico)." },
    ],
    recomendaciones: [
      { momento: "En el punto de recojo", texto: "Llega 10 minutos antes y lleva tu DNI o pasaporte. …" },
      { momento: "En el trayecto", texto: "…" },
      { momento: "En el destino", texto: "…" },
      { momento: "Al retorno a Lima", texto: "…" },
    ],
    puntosRecojo: "El recojo es a las 04:20 en Plaza Norte (…) y a las 04:55 en La Rambla San Borja (…). …",
  },
```

**Sección del Excel → campo del código:**

| Sección del Excel | Fila o columna | Campo en `destinos.js` |
|---|---|---|
| 1. Destino | id, nombre, zona, color, descripcion | `id`, `nombre`, `zona`, `color`, `descripcion` |
| 1. Destino | iconos (`bi-signpost-split · Caminata \| …`) | `iconos: [{ icono: "bi-signpost-split", texto: "Caminata" }, …]` |
| 1. Destino | destacado, resumen, precioTraslado | `destacado`, `resumen`, `precioTraslado` (números sin «S/») |
| 1. Destino | ubicacion, comoLlegar, duracion, edadMinima | `ubicacion`, `comoLlegar`, `duracion`, `edadMinima` |
| 2. Itinerario | N°, Tipo\*, Horario, Actividad | `itinerario: [{ numero, tipo, horario, actividad }, …]` |
| 4. Recomendaciones | Momento, Recomendación | `recomendaciones: [{ momento, texto }, …]` |
| 5. Puntos de recojo | Texto | `puntosRecojo` |
| 5. Puntos de recojo | Mapa (JSX) | No se copia: ya está en `src/datos/puntosRecojo.js` (`URL_MAPA_RECOJO`) y es el mismo para todos |
| Carpeta de fotos | `destino-portada.png`, `basicoN.png`, `adicionalN.png` | `imagen`, `alt` y `carrusel` |

**Atención:**
- **`itinerario` es el campo que activa la ficha.** Si un destino no lo tiene, su tarjeta no muestra «Ver itinerario» y nada falla.
- Si lo tiene, completa también `carrusel`, `recomendaciones` y `puntosRecojo`. Si no, la ficha saldrá incompleta.

### Paso 3 · `src/datos/actividadesAdicionales.js`: actividades del destino

Cada actividad pertenece a un destino por su campo **`destinoId`**. Es el **único** lugar donde se guarda esa relación. El filtro, las tarjetas, «Ver destino» y la lista del formulario leen ese mismo campo, por eso siempre coinciden.

**Agregar una actividad.** Copia un objeto, pégalo al final del arreglo y cambia sus valores:

```js
// Después (sección «3. Actividad adicional» de la hoja Autisha)
  {
    id: "actividadPuentingAutisha",
    nombre: "Puenting en el puente Autisha",
    destinoId: "destinoAutisha",            // igual al id del destino
    precio: 100,                            // número en soles por persona
    imagen: "/imagenes/puenting-autisha-portada.png",
    alt: "Persona saltando en puenting desde el puente Autisha …",
    descripcion: "Salta desde el puente Autisha con arnés y cuerdas, bajo la supervisión de instructores.",
    duracion: "1 hora y media",
    requisitos: "Mayores de 18 años. No apto para personas con problemas de salud o discapacidad grave.", // opcional
  },
```

`requisitos` es opcional. Si la actividad no tiene, borra esa línea y la tarjeta no mostrará nada.

**Mover una actividad a otro destino.** Cambia solo su `destinoId`:

```js
// Antes
    id: "actividadTrekking",
    destinoId: "destinoLomas",
// Después
    id: "actividadTrekking",
    destinoId: "destinoCieneguilla",
```

**Quitar una actividad.** Borra su objeto completo, desde `{` hasta `},`. Así se quitaron las 3 actividades del destino anterior:

```js
// Antes
  { id: "actividadParapente", destinoId: "destinoCosta", … },
  { id: "actividadRutaFotografica", destinoId: "destinoCosta", … },
  { id: "actividadDiaPlaya", destinoId: "destinoCosta", … },
// Después
  { id: "actividadPuentingAutisha", destinoId: "destinoAutisha", … },
```

Si su foto ya no la usa nadie, elimínala de `public/imagenes/` (con `git rm`), después de comprobarlo:

```bash
grep -rn "nombre-de-la-foto" src
```

**Cambiar el precio.** Edita solo el número:

```js
// Antes
    id: "actividadPuentingAutisha",
    precio: 100,
// Después
    id: "actividadPuentingAutisha",
    precio: 110,
```

La tarjeta mostrará «Desde S/ 110.00» y el carrito usará el precio nuevo. Los textos con «S/» los arma el código; no los escribas a mano.

### Paso 4 · Agregar un destino nuevo o cambiar un `id`

**Destino nuevo:**
1. Copia el objeto completo de Autisha al final del arreglo de `destinos.js`.
2. Usa un `id` nuevo con prefijo `destino` (por ejemplo `destinoPachacamac`) y define su `precioTraslado` (número, por persona, ida y vuelta).
3. Agrega sus actividades con ese mismo `id` en `destinoId`.

Al guardar, el destino aparece solo en **Destinos**, en el **filtro** de Actividades adicionales y en la lista **Destino** del formulario. En **Inicio** aparece solo si tiene `destacado: true`.

**Si cambias el `id` de un destino:**
- Cámbialo también en el `destinoId` de **todas** sus actividades.
- Si una actividad queda con un `destinoId` que no existe, la vista Actividades adicionales deja de funcionar, porque no encuentra el destino para su etiqueta.
- Para encontrarlas:

```bash
grep -n "destinoLunahuana" src/datos/actividadesAdicionales.js
```

### Paso 5 · Qué archivos **no** hay que tocar

| Archivo | Por qué no |
|---|---|
| `src/componentes/FichaDestino.jsx` y `CarruselFotos.jsx` | Dibujan la ficha de cualquier destino a partir de sus datos |
| `src/componentes/TarjetaDestino.jsx` y `TarjetaActividad.jsx` | Muestran «Ver itinerario» y «Ver destino» solos |
| `src/componentes/FiltroDestinos.jsx`, `SelectorActividades.jsx` y `CarritoActividades.jsx` | Leen los arreglos de `src/datos/` |
| `src/vistas/*.jsx` y `src/App.jsx` | Solo organizan las vistas |
| `src/datos/puntosRecojo.js` | Solo si cambia el mapa, que es el mismo para todos los destinos |

## 4. Lista de verificación final (vía A y vía B)

Con `npm run dev` abierto en http://localhost:5173:

1. [ ] **Destinos:** la tarjeta del destino tiene su foto y el botón **«Ver itinerario»**.
2. [ ] **Ficha:**
   - el carrusel recorre todas las fotos con las dos flechas;
   - se ven la ubicación, cómo llegar, la duración y la edad mínima;
   - el **itinerario** está completo y las filas «Adicional» llevan etiqueta amarilla;
   - aparecen las **recomendaciones** y el **mapa**;
   - la ficha se cierra con «×», «Cerrar» y el fondo.
3. [ ] **«Ver actividades adicionales»** (en la ficha) abre Actividades adicionales con el filtro puesto en el destino.
4. [ ] **Filtro de Actividades adicionales:** el botón del destino muestra solo sus actividades, con su precio y sus requisitos.
5. [ ] **«Ver destino»** de cada actividad lleva a la tarjeta de su destino.
6. [ ] **Reserva tu viaje:**
   - al elegir el destino, el traslado muestra su `precioTraslado`;
   - la lista **Actividad** muestra las mismas actividades que el filtro;
   - al agregar una, el total es correcto.
7. [ ] En `react-app/`, `npm run lint` y `npm run build` terminan sin errores.
8. [ ] Las fotos que ya no se usan se eliminaron y ninguna imagen sale rota. Revísalo también en el celular o con la vista móvil del navegador.
