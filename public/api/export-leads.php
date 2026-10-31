<?php
// Export leads.csv for Google Sheets or Excel
$key = $_GET['key'] ?? '';
if ($key !== 'micell2026') {
    http_response_code(403);
    die('Akses ditolak. Gunakan parameter ?key=micell2026 untuk mengunduh sheet.');
}

$csvFile = __DIR__ . '/../data/leads.csv';
if (!file_exists($csvFile)) {
    die('Belum ada data pendaftar.');
}

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="micell_leads_' . date('Ymd_His') . '.csv"');
header('Pragma: no-cache');
header('Expires: 0');
readfile($csvFile);
exit;
