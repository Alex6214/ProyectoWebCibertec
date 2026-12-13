/*
 * main.jsx
 * Qué hace: carga los estilos de Bootstrap y dibuja el componente <App /> dentro de <div id="root">.
 * Reemplaza: los <link> a css/bootstrap.min.css y css/bootstrap-icons.min.css de cada página HTML.
 * Recibe (props): ninguna; es el punto de entrada de la aplicación.
 */
import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"

// Nuevo: en Vite los estilos se importan desde node_modules como si fueran módulos de JavaScript.
// No importamos bootstrap.bundle.js: el menú móvil se abrirá con estado de React.
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.min.css"
// Nuevo: estilos.css va después de Bootstrap; es el único CSS propio y define la paleta --adrena-*.
import "./estilos.css"

// Nuevo: createRoot conecta React con el <div id="root"> de index.html; desde ahí React dibuja toda la página.
ReactDOM.createRoot(document.getElementById("root")).render(
  // Nuevo: StrictMode solo actúa en desarrollo y avisa en la consola de posibles errores.
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
