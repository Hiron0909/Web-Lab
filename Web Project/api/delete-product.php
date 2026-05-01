<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(false, 'Method not allowed.', [], 405);
}

$id = trim($_POST['id'] ?? '');
$seller = trim($_POST['seller'] ?? '');

if ($id === '' || $seller === '') {
    json_response(false, 'Product id and seller are required.', [], 422);
}

$products = read_products();
$target = null;

foreach ($products as $p) {
    if (($p['id'] ?? '') === $id) {
        $target = $p;
        break;
    }
}

if ($target === null) {
    json_response(false, 'Product not found.', [], 404);
}

if (($target['seller'] ?? '') !== $seller) {
    json_response(false, 'You can only delete your own listings.', [], 403);
}

$filtered = array_values(array_filter($products, static fn(array $p) => ($p['id'] ?? '') !== $id));
if (!write_products($filtered)) {
    json_response(false, 'Failed to delete product.', [], 500);
}

json_response(true, 'Product deleted.');
