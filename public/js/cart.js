async function loadCart() {

    const response = await fetch("http://localhost:3000/api/cart");

    const cart = await response.json();

    const container = document.getElementById("cartContainer");

    let total = 0;

    container.innerHTML = "";

    cart.forEach(item => {

        total += item.price * item.quantity;

        container.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" width="120">

            <div>

                <h3>${item.name}</h3>

                <p>Price : ₹${item.price}</p>

                <p>Quantity : ${item.quantity}</p>

                <button onclick="removeItem('${item._id}')">
                    ❌ Remove
                </button>

            </div>

        </div>

        `;

    });

    document.getElementById("total").innerHTML =
        "Total : ₹" + total;

}

// Remove Item
async function removeItem(id) {

    const confirmDelete = confirm("Remove this item from cart?");

    if (!confirmDelete) return;

    await fetch(`http://localhost:3000/api/cart/${id}`, {

        method: "DELETE"

    });

    alert("Item removed successfully!");

    loadCart();

}

loadCart();