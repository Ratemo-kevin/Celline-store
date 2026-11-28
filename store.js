// ==========================================================
// Celline China Products — shared catalog + cart helpers
// Loaded on every page so prices, names and the cart stay consistent.
// ==========================================================

const PRODUCTS = [
  { id: 1, name: "Smartwatch", price: 2500 },
  { id: 2, name: "Wireless Earbuds", price: 1800 },
  { id: 3, name: "LED Ring Light", price: 3000 },
  { id: 4, name: "Bluetooth Speaker", price: 2200 },
  { id: 5, name: "Power Bank", price: 1900 },
  { id: 6, name: "USB Flash Drive", price: 800 },
  { id: 7, name: "Laptop Stand", price: 2700 },
  { id: 8, name: "Wireless Mouse", price: 1200 },
  { id: 9, name: "Mechanical Keyboard", price: 4800 },
  { id: 10, name: "Portable Fan", price: 1500 },
  { id: 11, name: "Phone Holder", price: 1000 },
  { id: 12, name: "Desk Lamp", price: 2300 },
  { id: 13, name: "Mini Projector", price: 9500 },
  { id: 14, name: "Electric Kettle", price: 2800 },
  { id: 15, name: "Rice Cooker", price: 5500 },
  { id: 16, name: "Smart Bulb", price: 1200 },
  { id: 17, name: "Extension Cable", price: 900 },
  { id: 18, name: "Car Phone Charger", price: 1100 },
  { id: 19, name: "Tripod Stand", price: 2500 },
  { id: 20, name: "Electric Blender", price: 4800 },
  { id: 21, name: "Smart Scale", price: 2300 },
  { id: 22, name: "Wireless Charger", price: 1600 },
  { id: 23, name: "Smart Doorbell", price: 7500 },
  { id: 24, name: "CCTV Camera", price: 10500 },
].map((p) => ({ ...p, image: `images/products/product${p.id}.jpg` }));

const CART_KEY = "cart";

function formatKES(amount) {
  return "KES " + Number(amount).toLocaleString("en-KE");
}

function findProduct(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

// Returns the cart as [{ id, quantity }] with only valid catalog items.
// Older saved carts (mixed $/KES prices, no ids) are matched by name or dropped.
function getCart() {
  let raw;
  try {
    raw = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    raw = [];
  }
  if (!Array.isArray(raw)) raw = [];

  const cart = [];
  raw.forEach((item) => {
    const product =
      findProduct(item && item.id) || PRODUCTS.find((p) => item && p.name === item.name);
    const quantity = Math.max(1, parseInt(item && item.quantity, 10) || 1);
    if (!product) return;
    const existing = cart.find((c) => c.id === product.id);
    if (existing) existing.quantity += quantity;
    else cart.push({ id: product.id, quantity });
  });
  return cart;
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

// Cart joined with product details, plus the grand total.
function getCartDetails() {
  const items = getCart().map((c) => {
    const product = findProduct(c.id);
    return { ...product, quantity: c.quantity, subtotal: product.price * c.quantity };
  });
  const total = items.reduce((sum, i) => sum + i.subtotal, 0);
  return { items, total };
}

function addToCart(id) {
  const product = findProduct(id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((c) => c.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ id: product.id, quantity: 1 });
  saveCart(cart);
  showToast(`${product.name} added to your cart`);
}

function setQuantity(id, quantity) {
  let cart = getCart();
  if (quantity <= 0) cart = cart.filter((c) => c.id !== Number(id));
  else cart.forEach((c) => { if (c.id === Number(id)) c.quantity = quantity; });
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, c) => sum + c.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((el) => (el.textContent = count));
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Renders product cards into a grid element. `limit` is optional.
function renderProducts(grid, limit) {
  if (!grid) return;
  const list = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;
  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name;
    img.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = p.name;

    const price = document.createElement("p");
    price.textContent = formatKES(p.price);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(p.id));

    card.append(img, title, price, btn);
    grid.appendChild(card);
  });
}

// URL-encodes a form for Netlify Forms AJAX submission.
function submitNetlifyForm(form) {
  return fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(new FormData(form)).toString(),
  }).then((res) => {
    if (!res.ok) throw new Error("Submission failed (" + res.status + ")");
    return res;
  });
}

document.addEventListener("DOMContentLoaded", updateCartCount);
// Keep the count in sync if the cart changes in another tab.
window.addEventListener("storage", (e) => { if (e.key === CART_KEY) updateCartCount(); });
