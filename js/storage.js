// ==========================================
// STORAGE – reading and writing localStorage
// ==========================================

// Get the saved login token (or null if there is none)
export function getToken() {
    return localStorage.getItem("token");
}

// Check if the user is logged in (true or false)
export function isLoggedIn() {
    const token = getToken();

    if (token) {
        return true;
    } else {
        return false;
    }
}

// Get the cart as a list (or an empty list if there is no cart)
export function getCart() {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
        return JSON.parse(savedCart);
    } else {
        return [];
    }
}

// Log out: erase the token and the user
export function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

// Save the cart in localStorage
export function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Count all items in the cart
export function getCartCount() {
    const cart = getCart();
    let count = 0;

    for (const item of cart) {
    count = count + item.quantity;
    }

    return count;
}

// Add a product to the cart (or add 1 more if it's already there)
export function addToCart(product) {
const cart = getCart();

  // Is this product already in the cart?
const existingItem = cart.find(function (item) {
return item.id === product.id;
    });

if (existingItem) {
    existingItem.quantity = existingItem.quantity + 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            image: product.image.url,
            price: product.price,
            discountedPrice: product.discountedPrice,
            quantity: 1,
            });
}

    saveCart(cart);
}

// Save the login: the token, and the user's name and email
export function saveLogin(token, user) {
localStorage.setItem("token", token);
localStorage.setItem("user", JSON.stringify(user));
}

// Get the saved user (or null)
export function getUser() {
const savedUser = localStorage.getItem("user");

if (savedUser) {
    return JSON.parse(savedUser);
} else {
    return null;
}
}