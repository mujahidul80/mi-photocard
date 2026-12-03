<?php
header('Access-Control-Allow-Origin: *');

$targetUrl = isset($_GET['url']) ? trim($_GET['url']) : '';
if (!$targetUrl || !preg_match('#^https?://#i', $targetUrl)) {
    http_response_code(400);
    echo 'Invalid url parameter';
    exit;
}

$ch = curl_init($targetUrl);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_MAXREDIRS => 5,
    CURLOPT_TIMEOUT => 12,
    CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_USERAGENT => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    CURLOPT_SSL_VERIFYPEER => false,
]);

$data = curl_exec($ch);
if ($data === false) {
    $err = curl_error($ch);
    curl_close($ch);
    http_response_code(502);
    echo $err ?: 'Proxy error';
    exit;
}

$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE) ?: 'image/jpeg';
curl_close($ch);

if ($status >= 400) {
    http_response_code($status);
    echo 'Upstream image fetch failed';
    exit;
}

header('Content-Type: ' . $contentType);
header('Cache-Control: public, max-age=86400');
http_response_code(200);
echo $data;
