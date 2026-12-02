// ==========================================
// PRODUCT PAGE
// ==========================================

import { getProduct } from "./api.js";
import { isLoggedIn, addToCart, getCartCount } from "./storage.js";
import { formatPrice, createStars, showToast } from "./ui.js";


// ---------- id from the URL ----------
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");


// ---------- HTML for the product ----------
function createProductHTML(product) {
    const isOnSale = product.discountedPrice < product.price;

  // Badge and prices
    let badge = "";
    let prices = "";

    if (isOnSale) {
    badge = `<span class="sale-badge">Sale</span>`;
    prices = `
        <span class="price-new">${formatPrice(product.discountedPrice)}</span>
        <del class="price-old">${formatPrice(product.price)}</del>
    `;
    } else {
    prices = `<span class="price-new price-normal">${formatPrice(product.price)}</span>`;
    }

  // Rating: stars + "3 reviews" (or just "No reviews yet")
    let rating = createStars(product.rating);

    if (product.reviews.length > 0) {
    let reviewWord = "reviews";
    if (product.reviews.length === 1) {
        reviewWord = "review";
    }
    rating = rating + `<span class="review-count">${product.reviews.length} ${reviewWord}</span>`;
    }

  // Buttons: logged in or logged out
    let actions = "";

    if (isLoggedIn()) {
    actions = `
        <button class="btn btn-primary" id="add-to-cart-btn">Add to cart</button>
        <button class="btn btn-secondary" id="share-btn">Share</button>
    `;
    } else {
    actions = `
        <a href="../account/login.html" class="btn btn-primary">Log in</a>
        <button class="btn btn-secondary" id="share-btn">Share</button>
        <p class="action-hint">Log in to add to your cart</p>
    `;
}

    return `
    <div class="product-image">
        <img src="${product.image.url}" alt="${product.title}">
        ${badge}
    </div>

<div class="product-info">
    <p class="product-tags">${product.tags.join(" | ")}</p>
    <h1 class="product-title">${product.title}</h1>
    <div class="product-rating">${rating}</div>
    <p class="price-row product-price">${prices}</p>

    <div class="product-description">
        <h2>Description</h2>
        <p>${product.description}</p>
    </div>

    <div class="product-actions">${actions}</div>
</div>
`;
}


// ---------- HTML for the reviews ----------
function createReviewsHTML(reviews) {
if (reviews.length === 0) {
    return `<li class="no-reviews">No reviews yet</li>`;
}

let reviewsHTML = "";

for (const review of reviews) {
    const firstLetter = review.username.charAt(0);

    reviewsHTML = reviewsHTML + `
    <li class="review-card">
        <div class="review-header">
            <span class="avatar" aria-hidden="true">${firstLetter}</span>
            <p class="review-name">${review.username}</p>
            ${createStars(review.rating)}
        </div>
        <p class="review-text">“${review.description}”</p>
    </li>
    `;
}

return reviewsHTML;
}


// ---------- Buttons ----------
function setupButtons(product) {
  // Share: copy the page link (it already contains ?id=...)
  const shareBtn = document.querySelector("#share-btn");

  shareBtn.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("✓ Link copied!", shareBtn);
    } catch (error) {
      showToast("Sorry, couldn't copy the link", shareBtn);
    }
  });

  // Add to cart (only exists when logged in)
  const addBtn = document.querySelector("#add-to-cart-btn");

  if (addBtn) {
    addBtn.addEventListener("click", function () {
      addToCart(product);
      showToast("✓ Added to cart", addBtn);

      // Update "Cart (2)" in the nav
      const cartLink = document.querySelector(".cart-link");
      cartLink.textContent = `Cart (${getCartCount()})`;
    });
  }
}


// ---------- Start ----------
async function init() {
    const productContainer = document.querySelector("#product");
    const reviewList = document.querySelector("#review-list");

  // No id in the URL
if (!productId) {
    productContainer.innerHTML = `<p class="error-message">No product selected. <a href="../index.html">Go back to the products</a>.</p>`;
    return;
}

try {
    const product = await getProduct(productId);

    document.title = product.title + " | Mello";
    productContainer.innerHTML = createProductHTML(product);
    reviewList.innerHTML = createReviewsHTML(product.reviews);
    setupButtons(product);
} catch (error) {
    console.error(error);
    productContainer.innerHTML = `<p class="error-message">Sorry, we couldn't load this product. <a href="../index.html">Go back to the products</a>.</p>`;
}
}

init();