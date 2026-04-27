const btnVer = document.querySelector("#btnVer");
const tdDesc = document.querySelector("#tdDesc");
const tdCaracter = document.querySelector("#tdCaracter");
const tbody = document.querySelector("#tbody");
const txtTexto = document.querySelector("#txtTexto");

function ejecutar(e){
    e.preventDefault();
    agregarFilas();

}
function agregarFilas(e){
    let textoInput = txtTexto.value;
    let textoLargo = textoInput.length;
    tbody.innerHTML= "";

    for (let index = 0; index < textoInput.length; index++) {
        let fila = "<tr><td>" + textoInput[0] + "</td><td>" + textoInput[textoLargo-1] + "</td><td>" + textoInput[index] + "</td></tr>";
        tbody.innerHTML+=fila;

    }
    
}
btnVer.addEventListener("click", ejecutar);