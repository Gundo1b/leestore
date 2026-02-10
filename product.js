// Product page logic
const products = window.PRODUCTS || [];

// ====== STORAGE ======
let storageAvailable = false;
try {
  const test = window.localStorage;
  const key = "__lee_test__";
  test.setItem(key, "1");
  test.removeItem(key);
  storageAvailable = true;
} catch {
  storageAvailable = false;
}

const qs = new URLSearchParams(window.location.search);
const id = qs.get("id");
const product = products.find((p) => p.id === id) || products[0];

const mainImage = document.getElementById("mainImage");
const thumbs = document.getElementById("thumbs");
const prodName = document.getElementById("prodName");
const prodMeta = document.getElementById("prodMeta");
const prodPrice = document.getElementById("prodPrice");
const prodDesc = document.getElementById("prodDesc");
const prodCategory = document.getElementById("prodCategory");
const prodSpecs = document.getElementById("prodSpecs");
const addToCartBtn = document.getElementById("addToCart");

const cartBtn = document.getElementById("cartBtn");
const drawer = document.getElementById("drawer");
const closeCartBtn = document.getElementById("closeCart");
const backdrop = document.getElementById("backdrop");

const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const totalEl = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");

const demoImages = [];

renderProduct();
renderCartBadge();

if (cartBtn) cartBtn.addEventListener("click", openCart);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (backdrop) backdrop.addEventListener("click", closeCart);

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    const items = cartItemsArray();
    if (items.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    alert("Checkout demo ✅\n\nConnect this to your backend / payment gateway next.");
  });
}

if (addToCartBtn) {
  addToCartBtn.addEventListener("click", () => {
    if (!product) return;
    addToCart(product.id);
    openCart();
  });
}

function renderProduct() {
  if (!product) return;
  if (prodName) prodName.textContent = product.name;
  if (prodMeta) prodMeta.textContent = `${product.brand} • ${product.desc || ""}`;
  if (prodPrice) prodPrice.textContent = money(product.price);
  if (prodDesc) {
    prodDesc.textContent = product.desc || "";
  }
  if (prodCategory) {
    prodCategory.textContent = product.category || "";
  }

  if (prodSpecs) {
    const specs = [];
    if (product.storage) specs.push(`Storage: ${product.storage}`);
    if (product.condition) specs.push(`Condition: ${product.condition}`);
    if (product.size) specs.push(`Size: ${product.size}`);
    if (product.color) specs.push(`Color: ${product.color}`);
    if (product.warranty) specs.push(`Warranty: ${product.warranty}`);
    if (product.network) specs.push(`Network: ${product.network}`);
    prodSpecs.innerHTML = specs.length > 0 ? specs.map((s) => `<div class="spec">${escapeHtml(s)}</div>`).join("") : "";
  }

  renderGallery();
}

function renderGallery() {
  if (!mainImage || !thumbs) return;
  const images = getProductImages(product);
  thumbs.innerHTML = "";
  if (images.length === 0) {
    mainImage.style.backgroundImage = "";
    mainImage.textContent = "No image";
    return;
  }

  mainImage.textContent = "";
  mainImage.style.backgroundImage = `url('${images[0]}')`;

  images.forEach((src, idx) => {
    const t = document.createElement("div");
    t.className = "thumb" + (idx === 0 ? " active" : "");
    t.style.backgroundImage = `url('${src}')`;
    t.addEventListener("click", () => {
      mainImage.style.backgroundImage = `url('${src}')`;
      [...thumbs.children].forEach((el) => el.classList.remove("active"));
      t.classList.add("active");
    });
    thumbs.appendChild(t);
  });
}

function buildDemoImages(p) {
  return [];
}

function getProductImages(p) {
  if (!p) return [];
  return [p.image_1, p.image_2, p.image_3].filter(Boolean).map(resolveImage);
}

function resolveImage(url) {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("/")) {
    return url;
  }
  if (url.startsWith("uploads/")) {
    return url;
  }
  return url;
}

function svgDataUrl(text, bg, fg) {
  const safeText = String(text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900">
  <rect width="100%" height="100%" fill="${bg}" />
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="48" fill="${fg}" text-anchor="middle">${safeText}</text>
</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// ====== CART (same behavior as home) ======
let state = {
  cart: loadCart() // { [id]: qty }
};

function openCart() {
  if (!drawer || !backdrop) return;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
  renderCart();
}

function closeCart() {
  if (!drawer || !backdrop) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
}

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  saveCart();
  renderCartBadge();
  renderCart();
}

function removeFromCart(id) {
  delete state.cart[id];
  saveCart();
  renderCartBadge();
  renderCart();
}

function changeQty(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) return removeFromCart(id);
  state.cart[id] = next;
  saveCart();
  renderCartBadge();
  renderCart();
}

function cartItemsArray() {
  const map = new Map(products.map((p) => [p.id, p]));
  return Object.entries(state.cart)
    .map(([id, qty]) => ({ product: map.get(id), qty }))
    .filter((x) => x.product);
}

function renderCartBadge() {
  if (!cartCountEl) return;
  const count = Object.values(state.cart).reduce((a, b) => a + b, 0);
  cartCountEl.textContent = String(count);
}

function renderCart() {
  if (!cartItemsEl || !subtotalEl || !shippingEl || !totalEl) return;

  const items = cartItemsArray();

  if (items.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#666;">Your cart is empty.</p>`;
    subtotalEl.textContent = money(0);
    shippingEl.textContent = money(0);
    totalEl.textContent = money(0);
    return;
  }

  cartItemsEl.innerHTML = "";
  let subtotal = 0;

  items.forEach(({ product, qty }) => {
    subtotal += product.price * qty;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-emoji">${product.emoji || "🛍️"}</div>
      <div>
        <p class="cart-title">${escapeHtml(product.name)}</p>
        <p class="cart-sub">${escapeHtml(product.brand)} • ${money(product.price)} each</p>
        <div class="qty">
          <button aria-label="Decrease">−</button>
          <span>${qty}</span>
          <button aria-label="Increase">+</button>
          <button class="smallbtn danger" style="margin-left:auto;">Remove</button>
        </div>
      </div>
      <div style="font-weight:900; align-self:center;">${money(product.price * qty)}</div>
    `;

    const buttons = row.querySelectorAll(".qty button");
    const minusBtn = buttons[0];
    const plusBtn = buttons[1];
    const removeBtn = row.querySelector(".smallbtn.danger");

    minusBtn.addEventListener("click", () => changeQty(product.id, -1));
    plusBtn.addEventListener("click", () => changeQty(product.id, +1));
    removeBtn.addEventListener("click", () => removeFromCart(product.id));

    cartItemsEl.appendChild(row);
  });

  const shipping = subtotal >= 1000 ? 0 : 75;
  const total = subtotal + shipping;

  subtotalEl.textContent = money(subtotal);
  shippingEl.textContent = money(shipping);
  totalEl.textContent = money(total);
}

function saveCart() {
  if (!storageAvailable) return;
  window.localStorage.setItem("urbancart_cart", JSON.stringify(state.cart));
}

function loadCart() {
  if (!storageAvailable) return {};
  try {
    return JSON.parse(window.localStorage.getItem("urbancart_cart")) || {};
  } catch {
    return {};
  }
}

function money(n) {
  const val = Number(n || 0);
  return "R " + val.toLocaleString("en-ZA");
}

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
