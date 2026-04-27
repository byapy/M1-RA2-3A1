const txtTexto1 = document.querySelector("#txtTexto1");
const txtTexto2 = document.querySelector("#txtTexto2");
const btnVer = document.querySelector("#btnVer");
const btnPares = document.querySelector("#btnPares");
const tbody = document.querySelector("#tbody");
const thead = document.querySelector("thead");

// Ajustamos el texto del botón existente para que calcule la Letra S
btnVer.textContent = "Letra S";
btnVer.type = "button"; 

// Creamos dinámicamente el botón que falta: Cantidad de caracteres
const btnCaracteres = document.createElement("button");
btnCaracteres.className = "form-control btn btn-secondary mt-2";
btnCaracteres.textContent = "Cantidad de caracteres";
btnCaracteres.type = "button";

// Insertamos el nuevo botón en el formulario, justo después del btnVer
const form = document.querySelector("form");
form.appendChild(btnCaracteres);

// Evento 1: Cantidad de caracteres
btnCaracteres.addEventListener("click", function(e) {
    e.preventDefault();
    let texto1 = txtTexto1.value;
    let texto2 = txtTexto2.value;
    let concatenado = texto1 + texto2;
    
    // Cambiar cabecera de la tabla
    if(thead) {
        thead.innerHTML = `<tr><th>Textos Concatenados</th><th>Cantidad Total</th></tr>`;
    }
    
    tbody.innerHTML = `<tr><td>${concatenado}</td><td>${concatenado.length}</td></tr>`;
});

// Evento 2: Letra S
btnVer.addEventListener("click", function(e) {
    e.preventDefault();
    let texto1 = txtTexto1.value;
    let texto2 = txtTexto2.value;
    let contadorS = 0;
    let contadorS2 = 0;

    // Buscar "s" o "S" en el primer texto
    for (let index = 0; index < texto1.length; index++) {
        if (texto1[index].toLowerCase() === 's') {
            contadorS++;
        }
    }

    // Buscar "s" o "S" en el segundo texto
    for (let i = 0; i < texto2.length; i++) {
        if (texto2[i].toLowerCase() === 's') {
            contadorS2++;
        }
    }

    // Cambiar cabecera de la tabla
    if(thead) {
        thead.innerHTML = `<tr><th>TEXTO</th><th>CANTIDAD</th></tr>`;
    }

    // Mostrar los resultados en el formato solicitado
    tbody.innerHTML = `
        <tr><td>No. 1</td><td>${contadorS}</td></tr>
        <tr><td>No. 2</td><td>${contadorS2}</td></tr>
        <tr><td>TOTAL</td><td>${contadorS + contadorS2}</td></tr>
    `;
});

// Evento 3: Dígitos pares (ubicados en posición par)
btnPares.addEventListener("click", function(e) {
    e.preventDefault();
    let texto1 = txtTexto1.value;
    let texto2 = txtTexto2.value;
    let concatenado = texto1 + texto2;

    // Cambiar cabecera de la tabla
    if(thead) {
        thead.innerHTML = `<tr><th>CORRELATIVO</th><th>VALOR</th></tr>`;
    }
    
    let html = "";
    let correlativo = 0;

    // Recorremos la palabra buscando los caracteres ubicados en posición par (índices impar como 1, 3, 5...)
    for (let i = 1; i < concatenado.length; i += 2) {
        correlativo++;
        html += `<tr><td>${correlativo}</td><td>${concatenado[i]}</td></tr>`;
    }

    html += `<tr><td>TOTAL</td><td>${correlativo}</td></tr>`;
    tbody.innerHTML = html;
});
