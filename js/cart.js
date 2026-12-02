// ==========================================
// CART PAGE
// ==========================================

import { isLoggedIn, getCart, saveCart, getCartCount } from "./storage.js";
import { formatPrice } from "./ui.js";


// ---------- 1. Only logged-in users can see the cart ----------
if (!isLoggedIn()) {
window.location.href = "../account/login.html?from=cart";
}


// ---------- Find the parts of the page ----------
const cartContent = document.querySelector("#cart-content");
const cartEmpty = document.querySelector("#cart-empty");
const cartList = document.querySelector("#cart-list");
const itemsTitle = document.querySelector("#items-title");
const subtotalText = document.querySelector("#summary-subtotal");
const totalText = document.querySelector("#summary-total");
const clearCartBtn = document.querySelector("#clear-cart-btn");


// ---------- Small helpers ----------

// The price the user pays: the sale price if on sale, otherwise the normal price
function getItemPrice(item) {
if (item.discountedPrice < item.price) {
    return item.discountedPrice;
} else {
    return item.price;
}
}

// Update "Cart (3)" in the nav
function updateCartLink() {
const cartLink = document.querySelector(".cart-link");
cartLink.textContent = `Cart (${getCartCount()})`;
}


// ---------- HTML for ONE cart item ----------
function createCartItemHTML(item) {
  // Prices
let prices = "";

if (item.discountedPrice < item.price) {
    prices = `
    <span class="price-new">${formatPrice(item.discountedPrice)}</span>
    <del class="price-old">${formatPrice(item.price)}</del>
    `;
} else {
    prices = `<span class="price-new price-normal">${formatPrice(item.price)}</span>`;
}

  // The − button is disabled when the quantity is 1
let disabled = "";
if (item.quantity === 1) {
    disabled = "disabled";
}

return `
    <li class="cart-item">
        <img class="cart-item-image" src="${item.image}" alt="">

        <div class="cart-item-info">
            <h3 class="cart-item-name">${item.title}</h3>
            <p class="price-row cart-item-price">${prices}</p>
        </div>

        <div class="cart-item-actions">
            <div class="qty-selector">
                <button class="qty-btn qty-decrease" data-id="${item.id}" aria-label="Decrease quantity of ${item.title}" ${disabled}>−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn qty-increase" data-id="${item.id}" aria-label="Increase quantity of ${item.title}">+</button>
            </div>
            <button class="remove-btn" data-id="${item.id}">Remove item</button>
        </div>
    </li>
`;
}


// ---------- Show the whole cart ----------
function renderCart() {
const cart = getCart();

updateCartLink();

  // Empty cart: hide the cart, show the empty message
if (cart.length === 0) {
    cartContent.hidden = true;
    cartEmpty.hidden = false;
    return;
}

cartContent.hidden = false;
cartEmpty.hidden = true;

  // Create the items and add up the total
let itemsHTML = "";
let total = 0;

for (const item of cart) {
    itemsHTML = itemsHTML + createCartItemHTML(item);
    total = total + getItemPrice(item) * item.quantity;
}

cartList.innerHTML = itemsHTML;
itemsTitle.textContent = `Items (${getCartCount()})`;
subtotalText.textContent = formatPrice(total);
totalText.textContent = formatPrice(total);

setupItemButtons();
}


// ---------- The buttons on each item ----------
function setupItemButtons() {
  // + buttons
const increaseButtons = document.querySelectorAll(".qty-increase");

for (const button of increaseButtons) {
    button.addEventListener("click", function () {
    changeQuantity(button.dataset.id, 1);
    });
}

  // − buttons
const decreaseButtons = document.querySelectorAll(".qty-decrease");

for (const button of decreaseButtons) {
    button.addEventListener("click", function () {
    changeQuantity(button.dataset.id, -1);
    });
}

  // Remove buttons
const removeButtons = document.querySelectorAll(".remove-btn");

for (const button of removeButtons) {
    button.addEventListener("click", function () {
        removeItem(button.dataset.id);
    });
}
}


// ---------- Changing the cart ----------

// Add 1 or remove 1 (change is 1 or -1)
function changeQuantity(id, change) {
const cart = getCart();

for (const item of cart) {
    if (item.id === id) {
    item.quantity = item.quantity + change;
    }
}

saveCart(cart);
renderCart();
}

// Remove one product completely
function removeItem(id) {
const cart = getCart();
const newCart = [];

  // Keep every item except the one with this id
for (const item of cart) {
    if (item.id !== id) {
    newCart.push(item);
    }
}

saveCart(newCart);
renderCart();
}

// Remove everything
clearCartBtn.addEventListener("click", function () {
saveCart([]);
renderCart();
});


// ---------- 8. Start ----------
renderCart();