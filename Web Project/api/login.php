<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(false, 'Method not allowed.', [], 405);
}

$username = trim($_POST['username'] ?? '');
$password = trim($_POST['password'] ?? '');

if ($username === '') {
    json_response(false, 'Username is required.', [], 400);
}

if ($password !== ADMIN_PASSWORD) {
    json_response(false, 'Incorrect access code.', [], 401);
}

json_response(true, 'Login successful.', [
    'user' => [
        'name' => $username,
        'initial' => strtoupper(substr($username, 0, 1))
    ]
]);
