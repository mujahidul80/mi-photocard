const { URL } = require("url");

function extractMeta(html, baseUrl) {
  const getMeta = (pattern) => {
    const match = html.match(pattern);
    return match ? match[1].trim() : "";
  };

  let title =
    getMeta(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
    getMeta(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i) ||
    getMeta(/<meta[^>]+name=["']twitter:title["'][^>]+content=["']([^"']+)["']/i) ||
    getMeta(/<title[^>]*>([^<]+)<\/title>/i);

  let image =
    getMeta(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
    getMeta(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
    getMeta(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);

  let siteName =
    getMeta(/<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']+)["']/i) ||
    getMeta(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:site_name["']/i);

  if (!siteName) {
    try {
      siteName = new URL(baseUrl).hostname.replace(/^www\./, "");
    } catch {
      siteName = "";
    }
  }

  if (image && !/^https?:\/\//i.test(image)) {
    try {
      image = new URL(image, baseUrl).href;
    } catch {
      // keep as-is
    }
  }

  return {
    title: decodeHtmlEntities(title),
    image,
    proxiedImage: image ? `/api/proxy-image?url=${encodeURIComponent(image)}` : "",
    siteName: decodeHtmlEntities(siteName),
  };
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  const targetUrl = req.query?.url;
  if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
    return res.status(400).json({ error: "Invalid url parameter" });
  }

  try {
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; NewsPhotocardBot/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
    });
    const html = await response.text();
    const data = extractMeta(html, response.url || targetUrl);
    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({ error: err.message || "Failed to fetch URL" });
  }
};
