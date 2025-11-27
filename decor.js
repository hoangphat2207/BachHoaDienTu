let cart = JSON.parse(localStorage.getItem('cart')) || [];
let totalPrice = JSON.parse(localStorage.getItem('totalPrice')) || 0;

const products = [
    { id: 1, name: 'Điện Thoại iPhone 17 Pro Max', price: 50000000, image: 'https://www.duchuymobile.com/images/companies/1/1-tin-moi/2025/10-9/2/mau-sac-iphone-17-pro-max.jpg' },
    { id: 2, name: 'Laptop Dell XPS 13', price: 35000000, image: 'https://tanphat.com.vn/media/product/2875_laptop_dell_xps_13_plus_9320_5cg57_oled.jpg' },
    { id: 3, name: 'Tai Nghe Sony WH-1000XM4', price: 8000000, image: 'https://cdn.tgdd.vn/Files/2020/08/09/1278260/1-_1320x880-800-resize.jpg' },
    { id: 4, name: 'iPad Air', price: 25000000, image: 'https://cdn.tgdd.vn/Products/Images/522/248096/ipad-air-5-wifi-pink-thumb-600x600.jpg' },
    { id: 5, name: 'Máy Tính Gaming', price: 80000000, image:'https://phongvu.vn/cong-nghe/wp-content/uploads/2022/09/pc-choi-game-intel-core-i3.jpg'},
    { id: 6, name: 'Apple Magic Mouse', price: 1200000, image:'https://m.media-amazon.com/images/I/51utTTF3AYL.jpg'},
    { id: 7, name: 'Macbook Air M4', price: 32000000, image:'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/macbook-air-og-202503?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1739216814915'},
    { id: 8, name: 'Tai Nghe AirPods Pro', price: 5000000, image:'https://cdn.tgdd.vn/Products/Images/54/315014/tai-nghe-bluetooth-airpods-pro-2nd-gen-usb-c-charge-apple-1-750x500.jpg'},
];

function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username.trim() && password.trim()) {
        document.getElementById('login-page').classList.add('hidden');
        document.getElementById('shop-page').classList.remove('hidden');
        showPopup('Bạn đã đăng nhập thành công');
        renderProducts();
    } else {
        alert('Vui lòng nhập tài khoản và mật khẩu!');
    }
}

function renderProducts() {
    const productsDiv = document.getElementById('products');
    productsDiv.innerHTML = '';
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Giá: ${product.price.toLocaleString()} VND</p>
            <button onclick="addToCart(${product.id})">Thêm vào Giỏ Hàng</button>
        `;
        productsDiv.appendChild(productDiv);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);

    // 🔥 Tự cộng tiền
    totalPrice += product.price;

    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('totalPrice', totalPrice);

    updateCartCount();
    updateTotalPrice();

    showPopup(`Bạn vừa thêm thành công sản phẩm ${product.name} vào giỏ hàng`);
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function updateTotalPrice() {
    const totalDiv = document.getElementById('total-price');
    if (totalDiv) {
        totalDiv.textContent = totalPrice.toLocaleString() + ' VND';
    }
}

function openCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';

    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - ${item.price.toLocaleString()} VND`;
        cartItems.appendChild(li);
    });

    updateTotalPrice();
    document.getElementById('cart-modal').style.display = 'flex';
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

function checkout() {
    cart = [];
    totalPrice = 0;

    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('totalPrice', totalPrice);

    updateCartCount();
    updateTotalPrice();

    closeCart();
    showPopup('Bạn đã thanh toán thành công, cảm ơn bạn đã tin tưởng mua hàng');
}

function showPopup(message) {
    const popup = document.getElementById('popup');
    popup.textContent = message;
    popup.style.display = 'block';
    setTimeout(() => {
        popup.style.display = 'none';
    }, 3000);
}

// Khởi tạo
updateCartCount();
updateTotalPrice();
