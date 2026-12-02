// ==========================================
// REGISTER PAGE
// ==========================================

import { registerUser } from "./api.js";
import {
isValidName,
isValidEmail,
isValidPassword,
showFieldError,
showFieldValid,
} from "./validation.js";

const form = document.querySelector("#register-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#form-message");
const button = form.querySelector("button[type='submit']");


// Check all fields. Returns true if everything is OK.
function validateForm() {
let formIsValid = true;

  // Name
if (!isValidName(nameInput.value.trim())) {
    showFieldError(nameInput, "Use only letters, numbers and _ (no spaces)");
    formIsValid = false;
} else {
    showFieldValid(nameInput);
}

  // Email
if (!isValidEmail(emailInput.value.trim())) {
    showFieldError(emailInput, "Please use your stud.noroff.no email");
    formIsValid = false;
} else {
    showFieldValid(emailInput);
}

  // Password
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
  event.preventDefault();   // stop the page from reloading
message.textContent = "";

  // Check the fields
if (!validateForm()) {
    return;   // stop here if something is wrong
}

  // Loading state
button.disabled = true;
button.textContent = "Creating account…";

  // Send to the API
try {
    await registerUser({
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    password: passwordInput.value,
    });

// Success: go to the log in page
    window.location.href = "login.html?registered=true";
} catch (error) {
    // Error from the API: show it, and make the button work again
    message.textContent = error.message;
    button.disabled = false;
    button.textContent = "Register";
}
});
