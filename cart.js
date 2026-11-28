// === Cart page ===
const cartContainer = document.getElementById("cart-items");
const totalEl = document.getElementById("cart-total");
const cartSummary = document.querySelector(".cart-summary");

function renderCart() {
  const { items, total } = getCartDetails();
  cartContainer.innerHTML = "";

  if (items.length === 0) {
    cartContainer.innerHTML =
      '<p class="empty-cart">Your cart is empty. <a href="shop.html">Browse products</a></p>';
    cartSummary.style.display = "none";
    return;
  }
  cartSummary.style.display = "block";

  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="" class="cart-img">
      <div class="cart-info">
        <h4></h4>
        <p>Price: ${formatKES(item.price)}</p>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
        </div>
        <p>Subtotal: <strong>${formatKES(item.subtotal)}</strong></p>
        <button type="button" class="remove-btn" data-action="remove">Remove</button>
      </div>
    `;
    row.querySelector("h4").textContent = item.name;
    row.querySelector("img").alt = item.name;
    row.addEventListener("click", (e) => {
      const action = e.target.dataset.action;
      if (action === "inc") setQuantity(item.id, item.quantity + 1);
      else if (action === "dec") setQuantity(item.id, item.quantity - 1);
      else if (action === "remove") setQuantity(item.id, 0);
      else return;
      renderCart();
    });
    cartContainer.appendChild(row);
  });

  totalEl.textContent = formatKES(total);
}

window.addEventListener("storage", (e) => { if (e.key === CART_KEY) renderCart(); });
renderCart();
