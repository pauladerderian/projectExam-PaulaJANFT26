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