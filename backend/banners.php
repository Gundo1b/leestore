<?php
require_once __DIR__ . '/../db.php';

$errors = [];
$success = null;

function banner_image_src(?string $url): string {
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

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $kicker = trim($_POST['kicker'] ?? '');
    $title = trim($_POST['title'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $ctaText = trim($_POST['cta_text'] ?? '');
    $categoryId = (int)($_POST['category'] ?? 0);
    $bg = trim($_POST['bg'] ?? '');

    if ($kicker === '' || $title === '' || $ctaText === '' || $categoryId === 0) {
        $errors[] = 'Kicker, title, CTA text, and category are required.';
    }

    $imageUrl = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] !== UPLOAD_ERR_NO_FILE) {
        if ($_FILES['image']['error'] !== UPLOAD_ERR_OK) {
            $errors[] = 'Image upload failed.';
        } else {
            $allowed = ['image/jpeg' => '.jpg', 'image/png' => '.png', 'image/webp' => '.webp'];
            $type = mime_content_type($_FILES['image']['tmp_name']);
            if (!isset($allowed[$type])) {
                $errors[] = 'Only JPG, PNG, or WEBP images are allowed.';
            } else {
                $ext = $allowed[$type];
                $name = 'banner_' . date('Ymd_His') . '_' . bin2hex(random_bytes(4)) . $ext;
                $destDir = __DIR__ . '/../uploads';
                if (!is_dir($destDir)) {
                    mkdir($destDir, 0777, true);
                }
                $destPath = $destDir . '/' . $name;
                if (!move_uploaded_file($_FILES['image']['tmp_name'], $destPath)) {
                    $errors[] = 'Failed to save uploaded image.';
                } else {
                    $imageUrl = 'uploads/' . $name;
                }
            }
        }
    }

    if (!$errors) {
        $pdo = db();
        $stmt = $pdo->prepare('INSERT INTO banners (kicker, title, description, cta_text, category_id, bg, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([
            $kicker,
            $title,
            $description,
            $ctaText,
            $categoryId,
            $bg !== '' ? $bg : null,
            $imageUrl,
        ]);
        $success = 'Banner created.';
    }
}

$pdo = db();
$categories = $pdo->query('SELECT id, name, slug FROM categories ORDER BY name ASC')->fetchAll();
$hasCategories = count($categories) > 0;
$banners = $pdo->query(
    'SELECT b.id, b.kicker, b.title, b.description, b.cta_text, b.bg, b.image_url,
            c.name AS category_name, c.slug AS category_slug
     FROM banners b
     JOIN categories c ON c.id = b.category_id
     ORDER BY b.id DESC'
)->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LeeShop Admin | Banners</title>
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
      <a class="nav-link" href="products.php">Products</a>
      <a class="nav-link" href="categories.php">Categories</a>
      <a class="nav-link active" href="banners.php">Banners</a>
      <a class="nav-link" href="orders.php">Orders</a>
      <a class="nav-link" href="settings.php">Settings</a>
    </nav>
  </header>

  <main class="container">
    <section class="panel">
      <h1>Banners</h1>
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
        <div class="alert error">Create at least one category before adding banners.</div>
      <?php endif; ?>

      <form class="form" method="post" enctype="multipart/form-data">
        <div class="form-grid">
          <div>
            <label>Kicker</label>
            <input class="input" name="kicker" required />
          </div>
          <div>
            <label>Title</label>
            <input class="input" name="title" required />
          </div>
          <div>
            <label>Description</label>
            <input class="input" name="description" />
          </div>
          <div>
            <label>CTA Text</label>
            <input class="input" name="cta_text" required />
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
            <label>Background Color</label>
            <input class="input" type="color" name="bg" value="#ffffff" />
          </div>
          <div>
            <label>Banner Image</label>
            <input class="input" type="file" name="image" accept="image/*" />
          </div>
        </div>
        <button class="btn primary" type="submit" <?= $hasCategories ? '' : 'disabled' ?>>Create Banner</button>
      </form>
    </section>

    <section class="panel">
      <h2>Existing Banners</h2>
      <div class="table">
        <div class="table-row table-head">
          <div>ID</div>
          <div>Title</div>
          <div>Category</div>
          <div>Image</div>
        </div>
        <?php foreach ($banners as $b): ?>
          <div class="table-row">
            <div><?= htmlspecialchars((string)$b['id']) ?></div>
            <div>
              <div class="strong"><?= htmlspecialchars($b['title']) ?></div>
              <div class="muted"><?= htmlspecialchars($b['kicker']) ?></div>
            </div>
            <div><?= htmlspecialchars($b['category_name']) ?> (<?= htmlspecialchars($b['category_slug']) ?>)</div>
            <div>
              <?php if (!empty($b['image_url'])): ?>
                <img class="thumb" src="<?= htmlspecialchars(banner_image_src($b['image_url'])) ?>" alt="" />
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
