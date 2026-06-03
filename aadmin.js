// ==========================================
// DATOS DE PRUEBA (MOCK DATA) COMPLETOS
// ==========================================

var preventistasPendientes = [
    { id: 101, nombre: 'Marta', apellido: 'Perez', telefono: '3814987654', estado: 'pendiente' }
];

// 2. Preventistas con toda la info del formulario
var preventistasActivos = [
    {
        id: 201,
        nombreCompleto: "Juan Perez",
        telefono: "+54 9 11 1234-5678",
        ciudad: "Tucumán",
        direccion: "Av. Corrientes 1234",
        dni: "34567890",
        email: "juanperez@ejemplo.com",
        banco: "Galicia",
        cbu: "0140000000000000000000",
        usuario: "juanperez",
        fechaRegistro: "02/06/2026"
    },
    {
        id: 202,
        nombreCompleto: "Carlos Gomez",
        telefono: "+54 9 11 9876-5432",
        ciudad: "Tucumán",
        direccion: "Calle San Martín 432",
        dni: "45678901",
        email: "carlosg@ejemplo.com",
        banco: "Santander",
        cbu: "0720000000000000000000",
        usuario: "carlosgomez",
        fechaRegistro: "01/06/2026"
    }
];

// 3. Pedidos pendientes de despachar
var pedidosAdmin = [
    {
        id: 301,
        preventista: "Juan Perez",
        cliente: "Kiosco Don Juan",
        monto: 15500,
        tipoEnvio: "hb", // Entrega HB
        fecha: "02/06/2026, 10:30 a. m."
    },
    {
        id: 302,
        preventista: "Carlos Gomez",
        cliente: "Despensa María",
        monto: 8500,
        tipoEnvio: "yo", // Entrego Yo
        fecha: "02/06/2026, 11:15 a. m."
    }
];

// 4. Facturación por preventista
var facturacionAdmin = [
    {
        preventista: "Juan Perez",
        totalVentas: 45000,
        gananciaRetirar: 2800, // Mezcla de 4% y 10%
        estadoRetiro: "Solicitó Retiro" // Pendiente de pago
    },
    {
        preventista: "Carlos Gomez",
        totalVentas: 18500,
        gananciaRetirar: 1850, // Todo al 10%
        estadoRetiro: "Acumulando" // Aún no pide retiro
    }
];

// ==========================================
// FUNCIONES PARA DIBUJAR LAS VISTAS (RENDER)
// ==========================================

// (Mantén tu función renderListaPendientes que ya tenías)

// Función para Preventistas Registrados
function renderListaActivos() {
    var contenedor = document.getElementById('listaActivos');
    if (!contenedor) return;
    
    var html = '';
    for (var i = 0; i < preventistasActivos.length; i++) {
        var p = preventistasActivos[i];
        html += '<div class="p-6 hover:bg-gray-50 transition-colors">' +
            '<div class="flex items-center gap-4 mb-4">' +
                '<div class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg shadow-md">' +
                    p.nombreCompleto.charAt(0) +
                '</div>' +
                '<div>' +
                    '<h4 class="font-bold text-gray-800 text-lg">' + p.nombreCompleto + ' <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded ml-2">Activo</span></h4>' +
                    '<p class="text-sm text-gray-500">Usuario: <b>' + p.usuario + '</b> | Alta: ' + p.fechaRegistro + '</p>' +
                '</div>' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-4 text-sm bg-white border border-gray-100 p-4 rounded-xl shadow-sm">' +
                '<div><p class="text-gray-500">Teléfono:</p><p class="font-bold text-gray-800">' + p.telefono + '</p></div>' +
                '<div><p class="text-gray-500">DNI:</p><p class="font-bold text-gray-800">' + p.dni + '</p></div>' +
                '<div><p class="text-gray-500">Ciudad/Dirección:</p><p class="font-bold text-gray-800">' + p.ciudad + ' - ' + p.direccion + '</p></div>' +
                '<div><p class="text-gray-500">Banco / CBU:</p><p class="font-bold text-gray-800">' + p.banco + ' <br> <span class="text-xs">' + p.cbu + '</span></p></div>' +
            '</div>' +
        '</div>';
    }
    contenedor.innerHTML = html;
}

// Función para Pedidos a Despachar
function renderListaPedidosAdmin() {
    var contenedor = document.getElementById('listaPedidosAdmin');
    if (!contenedor) return;
    
    var html = '';
    for (var i = 0; i < pedidosAdmin.length; i++) {
        var pedido = pedidosAdmin[i];
        var etiquetaEnvio = pedido.tipoEnvio === 'hb' 
            ? '<span class="bg-gray-100 text-gray-600 border border-gray-200 px-2 py-1 rounded text-xs font-bold">Entrega HB (Repartidor)</span>'
            : '<span class="bg-red-50 text-primary border border-red-100 px-2 py-1 rounded text-xs font-bold">Entrega Preventista</span>';

        html += '<div class="p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-gray-50 transition-colors gap-4">' +
            '<div class="flex items-center gap-4">' +
                '<div class="w-12 h-12 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center">' +
                    '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>' +
                '</div>' +
                '<div>' +
                    '<h4 class="font-bold text-gray-800 text-lg">' + pedido.cliente + '</h4>' +
                    '<p class="text-sm text-gray-500 mb-1">Preventista: <b>' + pedido.preventista + '</b> | ' + pedido.fecha + '</p>' +
                    etiquetaEnvio +
                '</div>' +
            '</div>' +
            '<div class="text-right flex flex-col md:items-end w-full md:w-auto">' +
                '<p class="font-bold text-gray-800 text-xl mb-2">$' + pedido.monto.toFixed(2) + '</p>' +
                '<button class="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-xl font-bold transition-colors">Armar y Despachar</button>' +
            '</div>' +
        '</div>';
    }
    contenedor.innerHTML = html;
}

// Función para Facturado
function renderListaFacturado() {
    var contenedor = document.getElementById('listaFacturado');
    if (!contenedor) return;
    
    var html = '';
    for (var i = 0; i < facturacionAdmin.length; i++) {
        var f = facturacionAdmin[i];
        
        var colorEstado = f.estadoRetiro === 'Solicitó Retiro' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600';
        var botonAccion = f.estadoRetiro === 'Solicitó Retiro' 
            ? '<button class="mt-3 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg transition-colors">Marcar Transferencia Pagada</button>'
            : '';

        html += '<div class="p-6 flex flex-col md:flex-row items-center justify-between hover:bg-gray-50 transition-colors gap-4 border-b border-gray-100">' +
            '<div class="flex items-center gap-4 w-full md:w-auto">' +
                '<div class="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-inner">' +
                    '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' +
                '</div>' +
                '<div>' +
                    '<h4 class="font-bold text-gray-800 text-lg">' + f.preventista + '</h4>' +
                    '<p class="text-sm text-gray-500">Ventas totales: $' + f.totalVentas.toFixed(2) + '</p>' +
                '</div>' +
            '</div>' +
            '<div class="w-full md:w-auto bg-white border border-gray-100 rounded-xl p-4 shadow-sm">' +
                '<div class="flex justify-between items-center gap-6 mb-2">' +
                    '<span class="text-sm font-medium text-gray-500">Ganancia Acumulada:</span>' +
                    '<span class="text-xl font-bold text-green-600">$' + f.gananciaRetirar.toFixed(2) + '</span>' +
                '</div>' +
                '<div class="text-center">' +
                    '<span class="text-xs font-bold px-3 py-1 rounded-full ' + colorEstado + '">' + f.estadoRetiro + '</span>' +
                '</div>' +
                botonAccion +
            '</div>' +
        '</div>';
    }
    contenedor.innerHTML = html;
}

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    renderListaPendientes();
    renderListaActivos();
    renderListaPedidosAdmin();
    renderListaFacturado();
});

// ==========================================
// FUNCIONES DE ALTA DE PREVENTISTAS
// ==========================================

// Función para abrir el modal cuando el Admin hace clic en "Dar de Alta"
function abrirModalAlta(idPendiente) {
    // Buscamos los datos del preventista en la lista de pendientes
    var preventista = null;
    for (var i = 0; i < preventistasPendientes.length; i++) {
        if (preventistasPendientes[i].id === idPendiente) {
            preventista = preventistasPendientes[i];
            break;
        }
    }

    if (!preventista) return;

    // Generamos el nombre de usuario (Su nombre en minúsculas)
    var usuarioGenerado = preventista.nombre.toLowerCase();
    
    // Generamos la contraseña (Su apellido en minúsculas + 4 números aleatorios entre 1000 y 9999)
    var numeroAleatorio = Math.floor(1000 + Math.random() * 9000);
    var passwordGenerada = preventista.apellido.toLowerCase() + numeroAleatorio;

    // Rellenamos los inputs del Modal HTML
    document.getElementById('altaIdTemporal').value = preventista.id;
    document.getElementById('altaUsername').value = usuarioGenerado;
    document.getElementById('altaPassword').value = passwordGenerada;

    // Mostramos el Modal
    var modal = document.getElementById('modalAlta');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Función para cerrar el modal
function cerrarModalAlta() {
    var modal = document.getElementById('modalAlta');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Función para confirmar el alta, moverlo de lista y guardar
function confirmarAlta() {
    var id = parseInt(document.getElementById('altaIdTemporal').value);
    var username = document.getElementById('altaUsername').value;
    var password = document.getElementById('altaPassword').value;

    // Buscamos al preventista
    var preventistaEncontrado = null;
    var indiceEncontrado = -1;
    
    for (var i = 0; i < preventistasPendientes.length; i++) {
        if (preventistasPendientes[i].id === id) {
            preventistaEncontrado = preventistasPendientes[i];
            indiceEncontrado = i;
            break;
        }
    }

    if (preventistaEncontrado) {
        // Le asignamos sus credenciales
        preventistaEncontrado.usuario = username;
        preventistaEncontrado.password = password;
        preventistaEncontrado.estado = 'activo';
        preventistaEncontrado.fechaAlta = new Date().toISOString();

        // Lo agregamos a la lista de activos
        preventistasActivos.push(preventistaEncontrado);
        
        // Lo borramos de la lista de pendientes
        preventistasPendientes.splice(indiceEncontrado, 1);

        // AQUI: En el futuro esto hará un POST con fetch() a un archivo PHP en tu servidor.
        console.log("Nuevo preventista oficial registrado:", preventistaEncontrado);
        
        cerrarModalAlta();
        alert("¡" + preventistaEncontrado.nombre + " ha sido dado de alta con éxito!");
        
        // Aquí deberías llamar a la función que redibuja la lista en pantalla
        // renderListaPendientes(); 
        // renderListaActivos();
    }
}



// ==========================================
// NAVEGACIÓN DEL ADMINISTRADOR (TABS)
// ==========================================

function showView(viewId) {
    // 1. Ocultamos todas las secciones
    document.getElementById('view-nuevos').classList.add('hidden');
    document.getElementById('view-registrados').classList.add('hidden');
    document.getElementById('view-pedidos-admin').classList.add('hidden');
    document.getElementById('view-ganancias-admin').classList.add('hidden');
    
    // 2. Mostramos solo la sección que seleccionó el usuario
    var selectedView = document.getElementById(viewId);
    if (selectedView) {
        selectedView.classList.remove('hidden');
        selectedView.classList.add('fade-in');
    }
}


// ==========================================
// RENDERIZAR VISTAS DEL ADMINISTRADOR
// ==========================================

// Esta función dibuja la lista de personas que quieren ser preventistas
function renderListaPendientes() {
    var contenedor = document.getElementById('listaPendientes');
    if (!contenedor) return;

    if (preventistasPendientes.length === 0) {
        contenedor.innerHTML = '<div class="p-8 text-center text-gray-400">No hay solicitudes pendientes en este momento.</div>';
        return;
    }

    var html = '';
    for (var i = 0; i < preventistasPendientes.length; i++) {
        var p = preventistasPendientes[i];
        
        // Armamos el HTML para cada persona en la lista
        html += '<div class="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">' +
            '<div class="flex items-center gap-4">' +
                '<div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">' +
                    p.nombre.charAt(0) + p.apellido.charAt(0) + // Iniciales (ej: DG)
                '</div>' +
                '<div>' +
                    '<h4 class="font-bold text-gray-800">' + p.nombre + ' ' + p.apellido + '</h4>' +
                    '<p class="text-sm text-gray-500">📞 ' + p.telefono + '</p>' +
                '</div>' +
            '</div>' +
            '<button onclick="abrirModalAlta(' + p.id + ')" class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors shadow-sm">' +
                'Dar de Alta' +
            '</button>' +
        '</div>';
    }
    
    contenedor.innerHTML = html;
}

