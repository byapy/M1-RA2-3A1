const botonContinuo = document.querySelector("#btnContinuos");
const numero1 = document.querySelector("#numValor1");
const numero2 = document.querySelector("#numValor2");
const incremento = document.querySelector("#numIncremento");


function EjecutarFunciones(e){
    e.preventDefault();
    GenerarContinuos();
    NumerosDescendentes();
    IncrementoDos();
}
function GenerarContinuos(){
    console.log("Numeros Ascendentes: ")
    for (let i = 1; i <= 10; i++) { //Variable es igual a 1, si variable es igual o menor que
        console.log(i);             //10, se incrementara la variable con "++".
        
    }
}
function NumerosDescendentes(){
    console.log("Numeros descienden:  ")//El contrario del caso anterior, el valor inicial de 
    for (let i = 25; i >= 5; i--) { //variable es 25 y va ir restando hasta que sea 
        console.log(i);             //Mayor o igual a 5.
    }
}
function IncrementoDos(){
    console.log("Ciclo For con incremento de 2 ");
    for (let hola = 2; hola < 20; hola+=2){ //Muy importante el "+=" si se pone solo "+" 
        console.log(hola);                  //se ira en bucle infinito.
    }
}

function descendienteTest(){
    for(let edel = 1000; edel >= 600; edel-=8){
        console.log(edel);
    }
}

function GenerarNumeros(e){
    e.preventDefault(); //En este caso al usar variables constantes, 
    console.log("Contando de: " + numero1.value + " a: " + numero2.value + " Con incremento de: " + incremento.value)                    //se transforma primero a Number en todos los puntos.
    for (let index = Number(numero1.value); index <= Number(numero2.value); index+=Number(incremento.value)) {
        console.log(index);
    }
    
}
botonContinuo.addEventListener("click", GenerarNumeros);