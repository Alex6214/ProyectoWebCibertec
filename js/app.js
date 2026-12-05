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

    if (fechaElegida < hoy) {
        return false
    }

    return true
}

function mostrarResultado(datos) {

    let resultado = document.getElementById("bookingResult")
    resultado.classList.remove("d-none")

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
    let anios = document.querySelectorAll("[data-year]")
    anios.forEach(function (el) {
        el.textContent = new Date().getFullYear()
    })
}

function activarFiltros() {
    let botones = document.querySelectorAll("[data-filter]")
    let tarjetas = document.querySelectorAll("#experienceGrid [data-category]")

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            let filtro = boton.dataset.filter

            botones.forEach(function (item) {
                item.classList.toggle("active", item === boton)
            })

            tarjetas.forEach(function (tarjeta) {
                let mostrar = filtro === "all" || tarjeta.dataset.category === filtro
                tarjeta.classList.toggle("d-none", !mostrar)
            })
        })
    })
}

function ponerFechaMinima() {
    let fechaInput = document.getElementById("fecha")
    if (fechaInput) {
        let hoy = new Date()
        let localHoy = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000)
            .toISOString().slice(0, 10)
        fechaInput.min = localHoy
    }
}

document.addEventListener("DOMContentLoaded", function () {

    ponerAnio()
    activarFiltros()
    ponerFechaMinima()

    let formulario = document.getElementById("bookingForm")
    if (formulario) {
        formulario.addEventListener("submit", function (event) {
            event.preventDefault()
            prepararSolicitud()
        })
    }
})