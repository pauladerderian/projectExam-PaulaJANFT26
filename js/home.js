// ==========================================
// HOME – carousel + product grid
// ==========================================

import { getProducts } from "./api.js";
import { formatPrice, createStars } from "./ui.js";


// ---------- PRODUCT GRID ----------

// Create the HTML for ONE product card
function createProductCard(product) {
    const isOnSale = product.discountedPrice < product.price;

    let altText = product.image.alt;
    if (altText === "") {
    altText = product.title;
}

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

// Show the first 12 products in the grid
function renderProductGrid(products) {
    const grid = document.querySelector("#product-grid");
    const firstTwelve = products.slice(0, 12);

    let cardsHTML = "";

    for (const product of firstTwelve) {
    cardsHTML = cardsHTML + createProductCard(product);
    }

    grid.innerHTML = cardsHTML;
}


// ---------- CAROUSEL ----------

// The ids of the 3 carousel products
const CAROUSEL_IDS = [
  "95dc28de-9ef6-4c67-808b-6431a5de43e8", // Gold Earrings
  "f5d453d1-e811-4225-81ac-cee54ef0384b", // Wireless Keyboard
  "f7bdd538-3914-409d-bd71-8ef962a9a9dd", // White sneakers
];

let carouselProducts = []; 
let currentIndex = 0;      

// Put one product's data into the carousel HTML
function showSlide(index) {
    const product = carouselProducts[index];
    const isOnSale = product.discountedPrice < product.price;

  // Find the parts of the carousel
    const image = document.querySelector(".carousel-image img");
    const badge = document.querySelector(".carousel-image .sale-badge");
    const tags = document.querySelector(".carousel-tags");
    const title = document.querySelector(".carousel-title");
    const prices = document.querySelector(".carousel-price");
    const link = document.querySelector(".carousel-info .btn");
    const dots = document.querySelectorAll(".dot");

  // Image
    image.src = product.image.url;
    image.alt = product.title;

  // Badge: visible only when on sale
    badge.hidden = !isOnSale;

  // Tags: ["fashion", "jewelry"] → "fashion | jewelry"
    tags.textContent = product.tags.join(" | ");

  // Title
    title.textContent = product.title;

  // Prices
    if (isOnSale) {
    prices.innerHTML = `
    <span class="price-new">${formatPrice(product.discountedPrice)}</span>
    <del class="price-old">${formatPrice(product.price)}</del>
    `;
    } else {
    prices.innerHTML = `
    <span class="price-new price-normal">${formatPrice(product.price)}</span>
    `;
    }

  // "View product" link
    link.href = "product/index.html?id=" + product.id;

  // Dots: make only the current one active
    for (let i = 0; i < dots.length; i++) {
    if (i === index) {
        dots[i].classList.add("is-active");
    } else {
        dots[i].classList.remove("is-active");
    }
    }
}

// Change slide with an animation
function changeSlide(newIndex) {
    const card = document.querySelector(".carousel-card");

  // Fade out
    card.classList.add("is-changing");

  // After 300ms: swap the content and fade back in
    setTimeout(function () {
    currentIndex = newIndex;
    showSlide(currentIndex);
    card.classList.remove("is-changing");
    }, 300);
}

// Set up the carousel and its buttons
function setupCarousel(products) {
  // Find the 3 carousel products in the full list
    for (const id of CAROUSEL_IDS) {
    const product = products.find(function (item) {
        return item.id === id;
    });

    if (product) {
        carouselProducts.push(product);
    }
    }

    showSlide(currentIndex);

    const nextBtn = document.querySelector(".carousel-btn-next");
    const prevBtn = document.querySelector(".carousel-btn-prev");

  // Next: go forward, after the last one go back to the first
    nextBtn.addEventListener("click", function () {
    let newIndex = currentIndex + 1;

    if (newIndex >= carouselProducts.length) {
        newIndex = 0;
    }

    changeSlide(newIndex);
    });

  // Previous: go back, before the first one jump to the last
    prevBtn.addEventListener("click", function () {
    let newIndex = currentIndex - 1;

    if (newIndex < 0) {
        newIndex = carouselProducts.length - 1;
    }

    changeSlide(newIndex);
    });
}


// ---------- START ----------

async function init() {
    try {
    const products = await getProducts();
    renderProductGrid(products);
    setupCarousel(products);
    } catch (error) {
      console.error(error);
    const grid = document.querySelector("#product-grid");
    grid.innerHTML = `<li class="error-message">Sorry, we couldn't load the products. Please try again later.</li>`;
    }
}

init();