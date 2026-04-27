const btnVer = document.querySelector("#btnVer"); 
const numValor = document.querySelector("#numValor");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function ListaNumerico(e){
        e.preventDefault();
        parrafoInformacion.innerHTML = "";
        let numeroDefinido = numValor.value;
        for (let numeros = 1; numeros <= numeroDefinido; numeros++) {
            console.log(numeros);
            parrafoInformacion.innerHTML += numeros + "<br>";

        }
}

btnVer.addEventListener("click", ListaNumerico);