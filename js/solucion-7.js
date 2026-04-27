const numero = document.querySelector("#numValor");
const btnVer = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");
const divGenerarNumeros = document.querySelector("#generarNumeros");
const respuestaDiv = document.querySelector("#respuestaDiv");

function ejecutar(e){
    e.preventDefault();
    verificarNumeros();
    generarNumeros();
}
function verificarNumeros(){
    let residuo  = numero.value % 2; // El " % " Es un operador para obtener el resto.
    if(residuo == 0){
        respuestaDiv.innerHTML = "El numero es Par";
    } else {
        respuestaDiv.innerHTML = "El numero es Impar";
    }
}

function generarNumeros(){
    let numeros = "";
    for (let index = 2; index <= numero.value; index++){
        let residuo  = index % 2;
        if(residuo == 0){
            numeros += "<hr>" + index+"</hr>";
        }
    }
    divGenerarNumeros.innerHTML=  numeros;

}

btnVer.addEventListener("click", ejecutar);