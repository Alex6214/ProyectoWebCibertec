# Cómo actualizar las actividades de cada destino

Guía práctica para cuando cambien las actividades adicionales de un destino, sus precios o los destinos mismos. **En todos los casos solo se editan los archivos de `src/datos/`**; los componentes y las vistas no se tocan.

## 1. Dónde vive la relación actividad → destino

Cada actividad de `src/datos/actividadesAdicionales.js` tiene un campo **`destinoId`** con el `id` de su destino en `src/datos/destinos.js`:

```js
// src/datos/actividadesAdicionales.js
{
  id: "actividadCanotaje",
  nombre: "Canotaje en Lunahuaná",
  destinoId: "destinoLunahuana",   // ← la relación vive aquí y en ningún otro lugar
  precio: 90,
  …
}
```

Basta con cambiarla en ese único lugar porque las tres partes del sitio que muestran actividades leen el mismo campo:

| Dónde se ve | Archivo que lee `destinoId` |
|---|---|
| Tarjetas filtradas de **Actividades adicionales** | `vistas/ActividadesAdicionales.jsx` (`.filter()` por destino) |
| Etiqueta de color de cada tarjeta | `vistas/ActividadesAdicionales.jsx` (`buscarDestino`) → `TarjetaActividad.jsx` |
| Lista **Actividad** del formulario de **Reserva tu viaje** | `componentes/SelectorActividades.jsx` (`.filter()` por destino) |

Por eso el filtro de tarjetas y la lista del formulario siempre coinciden.

## 2. Cambios en las actividades

### Agregar una actividad a un destino

Archivo: `src/datos/actividadesAdicionales.js`. Copia un objeto del arreglo, pégalo al final y cambia sus valores. El `id` debe ser nuevo (prefijo `actividad`) y el `precio` un número, sin «S/».

Antes (Lomas de Lúcumo tiene 1 actividad):
```js
  {
    id: "actividadDiaPlaya",
    …
  },
]
```

Después (se agrega «Camping en Lomas»):
```js
  {
    id: "actividadDiaPlaya",
    …
  },
  {
    id: "actividadCampingLomas",
    nombre: "Camping en Lomas de Lúcumo",
    destinoId: "destinoLomas",
    precio: 60,
    imagen: "/imagenes/camping-en-lomas.jpg",
    alt: "Carpas entre las lomas",
    descripcion: "Pasa la noche bajo las estrellas con equipo y guía incluidos.",
    duracion: "1 noche",
  },
]
```

### Mover una actividad a otro destino

Archivo: `src/datos/actividadesAdicionales.js`. Solo cambia su `destinoId`.

```js
// Antes
  id: "actividadRutaFotografica",
  destinoId: "destinoCosta",

// Después
  id: "actividadRutaFotografica",
  destinoId: "destinoLomas",
```

### Quitar una actividad

Archivo: `src/datos/actividadesAdicionales.js`. Borra su objeto completo, desde `{` hasta `},`.

```js
// Antes
  { id: "actividadCuatrimotos", nombre: "Cuatrimotos en Cieneguilla", … },
  { id: "actividadParapente", … },

// Después
  { id: "actividadParapente", … },
```

Si su destino se queda sin actividades, no pasa nada: el filtro muestra la cuadrícula vacía y en el formulario solo se puede reservar el traslado.

### Cambiar el precio de una actividad

Archivo: `src/datos/actividadesAdicionales.js`, campo `precio` (número, en soles, por persona).

```js
// Antes
  id: "actividadCanotaje",
  precio: 90,

// Después
  id: "actividadCanotaje",
  precio: 110,
```

La tarjeta mostrará «Desde S/ 110.00» y el carrito calculará con el nuevo precio. Los textos con «S/» y dos decimales los arma `formatearSoles`; no los escribas a mano.

## 3. Agregar un destino nuevo

Archivo: `src/datos/destinos.js`. Copia un destino completo, pégalo al final del arreglo y cambia sus valores:

```js
  {
    id: "destinoPachacamac",                // nuevo, con prefijo "destino"
    nombre: "Santuario de Pachacámac",
    imagen: "/imagenes/pachacamac.jpg",     // guarda la foto en public/imagenes/
    alt: "Templos de adobe en Pachacámac",
    color: "danger",                        // color de Bootstrap: primary, success, info, warning, danger, secondary, dark
    precioTraslado: 30,                     // número en soles por persona (ida y vuelta)
    zona: "Lurín",
    descripcion: "Complejo arqueológico prehispánico frente al mar.",
    iconos: [
      { icono: "bi-bank", texto: "Historia" },
      { icono: "bi-camera", texto: "Fotografía" },
    ],
    destacado: false,                       // true para mostrarlo también en Inicio
    categoria: "",                          // solo si destacado es true (etiqueta en Inicio)
    resumen: "",                            // solo si destacado es true (texto en Inicio)
  },
```

**La imagen:** guárdala en `react-app/public/imagenes/` con un nombre en minúsculas, sin tildes ni espacios (por ejemplo `pachacamac.jpg`), y escribe la ruta empezando por `/imagenes/`.

Después agrega sus actividades en `actividadesAdicionales.js` con `destinoId: "destinoPachacamac"` (ver sección 2).

## 4. Qué se actualiza solo

| Cambio | Botones del filtro (Actividades adicionales) | Tarjetas filtradas | Lista **Destino** (Reserva tu viaje) | Lista **Actividad** (Reserva tu viaje) | Carrito |
|---|---|---|---|---|---|
| Agregar actividad | — | Aparece en «Todos» y en su destino | — | Aparece al elegir su destino | Se puede agregar |
| Mover actividad | — | Pasa al filtro del nuevo destino y toma su color | — | Pasa al nuevo destino | — |
| Quitar actividad | — | Desaparece | — | Desaparece | — |
| Cambiar precio | — | «Desde S/ …» nuevo | — | Precio nuevo en la opción | Subtotal y total nuevos |
| Agregar destino | Aparece un botón nuevo | Filtra sus actividades | Aparece como opción | Muestra sus actividades | Traslado con su `precioTraslado` |

También aparece solo en la vista **Destinos** (y en **Inicio** si `destacado` es `true`).

## 5. Qué no hay que tocar

- **No edites** componentes ni vistas (`src/componentes/`, `src/vistas/`): todos leen los arreglos de `src/datos/` y se actualizan solos.
- **No escribas precios como texto** («S/ 90»): usa números (`90`).

**Si cambias el `id` de un destino,** cámbialo también en el `destinoId` de **todas** sus actividades. Si una actividad queda con un `destinoId` que no existe en `destinos.js`, la vista Actividades adicionales deja de funcionar porque no encuentra el destino para la etiqueta. Para buscarlas rápido:

```bash
grep -n "destinoCosta" src/datos/actividadesAdicionales.js
```

Ese `id` también se usa para bajar a la tarjeta desde «Descubrir» en Inicio, así que no hace falta nada más: todo sale del mismo campo.

## 6. Lista de verificación final

1. [ ] Ejecuta `npm run dev` y abre **Actividades**: revisa que estén los botones de todos los destinos y que cada uno muestre sus actividades con la etiqueta y el color correctos.
2. [ ] Abre **Reserva tu viaje**, elige el destino que cambiaste y comprueba que la lista **Actividad** muestre las mismas actividades que el filtro, con su precio.
3. [ ] Agrega una actividad al carrito y revisa el traslado, el subtotal y el total.
4. [ ] Ejecuta `npm run build` y `npm run lint`: ninguno debe mostrar errores.
