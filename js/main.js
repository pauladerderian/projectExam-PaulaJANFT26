import { isLoggedIn, getCart, logout } from "./storage.js";

const root = document.body.dataset.root; // "./" or "../"

function renderHeader() {
const header = document.querySelector("#site-header");

  // Count all items in the cart (adding up the quantities)
const cartCount = getCart().reduce((total, item) => total + item.quantity, 0);

  // "Cart" when logged out, "Cart (2)" when logged in
const cartText = isLoggedIn() ? `Cart (${cartCount})` : "Cart";

  // Different links for logged in / logged out
const accountLinks = isLoggedIn()
    ? `<li><button id="logout-btn" class="nav-link">Log out</button></li>`
    : `<li><a href="${root}account/register.html" class="nav-link">Register</a></li>
      <li><a href="${root}account/login.html" class="nav-link">Log in</a></li>`;

  header.innerHTML = `
    <nav class="nav">
      <button class="menu-toggle" aria-expanded="false" aria-controls="nav-menu">
        Menu
      </button>

      <ul class="nav-menu" id="nav-menu">
        ${accountLinks}
      </ul>

      <a href="${root}index.html" class="logo">mello.</a>

      <a href="${root}cart/index.html" class="nav-link cart-link">${cartText}</a>
    </nav>
  `;

  // Mobile menu: open / close
const toggle = header.querySelector(".menu-toggle");
const menu = header.querySelector(".nav-menu");
    toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", isOpen);
        toggle.textContent = isOpen ? "Close" : "Menu";
});

  // Log out button (only exists when logged in)
    const logoutBtn = header.querySelector("#logout-btn");
    if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
    logout();
    window.location.href = `${root}index.html`;
    });
}
}

function renderFooter() {
    const footer = document.querySelector("#site-footer");
    footer.innerHTML = `
    <a href="${root}index.html" class="logo">mello.</a>
    <ul>
    <p class="footer-copy">© 2026 Mello – Project Exam, Noroff</p>
    `;
}

renderHeader();
renderFooter();