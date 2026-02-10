<?php
require_once __DIR__ . '/../db.php';

$errors = [];
$success = null;

function product_image_src(?string $url): string {
    if ($url === null || $url === '') {
        return '';
    }
    if (str_starts_with($url, 'http://') || str_starts_with($url, 'https://') || str_starts_with($url, '/')) {
        return $url;
    }
    if (str_starts_with($url, 'uploads/')) {
        return '../' . $url;
    }
    return $url;
}

function generate_product_id(): string {
    return 'p' . date('ymdHis') . bin2hex(random_bytes(2));
}

function handle_upload(string $field): ?string {
    if (!isset($_FILES[$field]) || $_FILES[$field]['error'] === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if ($_FILES[$field]['error'] !== UPLOAD_ERR_OK) {
        throw new RuntimeException('Image upload failed.');
    }

    $allowed = ['image/jpeg' => '.jpg', 'image/png' => '.png', 'image/webp' => '.webp'];
    $type = mime_content_type($_FILES[$field]['tmp_name']);
    if (!isset($allowed[$type])) {
        throw new RuntimeException('Only JPG, PNG, or WEBP images are allowed.');
    }

    $ext = $allowed[$type];
    $name = 'product_' . date('Ymd_His') . '_' . bin2hex(random_bytes(4)) . $ext;
    $destDir = __DIR__ . '/../uploads';
    if (!is_dir($destDir)) {
        mkdir($destDir, 0777, true);
    }
    $destPath = $destDir . '/' . $name;
    if (!move_uploaded_file($_FILES[$field]['tmp_name'], $destPath)) {
        throw new RuntimeException('Failed to save uploaded image.');
    }
    return 'uploads/' . $name;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = trim($_POST['id'] ?? '');
    $name = trim($_POST['name'] ?? '');
    $brand = trim($_POST['brand'] ?? '');
    $price = (int)($_POST['price'] ?? 0);
    $description = trim($_POST['description'] ?? '');
    $emoji = trim($_POST['emoji'] ?? '');
    $featured = isset($_POST['featured']) ? 1 : 0;
    $categoryId = (int)($_POST['category'] ?? 0);
    $storage = trim($_POST['storage'] ?? '');
    $condition = trim($_POST['condition'] ?? '');
    $size = trim($_POST['size'] ?? '');
    $color = trim($_POST['color'] ?? '');
    $warranty = trim($_POST['warranty'] ?? '');
    $network = trim($_POST['network'] ?? '');

    if ($name === '' || $brand === '' || $price <= 0 || $categoryId === 0) {
        $errors[] = 'Name, brand, price, and category are required.';
    }

    if ($id === '') {
        $id = generate_product_id();
    }

    $image1 = null;
    $image2 = null;
    $image3 = null;

    try {
        $image1 = handle_upload('image_1');
        $image2 = handle_upload('image_2');
        $image3 = handle_upload('image_3');
    } catch (Throwable $e) {
        $errors[] = $e->getMessage();
    }

    if (!$errors) {
        $pdo = db();
        $stmt = $pdo->prepare('INSERT INTO products (id, category_id, name, brand, price, emoji, description, featured, image_1, image_2, image_3, storage, `condition`, size, color, warranty, network) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        try {
            $stmt->execute([
                $id,
                $categoryId,
                $name,
                $brand,
                $price,
                $emoji !== '' ? $emoji : null,
                $description !== '' ? $description : null,
                $featured,
                $image1,
                $image2,
                $image3,
                $storage !== '' ? $storage : null,
                $condition !== '' ? $condition : null,
                $size !== '' ? $size : null,
                $color !== '' ? $color : null,
                $warranty !== '' ? $warranty : null,
                $network !== '' ? $network : null,
            ]);
            $success = 'Product created.';
        } catch (Throwable $e) {
            $errors[] = 'Failed to create product. ID must be unique.';
        }
    }
}

$pdo = db();
$categories = $pdo->query('SELECT id, name, slug FROM categories ORDER BY name ASC')->fetchAll();
$products = $pdo->query(
    'SELECT p.id, p.name, p.brand, p.price, p.featured, p.image_1, c.name AS category_name
     FROM products p
     JOIN categories c ON c.id = p.category_id
     ORDER BY p.id DESC'
)->fetchAll();
$hasCategories = count($categories) > 0;
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LeeShop Admin | Products</title>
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
      <a class="nav-link" href="overview.php">Overview</a>
      <a class="nav-link active" href="products.php">Products</a>
      <a class="nav-link" href="categories.php">Categories</a>
      <a class="nav-link" href="banners.php">Banners</a>
      <a class="nav-link" href="orders.php">Orders</a>
      <a class="nav-link" href="settings.php">Settings</a>
    </nav>
  </header>

  <main class="container">
    <section class="panel">
      <h1>Products</h1>

      <?php if ($success): ?>
        <div class="alert success"><?= htmlspecialchars($success) ?></div>
      <?php endif; ?>
      <?php if ($errors): ?>
        <div class="alert error">
          <?php foreach ($errors as $err): ?>
            <div><?= htmlspecialchars($err) ?></div>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>
      <?php if (!$hasCategories): ?>
        <div class="alert error">Create at least one category before adding products.</div>
      <?php endif; ?>

      <form class="form" method="post" enctype="multipart/form-data">
        <div class="form-grid">
          <div>
            <label>Product ID (optional)</label>
            <input class="input" name="id" placeholder="Leave blank to auto-generate" />
          </div>
          <div>
            <label>Name</label>
            <input class="input" name="name" required />
          </div>
          <div>
            <label>Brand</label>
            <input class="input" name="brand" required />
          </div>
          <div>
            <label>Price</label>
            <input class="input" type="number" name="price" min="1" required />
          </div>
          <div>
            <label>Category</label>
            <select class="input" name="category" required <?= $hasCategories ? '' : 'disabled' ?>>
              <?php foreach ($categories as $cat): ?>
                <option value="<?= htmlspecialchars((string)$cat['id']) ?>">
                  <?= htmlspecialchars($cat['name']) ?> (<?= htmlspecialchars($cat['slug']) ?>)
                </option>
              <?php endforeach; ?>
            </select>
          </div>
          <div>
            <label>Description</label>
            <input class="input" name="description" />
          </div>
          <div>
            <label>Emoji (optional)</label>
            <input class="input" name="emoji" />
          </div>
          <div>
            <label>Storage</label>
            <input class="input" name="storage" />
          </div>
          <div>
            <label>Condition</label>
            <input class="input" name="condition" />
          </div>
          <div>
            <label>Size</label>
            <input class="input" name="size" />
          </div>
          <div>
            <label>Color</label>
            <input class="input" name="color" />
          </div>
          <div>
            <label>Warranty</label>
            <input class="input" name="warranty" />
          </div>
          <div>
            <label>Network</label>
            <input class="input" name="network" />
          </div>
          <div>
            <label>Featured</label>
            <input type="checkbox" name="featured" />
          </div>
          <div>
            <label>Image 1 (optional)</label>
            <input class="input" type="file" name="image_1" accept="image/*" />
          </div>
          <div>
            <label>Image 2 (optional)</label>
            <input class="input" type="file" name="image_2" accept="image/*" />
          </div>
          <div>
            <label>Image 3 (optional)</label>
            <input class="input" type="file" name="image_3" accept="image/*" />
          </div>
        </div>
        <button class="btn primary" type="submit" <?= $hasCategories ? '' : 'disabled' ?>>Create Product</button>
      </form>
    </section>

    <section class="panel">
      <h2>Existing Products</h2>
      <div class="table">
        <div class="table-row table-head">
          <div>ID</div>
          <div>Name</div>
          <div>Category</div>
          <div>Image</div>
        </div>
        <?php foreach ($products as $p): ?>
          <div class="table-row">
            <div><?= htmlspecialchars($p['id']) ?></div>
            <div>
              <div class="strong"><?= htmlspecialchars($p['name']) ?></div>
              <div class="muted"><?= htmlspecialchars($p['brand']) ?> • R <?= htmlspecialchars((string)$p['price']) ?></div>
            </div>
            <div><?= htmlspecialchars($p['category_name']) ?></div>
            <div>
              <?php if (!empty($p['image_1'])): ?>
                <img class="thumb" src="<?= htmlspecialchars(product_image_src($p['image_1'])) ?>" alt="" />
              <?php else: ?>
                <span class="muted">No image</span>
              <?php endif; ?>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
