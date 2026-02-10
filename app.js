// =========================
// UrbanCart — FULL app.js
// Clothes + iPhones + Apple Watches (all in "phones" category to match your current UI)
// =========================

// ====== DATA ======
const bannersData = window.BANNERS || [];
const products = window.PRODUCTS || [];
const categories = window.CATEGORIES || [];
const categoryMap = new Map(categories.map((c) => [c.slug, c]));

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

// ====== STATE ======
let state = {
  filter: "all",
  search: "",
  sort: "featured",
  slideIndex: 0,
  cart: loadCart() // { [id]: qty }
};

// ====== DOM ======
const yearEl = document.getElementById("year");
const slidesEl = document.getElementById("slides");
const dotsEl = document.getElementById("dots");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
const categoryBannersEl = document.getElementById("categoryBanners");

const gridEl = document.getElementById("grid");
const sectionTitleEl = document.getElementById("sectionTitle");

const chipsEl = document.getElementById("chips");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearch");
const sortSelect = document.getElementById("sortSelect");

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

// ====== INIT ======
if (yearEl) yearEl.textContent = new Date().getFullYear();

renderCategories();
if (bannersData.length > 0) {
  renderSlider();
}
bindSearchAndSort();
renderProducts();
renderCartBadge();

// Auto slide
let auto = null;
if (bannersData.length > 1) {
  auto = setInterval(() => goToSlide(state.slideIndex + 1), 4500);
}

// Pause on hover
const sliderEl = document.getElementById("slider");
if (sliderEl) {
  sliderEl.addEventListener("mouseenter", () => {
    if (auto) clearInterval(auto);
  });
  sliderEl.addEventListener("mouseleave", () => {
    if (bannersData.length > 1) {
      auto = setInterval(() => goToSlide(state.slideIndex + 1), 4500);
    }
  });
}

// ====== SLIDER ======
function renderSlider() {
  if (!slidesEl || !dotsEl) return;

  slidesEl.innerHTML = "";
  dotsEl.innerHTML = "";

  bannersData.forEach((b, idx) => {
    const slide = document.createElement("div");
    slide.className = "slide";

    if (b.image_url) {
      slide.style.backgroundImage = `url('${b.image_url}')`;
      slide.style.backgroundSize = "cover";
      slide.style.backgroundPosition = "center";
    } else {
      slide.style.backgroundImage = b.bg || "linear-gradient(135deg, rgba(124,92,255,.35), rgba(0,0,0,.0))";
    }

    slide.innerHTML = `
      <div class="slide-content">
        <div class="slide-kicker">✨ ${escapeHtml(b.kicker)}</div>
        <div class="slide-title">${escapeHtml(b.title)}</div>
        <p class="slide-desc">${escapeHtml(b.desc)}</p>
        <div class="slide-actions">
          <button class="btn primary" data-cat="${b.category}">${escapeHtml(b.ctaText)}</button>
          <button class="btn" data-cat="all">Browse Featured</button>
        </div>
      </div>
    `;

    slidesEl.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "dot" + (idx === state.slideIndex ? " active" : "");
    dot.addEventListener("click", () => goToSlide(idx));
    dotsEl.appendChild(dot);
  });

  slidesEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cat]");
    if (!btn) return;
    setFilter(btn.dataset.cat);
    window.scrollTo({ top: 330, behavior: "smooth" });
  });

  if (prevSlideBtn) prevSlideBtn.addEventListener("click", () => goToSlide(state.slideIndex - 1));
  if (nextSlideBtn) nextSlideBtn.addEventListener("click", () => goToSlide(state.slideIndex + 1));

  updateSlide();
}

function goToSlide(n) {
  const max = bannersData.length;
  if (max === 0) return;
  state.slideIndex = (n % max + max) % max; // wrap
  updateSlide();
}

function updateSlide() {
  if (!slidesEl || !dotsEl) return;
  slidesEl.style.transform = `translateX(-${state.slideIndex * 100}%)`;
  [...dotsEl.children].forEach((d, i) => d.classList.toggle("active", i === state.slideIndex));
}

// ====== FILTER / SORT / SEARCH ======
function renderCategories() {
  if (categoryBannersEl) {
    categoryBannersEl.innerHTML = "";
    if (categories.length > 0) {
      const allBtn = document.createElement("button");
      allBtn.className = "cat-banner";
      allBtn.dataset.cat = "all";
      allBtn.innerHTML = `
        <div class="cat-title">Shop All</div>
        <div class="cat-sub">Everything in one place</div>
      `;
      categoryBannersEl.appendChild(allBtn);
    }

    categories.forEach((c) => {
      const btn = document.createElement("button");
      btn.className = "cat-banner";
      btn.dataset.cat = c.slug;
      btn.innerHTML = `
        <div class="cat-title">${escapeHtml(c.name)}</div>
        <div class="cat-sub">Browse ${escapeHtml(c.name)}</div>
      `;
      categoryBannersEl.appendChild(btn);
    });

    categoryBannersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-banner");
      if (!btn) return;
      setFilter(btn.dataset.cat || "all");
    });
  }

  if (chipsEl) {
    chipsEl.innerHTML = "";
    if (categories.length > 0) {
      const allChip = document.createElement("button");
      allChip.className = "chip active";
      allChip.dataset.cat = "all";
      allChip.textContent = "All";
      chipsEl.appendChild(allChip);
    }

    categories.forEach((c) => {
      const chip = document.createElement("button");
      chip.className = "chip";
      chip.dataset.cat = c.slug;
      chip.textContent = c.name;
      chipsEl.appendChild(chip);
    });

    chipsEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      setFilter(chip.dataset.cat || "all");
    });
  }
}

function bindSearchAndSort() {
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value.trim();
      renderProducts();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      if (searchInput) searchInput.value = "";
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });
  }
}

function setFilter(cat) {
  state.filter = cat;

  // update chip UI
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));

  // title
  if (sectionTitleEl) {
    if (cat === "all") {
      sectionTitleEl.textContent = "Featured Products";
    } else {
      const c = categoryMap.get(cat);
      sectionTitleEl.textContent = c ? c.name : "Products";
    }
  }

  renderProducts();
}

function getVisibleProducts() {
  let list = [...products];

  // filter
  if (state.filter !== "all") {
    list = list.filter((p) => p.category === state.filter);
  }

  // search
  if (state.search) {
    const q = state.search.toLowerCase();
    list = list.filter((p) =>
      (p.name + " " + p.brand + " " + (p.desc || "")).toLowerCase().includes(q)
    );
  }

  // sort
  if (state.sort === "featured") {
    list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  } else if (state.sort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderProducts() {
  if (!gridEl) return;

  const list = getVisibleProducts();
  gridEl.innerHTML = "";

  if (list.length === 0) {
    gridEl.innerHTML = `<div class="empty">No products found. Try another search.</div>`;
    return;
  }

  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-add]")) return;
      window.location.href = `product.php?id=${encodeURIComponent(p.id)}`;
    });
    card.innerHTML = `
      <div class="card-media" style="position:relative;">
      </div>
      <div class="card-body">
        <div>
          <div class="card-title">${escapeHtml(p.name)}</div>
          <div class="card-meta">${escapeHtml(p.brand)} • ${escapeHtml(p.desc || "")}</div>
        </div>
        <div class="card-row">
          <div class="price">${money(p.price)}</div>
          <button class="smallbtn" data-add="${p.id}">Add</button>
        </div>
      </div>
    `;

    const media = card.querySelector(".card-media");
    if (media) {
      const img = p.image_1 ? resolveImage(p.image_1) : buildDemoCardImage(p);
      media.style.backgroundImage = `url('${img}')`;
      media.style.backgroundSize = "cover";
      media.style.backgroundPosition = "center";
    }

    card.querySelector("[data-add]").addEventListener("click", () => addToCart(p.id));
    gridEl.appendChild(card);
  });
}

function buildDemoCardImage(p) {
  const bg = p && p.category === "clothes" ? "#f3b6c6" : "#111111";
  const fg = p && p.category === "clothes" ? "#111111" : "#ffffff";
  return svgDataUrl(p?.name || "Product", bg, fg);
}

function svgDataUrl(text, bg, fg) {
  const safeText = String(text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}" />
      <stop offset="100%" stop-color="#ffffff" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)" />
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="36" fill="${fg}" text-anchor="middle">${safeText}</text>
</svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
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

// ====== CART ======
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
    cartItemsEl.innerHTML = `<p style="color:rgba(232,236,243,.75);">Your cart is empty.</p>`;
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
  try {
    window.localStorage.setItem("urbancart_cart", JSON.stringify(state.cart));
  } catch {
    storageAvailable = false;
  }
}

function loadCart() {
  if (!storageAvailable) return {};
  try {
    return JSON.parse(window.localStorage.getItem("urbancart_cart")) || {};
  } catch {
    storageAvailable = false;
    return {};
  }
}

// ====== HELPERS ======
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
