// ==========================================
// UI – used on several pages
// ==========================================

const root = document.body.dataset.root;

// Turn a number into a price: 2079.99 → "2 079.99 kr"
export function formatPrice(number) {
    const text = number.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return text.replaceAll(",", " ") + " kr";
}

// Create the 5 stars for a rating, e.g. 4.5 → ★ ★ ★ ★ ½
export function createStars(rating) {
    if (rating === 0) {
        return `<p class="no-reviews">No reviews yet</p>`;
    }

  // Round to the nearest half: 4.6 → 4.5, 4.2 → 4
  const rounded = Math.round(rating * 2) / 2;

    let stars = "";

for (let i = 1; i <= 5; i++) {
    if (rounded >= i) {
        stars = stars + `<img src="${root}images/icons/star-full.svg" alt="">`;
    } else if (rounded === i - 0.5) {
        stars = stars + `<img src="${root}images/icons/star-half.svg" alt="">`;
    } else {
        stars = stars + `<img src="${root}images/icons/star-empty.svg" alt="">`;
    }
}

return `
    <div class="card-rating" role="img" aria-label="Rated ${rounded} out of 5">
    ${stars}
    </div>
`;
}

// Toast message for 2.5 seconds.
// If a button is given, the toast appears right under that button.
export function showToast(message, button) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;

    if (button) {
    // Measure where the button is on the screen
    const rect = button.getBoundingClientRect();

    toast.classList.add("toast-anchored");
    toast.style.top = rect.bottom + 8 + "px";                
    toast.style.left = rect.left + rect.width / 2 + "px";    
    }

document.body.appendChild(toast);

setTimeout(function () {
    toast.remove();
}, 2500);
}

// The price the user pays: the sale price if on sale, otherwise the normal price
export function getItemPrice(item) {
if (item.discountedPrice < item.price) {
    return item.discountedPrice;
} else {
    return item.price;
}
}