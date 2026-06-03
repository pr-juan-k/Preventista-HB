// ==========================================
// DATOS Y ESTADO DE LA APLICACION
// ==========================================

var PRODUCTS = [
    {
        id: 1,
        code: 'BC-001',
        name: 'Bolsa Camiseta',
        description: 'Bolsa plastica tipo camiseta',
        price: 150.00,
        image: 'images/bolsa-camiseta.jpg'
    },
    {
        id: 2,
        code: 'BV-002',
        name: 'Bandeja 20x15',
        description: 'Bandeja de telgopor 20x15cm',
        price: 85.00,
        image: 'images/bandeja-20x15.jpg'
    },
    {
        id: 3,
        code: 'CP-003',
        name: 'Caja Pizza',
        description: 'Caja de carton para pizza',
        price: 120.00,
        image: 'images/caja-pizza.jpg'
    },
    {
        id: 4,
        code: 'CB-004',
        name: 'Cuchara Batidora',
        description: 'Cuchara plastica batidora',
        price: 45.00,
        image: 'images/cuchara-batidora.jpg'
    }
];

var cart = [];
var orders = JSON.parse(localStorage.getItem('orders')) || [];
var withdrawStatus = localStorage.getItem('withdrawStatus') || 'none';

// ==========================================
// FUNCIONES DE NAVEGACION - INDEX.HTML
// ==========================================

function showMain() {
    document.getElementById('mainButtons').classList.remove('hidden');
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('successMessage').classList.add('hidden');
}

function showLogin() {
    document.getElementById('mainButtons').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('successMessage').classList.add('hidden');
    document.getElementById('loginError').classList.add('hidden');
}

function showRegister() {
    document.getElementById('mainButtons').classList.add('hidden');
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
    document.getElementById('successMessage').classList.add('hidden');
}

function showSuccess() {
    document.getElementById('mainButtons').classList.add('hidden');
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('successMessage').classList.remove('hidden');
}

// ==========================================
// FUNCIONES DE AUTENTICACION
// ==========================================

function handleLogin(event) {
    event.preventDefault();
    
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;
    
    if (username === 'preventista' && password === 'preventista') {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', 'Preventista');
        window.location.href = 'pedidos.html';
    } else {
        document.getElementById('loginError').classList.remove('hidden');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    var registerData = {
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value,
        address: document.getElementById('address').value,
        dni: document.getElementById('dni').value,
        email: document.getElementById('email').value,
        cbu: document.getElementById('cbu').value,
        date: new Date().toISOString()
    };
    
    var registrations = JSON.parse(localStorage.getItem('registrations')) || [];
    registrations.push(registerData);
    localStorage.setItem('registrations', JSON.stringify(registrations));
    
    showSuccess();
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    window.location.href = 'index.html';
}

function checkAuth() {
    var isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn && window.location.pathname.indexOf('pedidos.html') !== -1) {
        window.location.href = 'index.html';
    }
}


//////////////////////////////////////////////////////////////////////////////////////////////////////////



// ==========================================
// FUNCIONES DEL MODAL DE PEDIDO
// ==========================================

function openOrderModal() {
    var modal = document.getElementById('orderModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    cart = [];
    updateCart();
    renderProducts();
    clearClientForm();
    document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
    var modal = document.getElementById('orderModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

function clearClientForm() {
    document.getElementById('clientLocal').value = '';
    document.getElementById('clientName').value = '';
    document.getElementById('clientPhone').value = '';
    document.getElementById('searchProduct').value = '';
}

// ==========================================
// FUNCIONES DE PRODUCTOS
// ==========================================

function renderProducts(productsToRender) {
    if (!productsToRender) productsToRender = PRODUCTS;
    
    var container = document.getElementById('productsList');
    var html = '';
    
    for (var i = 0; i < productsToRender.length; i++) {
        var product = productsToRender[i];
        html += '<div class="bg-gray-50 rounded-xl p-3 border-2 border-gray-100 hover:border-primary transition-colors">' +
            '<img src="' + product.image + '" alt="' + product.name + '" ' +
                'class="w-full h-24 object-cover rounded-lg mb-2 bg-white" ' +
                'onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23f3f4f6%22 width=%22100%22 height=%22100%22/><text x=%2250%22 y=%2255%22 text-anchor=%22middle%22 fill=%22%239ca3af%22 font-size=%2212%22>Sin imagen</text></svg>\'">' +
            '<div class="space-y-1">' +
                '<span class="text-xs text-gray-500 font-mono">' + product.code + '</span>' +
                '<h4 class="font-bold text-gray-800 text-sm leading-tight">' + product.name + '</h4>' +
                '<p class="text-xs text-gray-500 line-clamp-2">' + product.description + '</p>' +
                '<div class="flex items-center justify-between pt-2">' +
                    '<span class="text-primary font-bold">$' + product.price.toFixed(2) + '</span>' +
                    '<button onclick="addToCart(' + product.id + ')" ' +
                        'class="w-8 h-8 bg-primary hover:bg-primaryDark text-white rounded-lg flex items-center justify-center transition-colors">' +
                        '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>' +
                        '</svg>' +
                    '</button>' +
                '</div>' +
            '</div>' +
        '</div>';
    }
    
    container.innerHTML = html;
}

function filterProducts() {
    var searchTerm = document.getElementById('searchProduct').value.toLowerCase();
    var filtered = [];
    
    for (var i = 0; i < PRODUCTS.length; i++) {
        var product = PRODUCTS[i];
        if (product.name.toLowerCase().indexOf(searchTerm) !== -1 ||
            product.code.toLowerCase().indexOf(searchTerm) !== -1 ||
            product.description.toLowerCase().indexOf(searchTerm) !== -1) {
            filtered.push(product);
        }
    }
    
    renderProducts(filtered);
}

// ==========================================
// FUNCIONES DEL CARRITO
// ==========================================

function addToCart(productId) {
    var product = null;
    for (var i = 0; i < PRODUCTS.length; i++) {
        if (PRODUCTS[i].id === productId) {
            product = PRODUCTS[i];
            break;
        }
    }
    if (!product) return;
    
    var existingItem = null;
    for (var j = 0; j < cart.length; j++) {
        if (cart[j].id === productId) {
            existingItem = cart[j];
            break;
        }
    }
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            code: product.code,
            name: product.name,
            description: product.description,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCart();
}

function removeFromCart(productId) {
    var index = -1;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            index = i;
            break;
        }
    }
    
    if (index > -1) {
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            cart.splice(index, 1);
        }
    }
    updateCart();
}

function deleteFromCart(productId) {
    var newCart = [];
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id !== productId) {
            newCart.push(cart[i]);
        }
    }
    cart = newCart;
    updateCart();
}

function updateCart() {
    var cartSection = document.getElementById('cartSection');
    var cartItems = document.getElementById('cartItems');
    var cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartSection.classList.add('hidden');
        validateOrderForm();
        return;
    }
    
    cartSection.classList.remove('hidden');
    
    var html = '';
    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        html += '<div class="bg-gray-50 rounded-xl p-3 flex items-center gap-3">' +
            '<img src="' + item.image + '" alt="' + item.name + '" ' +
                'class="w-12 h-12 object-cover rounded-lg bg-white" ' +
                'onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23f3f4f6%22 width=%22100%22 height=%22100%22/></svg>\'">' +
            '<div class="flex-1 min-w-0">' +
                '<h4 class="font-bold text-gray-800 text-sm truncate">' + item.name + '</h4>' +
                '<p class="text-primary font-medium text-sm">$' + item.price.toFixed(2) + ' x ' + item.quantity + '</p>' +
            '</div>' +
            '<div class="flex items-center gap-1">' +
                '<button onclick="removeFromCart(' + item.id + ')" ' +
                    'class="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center transition-colors">' +
                    '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>' +
                    '</svg>' +
                '</button>' +
                '<span class="w-8 text-center font-bold">' + item.quantity + '</span>' +
                '<button onclick="addToCart(' + item.id + ')" ' +
                    'class="w-7 h-7 bg-primary hover:bg-primaryDark text-white rounded-lg flex items-center justify-center transition-colors">' +
                    '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>' +
                    '</svg>' +
                '</button>' +
                '<button onclick="deleteFromCart(' + item.id + ')" ' +
                    'class="w-7 h-7 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg flex items-center justify-center transition-colors ml-2">' +
                    '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>' +
                    '</svg>' +
                '</button>' +
            '</div>' +
        '</div>';
    }
    
    cartItems.innerHTML = html;
    
    var total = 0;
    for (var j = 0; j < cart.length; j++) {
        total += cart[j].price * cart[j].quantity;
    }
    cartTotal.textContent = '$' + total.toFixed(2);
    
    // --- LÓGICA DE GANANCIAS Y BOTONES ---
    var gananciaYoEl = document.getElementById('gananciaYo');
    var gananciaHBEl = document.getElementById('gananciaHB');
    var btnEntregaHB = document.getElementById('btnEntregaHB');
    var hbWarning = document.getElementById('hbWarning');
    
    var diezPorciento = total * 0.10;
    var cuatroPorciento = total * 0.04;
    
    if (gananciaYoEl) gananciaYoEl.textContent = '$' + diezPorciento.toFixed(2);
    if (gananciaHBEl) gananciaHBEl.textContent = '$' + cuatroPorciento.toFixed(2);
    
    if (btnEntregaHB && hbWarning) {
        if (total > 10000) {
            btnEntregaHB.disabled = false;
            btnEntregaHB.classList.remove('opacity-50', 'cursor-not-allowed');
            hbWarning.classList.add('hidden');
        } else {
            btnEntregaHB.disabled = true;
            btnEntregaHB.classList.add('opacity-50', 'cursor-not-allowed');
            hbWarning.classList.remove('hidden');
            
            // Si el usuario borra productos y el total baja de 10000, forzamos a que vuelva a "Entrego yo"
            if (currentShippingMethod === 'hb') {
                selectShipping('yo');
            }
        }
    }
    
    validateOrderForm();
}

// Variable para guardar qué opción eligió el usuario
var currentShippingMethod = 'yo'; 

function selectShipping(method) {
    var btnYo = document.getElementById('btnEntregoYo');
    var btnHb = document.getElementById('btnEntregaHB');
    var gananciaYo = document.getElementById('gananciaYo');
    var gananciaHb = document.getElementById('gananciaHB');

    currentShippingMethod = method;

    if (method === 'yo') {
        // Encender Yo
        btnYo.classList.add('border-primary', 'bg-red-50');
        btnYo.classList.remove('border-gray-200', 'bg-gray-50');
        gananciaYo.classList.add('text-primary');
        gananciaYo.classList.remove('text-gray-500');

        // Apagar HB
        btnHb.classList.remove('border-primary', 'bg-red-50');
        btnHb.classList.add('border-gray-200', 'bg-gray-50');
        gananciaHb.classList.remove('text-primary');
        gananciaHb.classList.add('text-gray-500');
    } else {
        // Apagar Yo
        btnYo.classList.remove('border-primary', 'bg-red-50');
        btnYo.classList.add('border-gray-200', 'bg-gray-50');
        gananciaYo.classList.remove('text-primary');
        gananciaYo.classList.add('text-gray-500');

        // Encender HB
        btnHb.classList.add('border-primary', 'bg-red-50');
        btnHb.classList.remove('border-gray-200', 'bg-gray-50');
        gananciaHb.classList.add('text-primary');
        gananciaHb.classList.remove('text-gray-500');
    }
}

// ==========================================
// FUNCIONES DE PEDIDOS
// ==========================================

function validateOrderForm() {
    var clientLocal = document.getElementById('clientLocal');
    var clientName = document.getElementById('clientName');
    var clientPhone = document.getElementById('clientPhone');
    var submitBtn = document.getElementById('submitOrderBtn');
    
    if (!clientLocal || !clientName || !clientPhone || !submitBtn) return;
    
    var isValid = cart.length > 0 && 
        clientLocal.value.trim() !== '' && 
        clientName.value.trim() !== '' && 
        clientPhone.value.trim() !== '';
    
    submitBtn.disabled = !isValid;
}

function submitOrder() {
    var clientLocal = document.getElementById('clientLocal').value;
    var clientName = document.getElementById('clientName').value;
    var clientPhone = document.getElementById('clientPhone').value;
    
    if (cart.length === 0 || !clientLocal || !clientName || !clientPhone) {
        return;
    }
    
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }
    
    var order = {
        id: Date.now(),
        date: new Date().toISOString(),
        status: 'en_camino',
        // NUEVO: Guardamos el método de envío elegido
        shipping: typeof currentShippingMethod !== 'undefined' ? currentShippingMethod : 'yo', 
        products: [],
        client: {
            local: clientLocal,
            name: clientName,
            phone: clientPhone
        },
        total: total
    };
    
    for (var j = 0; j < cart.length; j++) {
        order.products.push({
            id: cart[j].id,
            code: cart[j].code,
            name: cart[j].name,
            price: cart[j].price,
            image: cart[j].image,
            quantity: cart[j].quantity
        });
    }
    
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    closeOrderModal();
    renderOrders();
    
    showNotification('Pedido realizado con exito');
}

function renderOrders() {
    var ordersList = document.getElementById('ordersList');
    var emptyOrders = document.getElementById('emptyOrders');
    var ordersCount = document.getElementById('ordersCount');
    
    if (!ordersList || !emptyOrders || !ordersCount) return;
    
    var displayOrders = orders;
    
    var countText = displayOrders.length + ' pedido';
    if (displayOrders.length !== 1) countText += 's';
    ordersCount.textContent = countText;
    
    if (displayOrders.length === 0) {
        ordersList.innerHTML = '';
        emptyOrders.classList.remove('hidden');
        return;
    }
    
    emptyOrders.classList.add('hidden');
    
    var html = '';
    for (var j = 0; j < displayOrders.length; j++) {
        var order = displayOrders[j];
        var date = new Date(order.date);
        var formattedDate = date.toLocaleDateString('es-AR', { 
            day: '2-digit', 
            month: '2-digit', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        var productsHtml = '';
        for (var k = 0; k < order.products.length; k++) {
            var product = order.products[k];
            productsHtml += '<div class="bg-white rounded-lg p-3 flex items-center justify-between">' +
                '<div class="flex items-center gap-3">' +
                    '<img src="' + product.image + '" alt="' + product.name + '" ' +
                        'class="w-10 h-10 object-cover rounded bg-gray-100" ' +
                        'onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23f3f4f6%22 width=%22100%22 height=%22100%22/></svg>\'">' +
                    '<div>' +
                        '<p class="font-medium text-gray-800">' + product.name + '</p>' +
                        '<p class="text-sm text-gray-500">' + product.code + '</p>' +
                    '</div>' +
                '</div>' +
                '<div class="text-right">' +
                    '<p class="font-bold text-gray-800">$' + (product.price * product.quantity).toFixed(2) + '</p>' +
                    '<p class="text-sm text-gray-500">x' + product.quantity + '</p>' +
                '</div>' +
            '</div>';
        }
        
        // --- NUEVO: Lógica de la Etiqueta de Envío ---
        var tipoEnvio = order.shipping || 'yo'; // 'yo' por defecto para pedidos viejos
        var shippingBadgeHtml = '';
        var gananciaEstimada = 0;
        
        if (tipoEnvio === 'yo') {
            shippingBadgeHtml = '<span class="bg-red-50 text-primary border border-red-100 px-2 py-1 rounded text-xs font-bold mt-1 inline-block">Entrego Yo (10%)</span>';
            gananciaEstimada = order.total * 0.10;
        } else {
            shippingBadgeHtml = '<span class="bg-gray-100 text-gray-600 border border-gray-200 px-2 py-1 rounded text-xs font-bold mt-1 inline-block">Entrega HB (4%)</span>';
            gananciaEstimada = order.total * 0.04;
        }
        // ---------------------------------------------

        var badgeHtml = '';
        var actionButtonHtml = '';
        var iconBgColor = '';
        var iconTextColor = '';

        if (order.status === 'en_camino') {
            iconBgColor = 'bg-orange-100';
            iconTextColor = 'text-orange-500';
            badgeHtml = '<span class="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">En Camino</span>';
            actionButtonHtml = '<button onclick="markAsDelivered(' + order.id + ')" ' +
                'class="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2">' +
                '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' +
                'Marcar Entregado</button>';
        } else {
            iconBgColor = 'bg-green-100';
            iconTextColor = 'text-green-500';
            badgeHtml = '<span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">Entregado</span>';
            actionButtonHtml = '<div class="flex-1 bg-gray-100 text-gray-500 font-medium py-3 rounded-xl flex items-center justify-center gap-2">' +
                '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' +
                'Pedido Completado</div>';
        }
        
        html += '<div class="border-b border-gray-100 last:border-b-0">' +
            '<button onclick="toggleOrderDetails(' + order.id + ')" ' +
                'class="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left">' +
                '<div class="flex items-center gap-3">' +
                    '<div class="w-10 h-10 ' + iconBgColor + ' rounded-full flex items-center justify-center flex-shrink-0">' +
                        '<svg class="w-5 h-5 ' + iconTextColor + '" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                            '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"/>' +
                        '</svg>' +
                    '</div>' +
                    '<div>' +
                        '<h3 class="font-bold text-gray-800">' + order.client.local + '</h3>' +
                        '<p class="text-sm text-gray-500">' + formattedDate + '</p>' +
                        shippingBadgeHtml + // Aquí inyectamos la etiqueta
                    '</div>' +
                '</div>' +
                '<div class="flex items-center gap-3">' +
                    badgeHtml + 
                    '<svg id="arrow-' + order.id + '" class="w-5 h-5 text-gray-400 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>' +
                    '</svg>' +
                '</div>' +
            '</button>' +
            '<div id="details-' + order.id + '" class="hidden bg-gray-50 p-4 space-y-4 fade-in">' +
                '<div>' +
                    '<h4 class="font-bold text-gray-700 mb-2">Productos</h4>' +
                    '<div class="space-y-2">' + productsHtml + '</div>' +
                    '<div class="bg-gray-800 text-white rounded-lg p-3 mt-2 flex justify-between items-center">' +
                        '<span class="font-bold">Total Pedido:</span>' +
                        '<span class="text-xl font-bold">$' + order.total.toFixed(2) + '</span>' +
                    '</div>' +
                    '<div class="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 mt-2 flex justify-between items-center">' +
                        '<span class="font-bold">Tu Ganancia (' + (tipoEnvio === 'yo' ? '10%' : '4%') + '):</span>' +
                        '<span class="text-lg font-bold">$' + gananciaEstimada.toFixed(2) + '</span>' +
                    '</div>' +
                '</div>' +
                '<div>' +
                    '<h4 class="font-bold text-gray-700 mb-2">Datos del Cliente</h4>' +
                    '<div class="bg-white rounded-lg p-4 space-y-2">' +
                        '<div class="flex items-center gap-2">' +
                            '<svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>' +
                            '<span class="font-medium text-gray-800">' + order.client.local + '</span>' +
                        '</div>' +
                        '<div class="flex items-center gap-2">' +
                            '<svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>' +
                            '<span class="text-gray-600">' + order.client.name + '</span>' +
                        '</div>' +
                        '<div class="flex items-center gap-2">' +
                            '<svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>' +
                            '<span class="text-gray-600">' + order.client.phone + '</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="flex gap-2">' +
                    actionButtonHtml + 
                '</div>' +
            '</div>' +
        '</div>';
    }
    
    ordersList.innerHTML = html;
}

function toggleOrderDetails(orderId) {
    var details = document.getElementById('details-' + orderId);
    var arrow = document.getElementById('arrow-' + orderId);
    
    if (details.classList.contains('hidden')) {
        details.classList.remove('hidden');
        arrow.classList.add('rotate-180');
    } else {
        details.classList.add('hidden');
        arrow.classList.remove('rotate-180');
    }
}

function markAsDelivered(orderId) {
    for (var i = 0; i < orders.length; i++) {
        if (orders[i].id === orderId) {
            orders[i].status = 'entregado';
            break;
        }
    }
    localStorage.setItem('orders', JSON.stringify(orders));
    renderOrders();
    renderEarnings();
    showNotification('Pedido marcado como entregado');
}

// ==========================================
// FUNCIONES DE GANANCIAS
// ==========================================


function renderEarnings() {
    var earningsList = document.getElementById('earningsList');
    var emptyEarnings = document.getElementById('emptyEarnings');
    var earningsCount = document.getElementById('earningsCount');
    var earningsTotalSection = document.getElementById('earningsTotalSection');
    var totalEarningsEl = document.getElementById('totalEarnings');
    
    if (!earningsList || !emptyEarnings || !earningsCount) return;
    
    var deliveredOrders = [];
    for (var i = 0; i < orders.length; i++) {
        if (orders[i].status === 'entregado') {
            deliveredOrders.push(orders[i]);
        }
    }
    
    var countText = deliveredOrders.length + ' pedido';
    if (deliveredOrders.length !== 1) countText += 's';
    countText += ' con ganancias';
    earningsCount.textContent = countText;
    
    if (deliveredOrders.length === 0) {
        earningsList.innerHTML = '';
        emptyEarnings.classList.remove('hidden');
        earningsTotalSection.classList.add('hidden');
        return;
    }
    
    emptyEarnings.classList.add('hidden');
    earningsTotalSection.classList.remove('hidden');
    
    var html = '';
    var totalEarnings = 0;
    
    for (var j = 0; j < deliveredOrders.length; j++) {
        var order = deliveredOrders[j];
        
        // NUEVO: Calculamos la ganancia real basada en el tipo de envío
        var tipoEnvio = order.shipping || 'yo';
        var earning = 0;
        var porcentajeTexto = '';
        
        if (tipoEnvio === 'yo') {
            earning = order.total * 0.10;
            porcentajeTexto = '10%';
        } else {
            earning = order.total * 0.04;
            porcentajeTexto = '4%';
        }
        
        totalEarnings += earning;
        
        html += '<div class="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">' +
            '<div class="flex items-center gap-3">' +
                '<div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">' +
                    '<svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>' +
                    '</svg>' +
                '</div>' +
                '<div>' +
                    '<h4 class="font-bold text-gray-800">' + order.client.local + '</h4>' +
                    '<p class="text-sm text-gray-500">' + order.client.name + ' <span class="font-bold">(' + porcentajeTexto + ')</span></p>' +
                '</div>' +
            '</div>' +
            '<div class="text-right">' +
                '<p class="font-bold text-green-600 text-lg">$' + earning.toFixed(2) + '</p>' +
                '<span class="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full font-medium">Acreditado</span>' +
            '</div>' +
        '</div>';
    }
    
    earningsList.innerHTML = html;
    totalEarningsEl.textContent = '$' + totalEarnings.toFixed(2);
    
    updateWithdrawButton();
}

function requestWithdraw() {
    var btn = document.getElementById('withdrawBtn');
    var btnText = document.getElementById('withdrawBtnText');
    
    if (withdrawStatus === 'pending') {
        return;
    }
    
    withdrawStatus = 'pending';
    localStorage.setItem('withdrawStatus', 'pending');
    
    updateWithdrawButton();
    showNotification('Solicitud de retiro enviada');
}

function updateWithdrawButton() {
    var btn = document.getElementById('withdrawBtn');
    var btnText = document.getElementById('withdrawBtnText');
    
    if (!btn || !btnText) return;
    
    if (withdrawStatus === 'pending') {
        btn.classList.remove('bg-green-500', 'hover:bg-green-600');
        btn.classList.add('bg-blue-500', 'hover:bg-blue-600');
        btnText.textContent = 'Solicitud de Retiro en Proceso';
    } else {
        btn.classList.remove('bg-blue-500', 'hover:bg-blue-600');
        btn.classList.add('bg-green-500', 'hover:bg-green-600');
        btnText.textContent = 'Hacer Retiro';
    }
}

// ==========================================
// UTILIDADES
// ==========================================

function showNotification(message) {
    var notification = document.createElement('div');
    notification.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-xl shadow-lg z-50 fade-in';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(function() {
        notification.remove();
    }, 3000);
}

// ==========================================
// INICIALIZACION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticacion en pedidos.html
    if (window.location.pathname.indexOf('pedidos.html') !== -1) {
        checkAuth();
        renderOrders();
        renderEarnings();
        
        // Agregar listeners para validacion del formulario
        var clientLocal = document.getElementById('clientLocal');
        var clientName = document.getElementById('clientName');
        var clientPhone = document.getElementById('clientPhone');
        
        if (clientLocal) clientLocal.addEventListener('input', validateOrderForm);
        if (clientName) clientName.addEventListener('input', validateOrderForm);
        if (clientPhone) clientPhone.addEventListener('input', validateOrderForm);
    }
});

// Cerrar modal al hacer click fuera
document.addEventListener('click', function(event) {
    var modal = document.getElementById('orderModal');
    if (modal && event.target === modal) {
        closeOrderModal();
    }
});







// ==========================================
// FUNCIONES DE NAVEGACIÓN (TABS) botones redondos superiores
// ==========================================

function showView(viewId) {
    // 1. Ocultar todas las secciones agregando la clase 'hidden'
    document.getElementById('view-nuevo').classList.add('hidden');
    document.getElementById('view-pedidos').classList.add('hidden');
    document.getElementById('view-ganancias').classList.add('hidden');
    
    // 2. Mostrar la sección que se clickeó quitándole la clase 'hidden'
    var selectedView = document.getElementById(viewId);
    if (selectedView) {
        selectedView.classList.remove('hidden');
        
        // Opcional: le agregamos la clase fade-in para que aparezca suavemente
        selectedView.classList.add('fade-in');
        
        // Actualizamos los datos visualmente al entrar a la pestaña
        if (viewId === 'view-pedidos') {
            renderOrders();
        } else if (viewId === 'view-ganancias') {
            renderEarnings();
        }
    }
}
