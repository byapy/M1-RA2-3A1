document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("formulario");
    const tbody = document.getElementById("tbody");
    const totalVocalesElement = document.getElementById("totalVocales");

    formulario.addEventListener("submit", function(event) {
        event.preventDefault(); // Evita que se recargue la página al enviar el formulario

        const texto = document.getElementById("txtTexto").value.toLowerCase();
        
        const vocales = {
            'a': 0, 'e': 0, 'i': 0, 'o': 0, 'u': 0
        };

        let total = 0;

        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            
            // Reemplazar vocales con tilde por vocales normales para el conteo
            if(char === 'á') char = 'a';
            else if(char === 'é') char = 'e';
            else if(char === 'í') char = 'i';
            else if(char === 'ó') char = 'o';
            else if(char === 'ú' || char === 'ü') char = 'u';

            // Contar si es una vocal
            if (vocales.hasOwnProperty(char)) {
                vocales[char]++;
                total++;
            }
        }

        // Limpiar el cuerpo de la tabla antes de llenarla
        tbody.innerHTML = "";

        // Llenar tabla con cantidad por vocal
        for (const [vocal, cantidad] of Object.entries(vocales)) {
            const tr = document.createElement("tr");

            const tdVocal = document.createElement("td");
            tdVocal.textContent = vocal;

            const tdCantidad = document.createElement("td");
            tdCantidad.textContent = cantidad;

            tr.appendChild(tdVocal);
            tr.appendChild(tdCantidad);
            tbody.appendChild(tr);
        }

        // Mostrar total de vocales en el pie de la tabla
        totalVocalesElement.textContent = total;
    });
});
