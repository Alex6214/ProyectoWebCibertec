/*
 * puntosRecojo.js
 * Qué hace: guarda la dirección del mapa de Google con los puntos de recojo (Plaza Norte y La Rambla San Borja).
 * Reemplaza: datos/puntosRecojo.js de React; el valor sale de la hoja «Autisha» de fichas destinos/Fichas.xlsx.
 * Se usa en: destinos.html (la ficha emergente la mete en el iframe del mapa).
 *
 * Los puntos de recojo son los mismos para todos los destinos; por eso el mapa vive aquí una sola vez
 * y no se repite dentro de cada destino.
 */
const URL_MAPA_RECOJO = "https://www.google.com/maps/d/embed?mid=1EZ2MGaRnRpkACo7QxJth5a_HKt70cxo&hl=es&ehbc=2E312F"
