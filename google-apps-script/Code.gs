/**
 * Mi ফটোকার্ড — SaaS Platform (bKash Tokenized Checkout + Session Verify + Auto Email)
 *
 * সেটআপ নির্দেশনা:
 * ১. Google Sheet খুলুন → Extensions → Apps Script → এই কোডটি পেস্ট করে Save করুন।
 * ২. ফাংশন লিস্ট থেকে "setupSheets" সিলেক্ট করে Run দিন (প্রথমবার Google Permission Allow করুন)।
 * ৩. Google Sheet-এর "Settings" ট্যাবে গিয়ে bkash_username, bkash_password, bkash_app_key, bkash_app_secret বসিয়ে দিন।
 * ৪. Deploy → New deployment → Type: Web app (Execute as: Me, Who has access: Anyone)।
 * ৫. পাওয়া Web App URL টি assets/gs-control.js-এর GAS_URL-এ বসান।
 */

const SHEET_SETTINGS = "Settings";
const SHEET_PACKAGES = "Packages";
const SHEET_USERS = "Users";
const SHEET_ORDERS = "Orders";
const SHEET_COUPONS = "Coupons";

function normPhone(val) {
  let s = String(val ?? "").trim();
  if (/^1[3-9]\d{8}$/.test(s)) s = "0" + s;
  return s;
}

function getBkashConfig() {
  const s = getSettingsMap();
  const props = PropertiesService.getScriptProperties();
  return {
    baseUrl: s.bkash_base_url || props.getProperty("BKASH_BASE_URL") || "https://tokenized.pay.bka.sh/v1.2.0-beta",
    username: normPhone(s.bkash_username || props.getProperty("BKASH_USERNAME") || ""),
    password: String(s.bkash_password || props.getProperty("BKASH_PASSWORD") || "").trim(),
    appKey: String(s.bkash_app_key || props.getProperty("BKASH_APP_KEY") || "").trim(),
    appSecret: String(s.bkash_app_secret || props.getProperty("BKASH_APP_SECRET") || "").trim(),
  };
}

function ensureUserColumns(uSheet) {
  const lastCol = Math.max(1, uSheet.getLastColumn());
  const headers = uSheet.getRange(1, 1, 1, lastCol).getValues()[0].map((h) => String(h).trim());
  ["email", "phone", "plan", "status", "expires_at", "session_token", "created_at"].forEach((col) => {
    if (!headers.includes(col)) {
      uSheet.getRange(1, headers.length + 1).setValue(col);
      headers.push(col);
    }
  });
  return headers;
}

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const ensure = (name, headers, rows) => {
    let sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(headers);
      (rows || []).forEach((r) => sh.appendRow(r));
    }
    return sh;
  };

  const settingsDefaults = [
    ["site_name", "Mi ফটোকার্ড"],
    ["site_url", "http://localhost/Clone/"],
    ["whatsapp", "8801571432927"],
    ["notice_text", "স্বাগতম Mi ফটোকার্ডে! আপনার পছন্দের প্যাকেজ নিয়ে আনলিমিটেড ফটোকার্ড তৈরি করুন।"],
    ["notice_show", "TRUE"],
    ["home_banner_show", "FALSE"],
    ["home_banner_title", "বিশেষ অফার! এখনই আপনার পছন্দের প্যাকেজ নিন"],
    ["home_banner_sub", "· প্রিমিয়াম টেমপ্লেট ও আনলিমিটেড HD ডাউনলোড"],
    ["maintenance", "FALSE"],
    ["require_login", "TRUE"],
    ["free_trial_days", "0"],
    ["bkash_base_url", "https://tokenized.pay.bka.sh/v1.2.0-beta"],
    ["bkash_username", ""],
    ["bkash_password", ""],
    ["bkash_app_key", ""],
    ["bkash_app_secret", ""],
  ];

  const sSheet = ensure(SHEET_SETTINGS, ["key", "value"], settingsDefaults);
  const existingKeys = sSheet.getDataRange().getValues().slice(1).map((r) => String(r[0] || "").trim());
  settingsDefaults.forEach(([k, v]) => {
    if (!existingKeys.includes(k)) sSheet.appendRow([k, v]);
  });

  ensure(SHEET_PACKAGES, ["id", "name", "price", "duration_days", "badge", "features", "active"], [
    ["monthly", "মাসিক প্রো", "199", "30", "জনপ্রিয়", "সব প্রিমিয়াম টেমপ্লেট|ওয়াটারমার্ক মুক্ত|হাই-রেজোলিউশন ডাউনলোড", "TRUE"],
    ["quarterly", "৩ মাস প্যাক", "499", "90", "সাশ্রয়ী", "সব প্রিমিয়াম টেমপ্লেট|ওয়াটারমার্ক মুক্ত|প্রায়োরিটি সাপোর্ট", "TRUE"],
    ["yearly", "বাৎসরিক প্রো", "1499", "365", "সেরা অফার", "সব প্রিমিয়াম টেমপ্লেট|কাস্টম ব্র্যান্ডিং সাপোর্ট|১ বছর আনলিমিটেড", "TRUE"],
  ]);

  ensure(SHEET_USERS, ["username", "password", "name", "email", "phone", "plan", "status", "expires_at", "session_token", "created_at"], [
    ["demo", "123456", "ডেমো ইউজার", "", "01000000000", "yearly", "active", "2027-12-31", "", "2026-01-01"],
  ]);

  ensure(SHEET_ORDERS, ["created_at", "invoice_number", "username", "name", "email", "phone", "package_id", "package_name", "amount", "status", "trx_id"], []);

  ensure(SHEET_COUPONS, ["code", "discount_type", "discount_value", "active", "expires_at"], [
    ["SAVE20", "percent", 20, "yes", ""],
    ["FLAT50", "flat", 50, "yes", ""],
  ]);
}

function todayStr(addDays) {
  const d = new Date();
  if (addDays) d.setDate(d.getDate() + Number(addDays));
  return Utilities.formatDate(d, Session.getScriptTimeZone(), "yyyy-MM-dd");
}

function formatDateCell(val) {
  if (!val) return "";
  if (Object.prototype.toString.call(val) === "[object Date]") {
    return Utilities.formatDate(val, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  return String(val).trim();
}

function getSettingsMap() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_SETTINGS);
  const rows = sheet ? sheet.getDataRange().getValues() : [];
  const map = {};
  for (let i = 1; i < rows.length; i++) {
    const k = String(rows[i][0] || "").trim();
    if (k) map[k] = String(rows[i][1] ?? "").trim();
  }
  return map;
}

function getRowsAsObjects(sheetName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return [];
  const rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => String(h).trim());
  const out = [];
  for (let i = 1; i < rows.length; i++) {
    const obj = { _row: i + 1 };
    let hasVal = false;
    headers.forEach((h, idx) => {
      const val = rows[i][idx];
      if (val !== "" && val !== null && val !== undefined) hasVal = true;
      obj[h] = val instanceof Date ? formatDateCell(val) : String(val ?? "");
    });
    if (hasVal) out.push(obj);
  }
  return out;
}

function isSubscriptionActive(user) {
  if (!user) return false;
  if (String(user.status).toLowerCase() !== "active") return false;
  if (!user.plan || String(user.plan).toLowerCase() === "free") return false;
  if (!user.expires_at) return false;
  return user.expires_at >= todayStr(0);
}

function jsonOut(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function sendSafeEmail(to, subject, body, htmlBody) {
  if (!to || !String(to).includes("@")) return;
  try {
    const opts = { to: String(to).trim(), subject: subject, body: body };
    if (htmlBody) opts.htmlBody = htmlBody;
    MailApp.sendEmail(opts);
  } catch (err) {
    Logger.log("Email error: " + err.message);
  }
}

function buildEmailHtml(siteName, badgeText, titleText, greeting, rowsHtml, footerNote) {
  return `
  <div style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:'Segoe UI',Arial,sans-serif;color:#0f172a;">
    <div style="max-width:540px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
      <div style="background:linear-gradient(135deg,#4f46e5,#6366f1);padding:24px 24px 20px;color:#ffffff;">
        <div style="display:inline-block;background:rgba(255,255,255,0.2);padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;margin-bottom:10px;">${badgeText}</div>
        <h1 style="margin:0;font-size:22px;font-weight:800;">${siteName}</h1>
        <p style="margin:6px 0 0;font-size:14px;opacity:0.92;">${titleText}</p>
      </div>
      <div style="padding:24px;">
        <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">${greeting}</p>
        <table style="width:100%;border-collapse:collapse;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
          ${rowsHtml}
        </table>
        <p style="margin:18px 0 0;font-size:13px;color:#64748b;line-height:1.6;">${footerNote}</p>
      </div>
      <div style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:14px 24px;text-align:center;font-size:12px;color:#94a3b8;">
        © ${new Date().getFullYear()} ${siteName} • Automated Notification
      </div>
    </div>
  </div>`;
}

function checkCoupon(code, baseAmount) {
  const base = parseFloat(baseAmount || "0");
  if (!code) return { valid: false, final_amount: base, message: "কুপন কোড লিখুন।" };

  const target = String(code).trim().toUpperCase();
  const today = todayStr(0);
  const coupons = getRowsAsObjects(SHEET_COUPONS);

  for (const c of coupons) {
    if (c.code.trim().toUpperCase() !== target) continue;
    const active = c.active.trim().toLowerCase();
    if (active !== "yes" && active !== "true" && active !== "active") {
      return { valid: false, final_amount: base, message: "এই কুপন কোডটি বর্তমানে বন্ধ আছে।" };
    }
    if (c.expires_at && today > c.expires_at) {
      return { valid: false, final_amount: base, message: "কুপন কোডটির মেয়াদ শেষ হয়ে গেছে।" };
    }
    const dtype = c.discount_type.trim().toLowerCase();
    const dval = Math.max(0, parseFloat(c.discount_value || "0"));
    let finalAmt = base;
    if (dtype === "flat") {
      finalAmt = Math.max(1, base - dval);
    } else {
      finalAmt = Math.max(1, Math.round(base * (1 - Math.min(95, dval) / 100)));
    }
    return { valid: true, final_amount: finalAmt, message: `কুপন ${target} অ্যাপ্লাই হয়েছে! নতুন মূল্য: ৳${finalAmt}` };
  }
  return { valid: false, final_amount: base, message: "ভুল কুপন কোড।" };
}

// ==================== bKash Tokenized Checkout ====================

function getBkashToken() {
  const cfg = getBkashConfig();
  if (!cfg.username || !cfg.password || !cfg.appKey || !cfg.appSecret) {
    return { error: true, message: "Google Sheet-এর Settings ট্যাবে bKash তথ্য (username, password, app_key, app_secret) সেট করা নেই।" };
  }
  const url = `${cfg.baseUrl}/tokenized/checkout/token/grant`;
  const resp = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    headers: { username: cfg.username, password: cfg.password },
    payload: JSON.stringify({ app_key: cfg.appKey, app_secret: cfg.appSecret }),
    muteHttpExceptions: true,
  });
  const data = JSON.parse(resp.getContentText());
  if (data && data.id_token) return data.id_token;
  return { error: true, message: (data && (data.statusMessage || data.msg)) || JSON.stringify(data), detail: data };
}

function createBkashPayment(user, pkg, couponCode, returnUrl) {
  const cfg = getBkashConfig();
  const token = getBkashToken();
  if (!token || typeof token === "object") {
    return { error: (token && token.message) || "bKash Token ব্যর্থ হয়েছে", detail: token };
  }

  let finalAmount = parseFloat(pkg.price);
  if (couponCode) {
    const cRes = checkCoupon(couponCode, finalAmount);
    if (cRes.valid) finalAmount = cRes.final_amount;
  }

  const invoiceNumber = "MI-" + new Date().getTime();
  const payload = {
    mode: "0011",
    payerReference: user.phone || user.username,
    callbackURL: ScriptApp.getService().getUrl(),
    amount: finalAmount.toFixed(2).toString(),
    currency: "BDT",
    intent: "sale",
    merchantInvoiceNumber: invoiceNumber,
  };

  const resp = UrlFetchApp.fetch(`${cfg.baseUrl}/tokenized/checkout/create`, {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: token, "X-APP-Key": cfg.appKey },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
  const data = JSON.parse(resp.getContentText());

  if (data.bkashURL) {
    if (data.paymentID && returnUrl) {
      try {
        CacheService.getScriptCache().put("ret_" + data.paymentID, String(returnUrl), 3600);
      } catch (e) {}
    }
    const oSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_ORDERS);
    oSheet.appendRow([
      new Date(),
      invoiceNumber,
      user.username,
      user.name,
      user.email,
      user.phone,
      pkg.id,
      pkg.name,
      finalAmount,
      "PENDING",
      "",
    ]);
    SpreadsheetApp.flush();
  }
  return data;
}

function executeBkashPayment(paymentID) {
  const cfg = getBkashConfig();
  const token = getBkashToken();
  if (!token || typeof token === "object") return { error: "Token failed" };

  const resp = UrlFetchApp.fetch(`${cfg.baseUrl}/tokenized/checkout/execute`, {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: token, "X-APP-Key": cfg.appKey },
    payload: JSON.stringify({ paymentID: paymentID }),
    muteHttpExceptions: true,
  });
  const result = JSON.parse(resp.getContentText());

  if (result.transactionStatus === "Completed") {
    activateUserFromInvoice(result.merchantInvoiceNumber, result.trxID, result.amount);
  }
  return result;
}

function activateUserFromInvoice(invoiceNumber, trxID, paidAmount) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const oSheet = ss.getSheetByName(SHEET_ORDERS);
  const oRows = oSheet.getDataRange().getValues();
  let orderRow = -1;
  for (let i = oRows.length - 1; i >= 1; i--) {
    if (String(oRows[i][1]).trim() === String(invoiceNumber).trim()) {
      orderRow = i;
      break;
    }
  }
  if (orderRow < 1) return;

  const alreadyStatus = String(oRows[orderRow][9] || "").trim().toUpperCase();
  if (alreadyStatus === "COMPLETED") return;

  const username = String(oRows[orderRow][2] || "").trim().toLowerCase();
  const name = String(oRows[orderRow][3] || "").trim();
  const email = String(oRows[orderRow][4] || "").trim();
  const pkgId = String(oRows[orderRow][6] || "").trim();
  const pkgName = String(oRows[orderRow][7] || "").trim();

  const pkgs = getRowsAsObjects(SHEET_PACKAGES);
  const pkg = pkgs.find((p) => p.id === pkgId);
  const days = pkg ? Number(pkg.duration_days || 30) : 30;
  const newExpire = todayStr(days);

  oSheet.getRange(orderRow + 1, 10, 1, 2).setValues([["COMPLETED", trxID]]);

  const uSheet = ss.getSheetByName(SHEET_USERS);
  const uRows = uSheet.getDataRange().getValues();
  for (let i = 1; i < uRows.length; i++) {
    if (String(uRows[i][0]).trim().toLowerCase() === username) {
      uSheet.getRange(i + 1, 6, 1, 3).setValues([[pkgId, "active", newExpire]]);
      break;
    }
  }
  SpreadsheetApp.flush();

  const settings = getSettingsMap();
  const siteName = settings.site_name || "Mi ফটোকার্ড";
  const rowsHtml = `
    <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;">প্যাকেজ</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;text-align:right;">${pkgName}</td></tr>
    <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;">পরিমাণ</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#059669;text-align:right;">৳${paidAmount}</td></tr>
    <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;">Invoice</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:600;text-align:right;">${invoiceNumber}</td></tr>
    <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;">bKash TrxID</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;text-align:right;">${trxID}</td></tr>
    <tr><td style="padding:10px 14px;color:#64748b;font-size:13px;">মেয়াদ শেষ</td><td style="padding:10px 14px;font-weight:700;color:#4f46e5;text-align:right;">${newExpire}</td></tr>
  `;
  const htmlBody = buildEmailHtml(
    siteName,
    "✅ পেমেন্ট কনফার্মড",
    "আপনার প্যাকেজ সফলভাবে অ্যাক্টিভ হয়েছে!",
    `আসসালামু আলাইকুম <b>${name || username}</b>,<br>আপনার bKash পেমেন্ট সফলভাবে সম্পন্ন হয়েছে। এখন আপনি আনলিমিটেড HD ফটোকার্ড ডাউনলোড করতে পারবেন।`,
    rowsHtml,
    "যেকোনো সহায়তার জন্য আমাদের WhatsApp সাপোর্টে যোগাযোগ করতে পারেন।"
  );
  sendSafeEmail(
    email,
    `${siteName} — আপনার প্যাকেজ অ্যাক্টিভ হয়েছে!`,
    `আসসালামু আলাইকুম ${name || username}, আপনার ${pkgName} প্যাকেজ (৳${paidAmount}, TrxID: ${trxID}) অ্যাক্টিভ হয়েছে। মেয়াদ: ${newExpire}।`,
    htmlBody
  );
}

// ==================== HTTP Handlers (doGet & doPost) ====================

function doGet(e) {
  if (e && e.parameter && e.parameter.status && e.parameter.paymentID) {
    const settings = getSettingsMap();
    let cachedRet = "";
    try {
      cachedRet = CacheService.getScriptCache().get("ret_" + e.parameter.paymentID) || "";
    } catch (err) {}
    const siteUrl = cachedRet || settings.site_url || "/";
    const sep = siteUrl.includes("?") ? "&" : "?";

    if (e.parameter.status === "success") {
      const result = executeBkashPayment(e.parameter.paymentID);
      if (result.transactionStatus === "Completed") {
        const backUrl = siteUrl + sep + "payment=success";
        return HtmlService.createHtmlOutput(`
          <!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
          <title>পেমেন্ট সফল হয়েছে</title>
          <style>body{font-family:system-ui,sans-serif;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;text-align:center}
          .box{background:#1e293b;border:2px solid #10b981;border-radius:20px;padding:32px;max-width:420px;width:100%}
          .btn{display:inline-block;margin-top:18px;background:#4f46e5;color:#fff;text-decoration:none;padding:12px 24px;border-radius:10px;font-weight:700}</style></head>
          <body><div class="box">
            <div style="font-size:48px;">✅</div>
            <h2>পেমেন্ট সফল হয়েছে!</h2>
            <p style="color:#cbd5e1;">TrxID: <b>${result.trxID}</b> • ৳${result.amount}</p>
            <p style="color:#94a3b8;font-size:14px;">আপনার প্যাকেজ অ্যাক্টিভ হয়েছে। সাইটে ফিরে যাওয়া হচ্ছে...</p>
            <a class="btn" href="${backUrl}">এখনই সাইটে ফিরে যান</a>
          </div>
          <script>setTimeout(function(){ window.top.location.href = "${backUrl}"; }, 1800);</script>
          </body></html>
        `);
      }
    }
    const statusParam = encodeURIComponent(String(e.parameter.status || "failed"));
    const failUrl = siteUrl + sep + "payment=" + statusParam;
    return HtmlService.createHtmlOutput(`
      <!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>পেমেন্ট সম্পন্ন হয়নি</title>
      <style>body{font-family:system-ui,sans-serif;background:#0f172a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;text-align:center}
      .box{background:#1e293b;border:2px solid #f59e0b;border-radius:20px;padding:32px;max-width:420px;width:100%}
      .btn{display:inline-block;margin-top:18px;background:#4f46e5;color:#fff;text-decoration:none;padding:12px 24px;border-radius:10px;font-weight:700}</style></head>
      <body><div class="box">
        <div style="font-size:48px;">⚠️</div>
        <h2>পেমেন্ট সম্পন্ন হয়নি (${e.parameter.status})</h2>
        <p style="color:#94a3b8;font-size:14px;">আপনাকে ওয়েবসাইটে ফিরিয়ে নেওয়া হচ্ছে...</p>
        <a class="btn" href="${failUrl}">সাইটে ফিরে যান</a>
      </div>
      <script>setTimeout(function(){ window.top.location.href = "${failUrl}"; }, 1800);</script>
      </body></html>
    `);
  }

  const action = (e && e.parameter && e.parameter.action) || "config";
  if (action === "config") {
    const settings = getSettingsMap();
    const publicSettings = {
      site_name: settings.site_name || "Mi ফটোকার্ড",
      whatsapp: settings.whatsapp || "8801571432927",
      notice_text: settings.notice_text || "",
      notice_show: settings.notice_show || "FALSE",
      home_banner_show: settings.home_banner_show || "TRUE",
      home_banner_title: settings.home_banner_title || "",
      home_banner_sub: settings.home_banner_sub || "",
      maintenance: settings.maintenance || "FALSE",
      require_login: settings.require_login || "FALSE",
      free_trial_days: settings.free_trial_days || "0",
    };
    const packages = getRowsAsObjects(SHEET_PACKAGES).filter((p) => String(p.active).toUpperCase() === "TRUE");
    return jsonOut({ ok: true, settings: publicSettings, packages: packages });
  }

  return jsonOut({ ok: false, error: "Unknown action" });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  } catch (err) {
    return jsonOut({ ok: false, error: "Invalid JSON" });
  }

  const action = body.action || "";
  const settings = getSettingsMap();
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ১. রেজিস্ট্রেশন + ওয়েলকাম ইমেইল (মোবাইল নম্বর ভিত্তিক)
  if (action === "register") {
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = normPhone(body.phone || "");
    const username = phone;
    const password = String(body.password || "").trim();

    if (!name || !email || !email.includes("@") || !phone || !password) {
      return jsonOut({ ok: false, error: "নাম, সঠিক ইমেইল, মোবাইল নম্বর ও পাসওয়ার্ড দিন।" });
    }
    if (!/^01[3-9]\d{8}$/.test(phone)) {
      return jsonOut({ ok: false, error: "সঠিক ১১ ডিজিটের মোবাইল নম্বর (01XXXXXXXXX) দিন।" });
    }
    if (password.length < 4) {
      return jsonOut({ ok: false, error: "পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।" });
    }

    const uSheet = ss.getSheetByName(SHEET_USERS);
    const headers = ensureUserColumns(uSheet);
    const users = getRowsAsObjects(SHEET_USERS);
    if (users.some((u) => normPhone(u.phone) === phone || normPhone(u.username) === phone)) {
      return jsonOut({ ok: false, error: "এই মোবাইল নম্বর দিয়ে আগে থেকেই অ্যাকাউন্ট আছে, লগইন করুন।" });
    }

    const trialDays = Number(settings.free_trial_days || 0);
    const plan = trialDays > 0 ? "trial" : "free";
    const expiresAt = trialDays > 0 ? todayStr(trialDays) : "";
    const token = Utilities.getUuid();

    const rowObj = {
      username, password, name, email, phone, plan, status: "active",
      expires_at: expiresAt, session_token: token, created_at: todayStr(0),
    };
    uSheet.appendRow(headers.map((h) => rowObj[h] ?? ""));
    SpreadsheetApp.flush();

    const siteName = settings.site_name || "Mi ফটোকার্ড";
    const regRows = `
      <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;">নাম</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;text-align:right;">${name}</td></tr>
      <tr><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#64748b;font-size:13px;">মোবাইল নম্বর</td><td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;text-align:right;">${phone}</td></tr>
      <tr><td style="padding:10px 14px;color:#64748b;font-size:13px;">অ্যাকাউন্ট স্ট্যাটাস</td><td style="padding:10px 14px;font-weight:700;color:#4f46e5;text-align:right;">${trialDays > 0 ? `ফ্রি ট্রায়াল (${expiresAt} পর্যন্ত)` : "তৈরি হয়েছে"}</td></tr>
    `;
    const regHtml = buildEmailHtml(
      siteName,
      "🎉 স্বাগতম",
      "আপনার নতুন অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!",
      `আসসালামু আলাইকুম <b>${name}</b>,<br>${siteName}-এ রেজিস্ট্রেশন করার জন্য আন্তরিক ধন্যবাদ। আপনার মোবাইল নম্বর দিয়ে যেকোনো সময় লগইন করতে পারবেন।`,
      regRows,
      trialDays > 0
        ? "আপনি ফ্রি ট্রায়াল সময়ের মধ্যে সব ফিচার ও HD ডাউনলোড ব্যবহার করতে পারবেন।"
        : "সাইটে ফটোকার্ড এডিট করে পছন্দের প্যাকেজ অ্যাক্টিভ করে HD ডাউনলোড শুরু করুন।"
    );
    sendSafeEmail(
      email,
      `${siteName} — আপনার অ্যাকাউন্ট তৈরি হয়েছে!`,
      `আসসালামু আলাইকুম ${name}, ${siteName}-এ আপনার অ্যাকাউন্ট তৈরি হয়েছে। মোবাইল: ${phone}।`,
      regHtml
    );

    return jsonOut({
      ok: true,
      user: {
        username, name, email, phone, plan, status: "active", expires_at: expiresAt,
        session_token: token, is_active_sub: trialDays > 0,
      },
    });
  }

  // ২. লগইন + সেশন টোকেন ইস্যু (মোবাইল নম্বর দিয়ে)
  if (action === "login") {
    const loginId = normPhone(body.phone || body.username || "").toLowerCase();
    const pass = String(body.password || "").trim();
    const uSheet = ss.getSheetByName(SHEET_USERS);
    const headers = ensureUserColumns(uSheet);
    const users = getRowsAsObjects(SHEET_USERS);
    const found = users.find((u) => {
      const matchPass = String(u.password) === pass;
      if (!matchPass) return false;
      const uName = normPhone(u.username).toLowerCase();
      const uPhone = normPhone(u.phone).toLowerCase();
      return uName === loginId || (uName !== "demo" && uPhone === loginId);
    });
    if (!found) return jsonOut({ ok: false, error: "মোবাইল নম্বর বা পাসওয়ার্ড ভুল হয়েছে।" });
    if (String(found.status).toLowerCase() === "blocked") {
      return jsonOut({ ok: false, error: "আপনার অ্যাকাউন্টটি ব্লক করা হয়েছে।" });
    }

    const token = Utilities.getUuid();
    const tokCol = headers.indexOf("session_token") + 1;
    if (tokCol > 0) {
      uSheet.getRange(found._row, tokCol).setValue(token);
      SpreadsheetApp.flush();
    }

    return jsonOut({
      ok: true,
      user: {
        username: found.username, name: found.name, email: found.email, phone: normPhone(found.phone || found.username),
        plan: found.plan, status: found.status, expires_at: found.expires_at,
        session_token: token, is_active_sub: isSubscriptionActive(found),
      },
    });
  }

  // ৩. সেশন ভেরিফিকেশন
  if (action === "verify_session") {
    const uname = normPhone(body.username || body.phone || "").toLowerCase();
    const token = String(body.session_token || "").trim();
    const users = getRowsAsObjects(SHEET_USERS);
    let found = token ? users.find((u) => String(u.session_token || "").trim() === token) : null;
    if (!found) {
      found = users.find((u) => normPhone(u.username).toLowerCase() === uname) ||
              users.find((u) => String(u.username).toLowerCase() !== "demo" && normPhone(u.phone).toLowerCase() === uname);
    }
    if (!found) {
      return jsonOut({ ok: false, blocked: true, error: "User not found" });
    }
    if (String(found.status).toLowerCase() === "blocked") {
      return jsonOut({ ok: false, blocked: true, error: "Account blocked" });
    }
    const savedToken = String(found.session_token || "").trim();
    return jsonOut({
      ok: true,
      user: {
        username: found.username, name: found.name, email: found.email, phone: normPhone(found.phone || found.username),
        plan: found.plan, status: found.status, expires_at: found.expires_at,
        session_token: savedToken || token, is_active_sub: isSubscriptionActive(found),
      },
    });
  }

  // ৪. প্রোফাইল ও পাসওয়ার্ড আপডেট
  if (action === "update_profile") {
    const uname = String(body.username || "").trim().toLowerCase();
    const token = String(body.session_token || "").trim();
    const users = getRowsAsObjects(SHEET_USERS);
    const found = users.find((u) => u.username.toLowerCase() === uname);
    if (!found || !token || found.session_token !== token) {
      return jsonOut({ ok: false, error: "দয়া করে পুনরায় লগইন করুন।" });
    }

    const newName = String(body.name || found.name).trim();
    const newEmail = String(body.email || found.email).trim().toLowerCase();
    const newPhone = String(body.phone || found.phone).trim();
    if (!newName || !newEmail || !newEmail.includes("@") || !newPhone) {
      return jsonOut({ ok: false, error: "সঠিক নাম, ইমেইল ও মোবাইল নম্বর দিন।" });
    }

    let finalPass = found.password;
    const newPass = String(body.new_password || "").trim();
    if (newPass) {
      if (newPass.length < 4) {
        return jsonOut({ ok: false, error: "নতুন পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।" });
      }
      if (String(body.current_password || "").trim() !== found.password) {
        return jsonOut({ ok: false, error: "বর্তমান পাসওয়ার্ডটি সঠিক নয়।" });
      }
      finalPass = newPass;
    }

    const uSheet = ss.getSheetByName(SHEET_USERS);
    uSheet.getRange(found._row, 2).setValue(finalPass);
    uSheet.getRange(found._row, 3, 1, 3).setValues([[newName, newEmail, newPhone]]);
    SpreadsheetApp.flush();

    return jsonOut({
      ok: true,
      message: "প্রোফাইল সফলভাবে আপডেট হয়েছে!",
      user: {
        username: found.username,
        name: newName,
        email: newEmail,
        phone: newPhone,
        plan: found.plan,
        status: found.status,
        expires_at: found.expires_at,
        session_token: found.session_token,
        is_active_sub: isSubscriptionActive(found),
      },
    });
  }

  // ৫. কুপন চেক
  if (action === "check_coupon") {
    const pkgs = getRowsAsObjects(SHEET_PACKAGES);
    const pkg = pkgs.find((p) => p.id === String(body.package_id || "").trim());
    if (!pkg) return jsonOut({ valid: false, message: "প্যাকেজ পাওয়া যায়নি।" });
    return jsonOut(checkCoupon(body.coupon_code, pkg.price));
  }

  // ৫. bKash পেমেন্ট তৈরি (ভেরিফায়েড ইউজারের জন্য)
  if (action === "create_bkash_payment") {
    const uname = String(body.username || "").trim().toLowerCase();
    const token = String(body.session_token || "").trim();
    const pkgId = String(body.package_id || "").trim();
    const users = getRowsAsObjects(SHEET_USERS);
    const user = users.find((u) => u.username.toLowerCase() === uname);
    if (!user || !token || user.session_token !== token) {
      return jsonOut({ ok: false, error: "দয়া করে পুনরায় লগইন করুন।" });
    }
    const pkgs = getRowsAsObjects(SHEET_PACKAGES);
    const pkg = pkgs.find((p) => p.id === pkgId);
    if (!pkg) return jsonOut({ ok: false, error: "প্যাকেজ পাওয়া যায়নি।" });

    const res = createBkashPayment(user, pkg, body.coupon_code || "", body.return_url || "");
    if (res && res.bkashURL) {
      return jsonOut({ ok: true, bkashURL: res.bkashURL });
    }
    return jsonOut({ ok: false, error: res.statusMessage || res.error || "bKash পেমেন্ট শুরু করা যায়নি।" });
  }

  return jsonOut({ ok: false, error: "Invalid action" });
}
