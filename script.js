let jsData = [];

let apicard = document.getElementById("apicard");

let totalProducts = document.getElementById("totalProducts");

let searchInput = document.getElementById("searchInput");


// Fetch API

fetch("https://fakestoreapi.com/products")

    .then(response => response.json())

    .then(data => {

        jsData = data;

        displayProducts(jsData);

    });


// Display Products

function displayProducts(products) {

    apicard.innerHTML = "";

    totalProducts.innerHTML =
        "Total Products: " + products.length;


    products.forEach(product => {

        let card = document.createElement("div");

        card.className = "card";


        card.innerHTML = `

            <img src="${product.image}">

            <h3>
                ${product.title}
            </h3>

            <p>
                Category: ${product.category}
            </p>

            <p>
                ${product.description}
            </p>

            <p class="price">
                $${product.price}
            </p>

            <button class="add-cart">
                Add to Cart
            </button>

        `;


        apicard.appendChild(card);

    });

}


// All Products

document.getElementById("allBtn")
    .addEventListener("click", function () {

        displayProducts(jsData);

    });


// Men's Clothing

document.getElementById("menBtn")
    .addEventListener("click", function () {

        let result = jsData.filter(product => {

            return product.category === "men's clothing";

        });

        displayProducts(result);

    });


// Women's Clothing

document.getElementById("womenBtn")
    .addEventListener("click", function () {

        let result = jsData.filter(product => {

            return product.category === "women's clothing";

        });

        displayProducts(result);

    });


// Jewellery

document.getElementById("jeweleryBtn")
    .addEventListener("click", function () {

        let result = jsData.filter(product => {

            return product.category === "jewelery";

        });

        displayProducts(result);

    });


// Electronics

document.getElementById("electronicsBtn")
    .addEventListener("click", function () {

        let result = jsData.filter(product => {

            return product.category === "electronics";

        });

        displayProducts(result);

    });


// Search Product

document.getElementById("searchBtn")
    .addEventListener("click", function () {

        let searchValue =
            searchInput.value.toLowerCase();


        let result = jsData.filter(product => {

            return product.title
                .toLowerCase()
                .includes(searchValue);

        });


        displayProducts(result);

    });


// Low to High

document.getElementById("lowHighBtn")
    .addEventListener("click", function () {

        let result = [...jsData];


        result.sort((a, b) => {

            return a.price - b.price;

        });


        displayProducts(result);

    });


// High to Low

document.getElementById("highLowBtn")
    .addEventListener("click", function () {

        let result = [...jsData];


        result.sort((a, b) => {

            return b.price - a.price;

        });


        displayProducts(result);

    });