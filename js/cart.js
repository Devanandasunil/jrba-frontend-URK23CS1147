/* AI-assisted (ChatGPT), reviewed and tested by me.
   Cart data is stored locally in this browser using localStorage. */

"use strict";

const CART_STORAGE_KEY = "thendral-organics-cart";

function readCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
        if (!Array.isArray(saved)) return [];
        return saved.filter(item =>
            item && typeof item.name === "string" &&
            Number.isFinite(Number(item.price)) && Number(item.price) >= 0 &&
            Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0
        ).map(item => ({
            name: item.name,
            price: Number(item.price),
            quantity: Number(item.quantity)
        }));
    } catch (error) {
        console.warn("Saved cart data could not be read. Starting with an empty cart.", error);
        return [];
    }
}

let cart = readCart();

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error("Cart could not be saved in this browser.", error);
    }
}

function addToCart(name, price) {
    const safePrice = Number(price);
    if (typeof name !== "string" || !name.trim() || !Number.isFinite(safePrice) || safePrice < 0) return;

    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: name.trim(), price: safePrice, quantity: 1 });
    }
    saveCart();
    renderCart();
}

function increaseQuantity(name) {
    const item = cart.find(product => product.name === name);
    if (!item) return;
    item.quantity += 1;
    saveCart();
    renderCart();
}

function decreaseQuantity(name) {
    const item = cart.find(product => product.name === name);
    if (!item) return;
    item.quantity -= 1;
    if (item.quantity <= 0) {
        removeFromCart(name);
        return;
    }
    saveCart();
    renderCart();
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    renderCart();
}

function updateCartSummary() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = String(count);
    });
    document.querySelectorAll(".cart-total").forEach(element => {
        element.textContent = total.toFixed(2);
    });

    const summaryLink = document.querySelector(".cart-summary");
    if (summaryLink) {
        summaryLink.setAttribute(
            "aria-label",
            `Shopping cart: ${count} ${count === 1 ? "item" : "items"}, total ₹${total.toFixed(2)}`
        );
    }

    const subtotal = document.getElementById("cart-subtotal");
    if (subtotal) subtotal.textContent = total.toFixed(2);
}

function renderCart() {
    updateCartSummary();

    const container = document.getElementById("cart-items");
    const emptyMessage = document.getElementById("cart-empty");
    if (!container) return;

    container.replaceChildren();

    if (emptyMessage) emptyMessage.hidden = cart.length > 0;

    cart.forEach(item => {
        const row = document.createElement("article");
        row.className = "cart-item";

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = `₹${item.price.toFixed(2)} each`;

        const lineTotal = document.createElement("p");
        lineTotal.className = "cart-line-total";
        lineTotal.textContent = `Item total: ₹${(item.price * item.quantity).toFixed(2)}`;

        details.append(title, price, lineTotal);

        const controls = document.createElement("div");
        controls.className = "cart-item-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.className = "quantity-button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", `Decrease ${item.name} quantity`);
        decrease.addEventListener("click", () => decreaseQuantity(item.name));

        const quantity = document.createElement("span");
        quantity.className = "cart-quantity";
        quantity.textContent = String(item.quantity);
        quantity.setAttribute("aria-label", `Quantity ${item.quantity}`);

        const increase = document.createElement("button");
        increase.type = "button";
        increase.className = "quantity-button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", `Increase ${item.name} quantity`);
        increase.addEventListener("click", () => increaseQuantity(item.name));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-button";
        remove.textContent = "Remove";
        remove.setAttribute("aria-label", `Remove ${item.name} from cart`);
        remove.addEventListener("click", () => removeFromCart(item.name));

        controls.append(decrease, quantity, increase, remove);
        row.append(details, controls);
        container.appendChild(row);
    });
}

document.addEventListener("DOMContentLoaded", renderCart);
