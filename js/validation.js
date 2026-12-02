// ==========================================
// VALIDATION – checking form fields
// ==========================================


// ---------- The rules ----------

// Name: only letters, numbers and _ (no spaces)
export function isValidName(name) {
const pattern = /^[A-Za-z0-9_]+$/;
return pattern.test(name);
}

// Email: must end with @stud.noroff.no and have something before it
export function isValidEmail(email) {
return email.endsWith("@stud.noroff.no") && email.length > "@stud.noroff.no".length;
}

// Password: at least 8 characters
export function isValidPassword(password) {
return password.length >= 8;
}


// ---------- Showing the result on the field ----------

// Red border + error message under the field
export function showFieldError(input, message) {
const field = input.closest(".form-field");
const hint = field.querySelector(".field-hint");

  // Remember the original hint text, so we can put it back later
if (!hint.dataset.original) {
    hint.dataset.original = hint.textContent;
}

field.classList.add("is-invalid");
field.classList.remove("is-valid");
input.setAttribute("aria-invalid", "true");
hint.textContent = message;
}

// Teal border, original hint text back
export function showFieldValid(input) {
const field = input.closest(".form-field");
const hint = field.querySelector(".field-hint");

field.classList.remove("is-invalid");
field.classList.add("is-valid");
input.removeAttribute("aria-invalid");

if (hint.dataset.original) {
    hint.textContent = hint.dataset.original;
}
}