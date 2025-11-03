const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotalDisplay = document.getElementById('cartTotal');
const productGrid = document.querySelector('.product-grid');

let cart = [];
let total = 0;

function toggleCart() {
    cartSidebar.classList.toggle('open');
}

cartIcon.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);

function removeItem(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>';
        cartCount.textContent = '0';
        cartTotalDisplay.textContent = `$0.00`;
        return;
    }

    cart.forEach((item, index) => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        
        const itemPrice = item.price * item.quantity;
        total += itemPrice;

        cartItemDiv.innerHTML = `
            <p>${item.name} (x${item.quantity})</p>
            <div>
                <span style="margin-right: 15px;">$${itemPrice.toFixed(2)}</span>
                <button class="remove-item-btn" data-index="${index}">&times;</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });

    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTotalDisplay.textContent = `$${total.toFixed(2)}`;
}

function addToCart(productName, productPrice) {
    const priceFloat = parseFloat(productPrice);

    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: priceFloat,
            quantity: 1
        });
    }

    updateCartDisplay();
    if (!cartSidebar.classList.contains('open')) {
        toggleCart(); 
    }
}

cartItemsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-item-btn')) {
        const index = parseInt(event.target.dataset.index);
        removeItem(index);
    }
});

productGrid.addEventListener('click', (event) => {
    if (event.target.classList.contains('addToCartBtn')) {
        const productCard = event.target.closest('.product-card');
        
        const name = productCard.dataset.name;
        const price = productCard.dataset.price;

        addToCart(name, price);
    }
});

updateCartDisplay();