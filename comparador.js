// Base de datos de tarifas con desglose detallado
const todasLasTarifas = [
    {
        id: 1,
        nombre: 'Tarifa Repsol Fija',
        proveedor: 'Repsol',
        precioKwhP1: 0.1199,
        precioKwhP2: 0.1199,
        precioKwhP3: 0.1199,
        precioKwDiaP1: 0.08192,
        precioKwDiaP2: 0.08192,
        alquilerEquipos: 0.62,
        bonoSocial: 0,
        iva: 0.21,
        impuestoElectrico: 0.0511,
        destacada: false
    },
    {
        id: 2,
        nombre: 'Tarifa Ahorro',
        proveedor: 'Naturgy',
        precioKwhP1: 0.1191,
        precioKwhP2: 0.1191,
        precioKwhP3: 0.1191,
        precioKwDiaP1: 0.108163,
        precioKwDiaP2: 0.033392,
        alquilerEquipos: 0.58,
        bonoSocial: 0,
        iva: 0.21,
        impuestoElectrico: 0.0511,
        destacada: true
    },
    {
        id: 3,
        nombre: 'Tarifa Repsol Indexada',
        proveedor: 'Repsol',
        precioKwhP1: 0.22885,
        precioKwhP2: 0.16481,
        precioKwhP3: 0.1426,
        precioKwDiaP1: 0.0759,
        precioKwDiaP2: 0.00199,
        alquilerEquipos: 0.62,
        bonoSocial: 0,
        iva: 0.21,
        impuestoElectrico: 0.0511,
        destacada: false
    },
    {
        id: 4,
        nombre: 'Tarifa Logos Indexada',
        proveedor: 'Logos',
        precioKwhP1: 0.213259,
        precioKwhP2: 0.152135,
        precioKwhP3: 0.123924,
        precioKwDiaP1: 0.079262,
        precioKwDiaP2: 0.007391,
        alquilerEquipos: 0.62,
        bonoSocial: 0,
        iva: 0.21,
        impuestoElectrico: 0.0511,
        destacada: false
    },
    {
        id: 5,
        nombre: 'Tarifa Eco Premium',
        proveedor: 'Gas Natural',
        precioKwhP1: 0.2165,
        precioKwhP2: 0.2995,
        precioKwhP3: 0.2840,
        precioKwDiaP1: 0.08,
        precioKwDiaP2: 0.08,
        alquilerEquipos: 0.60,
        bonoSocial: 0,
        iva: 0.21,
        impuestoElectrico: 0.0511,
        destacada: false
    },
    {
        id: 6,
        nombre: 'Tarifa Flexible',
        proveedor: 'Holaluz',
        precioKwhP1: 0.1140,
        precioKwhP2: 0.0975,
        precioKwhP3: 0.0820,
        precioKwDiaP1: 0.077,
        precioKwDiaP2: 0.077,
        alquilerEquipos: 0.55,
        bonoSocial: 0,
        iva: 0.21,
        impuestoElectrico: 0.0511,
        destacada: false
    }
];

// Obtener elementos del DOM
const formulario = document.getElementById('comparadorForm');
const resultadosSection = document.getElementById('resultadosSection');
const tarifasContainer = document.getElementById('tarifasContainer');

// Event listener para el formulario
formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  compararTarifas();
});

// Helpers
const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

function compararTarifas() {
  const potenciaP1 = parseFloat(document.getElementById('potenciaP1').value);
  const potenciaP2 = parseFloat(document.getElementById('potenciaP2').value);
  const diasFacturacion = parseFloat(document.getElementById('diasFacturacion').value);

  const consumoP1 = parseFloat(document.getElementById('consumoP1').value);
  const consumoP2 = parseFloat(document.getElementById('consumoP2').value);
  const consumoP3 = parseFloat(document.getElementById('consumoP3').value);

  const tieneAlquiler = document.getElementById('alquilerEquipos').checked;
  const precioAlquiler = parseFloat(document.getElementById('precioAlquiler').value) || 0;

  const tieneBonoSocial = document.getElementById('bonoSocial').checked;
  const montoBonoSocial = parseFloat(document.getElementById('montoBonoSocial').value) || 0;

  // Validación mínima
  if (!Number.isFinite(potenciaP1) || potenciaP1 < 0 ||
      !Number.isFinite(potenciaP2) || potenciaP2 < 0 ||
      !Number.isFinite(diasFacturacion) || diasFacturacion <= 0 ||
      !Number.isFinite(consumoP1) || consumoP1 < 0 ||
      !Number.isFinite(consumoP2) || consumoP2 < 0 ||
      !Number.isFinite(consumoP3) || consumoP3 < 0) {
    alert('Por favor, ingresa valores válidos');
    return;
  }

  const tarifasConCostos = todasLasTarifas.map((tarifa) => {
    // 1) Término fijo (Potencia)
    const terminoFijoP1 = potenciaP1 * tarifa.precioKwDiaP1 * diasFacturacion;
    const terminoFijoP2 = potenciaP2 * tarifa.precioKwDiaP2 * diasFacturacion;
    const terminoFijo = terminoFijoP1 + terminoFijoP2;

    // 2) Energía
    const costoEnergiaP1 = consumoP1 * tarifa.precioKwhP1;
    const costoEnergiaP2 = consumoP2 * tarifa.precioKwhP2;
    const costoEnergiaP3 = consumoP3 * tarifa.precioKwhP3;
    const costoEnergia = costoEnergiaP1 + costoEnergiaP2 + costoEnergiaP3;

    // 3) Servicios (si los hubiese)
    const servicios = 0;

    // 4) Alquiler equipos (el precio ya es el importe mensual)
    const alquilerEquipos = tieneAlquiler ? precioAlquiler : 0;

    // 5) Base Impuesto Eléctrico
    const baseImpuestoElectrico = terminoFijo + costoEnergia + alquilerEquipos;

    // 6) Impuesto Eléctrico
    const impuestoElectrico = baseImpuestoElectrico * tarifa.impuestoElectrico;

    // 7) Bono Social (se suma DESPUÉS del impuesto eléctrico)
    const financiacionBonoSocial = tieneBonoSocial ? montoBonoSocial : 0;

    // 8) Subtotal antes de IVA
    const subtotal = terminoFijo + costoEnergia + servicios + alquilerEquipos;

    // 9) Base IVA = Subtotal + Impuesto Eléctrico + Bono Social
    const baseIva = subtotal + impuestoElectrico + financiacionBonoSocial;

    // 10) IVA
    const iva = baseIva * tarifa.iva;

    // 11) Total
    const costoTotal = baseIva + iva;

    // Desglose con fórmula
    const desglose = {
      potencia: [
        {
          nombre: 'Periodo 1',
          importe: terminoFijoP1,
          formula: `${potenciaP1} kW x ${diasFacturacion} días x ${tarifa.precioKwDiaP1} €/kW·día`
        },
        {
          nombre: 'Periodo 2',
          importe: terminoFijoP2,
          formula: `${potenciaP2} kW x ${diasFacturacion} días x ${tarifa.precioKwDiaP2} €/kW·día`
        }
      ],
      energia: [
        {
          nombre: 'Periodo 1',
          importe: costoEnergiaP1,
          formula: `${consumoP1} kWh x ${tarifa.precioKwhP1} €/kWh`
        },
        {
          nombre: 'Periodo 2',
          importe: costoEnergiaP2,
          formula: `${consumoP2} kWh x ${tarifa.precioKwhP2} €/kWh`
        },
        {
          nombre: 'Periodo 3',
          importe: costoEnergiaP3,
          formula: `${consumoP3} kWh x ${tarifa.precioKwhP3} €/kWh`
        }
      ],
      otros: [
        {
          nombre: 'Financiación bono social',
          importe: montoBonoSocial,
          formula: `${montoBonoSocial.toFixed(2)}€`
        },
        {
          nombre: 'Alquiler equipos',
          importe: precioAlquiler,
          formula: `${precioAlquiler.toFixed(2)}€`
        }
      ],
      impuestos: [
        {
          nombre: 'Impuesto eléctrico',
          importe: impuestoElectrico,
          formula: `${(tarifa.impuestoElectrico * 100).toFixed(2)}% x (${(terminoFijo + costoEnergia).toFixed(2)}€ + ${precioAlquiler.toFixed(2)}€) + ${montoBonoSocial.toFixed(2)}€`
        },
        {
          nombre: 'IVA',
          importe: iva,
          formula: `${(tarifa.iva * 100).toFixed(2)}% x ${baseIva.toFixed(2)}€`
        }
      ]
    };

    return {
      ...tarifa,
      terminoFijo: round2(terminoFijo),
      costoEnergia: round2(costoEnergia),
      servicios: round2(servicios),
      financiacionBonoSocial: round2(financiacionBonoSocial),
      alquilerEquipos: round2(alquilerEquipos),
      baseImpuestoElectrico: round2(baseImpuestoElectrico),
      impuestoElectrico: round2(impuestoElectrico),
      subtotal: round2(subtotal),
      baseIva: round2(baseIva),
      iva: round2(iva),
      costoTotal: round2(costoTotal),
      desglose
    };
  });

  // Ordenar por costo total
  tarifasConCostos.sort((a, b) => a.costoTotal - b.costoTotal);

  // Marcar la mejor tarifa
  if (tarifasConCostos.length > 0) {
    tarifasConCostos[0].esMejor = true;
  }

  // Mostrar resultados
  mostrarTarifas(tarifasConCostos, consumoP1, consumoP2, consumoP3);
}

function mostrarTarifas(tarifas, consumoP1, consumoP2, consumoP3) {
  // Limpiar contenedor
  tarifasContainer.innerHTML = '';

  // Actualizar consumo mostrado
  const consumoTotal = consumoP1 + consumoP2 + consumoP3;
  document.getElementById('consumoMostrado').textContent = consumoTotal;

  // Crear tarjetas
  tarifas.forEach((tarifa) => {
    // Calcular totales por sección
    const totalPotencia = tarifa.desglose.potencia.reduce((sum, item) => sum + item.importe, 0);
    const totalEnergia = tarifa.desglose.energia.reduce((sum, item) => sum + item.importe, 0);
    const totalOtros = tarifa.desglose.otros.reduce((sum, item) => sum + item.importe, 0);
    const totalImpuestos = tarifa.desglose.impuestos.reduce((sum, item) => sum + item.importe, 0);

    const tarjetaHTML = `
      <div class="tarifa-card ${tarifa.destacada ? 'destacada' : ''} ${tarifa.esMejor ? 'mejor' : ''}">
        ${tarifa.esMejor ? '<div class="badge-mejor">MEJOR PRECIO</div>' : ''}

        <div class="tarifa-header">
          <div class="tarifa-nombre">${tarifa.nombre}</div>
          <div class="tarifa-proveedor">${tarifa.proveedor}</div>
        </div>

        <!-- TÉRMINO POTENCIA -->
        <div class="desglose-seccion">
          <div class="desglose-seccion-titulo">
            <img src="img/emo1.png" class="desglose-icono" alt="Término potencia">
            <span>Término potencia</span>
            <span class="desglose-seccion-total">${totalPotencia.toFixed(2)}€</span>
          </div>
          <div class="desglose-seccion-items">
            ${tarifa.desglose.potencia.map(item => `
              <div class="desglose-item-detalle">
                <span class="item-nombre">${item.nombre}</span>
                <span class="item-formula">${item.formula}</span>
                <span class="item-importe">${item.importe.toFixed(2)}€</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- CONSUMO DE ENERGÍA -->
        <div class="desglose-seccion">
          <div class="desglose-seccion-titulo">
            <img src="img/emo2.png" class="desglose-icono" alt="Consumo de Energía">
            <span>Consumo de Energía</span>
            <span class="desglose-seccion-total">${totalEnergia.toFixed(2)}€</span>
          </div>
          <div class="desglose-seccion-items">
            ${tarifa.desglose.energia.map(item => `
              <div class="desglose-item-detalle">
                <span class="item-nombre">${item.nombre}</span>
                <span class="item-formula">${item.formula}</span>
                <span class="item-importe">${item.importe.toFixed(2)}€</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- CONCEPTOS ADICIONALES (Otros) -->
        <div class="desglose-seccion">
          <div class="desglose-seccion-titulo">
            <img src="img/emo3.png" class="desglose-icono" alt="Otros conceptos">
            <span>Otros conceptos</span>
            <span class="desglose-seccion-total">${totalOtros.toFixed(2)}€</span>
          </div>
          <div class="desglose-seccion-items">
            ${tarifa.desglose.otros.map(item => `
              <div class="desglose-item-detalle">
                <span class="item-nombre">${item.nombre}</span>
                <span class="item-formula">${item.formula}</span>
                <span class="item-importe">${item.importe.toFixed(2)}€</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- IMPUESTOS -->
        <div class="desglose-seccion">
          <div class="desglose-seccion-titulo">
            <img src="img/emo4.png" class="desglose-icono" alt="Impuestos">
            <span>Impuestos</span>
            <span class="desglose-seccion-total">${totalImpuestos.toFixed(2)}€</span>
          </div>
          <div class="desglose-seccion-items">
            ${tarifa.desglose.impuestos.map(item => `
              <div class="desglose-item-detalle">
                <span class="item-nombre">${item.nombre}</span>
                <span class="item-formula">${item.formula}</span>
                <span class="item-importe">${item.importe.toFixed(2)}€</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- TOTAL A PAGAR -->
        <div class="tarifa-total-pagar">
          <span class="total-label">Total a pagar</span>
          <div class="total-monto">
            <span>${tarifa.costoTotal.toFixed(2)}</span>
            <span class="moneda">€/mes</span>
          </div>
        </div>

        <button class="btn-seleccionar" onclick="seleccionarTarifa('${tarifa.nombre}', '${tarifa.proveedor}', ${tarifa.costoTotal})">
          Seleccionar Tarifa
        </button>
      </div>
    `;

    tarifasContainer.innerHTML += tarjetaHTML;
  });

  // Mostrar sección de resultados
  resultadosSection.style.display = 'block';

  // Scroll
  resultadosSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function seleccionarTarifa(nombre, proveedor, costo) {
  const datosAhorro = {
    tarifaSeleccionada: nombre,
    proveedor: proveedor,
    costoComparador: costo,
    fecha: new Date().toLocaleDateString('es-ES')
  };

  localStorage.setItem('datosAhorro', JSON.stringify(datosAhorro));
  window.location.href = 'resumen-ahorro.html';
}
