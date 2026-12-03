// ==========================================
// CHECKOUT PAGE
// ==========================================

import { isLoggedIn, getCart, saveCart } from "./storage.js";
import { formatPrice, getItemPrice } from "./ui.js";
import { showFieldError, showFieldValid } from "./validation.js";


// ---------- Who can be here? ----------
const cart = getCart();

if (!isLoggedIn()) {
    window.location.href = "../account/login.html?from=cart";
} else if (cart.length === 0) {
    window.location.href = "../cart/index.html";
}


// ---------- Find the parts of the page ----------
const form = document.querySelector("#checkout-form");
const summaryItems = document.querySelector("#summary-items");
const totalText = document.querySelector("#checkout-total");

const fullNameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const addressInput = document.querySelector("#address");
const postalCodeInput = document.querySelector("#postal-code");
const cityInput = document.querySelector("#city");
const countryInput = document.querySelector("#country");
const paymentGroup = document.querySelector(".payment");


// ---------- Show the order summary ----------
function renderSummary() {
    let itemsHTML = "";
    let total = 0;

    for (const item of cart) {
        const price = getItemPrice(item);

        itemsHTML = itemsHTML + `
        <li class="summary-item">
            <img src="${item.image}" alt="">
            <div>
                <p class="summary-item-name">${item.title}</p>
                <p>${item.quantity} × ${formatPrice(price)}</p>
            </div>
        </li>
        `;

    total = total + price * item.quantity;
    }

    summaryItems.innerHTML = itemsHTML;
    totalText.textContent = formatPrice(total);
}


// ---------- Checking the fields ----------

// Check one field: if the rule is OK, show it as valid, otherwise show the error.
// Returns true or false.
function checkField(input, isOk, errorMessage) {
    if (isOk) {
        showFieldValid(input);
        return true;
    } else {
        showFieldError(input, errorMessage);
        return false;
    }
}

function validateForm() {
    let formIsValid = true;

  // Read what the user typed 
    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const postalCode = postalCodeInput.value.trim();
    const city = cityInput.value.trim();
    const country = countryInput.value.trim();

  // Each check: the field, the rule, the error message
    if (!checkField(fullNameInput, fullName !== "", "Please enter your full name")) {
    formIsValid = false;
    }

    if (!checkField(emailInput, email.includes("@") && email.includes("."), "Please enter a valid e-mail")) {
    formIsValid = false;
    }

    if (!checkField(phoneInput, phone.length >= 8, "Please enter a valid phone number")) {
    formIsValid = false;
    }

    if (!checkField(addressInput, address !== "", "Please enter your address")) {
    formIsValid = false;
    }

    if (!checkField(postalCodeInput, postalCode.length === 4 && !isNaN(postalCode), "Postal code must be 4 numbers")) {
    formIsValid = false;
    }

    if (!checkField(cityInput, city !== "", "Please enter your city")) {
    formIsValid = false;
    }

    if (!checkField(countryInput, country !== "", "Please enter your country")) {
    formIsValid = false;
    }

  // Payment: is one of the radio buttons chosen?
    const chosenPayment = document.querySelector('input[name="payment"]:checked');

    if (chosenPayment) {
        paymentGroup.classList.remove("is-invalid");
    } else {
        paymentGroup.classList.add("is-invalid");
        formIsValid = false;
    }

    return formIsValid;
}


// ---------- Complete purchase ----------
form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateForm()) {
    return;   // something is wrong, so stop here
}

  // Everything is OK: empty the cart and go to the success page
    saveCart([]);
    window.location.href = "../success/index.html";
});


// ---------- Start ----------
renderSummary();