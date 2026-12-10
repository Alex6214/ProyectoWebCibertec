//Declaración de variables
let selectBebida = document.getElementById('selectBebida')
let inputCantidad = document.getElementById('inputCantidad')
let btnAgregar = document.getElementById('buttonAgregarBebida')
let msgDatos = document.getElementById('mensajeDatos')
let msgSinPedidos = document.getElementById('mensajeSinPedidos')
let listaPedidos = document.getElementById('listaPedidos')
let totalPagar = document.getElementById('textoTotal')

let bebidas = [
    {bebida:"Café Americano", precio:10.00},
    {bebida:"Capuchino", precio:11.00},
    {bebida:"Latte Machiatto", precio:12.50},
    {bebida:"Té Verde", precio:5.00},
    {bebida:"Jugo de Naranja", precio:7.00}
]

let pedidos = []

//Zona de procesos

//Se agregan las opciones al select
function cargarBebidas() {
    bebidas.forEach(function(item, indice){
        let opcion = document.createElement('option')
        opcion.value = indice
        opcion.textContent = `${item.bebida} - S/${item.precio}`
        selectBebida.appendChild(opcion)
    })
}

//Se muestra un mensaje sobre la inexistencia de pedidos
function sinPedidos(){
    let cantidadPedidos = pedidos.length
    //Si hay pedidos se oculta el mensaje (d-none), si no hay se muestra
    msgSinPedidos.classList.toggle("d-none", cantidadPedidos > 0)
}

//Se obtienen los datos
function obtenerDatos(){
    let indice = selectBebida.value
    //Uso del operador ternario para obtener valores de bebida y precio según el valor del indice que puede ser "" o un número
    let bebida = indice===""? "" : bebidas[indice].bebida
    let precio = indice===""? 0 : bebidas[indice].precio
    return {
        bebida: bebida,
        precio: precio,
        cantidad: Number(inputCantidad.value),
    }
}

//Se validan los datos
function validarDatos(datos){
    if (
        datos.bebida==="" && inputCantidad.value===""
    ){return "vacio"}

    if (
        datos.bebida===""
    ){return "bebida"}

    if (
        datos.cantidad<1
    ){return "cantidad"}

    return "ok"
}

//Se muestran mensajes de error o éxito en el panel de las bebidas
function mostrarMensaje(){
    msgDatos.innerHTML = `
        <div class="alert alert-success mt-3">
            Se registró correctamente!
        </div>
    `
    setTimeout(function(){
        msgDatos.innerHTML = ""
    },3000)
}

function mostrarError(mensaje){
    msgDatos.innerHTML = `
        <div class="alert alert-danger mt-3">
            ${mensaje}
        </div>
    `
}

//Se escribe el pedido en la lista pedidos
function escribirPedido(datos){
    let subTotal = datos.precio * datos.cantidad

    let pedido = {
        bebida: datos.bebida,
        precioUnitario: datos.precio,
        cantidad: datos.cantidad,
        subTotal:subTotal
    }

    pedidos.push(pedido)

    return pedido
}

//Se escribe el item que contendrá el pedido
function escribirItem(pedido){
    let item = document.createElement('li')
    item.className = "list-group-item d-flex justify-content-between"
    item.innerHTML = `
        <div>

            <strong>${pedido.bebida}</strong><br>
            <small class="text-muted">${pedido.cantidad} bebida(s) x S/.${pedido.precioUnitario}</small>

        </div>

        <div class="d-flex align-items-center gap-2 ms-auto">

            <!--Se agrega un botón para eliminar la película añadida, sin id porque se agregarán varios del mismo tipo-->
            <!--Un <button> sin type se comporta como type="submit". Pero como vive en la lista de películas agregadas en lugar de un formulario entonces no hay nada que enviar. Funciona igual con o sin type.-->

            <button class="btn btn-sm btn-outline-danger btnEliminar">
                <i class="bi bi-trash"></i>
            </button>

            <span class="badge bg-primary rounded-pill fs-6">S/${pedido.subTotal.toFixed(2)}</span>

        </div>
    `
    //Nuevo: item.querySelector busca solo dentro de este li, no en toda la página
    let btnEliminar = item.querySelector(".btnEliminar")

    //Se envuelve eliminarPedido en una función anónima para que solo se ejecute cuando se hace click.
    btnEliminar.addEventListener("click", function(){
        eliminarPedido(pedido, item)
    })

    listaPedidos.appendChild(item)

    actualizarTotal()
    sinPedidos()
}

//Se agrega a cada pedido un botón de eliminar
function eliminarPedido(pedido, item){
    let indicePorEliminar = pedidos.indexOf(pedido)

    pedidos.splice(indicePorEliminar,1)
    listaPedidos.removeChild(item)
    actualizarTotal()
    sinPedidos()
}

//Se actualiza el total del pedido
function actualizarTotal(){
    let total = 0

    pedidos.forEach(function(pedido){
        total = total + pedido.subTotal
    })

    totalPagar.textContent = `S/ ${total.toFixed(2)}`
}

//Se agrega el pedido
function agregarPedido(){
    //1. Obtener los datos
    let datos = obtenerDatos()
    //2. Validar los datos
    let validacion = validarDatos(datos)

    //Solo se agrega el pedido si no hubo error (else)
    if (validacion === "vacio"){
        mostrarError("Complete los campos por favor.")
    } else if (validacion === "bebida"){
        mostrarError("Seleccione una bebida.")
    } else if (validacion === "cantidad"){
        mostrarError("Ingrese una cantidad mayor o igual a 1")
    } else {
        //3. Mostrar el resultado
        let pedido = escribirPedido(datos)
        escribirItem(pedido)
        //4. Mostrar mensaje temporal
        mostrarMensaje()
    }
}

//Zona de inicio de funciones
cargarBebidas()
sinPedidos()

//Zona de eventos
//Se pasa la función sin paréntesis para que se ejecute al hacer click, no al cargar la página
btnAgregar.addEventListener("click", agregarPedido)
