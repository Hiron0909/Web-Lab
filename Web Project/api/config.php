<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

const ADMIN_PASSWORD = 'admin123';
const DATA_DIR = __DIR__ . '/data';
const PRODUCTS_FILE = DATA_DIR . '/products.json';

function json_response(bool $success, string $message = '', array $extra = [], int $status = 200): void
{
    http_response_code($status);
    echo json_encode(array_merge([
        'success' => $success,
        'message' => $message
    ], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

function ensure_data_file(): void
{
    if (!is_dir(DATA_DIR)) {
        mkdir(DATA_DIR, 0777, true);
    }

    if (file_exists(PRODUCTS_FILE)) {
        return;
    }

    $seed = [
        [
            'id' => 'p1',
            'name' => 'Engineering Mathematics (Vol. I & II)',
            'price' => 380,
            'category' => 'books',
            'image' => 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80',
            'description' => 'Complete set of Engineering Math textbooks in excellent condition.',
            'condition' => 'Like New',
            'seller' => 'Arif Ahmed',
            'contact' => '+880 1711-000001',
            'date' => round(microtime(true) * 1000) - (86400000 * 5)
        ],
        [
            'id' => 'p2',
            'name' => 'Dell Inspiron 15 Laptop',
            'price' => 28500,
            'category' => 'electronics',
            'image' => 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80',
            'description' => 'Intel Core i5, 8GB RAM, 512GB SSD. Charger included.',
            'condition' => 'Good',
            'seller' => 'Nadia Islam',
            'contact' => '+880 1722-000002',
            'date' => round(microtime(true) * 1000) - (86400000 * 3)
        ],
        [
            'id' => 'p3',
            'name' => 'Wooden Study Chair',
            'price' => 1200,
            'category' => 'furniture',
            'image' => 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
            'description' => 'Comfortable study chair, lightly used.',
            'condition' => 'Good',
            'seller' => 'Rafiq Hasan',
            'contact' => '+880 1733-000003',
            'date' => round(microtime(true) * 1000) - (86400000 * 7)
        ]
    ];

    file_put_contents(PRODUCTS_FILE, json_encode($seed, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

function read_products(): array
{
    ensure_data_file();
    $raw = file_get_contents(PRODUCTS_FILE);
    if ($raw === false || $raw === '') {
        return [];
    }

    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function write_products(array $products): bool
{
    ensure_data_file();
    $encoded = json_encode(array_values($products), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if ($encoded === false) {
        return false;
    }

    return file_put_contents(PRODUCTS_FILE, $encoded, LOCK_EX) !== false;
}
