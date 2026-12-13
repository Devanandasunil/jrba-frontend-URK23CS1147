/* AI-assisted (ChatGPT), reviewed and tested by me.
   Product loading, search, category filtering, and add-to-cart interactions. */

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("product-grid");
    const searchInput = document.getElementById("search-input");
    const filterContainer = document.getElementById("filter-buttons");
    const resultCount = document.getElementById("result-count");
    const status = document.getElementById("status");
    if (!grid) return;

    let products = [];
    let activeCategory = "all";

    function displayProducts() {
        const query = (searchInput?.value || "").trim().toLowerCase();
        const shown = products.filter(product => {
            const name = String(product.name || "").toLowerCase();
            const category = String(product.category || "").toLowerCase();
            return (activeCategory === "all" || category === activeCategory.toLowerCase()) &&
                (name.includes(query) || category.includes(query));
        });

        grid.replaceChildren();
        if (resultCount) resultCount.textContent = `Showing ${shown.length} of ${products.length} products`;
        if (status) status.textContent = shown.length ? "" : "No products found. Try another search or category.";

        shown.forEach(product => {
            const card = document.createElement("article");
            card.className = "product-card";
            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.alt || product.name;
            image.width = 500;
            image.height = 420;
            image.loading = "lazy";
            image.decoding = "async";
            image.onerror = () => {
                image.onerror = null;
                image.removeAttribute("src");
                image.alt = `${product.name} image unavailable`;
            };

            const info = document.createElement("div");
            info.className = "product-info";
            const name = document.createElement("h3");
            name.className = "product-name";
            name.textContent = product.name;
            const category = document.createElement("p");
            category.className = "category";
            category.textContent = product.category;
            const price = document.createElement("p");
            price.className = "price product-price";
            price.textContent = `₹${Number(product.price).toFixed(2)}`;
            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.className = "add-to-cart";
            addButton.textContent = "Add to Cart";
            addButton.addEventListener("click", () => {
                if (typeof window.addToCart !== "function") {
                    if (status) status.textContent = "Cart is unavailable. Please refresh the page.";
                    return;
                }
                window.addToCart(product.name, Number(product.price));
                addButton.textContent = "Added!";
                addButton.disabled = true;
                window.setTimeout(() => { addButton.textContent = "Add to Cart"; addButton.disabled = false; }, 700);
            });
            info.append(name, category, price, addButton);
            card.append(image, info);
            grid.appendChild(card);
        });
    }

    searchInput?.addEventListener("input", displayProducts);
    filterContainer?.addEventListener("click", event => {
        const button = event.target.closest("button[data-category]");
        if (!button) return;
        activeCategory = button.dataset.category || "all";
        filterContainer.querySelectorAll("button[data-category]").forEach(item => {
            const selected = item === button;
            item.classList.toggle("active", selected);
            item.setAttribute("aria-pressed", String(selected));
        });
        displayProducts();
    });

    async function loadProducts() {
        try {
            const response = await fetch("data/products.json");
            if (!response.ok) throw new Error(`Could not load products (${response.status})`);
            const data = await response.json();
            if (!Array.isArray(data)) throw new Error("Product data must be a JSON array.");
            products = data.filter(item => item && typeof item.name === "string" &&
                typeof item.category === "string" && Number.isFinite(Number(item.price)));
            displayProducts();
        } catch (error) {
            console.error("Product loading failed:", error);
            grid.replaceChildren();
            const message = document.createElement("p");
            message.textContent = "Products could not be loaded. Please refresh the page.";
            grid.appendChild(message);
            if (resultCount) resultCount.textContent = "Products unavailable";
            if (status) status.textContent = "Check your connection and try again.";
        }
    }
    loadProducts();
});
