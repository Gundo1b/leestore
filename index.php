<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Leeshop | Clothes & Phones</title>

  <!-- CSS -->
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- ================= HEADER ================= -->
  <header class="topbar">
    <div class="brand">
      <span class="logo">🛍️</span>
      <div>
        <div class="brand-name">LeeShop</div>
        <div class="brand-tag">Clothes • iPhones • Apple Watches</div>
      </div>
    </div>

    <div class="search">
      <input id="searchInput" type="text" placeholder="Search phones, watches or clothes..." />
      <button id="clearSearch" class="btn ghost">✕</button>
    </div>

    <button id="cartBtn" class="btn cart">
      🛒 Cart <span id="cartCount" class="pill">0</span>
    </button>
  </header>

  <!-- ================= HERO / SLIDER ================= -->
  <section class="hero">
    <div class="slider" id="slider">
      <div class="slides" id="slides"></div>

      <button class="nav prev" id="prevSlide">‹</button>
      <button class="nav next" id="nextSlide">›</button>

      <div class="dots" id="dots"></div>
    </div>
    <div class="category-banners" id="categoryBanners"></div>
  </section>

  <!-- ================= MAIN CONTENT ================= -->
  <main class="container">

    <!-- Filters -->
    <section class="controls">
      <div class="chips" id="chips"></div>
      <div class="sort">
        <label for="sortSelect">Sort</label>
        <select id="sortSelect">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low ??? High</option>
          <option value="price-desc">Price: High ??? Low</option>
          <option value="name-asc">Name: A ??? Z</option>
        </select>
      </div>
    </section>

    <!-- Products -->
    <section>
      <h2 id="sectionTitle">Featured Products</h2>
      <div id="grid" class="grid"></div>
    </section>

  </main>

  <!-- ================= CART DRAWER ================= -->
  <aside class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer-header">
      <h3>Your Cart</h3>
      <button id="closeCart" class="btn ghost">✕</button>
    </div>

    <div id="cartItems" class="cart-items"></div>

    <div class="drawer-footer">
      <div class="totals">
        <div class="row">
          <span>Subtotal</span>
          <strong id="subtotal">R 0</strong>
        </div>
        <div class="row small">
          <span>Shipping</span>
          <span id="shipping">R 0</span>
        </div>
        <div class="row total">
          <span>Total</span>
          <strong id="total">R 0</strong>
        </div>
      </div>

      <button id="checkoutBtn" class="btn primary wide">Checkout</button>
      <p class="note">Demo store — no real payments.</p>
    </div>
  </aside>

  <!-- Background overlay -->
  <div id="backdrop" class="backdrop" hidden></div>

  <!-- ================= FOOTER ================= -->
  <footer class="footer">
    <div>© <span id="year"></span> LeeShop</div>
    <div class="footer-links">
      <a href="#">Returns</a>
      <a href="#">Shipping</a>
      <a href="#">Support</a>
    </div>
  </footer>

  <!-- ================= JS ================= -->
  <script src="data.php"></script>
  <script src="app.js"></script>

</body>
</html>
