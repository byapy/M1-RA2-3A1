const numero = document.querySelector("#numValor");
const btnVer = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function calcularNumero(e){
    e.preventDefault();
    let resultado;
     if (numero.value > 0 ){resultado = "Positivo"}
     else if (numero.value < 0){resultado = "Negativo"}
     else {resultado = "Neutro"};

     parrafoInformacion.innerHTML= ("El valor digitado es: " + numero.value + "<br> Es un numero " + resultado);
}

btnVer.addEventListener("click", calcularNumero);
