// --- Product Data ---
const products = [];

for (let i = 1; i <= 24; i++) {
  products.push({
    name: `Product ${i}`,
    price: (10 + i * 2),
    image: `images/products/product${i}.jpg`
  });
}

const grid = document.getElementById("product-grid");
const cartIcon = document.getElementById("cart-icon");
const cart = document.getElementById("cart");
const closeCart = document.getElementById("close-cart");
const cartItemsDiv = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

let cartItems = [];

// --- Load Products into Grid ---
products.forEach((product, index) => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>Price: $${product.price.toFixed(2)}</p>
    <button class="btn add-to-cart" data-index="${index}">Add to Cart</button>
  `;
  grid.appendChild(div);
});

// --- Add to Cart Function ---
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const index = e.target.getAttribute("data-index");
    const product = products[index];
    addToCart(product);
  });
});

function addToCart(product) {
  const existing = cartItems.find(item => item.name === product.name);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ ...product, qty: 1 });
  }
  updateCart();
}

// --- Update Cart Display ---
function updateCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;

  cartItems.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
      <div style="display: flex; align-items: center;">
        <img src="${item.image}" alt="${item.name}">
        <span>${item.name} x${item.qty}</span>
      </div>
      <span>$${(item.price * item.qty).toFixed(2)}</span>
    `;
    cartItemsDiv.appendChild(itemDiv);
    total += item.price * item.qty;
  });

  cartCount.textContent = cartItems.reduce((sum, item) => sum + item.qty, 0);
  cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// --- Cart Toggle Logic ---
cartIcon.addEventListener("click", () => {
  cart.style.display = "block";
});

closeCart.addEventListener("click", () => {
  cart.style.display = "none";
});
