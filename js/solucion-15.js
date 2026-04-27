function generarTabla() {
    // Obtener los valores ingresados por el usuario
    const numFilas = parseInt(document.getElementById('inputFilas').value);
    const numColumnas = parseInt(document.getElementById('inputColumnas').value);
    const contenedor = document.getElementById('contenedorTabla');

    // Validar que la cantidad sea válida (mayor a 0 y que no falten datos)
    if (isNaN(numFilas) || isNaN(numColumnas) || numFilas <= 0 || numColumnas <= 0) {
        alert('Por favor, ingresa valores numéricos mayores a 0 para filas y columnas.');
        return;
    }

    // Empezar a concatenar el código HTML para la tabla, usando clases de Bootstrap
    let tablaHTML = '<table class="table table-bordered table-striped table-hover text-center">';

    // (Opcional) Crear el thead para que se vea como una tabla real
    tablaHTML += '<thead class="table-dark"><tr>';
    for (let j = 0; j < numColumnas; j++) {
        tablaHTML += `<th>Columna ${j + 1}</th>`;
    }
    tablaHTML += '</tr></thead>';

    // Crear el cuerpo de la tabla recorriendo las filas y columnas
    tablaHTML += '<tbody>';
    for (let i = 0; i < numFilas; i++) {
        tablaHTML += '<tr>';
        for (let j = 0; j < numColumnas; j++) {
            tablaHTML += `<td>Fila ${i + 1}, Col ${j + 1}</td>`;
        }
        tablaHTML += '</tr>';
    }
    tablaHTML += '</tbody></table>';

    // Insertar el HTML de la tabla construida dentro del contenedor y mostrarlo
    contenedor.innerHTML = '<h5 class="mb-3 text-center text-secondary">Tabla Generada: ' + numFilas + 'x' + numColumnas + '</h5>' + tablaHTML;
    contenedor.style.display = 'block'; // Quitar el display none
}