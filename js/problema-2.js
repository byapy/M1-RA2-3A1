const catetoA = document.querySelector("#numCatetoA");
const catetoB = document.querySelector("#numCatetoB");
const btnVer = document.querySelector("#btnVer");
const parrafoInformacion = document.querySelector("#parrafoInformacion");
function calcularCateto(e){
    e.preventDefault();
    let hipotenusa = Math.hypot(Number(catetoA.value), Number(catetoB.value)).toFixed(2);
    alert("La Hipotenusa es:" + hipotenusa);
}
btnVer.addEventListener("click", calcularCateto);