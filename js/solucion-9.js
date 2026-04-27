const texto = document.querySelector("#txtTexto");
const btnVer = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function DividirPalabra(e){
    e.preventDefault();
    let miTexto = texto.value;
    console.log(miTexto.slice(0,2));
    console.log(miTexto.slice(2,4));
    console.log(miTexto.slice(4,6));
    console.log(miTexto.slice(6,8));
    console.log(miTexto.slice(8,10));
    console.log(miTexto.slice(10,12));
    console.log(miTexto.slice(12,15));
    parrafoInformacion.innerHTML = (miTexto.slice(0,2) + "<br>" + miTexto.slice(2,4) + "<br>" + 
                                miTexto.slice(4,6) + "<br>" + miTexto.slice(6,8) + "<br>" + miTexto.slice(8,10) );





}

btnVer.addEventListener("click", DividirPalabra);