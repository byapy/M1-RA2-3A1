const numero1 = document.querySelector("#numValor");
const numero2 = document.querySelector("#numValor2");
const numero3 = document.querySelector("#numValor3");
const btnVer = document.querySelector("#btnVer");
const parrafoMensaje = document.querySelector("#parrafoInformacion");

function clasificarNumeros(e){
    e.preventDefault();

    const num1 = parseFloat(numero1.value);
    const num2 = parseFloat(numero2.value);
    const num3 = parseFloat(numero3.value);

    let numeros = [num1, num2, num3];
    numeros.sort(function(a, b){
        return a - b;
    });
    alert("Menor: " + numeros[0] + "Medio: " + numeros[1] + "Mayor: " + numeros[2]);
    
}
btnVer.addEventListener("click", clasificarNumeros);
