const productsDiv = document.getElementById("products");
const cartList = document.getElementById("cart");
const totalElement = document.getElementById("total");
const searchInput = document.getElementById("search");

let total = 0;
let products = [];

// fetch products
fetch("http://localhost:5000/products")
.then(res => res.json())
.then(data => {

products = data;

displayProducts(products);

});

function displayProducts(list){

productsDiv.innerHTML = "";

list.forEach(product => {

const card = document.createElement("div");

card.className = "product";

card.innerHTML = `
<h3>${product.name}</h3>
<img src="${product.image}" width="120">
<p>₹${product.price}</p>
<button>Add to Cart</button>
`;

card.querySelector("button").addEventListener("click", () => {

const li = document.createElement("li");

li.innerHTML = `
${product.name} - ₹${product.price}
<button class="remove-btn">Remove</button>
`;

cartList.appendChild(li);

total += product.price;
totalElement.textContent = total;

// remove item
li.querySelector(".remove-btn").addEventListener("click", () => {

li.remove();

total -= product.price;

totalElement.textContent = total;

});

});

productsDiv.appendChild(card);

});

}

// 🔎 search functionality
searchInput.addEventListener("input", () => {

const value = searchInput.value.toLowerCase();

const filtered = products.filter(p =>
p.name.toLowerCase().includes(value)
);

displayProducts(filtered);

});