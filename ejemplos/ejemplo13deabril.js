const btnGenerar = document.querySelector("#btnGenerar");
const txtTexto = document.querySelector("#txtTexto");
const txtPalabra = document.querySelector("#txtPalabra");
let miTexto = "";

function ActivarEvento(e){
    e.preventDefault();
    miTexto = txtTexto.value;
    console.log("La primer letra es: " + miTexto[0]);
    console.log("La segunda letra es: " + miTexto[1]);
    console.log("La tercera letra es: " + miTexto[2]);
    console.log("La cuarta letra es: " + miTexto[3]);
    let largo = miTexto.length 
    console.log("El texto tiene: "+ largo + " caracteres");
    console.log("El ultimo Caracter es: " + miTexto[largo-1]);
}

function GenerarCaracteres(e){
    e.preventDefault();
    miTexto = txtTexto.value;
    console.log("Estos son los caracteres del texto escrito:");
    
    for (let index = 0; index < miTexto.length; index++) {
        console.log(miTexto[index]);
    }
}

function ExtaerPalabra(e){
    e.preventDefault();
    miTexto = txtTexto.value;
    console.log(miTexto.slice(0,2));
    console.log(miTexto.slice(1,3));
    console.log(miTexto.slice(2,4));
    console.log(miTexto.slice(3,5));
    
}

function ContarPalabras(e){
    e.preventDefault();
    miTexto = txtTexto.value;
    let palabraBuscar = txtPalabra.value; //Se escoge la palabra
    let letras = ""; //Variable tipo texto
    let contador = 0; 
    for (let i = 0; i < miTexto.length; i++) {
        letras = miTexto.slice(i,i+palabraBuscar.length);
        if(letras == palabraBuscar){
            console.log("La palabra: " + palabraBuscar + " se encuentra en el Texto");
            contador++; //Aumenta uno cada que se encuentra la palabra
        }
    }
    console.log("La palabra aparece: " + contador + "veces");
}

btnGenerar.addEventListener("click", GenerarCaracteres);