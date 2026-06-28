const exchangeRate = 90;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");

const bill = document.getElementById("bill");

renderCart();

function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<h1>Your Cart is Empty ! </h1>";

        bill.innerHTML = "";

        return;

    }

    let subtotal = 0;

    cart.forEach((item, index) => {

        let price = Math.round(item.price * exchangeRate);

        subtotal += price * item.quantity;

        cartItems.innerHTML += `

<div class="cartCard">

<img src="${item.thumbnail}">

<div class="details">

<h2>${item.title}</h2>

<p>${item.description}</p>

<h3>₹${price.toLocaleString("en-IN")}</h3>

<div class="qty">

<button onclick="decrease(${index})">-</button>

<h3>${item.quantity}</h3>

<button onclick="increase(${index})">+</button>

</div>

<button
class="remove"
onclick="removeItem(${index})">

Remove

</button>

</div>

</div>

`;

    });

    let gst = subtotal * 0.18;

    let delivery = subtotal > 5000 ? 0 : 100;

    let total = subtotal + gst + delivery;

    bill.innerHTML = `

<h2>Bill Summary</h2>

<hr>

<h3>Subtotal :
Rs ${subtotal.toLocaleString("en-IN")}</h3>

<h3>GST (18%) :
Rs ${gst.toFixed(2)}</h3>

<h3>Delivery :
Rs ${delivery}</h3>

<hr>

<h2>Total :
Rs ${total.toFixed(2)}</h2>

<button id="checkout">

Checkout

</button>

`;

}


function increase(index) {

    cart[index].quantity++;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();

}


function decrease(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();

}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();

}

document.addEventListener("click", function (e) {

    if (e.target.id === "checkout") {

        alert("🎉 Order Placed Successfully");

        localStorage.removeItem("cart");

        location.reload();

    }

});