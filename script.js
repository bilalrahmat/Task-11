
// Product information
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 3500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 5000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 4200,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        price: 2800,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

// Shopping cart
let cart = [];

// HTML elements
const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalItems = document.getElementById("totalItems");
const subtotal = document.getElementById("subtotal");
const totalPrice = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");

// Format prices in Pakistani Rupees
function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}

// Display products
function displayProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}"
                 onerror="this.style.display='none'">

            <h3>${product.name}</h3>

            <p class="price">${formatPrice(product.price)}</p>

            <button class="add-btn" data-id="${product.id}">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

// Increase or decrease quantity
function changeQuantity(productId, change) {
    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += change;

    // Remove product if quantity reaches zero
    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== productId);
    }

    displayCart();
}

// Remove a product completely
function removeFromCart(productId) {
    cart = cart.filter(product => product.id !== productId);
    displayCart();
}

// Display cart and calculate totals
function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add some products!
            </p>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">

                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>${formatPrice(item.price)} each</p>
                    <p>Item total: ${formatPrice(item.price * item.quantity)}</p>
                </div>

                <div class="quantity-controls">
                    <button data-action="decrease" data-id="${item.id}"
                            aria-label="Decrease ${item.name} quantity">−</button>

                    <strong>${item.quantity}</strong>

                    <button data-action="increase" data-id="${item.id}"
                            aria-label="Increase ${item.name} quantity">+</button>
                </div>

                <button class="remove-btn" data-action="remove"
                        data-id="${item.id}">
                    Remove
                </button>

            </div>
        `).join("");
    }

    // Calculate total quantity
    const quantity = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    // Calculate subtotal
    const price = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    // Update cart information
    cartCount.textContent = quantity;
    totalItems.textContent = quantity;
    subtotal.textContent = formatPrice(price);
    totalPrice.textContent = formatPrice(price);

    clearCartBtn.disabled = cart.length === 0;
}

// Handle Add to Cart buttons
productList.addEventListener("click", function(event) {
    const button = event.target.closest(".add-btn");

    if (!button) return;

    const productId = Number(button.dataset.id);
    addToCart(productId);
});

// Handle quantity and remove buttons
cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") {
        changeQuantity(productId, 1);
    }

    if (action === "decrease") {
        changeQuantity(productId, -1);
    }

    if (action === "remove") {
        removeFromCart(productId);
    }
});

// Clear entire cart
clearCartBtn.addEventListener("click", function() {
    cart = [];
    displayCart();
});

// Start the application
displayProducts();
displayCart();
