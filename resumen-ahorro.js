// Variables globales
let datosAhorro = {};

// Al cargar la página, obtener datos del localStorage
window.addEventListener('DOMContentLoaded', () => {
    datosAhorro = JSON.parse(localStorage.getItem('datosAhorro'));
    
    if (datosAhorro) {
        mostrarResumen(datosAhorro);
        localStorage.removeItem('datosAhorro'); // Limpiar después de usar
        localStorage.removeItem('desgloseSimulador'); // Limpiar desglose también
    } else {
        // Si no hay datos, redirigir a ahorros.html
        window.location.href = 'ahorros.html';
    }
});

function mostrarResumen(datos) {
    const anterior = parseFloat(datos.facturaAnterior);
    const actual = parseFloat(datos.facturaActual);
    const ahorro = anterior - actual;
    const porcentaje = ((ahorro / anterior) * 100).toFixed(1);
    const ahorroAnual = (ahorro * 12).toFixed(2);

    // Cabecera
    document.getElementById('resFacturaAnterior').textContent = anterior.toFixed(2);
    document.getElementById('resFacturaActual').textContent = actual.toFixed(2);
    document.getElementById('resAhorroTotal').textContent = ahorro.toFixed(2);
    document.getElementById('resPorcentajeAhorro').textContent = porcentaje;

    // Mostrar desglose de la factura anterior si está disponible
    if (datos.desglose) {
        mostrarDesgloseAnterior(datos.desglose);
    } else {
        // Ocultar sección de desglose si no hay datos
        const desgloseAnterior = document.getElementById('desgloseAnterior');
        if (desgloseAnterior) {
            desgloseAnterior.style.display = 'none';
        }
    }

    // Mostrar total de factura nueva
    document.getElementById('nuevoTotalFactura').textContent = `${actual.toFixed(2)} €`;
    document.getElementById('nuevoImporteTotal').textContent = `${actual.toFixed(2)} €`;

    // Resumen de ahorro
    document.getElementById('ahorroMensual').textContent = `${ahorro.toFixed(2)} €`;
    document.getElementById('ahorroPorcentaje').textContent = `${porcentaje}%`;
    document.getElementById('ahorroAnual').textContent = `${ahorroAnual} €`;
}

function mostrarDesgloseAnterior(desglose) {
    const PORCENTAJE_IMPUESTO_ELECTRICO = 5.112696;
    const PORCENTAJE_IVA = 21;

    // Término de Potencia P1
    const formulaPotP1 = `${parseFloat(desglose.potenciaP1).toFixed(2)} kW × ${desglose.diasFacturacion} días × ${parseFloat(desglose.precioKwDiaP1).toFixed(6)} €/kW/día`;
    document.getElementById('antFormulaPotP1').textContent = formulaPotP1;
    document.getElementById('antImportePotP1').textContent = `${parseFloat(desglose.importeP1).toFixed(2)} €`;

    // Término de Potencia P2
    const formulaPotP2 = `${parseFloat(desglose.potenciaP2).toFixed(2)} kW × ${desglose.diasFacturacion} días × ${parseFloat(desglose.precioKwDiaP2).toFixed(6)} €/kW/día`;
    document.getElementById('antFormulaPotP2').textContent = formulaPotP2;
    document.getElementById('antImportePotP2').textContent = `${parseFloat(desglose.importeP2).toFixed(2)} €`;

    // Consumo de Energía
    const formulaEnergia = `${desglose.consumoP1} kWh × ${parseFloat(desglose.precioKwhP1).toFixed(4)} €/kWh`;
    document.getElementById('antFormulaEnergia').textContent = formulaEnergia;
    document.getElementById('antImporteEnergia').textContent = `${parseFloat(desglose.importeConsumo).toFixed(2)} €`;

    // Otros Conceptos
    const bonoSocial = parseFloat(desglose.bonoSocial) || 0;
    const equiposMedida = parseFloat(desglose.equiposMedida) || 0;

    // Bono Social
    const filaBono = document.getElementById('antFilaBono');
    if (bonoSocial > 0) {
        document.getElementById('antImporteBono').textContent = `${bonoSocial.toFixed(2)} €`;
        filaBono.style.display = '';
    } else {
        filaBono.style.display = 'none';
    }

    // Alquiler Equipos
    const filaAlquiler = document.getElementById('antFilaAlquiler');
    if (equiposMedida > 0) {
        document.getElementById('antImporteAlquiler').textContent = `${equiposMedida.toFixed(2)} €`;
        filaAlquiler.style.display = '';
    } else {
        filaAlquiler.style.display = 'none';
    }

    // Subtotal Base
    const baseImponible = parseFloat(desglose.baseImponible);
    document.getElementById('antSubtotalBase').textContent = `${baseImponible.toFixed(2)} €`;

    // Impuestos
    const importeImpuestoE = parseFloat(desglose.importeImpuestoE);
    document.getElementById('antFormulaImpElectrico').textContent = `${baseImponible.toFixed(2)} € × ${PORCENTAJE_IMPUESTO_ELECTRICO.toFixed(4)}%`;
    document.getElementById('antImporteImpElectrico').textContent = `${importeImpuestoE.toFixed(2)} €`;

    const baseIVA = baseImponible + importeImpuestoE;
    document.getElementById('antFormulaIVA').textContent = `${PORCENTAJE_IVA}% s/${baseIVA.toFixed(2)} €`;
    document.getElementById('antImporteIVA').textContent = `${parseFloat(desglose.importeIVA).toFixed(2)} €`;

    // Total
    document.getElementById('antTotalFactura').textContent = `${parseFloat(desglose.totalFactura).toFixed(2)} €`;
}

// Función para descargar el PDF
function descargarPDF() {
    const element = document.querySelector('.resumen-panel');
    
    const fecha = new Date().toLocaleDateString('es-ES');
    const nombreArchivo = `Desglose-Ahorro-${fecha.replace(/\//g, '-')}.pdf`;
    
    // Ocultar botones para el PDF
    const botonesAcciones = document.querySelector('.acciones-resumen');
    botonesAcciones.style.display = 'none';
    
    // Guardar estilos originales
    const originalMaxWidth = element.style.maxWidth;
    const originalWidth = element.style.width;
    
    // Ajustar para PDF
    element.style.maxWidth = '700px';
    element.style.width = '700px';
    
    const opciones = {
        margin: 8,
        filename: nombreArchivo,
        image: { type: 'jpeg', quality: 0.95 },
        html2canvas: { 
            scale: 1.5,
            useCORS: true,
            scrollY: 0,
            scrollX: 0
        },
        jsPDF: { 
            orientation: 'portrait', 
            unit: 'mm', 
            format: 'a4'
        }
    };
    
    html2pdf().set(opciones).from(element).save().then(() => {
        // Restaurar estilos originales
        element.style.maxWidth = originalMaxWidth;
        element.style.width = originalWidth;
        botonesAcciones.style.display = '';
    });
}
