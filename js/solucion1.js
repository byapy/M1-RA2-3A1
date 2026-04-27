//Definir elemento JS por cada elemento de HTML
const carnet = document.querySelector("#numCarnet");
const nombre = document.querySelector("#txtNombre");
const btnVer = document.querySelector("#btnVer");
const parrafoMensaje = document.querySelector("#parrafoInformacion");

//Funciones
function verificarDatos(e){
    e.preventDefault();
    let datos = "Carnet: " + carnet.value + "Nombre: " + nombre.value;
    parrafoMensaje.innerHTML = datos;
    alert("Se han enviado los datos. " + datos);
    console.log(datos);
    
}

//Establecer el evento clic para el boton e indicar la función

btnVer.addEventListener("click", verificarDatos);