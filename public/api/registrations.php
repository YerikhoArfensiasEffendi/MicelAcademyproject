<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$dataDir = __DIR__ . '/../data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
}
$dataFile = $dataDir . '/registrations.json';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($dataFile)) {
        $content = file_get_contents($dataFile);
        echo $content ?: '[]';
    } else {
        echo '[]';
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw = file_get_contents('php://input');
    $body = json_decode($raw, true);

    if (!$body || empty($body['name']) || empty($body['whatsapp'])) {
        http_response_code(422);
        echo json_encode([
            'detail' => [
                ['msg' => 'Nama dan nomor WhatsApp wajib diisi']
            ]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $record = [
        'id' => 'reg_' . round(microtime(true) * 1000),
        'name' => trim((string)$body['name']),
        'whatsapp' => trim((string)$body['whatsapp']),
        'email' => !empty($body['email']) ? trim((string)$body['email']) : null,
        'created_at' => date('c'),
        'ip' => $_SERVER['REMOTE_ADDR'] ?? null,
    ];

    $records = [];
    if (file_exists($dataFile)) {
        $existing = json_decode(file_get_contents($dataFile), true);
        if (is_array($existing)) {
            $records = $existing;
        }
    }

    array_unshift($records, $record);
    file_put_contents($dataFile, json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);

    http_response_code(201);
    echo json_encode([
        'status' => 'success',
        'data' => $record,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(['detail' => [['msg' => 'Method Not Allowed']]]);
