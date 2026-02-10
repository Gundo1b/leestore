<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

header('Content-Type: text/plain; charset=utf-8');

try {
    $pdo = db();
    $stmt = $pdo->query('SELECT DATABASE() AS dbname, NOW() AS now_time');
    $row = $stmt->fetch();
    echo "OK\n";
    echo "Database: " . ($row['dbname'] ?? 'unknown') . "\n";
    echo "Time: " . ($row['now_time'] ?? 'unknown') . "\n";
} catch (Throwable $e) {
    http_response_code(500);
    echo "Connection failed: " . $e->getMessage();
}

