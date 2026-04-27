const txtTexto = document.querySelector("#txtTexto");
const txtPalabra = document.querySelector("#txtPalabra");
const btnVer = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");
let elTexto = "";

function ContarPalabras(e){
    e.preventDefault();
    elTexto = txtTexto.value;
    let BuscadorPalabra = txtPalabra.value;
    let letras = "";
    let contadorPalabras = 0;
    for (let index = 0; index < elTexto.length; index++) {
        letras = elTexto.slice(index,index+BuscadorPalabra.length);
        if (letras == BuscadorPalabra){
            contadorPalabras++;
        }
    }
    parrafoInformacion.innerHTML = ("La palabra >" + BuscadorPalabra + "< esta en el texto" + 
                                      "<br> y aparece >" + contadorPalabras + "< veces.");
}



btnVer.addEventListener("click", ContarPalabras);