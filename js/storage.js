// Get the saved login token (or null if logged out)
export function getToken() {
    return localStorage.getItem("token");
}

// Is the user logged in?
export function isLoggedIn() {
    return Boolean(getToken());
}

// Get the cart (an empty list if there's nothing saved)
export function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Log out: remove the token and user
export function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}