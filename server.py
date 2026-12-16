import html
import json
import mimetypes
import os
import re
import ssl
import subprocess
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("font/ttf", ".ttf")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/javascript", ".js")

USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"


def fetch_url(url: str) -> tuple[bytes, str, str]:
    """Fetch URL and return (body_bytes, content_type, final_url)."""
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=12) as resp:
            return (
                resp.read(),
                resp.headers.get("Content-Type", "application/octet-stream"),
                resp.geturl() or url,
            )
    except urllib.error.URLError as exc:
        if isinstance(exc.reason, ssl.SSLCertVerificationError) and os.name == "nt":
            # Use Windows native Schannel store via curl.exe
            proc = subprocess.run(
                ["curl.exe", "-sL", "--max-time", "12", "-A", USER_AGENT, "-w", "\n%{content_type}\n%{url_effective}", url],
                capture_output=True,
                check=True,
            )
            parts = proc.stdout.rsplit(b"\n", 2)
            body = parts[0] if len(parts) == 3 else proc.stdout
            ctype = parts[1].decode("utf-8", errors="ignore").strip() if len(parts) == 3 else "application/octet-stream"
            final_url = parts[2].decode("utf-8", errors="ignore").strip() if len(parts) == 3 else url
            return body, ctype, final_url
        raise


def extract_meta(page_html: str, base_url: str) -> dict:
    def find_meta(patterns):
        for pat in patterns:
            m = re.search(pat, page_html, re.IGNORECASE | re.DOTALL)
            if m:
                return html.unescape(m.group(1).strip())
        return ""

    title = find_meta([
        r'<meta[^>]+property=["\']og:title["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:title["\']',
        r'<meta[^>]+name=["\']twitter:title["\'][^>]+content=["\']([^"\']+)["\']',
        r'<title[^>]*>([^<]+)</title>',
    ])
    image = find_meta([
        r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']',
        r'<meta[^>]+name=["\']twitter:image["\'][^>]+content=["\']([^"\']+)["\']',
    ])
    site_name = find_meta([
        r'<meta[^>]+property=["\']og:site_name["\'][^>]+content=["\']([^"\']+)["\']',
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:site_name["\']',
    ])

    if not site_name:
        parsed = urllib.parse.urlparse(base_url)
        site_name = re.sub(r"^www\.", "", parsed.netloc)

    if image and not re.match(r"^https?://", image, re.IGNORECASE):
        image = urllib.parse.urljoin(base_url, image)

    proxied_image = f"/api/proxy-image?url={urllib.parse.quote(image, safe='')}" if image else ""
    return {
        "title": title,
        "image": image,
        "proxiedImage": proxied_image,
        "siteName": site_name,
    }


class PhotocardHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/Clone" or self.path.startswith("/Clone/"):
            self.path = self.path[6:] or "/"
        parsed = urllib.parse.urlparse(self.path)

        if parsed.path == "/api/extract":
            self.handle_extract(parsed.query)
            return

        if parsed.path == "/api/proxy-image":
            self.handle_proxy_image(parsed.query)
            return

        # SPA fallback for non-existing non-asset routes
        rel_path = parsed.path.lstrip("/")
        if rel_path and not os.path.exists(rel_path) and "." not in os.path.basename(rel_path):
            self.path = "/index.html"

        super().do_GET()

    def handle_extract(self, query: str):
        params = urllib.parse.parse_qs(query)
        target_url = params.get("url", [""])[0]
        if not re.match(r"^https?://", target_url, re.IGNORECASE):
            self.send_json(400, {"error": "Invalid url parameter"})
            return

        try:
            raw, ctype, final_url = fetch_url(target_url)
            charset_match = re.search(r"charset=([^\s;]+)", ctype, re.IGNORECASE)
            charset = charset_match.group(1) if charset_match else "utf-8"
            page_html = raw.decode(charset, errors="replace")
            data = extract_meta(page_html, final_url)
            self.send_json(200, data)
        except Exception as exc:
            self.send_json(502, {"error": str(exc) or repr(exc)})

    def handle_proxy_image(self, query: str):
        params = urllib.parse.parse_qs(query)
        target_url = params.get("url", [""])[0]
        if not re.match(r"^https?://", target_url, re.IGNORECASE):
            self.send_error(400, "Invalid url parameter")
            return

        try:
            data, content_type, _ = fetch_url(target_url)
            self.send_response(200)
            self.send_header("Content-Type", content_type or "image/jpeg")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Cache-Control", "public, max-age=86400")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except Exception as exc:
            self.send_error(502, str(exc) or repr(exc))

    def send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "3000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), PhotocardHandler)
    print(f"Serving at http://127.0.0.1:{port}")
    server.serve_forever()
