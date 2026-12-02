// ==========================================
// LOG IN PAGE
// ==========================================

import { loginUser } from "./api.js";
import { saveLogin } from "./storage.js";
import {
isValidEmail,
isValidPassword,
showFieldError,
showFieldValid,
} from "./validation.js";

const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#form-message");
const button = form.querySelector("button[type='submit']");


// Messages when coming from another page
const params = new URLSearchParams(window.location.search);

// Coming from the register page
if (params.get("registered") === "true") {
    message.textContent = "Account created! You can log in now.";
    message.classList.add("is-success");
}

// Coming from the cart (when logged out)
if (params.get("from") === "cart") {
    message.textContent = "Please log in to view your cart.";
    message.classList.add("is-success");
}


// Check all fields. Returns true if everything is OK.
function validateForm() {
    let formIsValid = true;

    if (!isValidEmail(emailInput.value.trim())) {
        showFieldError(emailInput, "Please use your stud.noroff.no email");
        formIsValid = false;
} else {
        showFieldValid(emailInput);
}

    if (!isValidPassword(passwordInput.value)) {
        showFieldError(passwordInput, "Password must be at least 8 characters");
        formIsValid = false;
} else {
    showFieldValid(passwordInput);
}

return formIsValid;
}


// When the form is sent
form.addEventListener("submit", async function (event) {
event.preventDefault();
message.textContent = "";
message.classList.remove("is-success");

    if (!validateForm()) {
    return;
}

button.disabled = true;
button.textContent = "Logging in…";

try {
    const user = await loginUser({
    email: emailInput.value.trim(),
    password: passwordInput.value,
    });

    // Save the token and the user, then go to the home page
    saveLogin(user.accessToken, { name: user.name, email: user.email });
    window.location.href = "../index.html";
} catch (error) {
    message.textContent = error.message;
    button.disabled = false;
    button.textContent = "Log in";
}
});