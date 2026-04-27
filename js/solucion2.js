const valor = document.querySelector("#numValor");
const verificar = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");


function ejecutar(e){
    e.preventDefault();
    let calculo = Math.sqrt(valor.value); //sqrt es para raiz cuadrada
    let potencia = Math.pow(valor.value,2); //pow Elevar a una potencia
    parrafoInformacion.innerHTML = "Raiz cudrada: " + calculo.toFixed(2) 
    + "<br>Elevar:" + potencia;


}

verificar.addEventListener("click", ejecutar);