const numero1 = document.querySelector("#numValor");
const numero2 = document.querySelector("#numValor2");
const btnVer = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");
const respuestaDiv = document.querySelector("#respuestaDiv");

function ejecutar(e){
    e.preventDefault();
    let numero1 =  Number(numValor.value);
    let numero2 = Number(numValor2.value);
    let resultado = mcd(numero1, numero2);

    alert("EL MCD es: " + resultado);
    parrafoInformacion.innerHTML = "El MCD es: " + resultado;
    console.log(resultado);
    

}
function mcd(numero1, numero2){
    while (numero2 !== 0){
        let resto = numero1 % numero2;
        numero1 = numero2;
        numero2 = resto;

    }
    return numero1;



}

btnVer.addEventListener("click", ejecutar)


