<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LeeShop Admin | Overview</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <span class="logo">🛒</span>
      <div>
        <div class="brand-name">LeeShop Admin</div>
        <div class="brand-tag">Dashboard</div>
      </div>
    </div>
    <nav class="nav">
      <a class="nav-link active" href="overview.php">Overview</a>
      <a class="nav-link" href="products.php">Products</a>
      <a class="nav-link" href="categories.php">Categories</a>
      <a class="nav-link" href="banners.php">Banners</a>
      <a class="nav-link" href="orders.php">Orders</a>
      <a class="nav-link" href="settings.php">Settings</a>
    </nav>
  </header>

<?php
require_once __DIR__ . '/../db.php';
$pdo = db();
$counts = [
  'products' => (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn(),
  'categories' => (int)$pdo->query('SELECT COUNT(*) FROM categories')->fetchColumn(),
  'banners' => (int)$pdo->query('SELECT COUNT(*) FROM banners')->fetchColumn(),
];
?>
  <main class="container">
    <section class="panel">
      <h1>Overview</h1>
      <div class="cards">
        <a class="card link-card" href="products.php">
          <div class="card-title">Products</div>
          <div class="card-value"><?= $counts['products'] ?></div>
          <div class="card-note">Manage products</div>
        </a>
        <a class="card link-card" href="categories.php">
          <div class="card-title">Categories</div>
          <div class="card-value"><?= $counts['categories'] ?></div>
          <div class="card-note">Manage categories</div>
        </a>
        <a class="card link-card" href="banners.php">
          <div class="card-title">Banners</div>
          <div class="card-value"><?= $counts['banners'] ?></div>
          <div class="card-note">Manage banners</div>
        </a>
      </div>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
