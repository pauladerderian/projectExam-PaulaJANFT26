// ==========================================
// API – getting data from the Noroff API
// ==========================================

const API_BASE = "https://v2.api.noroff.dev";


// Get all products
export async function getProducts() {
    const response = await fetch(API_BASE + "/online-shop");

    if (!response.ok) {
    throw new Error("Could not load products");
    }

    const json = await response.json();
    return json.data;
}


// Get ONE product by its id
export async function getProduct(id) {
    const response = await fetch(API_BASE + "/online-shop/" + id);

    if (!response.ok) {
    throw new Error("Could not load the product");
    }

    const json = await response.json();
    return json.data;
}

// Create a new account
export async function registerUser(userData) {
const response = await fetch(API_BASE + "/auth/register", {
    method: "POST",
    headers: {
    "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
});

const json = await response.json();

if (!response.ok) {
    throw new Error(json.errors[0].message);
}

return json.data;
}


// Log in and get a token
export async function loginUser(credentials) {
const response = await fetch(API_BASE + "/auth/login", {
    method: "POST",
    headers: {
    "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
});

const json = await response.json();

if (!response.ok) {
    throw new Error(json.errors[0].message);
}

return json.data;
}