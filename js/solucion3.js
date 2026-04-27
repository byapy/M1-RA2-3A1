const nombre = document.querySelector("#txtNombre");
const curso = document.querySelector("#txtCurso");
const nota1 = document.querySelector("#numNota1");
const nota2 = document.querySelector("#numNota2");
const nota3 = document.querySelector("#numNota3");
const nota4 = document.querySelector("#numNota4");
const nota5 = document.querySelector("#numNota5");
const parrafoMensaje = document.querySelector("#parrafoInformacion");



function mostrarBoleta(e){
    e.preventDefault();
    let promedio = 
            (Number(nota1.value) + 
            Number(nota2.value) + 
            Number(nota3.value) + 
            Number(nota4.value) + 
            Number(nota5.value))/5;
    let boleta = "Nombre: " + nombre.value + "<br>Curso: " + curso.value + "<br>Promedio de Notas: " + promedio; 
    parrafoMensaje.innerHTML= boleta;
    alert("Resultados Academicos: " + boleta);

}
btnVer.addEventListener("click", mostrarBoleta);