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

$csvFile = $dataDir . '/leads.csv';
$jsonFile = $dataDir . '/leads.json';

// Inisialisasi CSV jika belum ada (dengan UTF-8 BOM untuk kompatibilitas Excel & Google Sheets)
if (!file_exists($csvFile)) {
    $bom = "\xEF\xBB\xBF";
    $header = "ID,Tanggal,Jam,Nama Lengkap,Nomor WhatsApp,Email,Peminatan,IP Address\n";
    file_put_contents($csvFile, $bom . $header, LOCK_EX);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($jsonFile)) {
        echo file_get_contents($jsonFile) ?: '[]';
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
            'detail' => [['msg' => 'Nama dan nomor WhatsApp wajib diisi']]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $id = 'lead_' . round(microtime(true) * 1000);
    $date = date('Y-m-d');
    $time = date('H:i:s');
    $name = trim((string)$body['name']);
    $wa = trim((string)$body['whatsapp']);
    $email = !empty($body['email']) ? trim((string)$body['email']) : '-';
    $interest = !empty($body['interest']) ? trim((string)$body['interest']) : 'Umum / Belum Tahu';
    $ip = $_SERVER['REMOTE_ADDR'] ?? '-';

    // 1. Simpan ke file CSV (Format Spreadsheet untuk Excel / Google Sheets)
    $fp = fopen($csvFile, 'a');
    if ($fp) {
        fputcsv($fp, [$id, $date, $time, $name, $wa, $email, $interest, $ip]);
        fclose($fp);
    }

    // 2. Simpan ke file JSON terstruktur
    $record = [
        'id' => $id,
        'date' => $date,
        'time' => $time,
        'name' => $name,
        'whatsapp' => $wa,
        'email' => $email,
        'interest' => $interest,
        'ip' => $ip,
        'created_at' => date('c'),
    ];

    $records = [];
    if (file_exists($jsonFile)) {
        $existing = json_decode(file_get_contents($jsonFile), true);
        if (is_array($existing)) {
            $records = $existing;
        }
    }
    array_unshift($records, $record);
    file_put_contents($jsonFile, json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);

    http_response_code(201);
    echo json_encode([
        'status' => 'success',
        'message' => 'Pendaftaran komunitas berhasil disimpan ke database sheet',
        'data' => $record,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(['detail' => [['msg' => 'Method Not Allowed']]]);
