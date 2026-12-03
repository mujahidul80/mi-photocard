<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$targetUrl = isset($_GET['url']) ? trim($_GET['url']) : '';
if (!$targetUrl || !preg_match('#^https?://#i', $targetUrl)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid url parameter'], JSON_UNESCAPED_UNICODE);
    exit;
}

function fetch_remote_page(string $url): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS => 5,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_USERAGENT => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        CURLOPT_HTTPHEADER => ['Accept: text/html,application/xhtml+xml'],
        CURLOPT_SSL_VERIFYPEER => false,
    ]);
    $body = curl_exec($ch);
    if ($body === false) {
        $err = curl_error($ch);
        curl_close($ch);
        throw new RuntimeException($err ?: 'Failed to fetch URL');
    }
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $finalUrl = curl_getinfo($ch, CURLINFO_EFFECTIVE_URL) ?: $url;
    curl_close($ch);
    return [$body, $status, $finalUrl];
}

function resolve_url(string $relative, string $base): string {
    if ($relative === '' || preg_match('#^https?://#i', $relative)) {
        return $relative;
    }
    $parts = parse_url($base);
    if (!$parts || empty($parts['scheme']) || empty($parts['host'])) {
        return $relative;
    }
    $scheme = $parts['scheme'];
    $host = $parts['host'];
    $port = isset($parts['port']) ? ':' . $parts['port'] : '';
    if (str_starts_with($relative, '//')) {
        return $scheme . ':' . $relative;
    }
    if (str_starts_with($relative, '/')) {
        return "{$scheme}://{$host}{$port}{$relative}";
    }
    $path = $parts['path'] ?? '/';
    $dir = rtrim(dirname($path), '/\\');
    return "{$scheme}://{$host}{$port}{$dir}/{$relative}";
}

function extract_meta(string $html, string $baseUrl, string $apiBase): array {
    $findMeta = function (array $patterns) use ($html): string {
        foreach ($patterns as $pat) {
            if (preg_match($pat, $html, $m)) {
                return html_entity_decode(trim($m[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8');
            }
        }
        return '';
    };

    $title = $findMeta([
        '/<meta[^>]+property=["\']og:title["\'][^>]+content=["\']([^"\']+)["\']/is',
        '/<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:title["\']/is',
        '/<meta[^>]+name=["\']twitter:title["\'][^>]+content=["\']([^"\']+)["\']/is',
        '/<title[^>]*>([^<]+)<\/title>/is',
    ]);

    $image = $findMeta([
        '/<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']/is',
        '/<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']/is',
        '/<meta[^>]+name=["\']twitter:image["\'][^>]+content=["\']([^"\']+)["\']/is',
    ]);

    $siteName = $findMeta([
        '/<meta[^>]+property=["\']og:site_name["\'][^>]+content=["\']([^"\']+)["\']/is',
        '/<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:site_name["\']/is',
    ]);

    if ($siteName === '') {
        $host = parse_url($baseUrl, PHP_URL_HOST) ?: '';
        $siteName = preg_replace('/^www\./i', '', $host);
    }

    if ($image !== '') {
        $image = resolve_url($image, $baseUrl);
    }

    $proxiedImage = $image !== '' ? $apiBase . '/api/proxy-image?url=' . rawurlencode($image) : '';

    return [
        'title' => $title,
        'image' => $image,
        'proxiedImage' => $proxiedImage,
        'siteName' => $siteName,
    ];
}

try {
    [$html, $status, $finalUrl] = fetch_remote_page($targetUrl);
    $scriptDir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? ''));
    $apiBase = preg_replace('#/(?:api|php-api)$#', '', rtrim($scriptDir, '/'));
    $data = extract_meta($html, $finalUrl, $apiBase);
    http_response_code(200);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} catch (Throwable $e) {
    http_response_code(502);
    echo json_encode(['error' => $e->getMessage() ?: 'Failed to fetch URL'], JSON_UNESCAPED_UNICODE);
}
