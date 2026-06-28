const main = document.getElementById("main");

const exchangeRate = 90; // 1 Dollar = ₹90

(async function productListing() {

    try {

        const url = "https://dummyjson.com/products?limit=194";

        const response = await fetch(url);

        const data = await response.json();

        const products = data.products;

        displayProducts(products);

    } catch (error) {

        console.log(error);

    }

})();

function displayProducts(products) {

    main.innerHTML = "";

    products.forEach((el) => {

        // Card
        const outerDiv = document.createElement("div");
        outerDiv.className = "outerDiv";

        // Image
        const image = document.createElement("img");
        image.src = el.thumbnail;

        // Title
        const heading = document.createElement("h2");
        heading.innerText = el.title;

        // Description
        const description = document.createElement("p");
        description.innerText =
            el.description.length > 60
                ? el.description.slice(0, 60) + "..."
                : el.description;

        // Price
        const priceCart = document.createElement("div");
        priceCart.className = "price_cart";

        const price = document.createElement("h3");
        price.innerText = "Rs " + Math.round(el.price * exchangeRate).toLocaleString("en-IN");

        // Button
        const cartBtn = document.createElement("button");
        cartBtn.innerText = "Add To Cart";

        priceCart.append(price, cartBtn);

        outerDiv.append(
            image,
            heading,
            description,
            priceCart
        );

        main.append(outerDiv);


        outerDiv.addEventListener("click", () => {

            localStorage.setItem(
                "selectedProduct",
                JSON.stringify(el)
            );

            window.location.href = "product.html";

        });


        cartBtn.addEventListener("click", (e) => {

            e.stopPropagation();

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            let existingProduct = cart.find(item => item.id === el.id);

            if (existingProduct) {

                existingProduct.quantity++;

            } else {

                cart.push({
                    ...el,
                    quantity: 1
                });

            }

            localStorage.setItem(
                "cart",
                JSON.stringify(cart)
            );

            alert("Product Added Successfully");

        });

    });

}