let cart = [];
let total = 0;
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    total += price;

    document.getElementById("cart-count").innerText = cart.length;

    alert(name + " added to cart!");
}

function showCart() {
    document.getElementById("cart-popup").style.display = "flex";

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item, index) {
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <strong>₹${item.price}</strong>
                <button onclick="removeItem(${index})">✕</button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function closeCart() {
    document.getElementById("cart-popup").style.display = "none";
}

function removeItem(index) {
    total -= cart[index].price;

    cart.splice(index, 1);

    document.getElementById("cart-count").innerText = cart.length;

    showCart();
}

function checkout() {

    if (cart.length === 0) {
        alert("Please add something to your cart!");
        return;
    }

    let name = prompt("Enter your name:");

    if (!name || !name.trim()) {
        alert("Please enter your name.");
        return;
    }

    let token = Math.floor(10000 + Math.random() * 90000);

    let order = {
        name: name.trim(),
        token: token,
        total: total,
        items: [...cart],
        status: "Order Received"
    };

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    alert(
        "Order placed successfully!\n\n" +
        "Your Pickup Token: " + token +
        "\nTotal Amount: ₹" + total
    );

    cart = [];
    total = 0;

    document.getElementById("cart-count").innerText = 0;

    closeCart();
}

function trackOrder() {

    let token = document.getElementById("token-input").value.trim();

    let result = document.getElementById("track-result");

    if (token === "") {
        result.innerText = "Please enter your pickup token.";
        return;
    }

    let foundOrder = orders.find(function(order) {
        return String(order.token) === token;
    });

    if (foundOrder) {
        result.innerText =
            "Order found! Status: " + foundOrder.status +
            " | Amount: ₹" + foundOrder.total;
    } else {
        result.innerText = "No order found. Please check your token.";
    }
}