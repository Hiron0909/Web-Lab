<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $products = read_products();
    usort($products, static fn(array $a, array $b) => ($b['date'] ?? 0) <=> ($a['date'] ?? 0));
    json_response(true, 'Products fetched.', ['products' => $products]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $priceRaw = trim((string)($_POST['price'] ?? ''));
    $category = trim($_POST['category'] ?? '');
    $condition = trim($_POST['condition'] ?? 'Good');
    $image = trim($_POST['image'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $seller = trim($_POST['seller'] ?? 'Anonymous');
    $contact = trim($_POST['contact'] ?? '');

    if ($name === '' || $priceRaw === '' || $category === '' || $description === '') {
        json_response(false, 'Missing required fields.', [], 422);
    }

    if (!is_numeric($priceRaw)) {
        json_response(false, 'Invalid price.', [], 422);
    }

    $product = [
        'id' => 'p' . round(microtime(true) * 1000) . substr(bin2hex(random_bytes(3)), 0, 4),
        'name' => $name,
        'price' => (float)$priceRaw,
        'category' => $category,
        'condition' => $condition !== '' ? $condition : 'Good',
        'image' => $image,
        'description' => $description,
        'seller' => $seller !== '' ? $seller : 'Anonymous',
        'contact' => $contact,
        'date' => round(microtime(true) * 1000)
    ];

    $products = read_products();
    array_unshift($products, $product);

    if (!write_products($products)) {
        json_response(false, 'Failed to save product.', [], 500);
    }

    json_response(true, 'Product added.', ['product' => $product], 201);
}

json_response(false, 'Method not allowed.', [], 405);
