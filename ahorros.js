// Obtener elementos del DOM
const formulario = document.getElementById('ahorrosForm');
const resultadoAhorroSection = document.getElementById('resultadoAhorroSection');
const inputFacturaAnterior = document.getElementById('facturaAnterior');

// Al cargar la página, verificar si hay valor del simulador
window.addEventListener('DOMContentLoaded', () => {
    const facturaDelSimulador = localStorage.getItem('facturaSimulador');
    if (facturaDelSimulador) {
        inputFacturaAnterior.value = parseFloat(facturaDelSimulador).toFixed(2);
        localStorage.removeItem('facturaSimulador'); // Limpiar después de usar
    }
});

// Event listener para el formulario
formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    calcularAhorroTotal();
});

function calcularAhorroTotal() {
    // Obtener valores
    const facturaAnterior = parseFloat(document.getElementById('facturaAnterior').value);
    const facturaActual = parseFloat(document.getElementById('facturaActual').value);

    // Validar inputs
    if (!facturaAnterior || facturaAnterior <= 0 || !facturaActual || facturaActual <= 0) {
        alert('Por favor, ingresa valores válidos en ambos campos');
        return;
    }

    // Calcular ahorro
    const ahorroTotal = facturaAnterior - facturaActual;
    const porcentajeAhorro = ((ahorroTotal / facturaAnterior) * 100).toFixed(1);

    // Mostrar resultados
    mostrarAhorro(facturaAnterior, facturaActual, ahorroTotal, porcentajeAhorro);
}

function mostrarAhorro(anterior, actual, ahorro, porcentaje) {
    // Actualizar valores en la sección de resultado
    document.getElementById('resultFacturaAnterior').textContent = anterior.toFixed(2);
    document.getElementById('resultFacturaActual').textContent = actual.toFixed(2);
    document.getElementById('resultAhorroTotal').textContent = ahorro.toFixed(2);
    document.getElementById('resultPorcentajeAhorro').textContent = porcentaje;

    // Obtener desglose del simulador si existe
    const desgloseSimulador = localStorage.getItem('desgloseSimulador');

    // Guardar datos en localStorage para la página de desglose
    const datosAhorro = {
        facturaAnterior: anterior.toFixed(2),
        facturaActual: actual.toFixed(2),
        desglose: desgloseSimulador ? JSON.parse(desgloseSimulador) : null
    };
    localStorage.setItem('datosAhorro', JSON.stringify(datosAhorro));

    // Configurar el botón de desglose
    document.getElementById('btnVerDesglose').addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'resumen-ahorro.html';
    });

    // Mostrar sección de resultado
    resultadoAhorroSection.style.display = 'block';

    // Scroll suave hacia los resultados
    resultadoAhorroSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
