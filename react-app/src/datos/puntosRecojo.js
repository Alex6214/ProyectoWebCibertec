/*
 * puntosRecojo.js
 * Qué hace: guarda la dirección del mapa de Google con los puntos de recojo (Plaza Norte y La Rambla San Borja).
 * Reemplaza: no existía en el sitio original; el valor sale de la hoja «Autisha» de fichas destinos/Fichas.xlsx.
 * Recibe (props): no es un componente; FichaDestino.jsx importa esta constante.
 *
 * Los puntos de recojo son los mismos para todos los destinos; por eso el mapa vive aquí una sola vez
 * y no se repite dentro de cada destino.
 */
export const URL_MAPA_RECOJO = "https://www.google.com/maps/d/embed?mid=1EZ2MGaRnRpkACo7QxJth5a_HKt70cxo&hl=es&ehbc=2E312F"
