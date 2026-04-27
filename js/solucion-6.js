const numero = document.querySelector("#numValor");
const btnVer = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function tablaMulti(e){
    const num = parseFloat(numero.value);

    e.preventDefault();
     parrafoInformacion.innerHTML=("El numero es: " + num + "<br> Y su tabla es: <br> " + 
        (num * 1) + "<br> " + (num * 2) + "<br> " + (num * 3)+ "<br> " + (num * 4) + "<br> " +
    (num * 5) + "<br> " + (num * 6) + "<br> " + (num * 7) + "<br> " + (num * 8) + "<br> " + (num * 9) +  "<br> " + (num * 10)); 
    
}
btnVer.addEventListener("click", tablaMulti); 