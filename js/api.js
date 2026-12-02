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