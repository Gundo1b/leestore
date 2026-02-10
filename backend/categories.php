<?php
require_once __DIR__ . '/../db.php';

$errors = [];
$success = null;

function slugify(string $name): string {
    $slug = strtolower(trim($name));
    $slug = preg_replace('/[^a-z0-9]+/', '-', $slug) ?? '';
    $slug = trim($slug, '-');
    return $slug === '' ? 'category' : $slug;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['create'])) {
        $name = trim($_POST['name'] ?? '');
        $slug = trim($_POST['slug'] ?? '');
        if ($name === '') {
            $errors[] = 'Name is required.';
        }
        if ($slug === '') {
            $slug = slugify($name);
        }

        if (!$errors) {
            $pdo = db();
            $stmt = $pdo->prepare('INSERT INTO categories (name, slug) VALUES (?, ?)');
            try {
                $stmt->execute([$name, $slug]);
                $success = 'Category created.';
            } catch (Throwable $e) {
                $errors[] = 'Failed to create category. Slug must be unique.';
            }
        }
    }

    if (isset($_POST['delete']) && isset($_POST['id'])) {
        $id = (int)$_POST['id'];
        $pdo = db();
        $stmt = $pdo->prepare('DELETE FROM categories WHERE id = ?');
        $stmt->execute([$id]);
        $success = 'Category deleted.';
    }
}

$pdo = db();
$categories = $pdo->query('SELECT id, name, slug FROM categories ORDER BY id DESC')->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>LeeShop Admin | Categories</title>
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
      <a class="nav-link active" href="categories.php">Categories</a>
      <a class="nav-link" href="banners.php">Banners</a>
      <a class="nav-link" href="orders.php">Orders</a>
      <a class="nav-link" href="settings.php">Settings</a>
    </nav>
  </header>

  <main class="container">
    <section class="panel">
      <h1>Categories</h1>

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

      <form class="form" method="post">
        <div class="form-grid">
          <div>
            <label>Name</label>
            <input class="input" name="name" required />
          </div>
          <div>
            <label>Slug (optional)</label>
            <input class="input" name="slug" />
          </div>
        </div>
        <button class="btn primary" type="submit" name="create">Create Category</button>
      </form>
    </section>

    <section class="panel">
      <h2>Existing Categories</h2>
      <div class="table">
        <div class="table-row table-head">
          <div>ID</div>
          <div>Name</div>
          <div>Slug</div>
          <div>Actions</div>
        </div>
        <?php foreach ($categories as $c): ?>
          <div class="table-row">
            <div><?= htmlspecialchars((string)$c['id']) ?></div>
            <div><?= htmlspecialchars($c['name']) ?></div>
            <div><?= htmlspecialchars($c['slug']) ?></div>
            <div>
              <form method="post" onsubmit="return confirm('Delete this category?');">
                <input type="hidden" name="id" value="<?= htmlspecialchars((string)$c['id']) ?>" />
                <button class="btn" type="submit" name="delete">Delete</button>
              </form>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
