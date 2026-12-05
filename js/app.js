// AdrenaLima - js/app.js

function obtenerDatos() {

    let nombre = document.getElementById("nombre").value
    let correo = document.getElementById("correo").value
    let actividad = document.getElementById("actividad").value
    let fecha = document.getElementById("fecha").value
    let personas = Number(document.getElementById("personas").value)
    let mensajeAdicional = document.getElementById("mensajeAdicional").value

    return {
        nombre: nombre,
        correo: correo,
        actividad: actividad,
        fecha: fecha,
        personas: personas,
        mensajeAdicional: mensajeAdicional
    }
}

function validarDatos(datos) {

    if (
        datos.nombre.trim() === "" ||
        datos.correo.trim() === "" ||
        datos.actividad === "" ||
        datos.fecha === "" ||
        document.getElementById("personas").value === ""
    ) {
        return "vacio"
    }

    if (datos.nombre.trim().length < 3) {
        return "nombre"
    }

    if (datos.correo.indexOf("@") === -1 || datos.correo.indexOf(".") === -1) {
        return "correo"
    }

    if (datos.personas < 1 || datos.personas > 15) {
        return "personas"
    }

    return "ok"
}

function validarFecha(fecha) {

    let hoy = new Date()
    hoy.setHours(0, 0, 0, 0)
    let fechaElegida = new Date(fecha + "T00:00:00") 
    /*
    Es una regla de JavaScript: si el texto tiene solo la fecha, lo toma como UTC. 
    Si además tiene la hora, lo toma como hora local. Al agregar "T00:00:00", la 
    fecha deja de leerse en UTC y queda el día correcto: Medianoche en la hora local 
    de la computadora.
    */

    if (fechaElegida < hoy) {
        return false
    }

    return true
}

function mostrarResultado(datos) {

    let resultado = document.getElementById("bookingResult")
    resultado.classList.remove("d-none") //d-none es una clase de Bootstrap que aplica display: none

    resultado.innerHTML = `
        <div class="card mt-3">
            <div class="card-body">
                <h4>Solicitud preparada</h4>
                <h5>${datos.nombre}</h5>
                <p><strong>Correo:</strong> ${datos.correo}</p>
                <p><strong>Experiencia:</strong> ${datos.actividad}</p>
                <p><strong>Fecha:</strong> ${datos.fecha}</p>
                <p><strong>Personas:</strong> ${datos.personas}</p>
                <p><strong>Mensaje:</strong> ${datos.mensajeAdicional}</p>
            </div>
        </div>
    `
}

function mostrarMensaje() {
    let mensaje = document.getElementById("mensaje")

    mensaje.innerHTML = `
        <div class="alert alert-success mt-3">
            Se registro correctamente!
        </div>
    `

    setTimeout(function () {
        mensaje.innerHTML = " "
    }, 3000);
}

function mostrarError(texto) {
    let mensaje = document.getElementById("mensaje")

    mensaje.innerHTML = `
        <div class="alert alert-danger mt-3">
            ${texto}
        </div>
    `
}

function prepararSolicitud() {

    // 1. Obtener los datos
    let datos = obtenerDatos()

    // 2. Validar los datos
    let validacion = validarDatos(datos)

    if (validacion === "vacio") {
        mostrarError("Complete todos los campos")
        return
    }

    if (validacion === "nombre") {
        mostrarError("El nombre debe tener al menos 3 letras")
        return
    }

    if (validacion === "correo") {
        mostrarError("Ingresa un correo válido")
        return
    }

    if (validacion === "personas") {
        mostrarError("Las personas deben estar entre 1 y 15")
        return
    }

    // 2.1 Validar fecha
    if (!validarFecha(datos.fecha)) {
        mostrarError("La fecha no puede ser anterior a hoy")
        return
    }

    // 3. Validar checkbox
    if (!document.getElementById("acepto").checked) {
        mostrarError("Debes confirmar que los datos son correctos")
        return
    }

    // 4. Mostrar el resultado
    mostrarResultado(datos)

    // 5. Mostrar mensaje temporal
    mostrarMensaje()
}

function ponerAnio() {
    //Crea una lista de elementos html que contienen como atributo a data-year. Si no encuentra elementos, la lista es vacía y forEach hace nada.
    let anios = document.querySelectorAll("[data-year]") 
    anios.forEach(function (el) {
        el.textContent = new Date().getFullYear()
    })
}

function activarFiltros() {
    //Crea una lista de elementos html que contienen como atributo a data-filter. Son 4 botones. Si no encuentra elementos, la lista es vacía y forEach hace nada.
    let botones = document.querySelectorAll("[data-filter]") 

    //Crea una lista de elementos html que contienen como atributo a data-category. Son las 6 tarjetas son las 6 dentro del <div ... id=experienceGrid>.
    let tarjetas = document.querySelectorAll("#experienceGrid [data-category]") 

    botones.forEach(function (boton) {
        //Se recorre los 4 botones y le pone un addEventListener("click") a cada uno.
        boton.addEventListener("click", function () {
            //Dataset lee los atributos data-*. data-filter="agua" se lee como boton.dataset.filter, que vale "agua".
            let filtro = boton.dataset.filter

            //classList.toggle("active", condición) agrega la clase si la condición es true y la quita si es false.
            //Se marca el botón activo, si coincide con el botón sobre el cuál se ha hecho click.
            botones.forEach(function (item) {
                item.classList.toggle("active", item === boton)
            })

            //Se oculta las tarjetas, si el filtro no es all o el que coincide con su atributo data-category.
            tarjetas.forEach(function (tarjeta) {
                let mostrar = filtro === "all" || tarjeta.dataset.category === filtro
                tarjeta.classList.toggle("d-none", !mostrar)
            })
        })
    })
}

function ponerFechaMinima() {
    //Se busca un elemento html con id igual a fecha. Si no se encuentra, devuelve en null.
    let fechaInput = document.getElementById("fecha")

    //El siguiente bloque se ejecuta si se encuentra un elemento con id igual a fecha.
    if (fechaInput) {
        //Se guarda la fecha y hora local (la del computador) en la variable hoy.
        let hoy = new Date()

        //En la variable localHoy, se guarda la Fecha de hoy en hora local y en formato AAAA-MM-DD. toISOString usa UTC, sin el ajuste con hoy.getTimezoneOffset, de noche en Lima ya sería mañana.
        //new Date(...) convierte al formato fecha y hora el valor de su interior.
        //hoy.getTime() convierte el valor de hoy a milisegundos(mls).
        //hoy.getTimezoneOffset() obtiene la diferencia en minutos entre UTC y la hora local (300 en Lima). Se multiplica por 60mil para convertir a mls.
        //.toISOString() escribe la fecha en UTC; que coincide con la hora local solo porque antes se restó la diferencia horaria. Ejemplo: "2026-12-05T21:30:00.000Z".
        //.slice(0, 10) toma los primeros 10 caracteres del texto. Ejemplo: "2026-12-05".
        let localHoy = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000)
            .toISOString().slice(0, 10)

        //El campo min necesita la fecha como texto "AAAA-MM-DD". El navegador exige a los usuarios seleccionar fechas iguales o mayores que hoy.
        fechaInput.min = localHoy
    }
}

//DOMContentLoaded es un evento que ocurre cuando el navegador terminó de leer todo el HTML.
document.addEventListener("DOMContentLoaded", function () {

    //Se activan las funciones anteriores.
    ponerAnio() //Escribe el año actual en el pie.
    activarFiltros() //Les da su evento de clic a los botones de filtro de Experiencias.
    ponerFechaMinima() //Desactiva los días pasados en el calendario de reserva.

    //Se obtiene el formulario de la página de reservas. Si no lo encuentra, devuelve null.
    let formulario = document.getElementById("bookingForm")
    //Se ejecuta solo si se encuentra el elemento html formulario.
    if (formulario) {
        //Con "submit" se escucha el envío del formulario (event) tanto con el click en "reservar" como al pulsar Enter dentro de un campo.
        formulario.addEventListener("submit", function (event) {
            //Se detiene el envío de datos y la página no se recarga. Así los datos se conservan en el DOM.
            //El DOM es la versión en memoria de tu HTML que arma el navegador. Cada <input> es un objeto de ese DOM, y su propiedad value guarda en memoria lo que la persona escribió.
            event.preventDefault()
            //Se ejecuta la función prepararSolicitud() cuyo flujo es obtenerDatos → validar → calcular → mostrar.
            prepararSolicitud()
        })
    }
})