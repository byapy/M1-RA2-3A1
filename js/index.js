const btnSuma  = document.querySelector("#btnSuma");
const btnResta = document.querySelector("#btnResta");
const btnMulti = document.querySelector("#btnMulti");
const btnDivi = document.querySelector("#btnDivi");
const resultado = document.querySelector("#divResultado");
const valor1 = document.querySelector("#numValor1");
const valor2 = document.querySelector("#numValor2");



function sumarValores(e){
    e.preventDefault();
    let suma = Number(valor1.value) + Number(valor2.value);
    resultado.innerHTML = "Suma:" + suma;
    

}
function restarValores(e){
    e.preventDefault();
    let resta = Number(valor1.value) - Number(valor2.value);
    resultado.innerHTML = "Resta:" + resta;


}

function diviValores(e){
    e.preventDefault();
    let divi = Number(valor1.value) / Number(valor2.value);
    resultado.innerHTML = "División:" + divi;
}

function multiValores(e){
    e.preventDefault();
    let multi = Number(valor1.value) * Number(valor2.value);
    resultado.innerHTML = "Multiplicación:" + multi;

}
btnSuma.addEventListener("click", sumarValores);
btnResta.addEventListener("click", restarValores);
btnDivi.addEventListener("click", diviValores);
btnMulti.addEventListener("click", multiValores); 