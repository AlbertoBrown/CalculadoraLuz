// Constantes
const PORCENTAJE_IMPUESTO_ELECTRICO = 5.112696;
const PORCENTAJE_IVA = 21;

// Obtener elementos del DOM
const formulario = document.getElementById('simuladorForm');
const facturaSection = document.getElementById('facturaSection');
const checkboxServicios = document.getElementById('tieneServicios');
const serviciosDetalles = document.getElementById('serviciosDetalles');

// Event listeners
formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    generarFactura();
});

checkboxServicios.addEventListener('change', () => {
    serviciosDetalles.style.display = checkboxServicios.checked ? 'block' : 'none';
});

function generarFactura() {
    // Obtener valores del formulario
    const potenciaP1 = parseFloat(document.getElementById('potenciaP1').value);
    const precioKwDiaP1 = parseFloat(document.getElementById('precioKwDiaP1').value);
    const potenciaP2 = parseFloat(document.getElementById('potenciaP2').value);
    const precioKwDiaP2 = parseFloat(document.getElementById('precioKwDiaP2').value);
    const diasFacturacion = parseFloat(document.getElementById('diasFacturacion').value);
    const consumoP1 = parseFloat(document.getElementById('consumoP1').value);
    const precioKwhP1 = parseFloat(document.getElementById('precioKwhP1').value);
    const tieneServicios = checkboxServicios.checked;
    const importeServicios = tieneServicios ? parseFloat(document.getElementById('importeServicios').value) || 0 : 0;
    const bonoSocial = parseFloat(document.getElementById('bonoSocial').value) || 0;
    const equiposMedida = parseFloat(document.getElementById('equiposMedida').value) || 0;

    // Validar inputs
    if (!potenciaP1 || !precioKwDiaP1 || !potenciaP2 || !precioKwDiaP2 || !diasFacturacion || !consumoP1 || !precioKwhP1) {
        alert('Por favor, completa todos los campos requeridos');
        return;
    }

    // CÁLCULOS
    // 1. Término Fijo
    const importeP1 = potenciaP1 * precioKwDiaP1 * diasFacturacion;
    const importeP2 = potenciaP2 * precioKwDiaP2 * diasFacturacion;
    const subtotalTerminoFijo = importeP1 + importeP2;

    // 2. Energía
    const importeConsumo = consumoP1 * precioKwhP1;
    const subtotalEnergia = importeConsumo;

    // 3. Subtotal Servicios
    const subtotalServicios = tieneServicios ? importeServicios : 0;

    // 4. Otros Conceptos
    const subtotalOtros = bonoSocial + equiposMedida;

    // 5. Base Imponible
    const baseImponible = subtotalTerminoFijo + subtotalEnergia + subtotalServicios + subtotalOtros;

    // 6. Impuestos
    const importeImpuestoE = baseImponible * (PORCENTAJE_IMPUESTO_ELECTRICO / 100);
    const baseIVA = baseImponible + importeImpuestoE;
    const importeIVA = baseIVA * (PORCENTAJE_IVA / 100);
    const subtotalImpuestos = importeImpuestoE + importeIVA;

    // 7. Total Factura
    const totalFactura = baseImponible + subtotalImpuestos;

    // Mostrar factura
    mostrarFactura({
        potenciaP1,
        precioKwDiaP1,
        diasFacturacion,
        importeP1,
        potenciaP2,
        precioKwDiaP2,
        importeP2,
        subtotalTerminoFijo,
        consumoP1,
        precioKwhP1,
        importeConsumo,
        subtotalEnergia,
        tieneServicios,
        importeServicios,
        subtotalServicios,
        bonoSocial,
        equiposMedida,
        subtotalOtros,
        baseImponible,
        importeImpuestoE,
        importeIVA,
        subtotalImpuestos,
        totalFactura
    });
}

function mostrarFactura(datos) {
    // Término Fijo
    document.getElementById('calculoP1').textContent = `${datos.potenciaP1.toFixed(2)} kW × ${datos.precioKwDiaP1.toFixed(6)} €/kW/día × ${datos.diasFacturacion} días`;
    document.getElementById('importeP1').textContent = `${datos.importeP1.toFixed(2)} €`;

    document.getElementById('calculoP2').textContent = `${datos.potenciaP2.toFixed(2)} kW × ${datos.precioKwDiaP2.toFixed(6)} €/kW/día × ${datos.diasFacturacion} días`;
    document.getElementById('importeP2').textContent = `${datos.importeP2.toFixed(2)} €`;

    document.getElementById('subtotalTerminoFijo').textContent = `${datos.subtotalTerminoFijo.toFixed(2)} €`;

    // Energía
    document.getElementById('calculoConsumo').textContent = `${datos.consumoP1} kWh × ${datos.precioKwhP1.toFixed(4)} €/kWh`;
    document.getElementById('importeConsumo').textContent = `${datos.importeConsumo.toFixed(2)} €`;
    document.getElementById('subtotalEnergia').textContent = `${datos.subtotalEnergia.toFixed(2)} €`;

    // Servicios
    if (datos.tieneServicios && datos.importeServicios > 0) {
        document.getElementById('serviciosSeccion').style.display = 'block';
        document.getElementById('importeServ').textContent = `${datos.importeServicios.toFixed(2)} €`;
        document.getElementById('subtotalServicios').textContent = `${datos.subtotalServicios.toFixed(2)} €`;
    } else {
        document.getElementById('serviciosSeccion').style.display = 'none';
    }

    // Otros Conceptos
    if (datos.bonoSocial > 0) {
        document.getElementById('bonoSocialFila').style.display = '';
        document.getElementById('importeBonoFila').textContent = `${datos.bonoSocial.toFixed(2)} €`;
    } else {
        document.getElementById('bonoSocialFila').style.display = 'none';
    }

    if (datos.equiposMedida > 0) {
        document.getElementById('equiposMedidaFila').style.display = '';
        document.getElementById('importeEquiposFila').textContent = `${datos.equiposMedida.toFixed(2)} €`;
    } else {
        document.getElementById('equiposMedidaFila').style.display = 'none';
    }

    document.getElementById('subtotalOtros').textContent = `${datos.subtotalOtros.toFixed(2)} €`;

    // Base Imponible
    document.getElementById('baseImponible').textContent = `${datos.baseImponible.toFixed(2)} €`;

    // Impuestos
    document.getElementById('calculoImpuestoE').textContent = `${datos.baseImponible.toFixed(2)} € × ${PORCENTAJE_IMPUESTO_ELECTRICO}%`;
    document.getElementById('importeImpuestoE').textContent = `${datos.importeImpuestoE.toFixed(2)} €`;

    document.getElementById('calculoIVA').textContent = `(${datos.baseImponible.toFixed(2)} € + ${datos.importeImpuestoE.toFixed(2)} €) × ${PORCENTAJE_IVA}%`;
    document.getElementById('importeIVA').textContent = `${datos.importeIVA.toFixed(2)} €`;

    document.getElementById('subtotalImpuestos').textContent = `${datos.subtotalImpuestos.toFixed(2)} €`;

    // Total Factura
    document.getElementById('totalFactura').textContent = `${datos.totalFactura.toFixed(2)} €`;

    // Mostrar sección de factura
    facturaSection.style.display = 'block';

    // Scroll suave hacia la factura
    facturaSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function irACalculadorAhorros() {
    // Obtener el total de la factura generada
    const totalFactura = document.getElementById('totalFactura').textContent.replace(' €', '');
    
    // Guardar en localStorage para que ahorros.html lo pueda usar
    localStorage.setItem('facturaSimulador', totalFactura);
    
    // Guardar datos del desglose completo
    const desgloseSimulador = {
        potenciaP1: parseFloat(document.getElementById('potenciaP1').value),
        precioKwDiaP1: parseFloat(document.getElementById('precioKwDiaP1').value),
        potenciaP2: parseFloat(document.getElementById('potenciaP2').value),
        precioKwDiaP2: parseFloat(document.getElementById('precioKwDiaP2').value),
        diasFacturacion: parseFloat(document.getElementById('diasFacturacion').value),
        consumoP1: parseFloat(document.getElementById('consumoP1').value),
        precioKwhP1: parseFloat(document.getElementById('precioKwhP1').value),
        bonoSocial: parseFloat(document.getElementById('bonoSocial').value) || 0,
        equiposMedida: parseFloat(document.getElementById('equiposMedida').value) || 0,
        importeP1: document.getElementById('importeP1').textContent.replace(' €', ''),
        importeP2: document.getElementById('importeP2').textContent.replace(' €', ''),
        subtotalTerminoFijo: document.getElementById('subtotalTerminoFijo').textContent.replace(' €', ''),
        importeConsumo: document.getElementById('importeConsumo').textContent.replace(' €', ''),
        subtotalEnergia: document.getElementById('subtotalEnergia').textContent.replace(' €', ''),
        subtotalOtros: document.getElementById('subtotalOtros').textContent.replace(' €', ''),
        baseImponible: document.getElementById('baseImponible').textContent.replace(' €', ''),
        importeImpuestoE: document.getElementById('importeImpuestoE').textContent.replace(' €', ''),
        importeIVA: document.getElementById('importeIVA').textContent.replace(' €', ''),
        subtotalImpuestos: document.getElementById('subtotalImpuestos').textContent.replace(' €', ''),
        totalFactura: totalFactura
    };
    localStorage.setItem('desgloseSimulador', JSON.stringify(desgloseSimulador));
    
    // Redirigir a la página de ahorros
    window.location.href = 'ahorros.html';
}
