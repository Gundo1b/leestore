<?php
declare(strict_types=1);

// Emits JS that sets window.BANNERS and window.PRODUCTS from MySQL.
require_once __DIR__ . '/db.php';

header('Content-Type: application/javascript; charset=utf-8');

try {
    $pdo = db();

    $bannersStmt = $pdo->query(
        'SELECT b.kicker, b.title, b.description AS `desc`, b.cta_text AS ctaText,
                c.slug AS category, b.bg, b.image_url
         FROM banners b
         JOIN categories c ON c.id = b.category_id
         ORDER BY b.id ASC'
    );
    $banners = $bannersStmt->fetchAll();

    $productsStmt = $pdo->query(
        'SELECT p.id, c.slug AS category, p.name, p.brand, p.price, p.emoji,
                p.description AS `desc`, p.featured, p.image_1, p.image_2, p.image_3,
                p.storage, p.`condition`, p.size, p.color, p.warranty, p.network
         FROM products p
         JOIN categories c ON c.id = p.category_id
         ORDER BY c.slug ASC, p.featured DESC, p.name ASC'
    );
    $products = $productsStmt->fetchAll();

    $payload = [
        'banners' => $banners,
        'products' => $products,
        'categories' => $pdo->query('SELECT id, name, slug FROM categories ORDER BY name ASC')->fetchAll(),
    ];

    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) {
        throw new RuntimeException('Failed to encode JSON.');
    }

    echo "const __LEE_DATA__ = {$json};\n";
    echo "window.BANNERS = __LEE_DATA__.banners || [];\n";
    echo "window.PRODUCTS = __LEE_DATA__.products || [];\n";
    echo "window.CATEGORIES = __LEE_DATA__.categories || [];\n";
} catch (Throwable $e) {
    http_response_code(500);
    $msg = json_encode(['error' => $e->getMessage()]);
    echo "console.error('Data load failed', {$msg});";
}
