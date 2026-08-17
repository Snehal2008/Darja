// Open Product Page
function openProduct(page) {
    window.location.href = page;
}

// Add to Cart
document.addEventListener("DOMContentLoaded", () => {

    const cartButtons = document.querySelectorAll(".cart-btn");

    cartButtons.forEach(button => {

        button.addEventListener("click", async function () {

            const card = this.closest(".product-card");

            const name = card.querySelector("h3").innerText;

            const price = parseInt(
                card.querySelector("p").innerText.replace("₹", "")
            );

            const image = card.querySelector("img").getAttribute("src");

            const quantity = parseInt(
                card.querySelector(".qty input").value
            );

            try {

                const response = await fetch("http://localhost:3000/api/cart", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        price,
                        image,
                        quantity
                    })

                });

                const data = await response.json();

                alert(data.message);

            } catch (err) {

                console.log(err);

                alert("Cannot connect to server.");

            }

        });

    });

});

document.querySelectorAll(".buy-btn").forEach(button => {

    button.addEventListener("click", async function () {

        console.log("Buy Now Clicked");

        const card = this.closest(".product-card");

        const name = card.querySelector("h3").innerText;
        const price = parseInt(card.querySelector("p").innerText.replace("₹", ""));
        const image = card.querySelector("img").src;
        const quantity = parseInt(card.querySelector(".qty input").value);

        try {

            const response = await fetch("http://localhost:3000/api/orders", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name,
                    price,
                    image,
                    quantity
                })

            });

            const data = await response.json();

            alert(data.message);

            window.location.href = "checkout.html";

        } catch (err) {

            console.log(err);

            alert("Server Error");

        }

    });

});
// Color Change
document.querySelectorAll(".color").forEach(color => {

    color.addEventListener("click", function () {

        const colorGroup = this.parentElement.querySelectorAll(".color");

        colorGroup.forEach(item => {
            item.style.border = "2px solid #ddd";
        });

        this.style.border = "3px solid #111";

    });

});

// Quantity Validation
document.querySelectorAll(".qty input").forEach(input => {

    input.addEventListener("change", function () {

        if (this.value < 1) {

            this.value = 1;

        }

    });

});

// Hero Button
const shopBtn = document.querySelector(".hero-btn");

if (shopBtn) {

    shopBtn.addEventListener("click", function (e) {

        e.preventDefault();

        const products = document.getElementById("products");

        if (products) {

            products.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}

// Change Product Image
function changeColor(imageId, newImage) {

    const image = document.getElementById(imageId);

    if (image) {

        image.src = newImage;

    }

}

// Active Navigation
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});

// Page Fade Animation
window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 0.8s ease";

        document.body.style.opacity = "1";

    }, 100);

});

// Product Hover Animation
document.querySelectorAll(".product-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});