const products = [
  {
    id: 1,
    name: "Smart Watch",
    price: 30,
    image: "images/watch.jpg",
    desc: "A sleek smartwatch with heart rate monitor, step tracker, and long battery life."
  },
  {
    id: 2,
    name: "Wireless Earbuds",
    price: 15,
    image: "images/earbuds.jpg",
    desc: "Noise-cancelling Bluetooth earbuds with high-quality sound."
  },
  {
    id: 3,
    name: "Mini Drone",
    price: 60,
    image: "images/drone.jpg",
    desc: "Lightweight drone with 4K camera and 20-minute flight time."
  },
  {
    id: 4,
    name: "LED Ring Light",
    price: 25,
    image: "images/ringlight.jpg",
    desc: "Perfect for creators, adjustable brightness and warm/cool tones."
  }
];

const grid = document.getElementById("shop-grid");
const modal = document.getElementById("product-modal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");
const closeBtn = document.querySelector(".close");
const addBtn = document.getElementById("add-cart-btn");

let currentProduct = null;

// Render products
products.forEach((p, index) => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${p.image}" alt="${p.name}" style="width:100%; border-radius:10px;">
    <h3>${p.name}</h3>
    <p>$${p.price}</p>
    <button class="view-btn" data-index="${index}">View Details</button>
  `;
  grid.appendChild(div);
});

// View details modal
document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const index = e.target.dataset.index;
    currentProduct = products[index];
    modalImg.src = currentProduct.image;
    modalName.textContent = currentProduct.name;
    modalDesc.textContent = currentProduct.desc;
    modalPrice.textContent = "$" + currentProduct.price;
    modal.style.display = "block";
  });
});

// Add to Cart
addBtn.addEventListener("click", () => {
  if (currentProduct) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(currentProduct);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${currentProduct.name} added to cart!`);
    modal.style.display = "none";
  }
});

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };



// Add product to cart
function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if product already exists
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }

  // Save updated cart
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${name} added to cart!`);
}