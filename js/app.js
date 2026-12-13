document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".add-to-cart").forEach(button => {

        button.addEventListener("click", function () {

            const product = this.closest(".product-card");

            if (!product) return;

            const name = product.querySelector(".product-name").textContent;

            const priceText = product.querySelector(".product-price").textContent;

            const price = parseFloat(priceText.replace(/[^\d.]/g, ""));

            addToCart(name, price);

            this.textContent = "Added!";

            setTimeout(() => {
                this.textContent = "Add to Cart";
            }, 1000);

        });

    });

});