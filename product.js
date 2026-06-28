const product = JSON.parse(localStorage.getItem("selectedProduct"));

const container = document.getElementById("product");

const exchangeRate = 90;

if (!product) {

    container.innerHTML = "<h1>Product Not Found</h1>";

} else {

    container.innerHTML = `

<div class="productContainer">

<div>

<img src="${product.thumbnail}">

</div>

<div class="details">

<h1>${product.title}</h1>

<p><strong>Description:</strong> ${product.description}</p>

<p><strong>Brand:</strong> ${product.brand}</p>

<p><strong>Category:</strong> ${product.category}</p>

<p><strong>Rating:</strong> ⭐ ${product.rating}</p>

<p><strong>Stock:</strong> ${product.stock}</p>

<h2>

Price :

₹${Math.round(product.price * exchangeRate).toLocaleString("en-IN")}

</h2>

<div class="btns">

<button id="cartBtn">

Add To Cart

</button>

<button id="homeBtn">

 Home

</button>

<button id="viewCart">

 View Cart

</button>

</div>

</div>

</div>

`;

}

document.getElementById("cartBtn").addEventListener("click", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.id === product.id);

    if (existing) {

        existing.quantity++;

    }

    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    alert("Product Added Successfully");

});



document.getElementById("homeBtn").addEventListener("click", () => {

    window.location.href = "index.html";

});


document.getElementById("viewCart").addEventListener("click", () => {

    window.location.href = "cart.html";

});