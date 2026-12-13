/*
 * BarraNavegacion
 * Qué hace: muestra el logo, los enlaces y el botón «Reserva tu viaje».
 * Reemplaza: el <nav> repetido en las 4 páginas HTML y el menú móvil de bootstrap.bundle.js.
 * Recibe (props): vistaActual, cambiarVista.
 */
import { useState } from "react"

// Lista de enlaces: así el <li> se escribe una sola vez y se repite con .map().
// Reservar no está aquí: su único acceso en la barra es el botón «Reserva tu viaje».
const enlaces = [
  { vista: "inicio", texto: "Inicio" },
  { vista: "destinos", texto: "Destinos" },
  // El texto es corto («Actividades») para que la barra no se desborde; la vista se llama actividadesAdicionales.
  { vista: "actividadesAdicionales", texto: "Actividades" },
]

// Nuevo: los props llegan como un objeto; con { vistaActual, cambiarVista } sacamos sus valores.
function BarraNavegacion({ vistaActual, cambiarVista }) {
  // Nuevo: useState guarda un dato que, al cambiar, hace que React vuelva a dibujar el componente.
  // menuAbierto reemplaza a bootstrap.bundle.js: true muestra el menú en celular, false lo oculta.
  const [menuAbierto, setMenuAbierto] = useState(false)

  function irA(event, nombreVista) {
    // Sin esto, el navegador seguiría el href="#" y saltaría al inicio sin pasar por React.
    event.preventDefault()
    cambiarVista(nombreVista)
    // En celular, el menú se cierra al elegir una opción para que no tape la página.
    setMenuAbierto(false)
  }

  return (
    // Nuevo: adrena-ink es la clase de estilos.css con el color oscuro de la paleta; reemplaza a bg-dark.
    <nav className="navbar navbar-expand-lg navbar-dark adrena-ink sticky-top shadow">
      {/* Nuevo: className reemplaza a class porque "class" es palabra reservada en JavaScript. */}
      <div className="container">
        {/* Nuevo: onClick recibe una función; la flecha permite pasarle el nombre de la vista. */}
        <a className="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#" onClick={(event) => irA(event, "inicio")}>
          <img src="/imagenes/logo.png" width="42" height="42" alt="Logo AdrenaLima" />
          <span>
            Adrena<span className="text-warning">Lima</span>
            {/* Nuevo: style recibe un objeto de JavaScript; las propiedades van en camelCase (fontSize). */}
            <small className="d-block text-white-50 fw-normal" style={{ fontSize: ".62rem", letterSpacing: ".16em" }}>
              VIVE LA AVENTURA
            </small>
          </span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-controls="menuPrincipal"
          aria-expanded={menuAbierto}
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nuevo: las llaves { } permiten escribir JavaScript dentro del JSX; el ternario agrega "show" solo si el menú está abierto. */}
        <div className={`collapse navbar-collapse ${menuAbierto ? "show" : ""}`} id="menuPrincipal">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {/* Nuevo: .map() convierte cada objeto del arreglo en un <li>; key ayuda a React a identificar cada uno. */}
            {enlaces.map((enlace) => (
              <li className="nav-item" key={enlace.vista}>
                <a
                  // Página activa: blanca con subrayado amarillo; las demás, blanco tenue (text-white-50).
                  className={
                    vistaActual === enlace.vista
                      ? "nav-link active text-white border-bottom border-2 border-warning"
                      : "nav-link text-white-50"
                  }
                  // aria-current indica a los lectores de pantalla cuál es la página actual.
                  aria-current={vistaActual === enlace.vista ? "page" : undefined}
                  href="#"
                  onClick={(event) => irA(event, enlace.vista)}
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
            <li className="nav-item ms-lg-2">
              {/* Como ya no hay enlace «Reservar», el botón se marca activo cuando esa es la vista actual. */}
              {/* "active" solo aclara un poco el amarillo; el borde blanco (border-2 border-light) hace visible el cambio. */}
              <a
                className={`btn btn-warning fw-semibold px-3 ${vistaActual === "reservar" ? "active border-2 border-light" : ""}`}
                aria-current={vistaActual === "reservar" ? "page" : undefined}
                href="#"
                onClick={(event) => irA(event, "reservar")}
              >
                <i className="bi bi-calendar-check me-1"></i>Reserva tu viaje
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default BarraNavegacion
