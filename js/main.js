// ==========================================
// MAIN – runs on every page (header + footer)
// ==========================================

import { isLoggedIn, getCart, logout } from "./storage.js";

// "./" on the home page, "../" on pages inside folders
const root = document.body.dataset.root;


// ---------- HEADER ----------
function renderHeader() {
  // Count all items in the cart
  const cart = getCart();
  let cartCount = 0;

  for (const item of cart) {
    cartCount = cartCount + item.quantity;
  }

  // Cart text: "Cart" or "Cart (3)"
  let cartText = "Cart";

  if (isLoggedIn()) {
    cartText = `Cart (${cartCount})`;
  }

  // Account links: logged in or logged out
  let accountLinks = "";

  if (isLoggedIn()) {
    accountLinks = `
      <li><button id="logout-btn" class="nav-link">Log out</button></li>
    `;
  } else {
    accountLinks = `
      <li><a href="${root}account/register.html" class="nav-link">Register</a></li>
      <li><a href="${root}account/login.html" class="nav-link">Log in</a></li>
    `;
  }

  // Put the nav HTML inside the empty <header>
  const header = document.querySelector("#site-header");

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

  // Mobile menu: open and close when "Menu" is clicked
  const toggle = header.querySelector(".menu-toggle");
  const menu = header.querySelector(".nav-menu");

  toggle.addEventListener("click", function () {
    menu.classList.toggle("is-open");

    if (menu.classList.contains("is-open")) {
      toggle.textContent = "Close";
      toggle.setAttribute("aria-expanded", "true");
    } else {
      toggle.textContent = "Menu";
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // Log out button (it only exists when logged in)
  const logoutBtn = header.querySelector("#logout-btn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      logout();
      window.location.href = root + "index.html";
    });
  }
}


// ---------- FOOTER ----------
function renderFooter() {
  const footer = document.querySelector("#site-footer");

  footer.innerHTML = `
    <div class="footer-top">
      <a href="${root}index.html" class="logo">mello.</a>
    </div>
    <ul class="footer-links">
      <li><a href="#">Privacy Policy</a></li>
      <li><a href="#">Terms and Conditions</a></li>
    </ul>
    <p class="footer-copy">© 2026 Mello – Project Exam, Noroff</p>
  `;
}


// ---------- RUN ----------
renderHeader();
renderFooter();