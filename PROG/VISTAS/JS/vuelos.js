
let adultos = 1;
let niños = 0;
let mayores = 0;

function camtidadPasajero(tipo, cambio) {
    if (tipo === 'adultos') {
        adultos = Math.max(1, adultos + cambio);
        document.getElementById('countAdultos').textContent = adultos;
    } else if (tipo === 'niños') {
        niños = Math.max(0, niños + cambio);
        document.getElementById('countNiños').textContent = niños;
    } else if (tipo === 'mayores') {
        mayores = Math.max(0, mayores + cambio);
        document.getElementById('countMayores').textContent = mayores;
    }
    actualizarTextoPasajeros();
}

function actualizarTextoPasajeros() {
    const total = adultos + niños + mayores;
    const texto = total === 1 ? "1 pasajero" : `${total} pasajeros`;
    document.getElementById("btnPasajeros").textContent = texto;
}

const precios = {
    economica: { adulto: 300, niño: 200, mayor: 250 },
    ejecutiva: { adulto: 800, niño: 600, mayor: 700 },
    primera: { adulto: 1500, niño: 1200, mayor: 1350 }
};

const nombresAerolineas = {
    AmericanAirlines: "American Airlines",
    DeltaAirLines: "Delta Air Lines",
    UnitedAirlines: "United Airlines",
    Emirates: "Emirates",
    Lufthansa: "Lufthansa"
};

function registrar() {
    const nombre = document.getElementById("Nombre").value.trim();
    const tipoVuelo = document.getElementById("tipoVuelo").value;
    const clase = document.getElementById("clase").value;
    const origen = document.getElementById("origen").value.trim();
    const destino = document.getElementById("destino").value.trim();
    const fechaIda = document.getElementById("fechaIda").value;
    const fechaRegreso = document.getElementById("fecharegreso").value;
    const aerolineaSelect = document.getElementById("aerolinea");
    const aerolineaValue = aerolineaSelect.value;
    const aerolineaNombre = nombresAerolineas[aerolineaValue] || aerolineaValue;

    const respuesta = document.getElementById("respuesta");

    
    if (!nombre || !tipoVuelo || !clase || !origen || !destino || !fechaIda) {
        respuesta.innerHTML = "<span style='color:red;'>Por favor, completa todos los campos obligatorios.</span>";
        return;
    }

    const totalPersonas = adultos + niños + mayores;
    const textoPersonas = totalPersonas === 1 ? "1 persona" : `${totalPersonas} personas`;

    const precioBase = precios[clase];
    let costoTotal = 
        (adultos * precioBase.adulto) +
        (niños * precioBase.niño) +
        (mayores * precioBase.mayor);

    if (tipoVuelo === "ida-vuelta") {
        costoTotal *= 2;
    }

    const formatoFecha = (fecha) => {
        if (!fecha) return "No especificada";
        const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(fecha).toLocaleDateString('es-ES', opciones);
    };

    const fechaIdaTexto = formatoFecha(fechaIda);
    const fechaRegresoTexto = tipoVuelo === "ida-vuelta" ? formatoFecha(fechaRegreso) : "No aplica";

    let mensaje = `${nombre} con sus ${textoPersonas} que viajan en clase <strong>${clase}</strong> `;
    mensaje += `en la aerolínea <strong>${aerolineaNombre}</strong> desde <strong>${origen}</strong> hacia <strong>${destino}</strong>. `;
    mensaje += `Vuelo de ida: <strong>${fechaIdaTexto}</strong>. `;
    if (tipoVuelo === "ida-vuelta") {
        mensaje += `Vuelo de regreso: <strong>${fechaRegresoTexto}</strong>. `;
    }
    mensaje += `Costo total: <strong>$${costoTotal.toLocaleString('es-MX')}</strong> MXN.`;

    respuesta.innerHTML = mensaje;
}

document.addEventListener("DOMContentLoaded", function () {
    const boton = document.getElementById("registrar");
    if (boton) {
        boton.addEventListener("click", registrar);
    }
    actualizarTextoPasajeros(); 
});