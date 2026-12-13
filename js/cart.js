let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    saveCart();
    updateCart();
    displayCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart() {
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = cartCount;
    });

    document.querySelectorAll(".cart-total").forEach(element => {
        element.textContent = cartTotal.toFixed(2);
    });
}

// Increase quantity
function increaseQuantity(name) {
    const item = cart.find(item => item.name === name);

    if (item) {
        item.quantity++;
        saveCart();
        updateCart();
        displayCart();
    }
}

// Decrease quantity
function decreaseQuantity(name) {
    const item = cart.find(item => item.name === name);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            removeFromCart(name);
            return;
        }

        saveCart();
        updateCart();
        displayCart();
    }
}

// Remove entire product
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);

    saveCart();
    updateCart();
    displayCart();
}

// Display cart products
function displayCart() {
    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cart.forEach(item => {
        const div = document.createElement("div");

        div.className = "cart-item";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "₹" + item.price.toFixed(2);

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.onclick = () => decreaseQuantity(item.name);

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.onclick = () => increaseQuantity(item.name);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => removeFromCart(item.name);

        div.append(heading, price, decrease, quantity, increase, remove);

        cartContainer.appendChild(div);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    updateCart();
    displayCart();
});