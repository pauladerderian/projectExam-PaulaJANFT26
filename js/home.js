// ==========================================
// HOME – product grid
// ==========================================

import { getProducts } from "./api.js";
import { formatPrice, createStars } from "./ui.js";


// Create the HTML for ONE product card
function createProductCard(product) {
const isOnSale = product.discountedPrice < product.price;

  // Image alt: use the API's alt, or the title if it's empty
let altText = product.image.alt;
if (altText === "") {
    altText = product.title;
}

    // Badge and prices depend on the sale
let badge = "";
let prices = "";

if (isOnSale) {
    badge = `<span class="sale-badge">Sale</span>`;
    prices = `
    <span class="price-new">${formatPrice(product.discountedPrice)}</span>
    <del class="price-old">${formatPrice(product.price)}</del>
    `;
} else {
    prices = `
    <span class="price-new price-normal">${formatPrice(product.price)}</span>
    `;
}


return `
    <li>
    <a href="product/index.html?id=${product.id}" class="product-card">
        <div class="card-image">
        <img src="${product.image.url}" alt="${altText}">
        ${badge}
        </div>

        <div class="card-info">
        <h3 class="card-name">${product.title}</h3>
        ${createStars(product.rating)}
        <p class="price-row">
            ${prices}
        </p>
        </div>
    </a>
    </li>
`;
}


// Fetch the products and show the first 12 in the grid
async function renderProductGrid() {
const grid = document.querySelector("#product-grid");

try {
    const products = await getProducts();
    const firstTwelve = products.slice(0, 12);

    let cardsHTML = "";

    for (const product of firstTwelve) {
    cardsHTML = cardsHTML + createProductCard(product);
    }

    grid.innerHTML = cardsHTML;
} catch (error) {
    grid.innerHTML = `<li class="error-message">Sorry, we couldn't load the products. Please try again later.</li>`;
}
}


renderProductGrid();