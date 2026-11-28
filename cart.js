// === Retrieve Cart from Local Storage ===
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-items");
const totalEl = document.getElementById("cart-total");
const cartSummary = document.querySelector(".cart-summary");
const checkoutBtn = document.getElementById("checkout-btn");

// === Render Cart Items ===
function renderCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  // Handle empty cart
  if (!cart || cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    if (cartSummary) cartSummary.style.display = "none";
    return;
  } else {
    if (cartSummary) cartSummary.style.display = "block";
  }

  // Loop through items
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-img">
      <div class="cart-info">
        <h4>${item.name}</h4>
        <p>Price: KES ${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <p>Subtotal: KES ${(itemTotal).toFixed(2)}</p>
        <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      </div>
    `;
    cartContainer.appendChild(div);
  });

  // Update total
  totalEl.textContent = total.toFixed(2);
}

// === Remove Item from Cart ===
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// === Proceed to Checkout ===
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Optionally redirect to thank you or checkout page
    alert("Proceeding to checkout...");
    window.location.href = "thankyou.html";
  });
}

// === Initial Render ===
renderCart();
