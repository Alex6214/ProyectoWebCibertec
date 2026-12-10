function Titulo() {
  const nombre='Maruja'

  //Equivalente a if (nombre!=='')
  if (nombre){
    return <h1>Hola {nombre}, ya es diciembre</h1>
  } else{ //Puede ir con o sin Else
    return <h1>Hola Mundo, ya es diciembre</h1>
  }
}
export default Titulo