<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lee | Product</title>
  <link rel="stylesheet" href="style.css" />
  <link rel="stylesheet" href="product.css" />
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <span class="logo">Shop</span>
      <div>
        <div class="brand-name">LeeShop</div>
        <div class="brand-tag">Clothes � iPhones � Apple Watches</div>
      </div>
    </div>

    <div class="product-actions">
      <a class="btn" href="index.php">Back to Shop</a>
      <button id="cartBtn" class="btn cart">
        Cart <span id="cartCount" class="pill">0</span>
      </button>
    </div>
  </header>

  <main class="container product-page">
    <section class="product-shell">
      <div class="gallery">
        <div class="main-image" id="mainImage"></div>
        <div class="thumbs" id="thumbs"></div>
      </div>

      <div class="details">
        <div class="kicker" id="prodCategory"></div>
        <h1 id="prodName"></h1>
        <div class="meta" id="prodMeta"></div>
        <div class="price" id="prodPrice"></div>
        <p class="desc" id="prodDesc"></p>

        <div class="cta-row">
          <button id="addToCart" class="btn primary">Add to Cart</button>
          <button class="btn">Buy Now</button>
        </div>

        <div class="specs" id="prodSpecs"></div>
      </div>
    </section>
  </main>

  <aside class="drawer" id="drawer" aria-hidden="true">
    <div class="drawer-header">
      <h3>Your Cart</h3>
      <button id="closeCart" class="btn ghost">?</button>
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
      <p class="note">Demo store � no real payments.</p>
    </div>
  </aside>

  <div id="backdrop" class="backdrop" hidden></div>

  <script src="data.php"></script>
  <script src="product.js"></script>
</body>
</html>
