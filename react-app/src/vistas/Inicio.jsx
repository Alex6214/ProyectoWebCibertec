/*
 * Inicio
 * Qué hace: muestra la portada, los 3 destinos destacados y la invitación a reservar.
 * Reemplaza: el contenido de index.html (entre el <nav> y el <footer>).
 * Recibe (props): cambiarVista, verDestino.
 */
import destinos from "../datos/destinos.js"
import TarjetaDestino from "../componentes/TarjetaDestino.jsx"

function Inicio({ cambiarVista, verDestino }) {
  // Solo los destinos marcados como destacados aparecen en Inicio.
  const destacados = destinos.filter((destino) => destino.destacado)

  return (
    <>
      <header className="adrena-portada text-white border-bottom border-4 border-warning">
        <div className="container py-5">
          {/* g-4 en celular y g-5 desde lg: con g-5 el margen negativo de la fila desbordaba la pantalla a 390 px. */}
          <div className="row align-items-center g-4 g-lg-5 py-lg-4">
            <div className="col-lg-6">
              <span className="badge rounded-pill text-bg-warning text-dark mb-3 px-3 py-2">TU PRÓXIMA AVENTURA COMIENZA AQUÍ</span>
              <h1 className="display-3 fw-bold lh-1 mb-4">
                Lima te espera.
                <br />
                <span className="text-warning">Sal a descubrirla.</span>
              </h1>
              <p className="lead text-white-50 mb-4">
                Explora paisajes increíbles, playas, valles y rincones llenos de historia. Vive experiencias que recordarás siempre.
              </p>
              <div className="d-flex flex-wrap gap-2">
                {/* Son <button> porque cambian la vista con React en vez de abrir otra página. */}
                <button type="button" className="btn btn-warning btn-lg fw-semibold" onClick={() => cambiarVista("destinos")}>
                  <i className="bi bi-compass me-2"></i>Explorar destinos
                </button>
                <button type="button" className="btn btn-outline-light btn-lg" onClick={() => cambiarVista("actividadesAdicionales")}>
                  Ver actividades adicionales
                </button>
              </div>
              <div className="d-flex flex-wrap gap-4 mt-4 small text-white-50">
                <span><i className="bi bi-geo-alt text-warning me-1"></i>Lima, Perú</span>
                <span><i className="bi bi-camera text-warning me-1"></i>Paisajes únicos</span>
                <span><i className="bi bi-heart text-warning me-1"></i>Momentos inolvidables</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="position-relative">
                <img
                  className="img-fluid rounded-4 shadow-lg w-100"
                  style={{ height: "440px", objectFit: "cover" }}
                  src="/imagenes/costa-acantilados-atardecer.png"
                  alt="Costa y acantilados de Lima al atardecer"
                />
                <aside className="position-absolute bottom-0 start-0 m-3 bg-white text-dark rounded-3 p-3 shadow">
                  <p className="fw-bold mb-0"><i className="bi bi-sun-fill text-warning me-1"></i> Vive el momento</p>
                  <small className="text-secondary">Cada destino tiene una historia.</small>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="container py-5">
          <div className="text-center mb-4">
            <span className="text-uppercase text-primary fw-bold small">Lugares que inspiran</span>
            <h2 className="display-6 fw-bold">Escápate sin salir de Lima</h2>
            <p className="text-secondary mx-auto" style={{ maxWidth: "650px" }}>
              Desde la costa del Pacífico hasta valles verdes y paisajes naturales, encuentra tu próxima aventura.
            </p>
          </div>
          <div className="row g-4">
            {/* Nuevo: .map() reemplaza a copiar y pegar 3 tarjetas; key usa el id porque no se repite. */}
            {destacados.map((destino) => (
              <div className="col-md-6 col-lg-4" key={destino.id}>
                {/* Nuevo: resumida sin valor equivale a resumida={true}. */}
                <TarjetaDestino destino={destino} resumida alDescubrir={verDestino} />
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-5">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <img className="img-fluid rounded-4 shadow" src="/imagenes/lunahuana-02.png" alt="Lunahuaná" loading="lazy" />
              </div>
              <div className="col-lg-6">
                <span className="text-uppercase text-primary fw-bold small">Tu viaje, a tu manera</span>
                <h2 className="display-6 fw-bold mt-2">No necesitas ir lejos para vivir algo extraordinario.</h2>
                <p className="text-secondary">
                  Encuentra rutas para caminar, explorar, fotografiar y compartir. Elige el plan que más se adapte a ti.
                </p>
                <button type="button" className="btn btn-dark btn-lg" onClick={() => cambiarVista("reservar")}>
                  Organizar mi aventura <i className="bi bi-arrow-up-right ms-1"></i>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default Inicio
