const products = [
    {
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        name: "Running Shoes",
        category: "Fashion",
        price: 1799,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        name: "Classic Backpack",
        category: "Accessories",
        price: 1299,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        name: "Modern Sunglasses",
        category: "Accessories",
        price: 899,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        name: "Casual Jacket",
        category: "Fashion",
        price: 2199,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    }
];

let selectedCategory = "All";
let cart = [];

function displayProducts() {
    const search = document.getElementById("search").value.toLowerCase();
    const list = document.getElementById("product-list");

    const filtered = products.filter(product => {
        const matchesCategory = selectedCategory === "All" ||
            product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(search);
        return matchesCategory && matchesSearch;
    });

    list.innerHTML = "";

    if (filtered.length === 0) {
        list.innerHTML = "<p>No products found.</p>";
        return;
    }

    filtered.forEach(product => {
        list.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <p>${product.category}</p>
                    <h3>${product.name}</h3>
                    <div class="price">₹${product.price}</div>
                    <button onclick="addToCart('${product.name}')">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

function filterProducts(category) {
    selectedCategory = category;
    displayProducts();
}

function addToCart(name) {
    const product = products.find(item => item.name === name);
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    const items = document.getElementById("cart-items");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = total;

    items.innerHTML = "";

    cart.forEach(item => {
        items.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>
                <button onclick="removeFromCart('${item.name}')">Remove</button>
            </div>
        `;
    });

    if (cart.length === 0) {
        items.innerHTML = "<p>Your cart is empty.</p>";
    }
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCart();
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo checkout successful! No real payment was made.");
    cart = [];
    updateCart();
    toggleCart();
}

displayProducts();
updateCart();