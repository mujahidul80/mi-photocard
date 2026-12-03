(function () {
  window.mountMiTvStudio = function (container, mode) {
    if (!container) return;
    const activeMode = mode === "bulk" ? "bulk" : "card";

    container.innerHTML = `
      <style>
        .tvs-wrap { color: #0f172a; }
        .dark .tvs-wrap { color: #e2e8f0; }
        .tvs-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 18px; align-items: start; }
        @media (max-width: 860px) { .tvs-grid { grid-template-columns: 1fr; } }
        .tvs-card {
          background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px;
          padding: 14px; margin-bottom: 12px;
        }
        .dark .tvs-card { background: #111827; border-color: #1f2937; }
        .tvs-card h3 { margin: 0 0 10px; font-size: 14px; font-weight: 700; color: #4f46e5; }
        .dark .tvs-card h3 { color: #818cf8; }
        .tvs-themes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
        .tvs-theme-btn, .tvs-sub-btn {
          padding: 8px 6px; border-radius: 8px; border: 1px solid #e2e8f0;
          background: #f8fafc; color: #334155; font-size: 12px; font-weight: 600; cursor: pointer;
        }
        .dark .tvs-theme-btn, .dark .tvs-sub-btn { background: #0b0f19; border-color: #1f2937; color: #cbd5e1; }
        .tvs-theme-btn.active, .tvs-sub-btn.active { background: #4f46e5; color: #fff; border-color: #4f46e5; }
        .tvs-row { margin-bottom: 10px; }
        .tvs-row label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; }
        .tvs-row input[type="text"], .tvs-row input[type="date"], .tvs-row input[type="number"],
        .tvs-row select, .tvs-row textarea, .tvs-row input[type="file"] {
          width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid #cbd5e1;
          background: #f8fafc; color: #0f172a; font-size: 13px; box-sizing: border-box;
        }
        .dark .tvs-row input[type="text"], .dark .tvs-row input[type="date"], .dark .tvs-row input[type="number"],
        .dark .tvs-row select, .dark .tvs-row textarea, .dark .tvs-row input[type="file"] {
          background: #0b0f19; border-color: #1f2937; color: #e2e8f0;
        }
        .tvs-canvas-box {
          background: #0b0f19; border: 1px solid #1f2937; border-radius: 16px; padding: 12px;
          position: sticky; top: 80px; text-align: center;
        }
        .tvs-canvas-box canvas {
          width: 100%; height: auto; max-height: 64vh; object-fit: contain;
          border-radius: 10px; touch-action: none; cursor: grab; background: #000;
        }
        .tvs-btn {
          border: 0; border-radius: 10px; padding: 11px 16px; font-weight: 700;
          font-size: 13.5px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        }
        .tvs-btn-primary { background: #4f46e5; color: #fff; }
        .tvs-btn-green { background: #059669; color: #fff; }
        .tvs-bulk-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
          gap: 8px; margin-top: 12px; max-height: 300px; overflow-y: auto;
        }
        .tvs-bulk-item {
          border: 1px solid #e2e8f0; border-radius: 8px; padding: 6px; background: #f8fafc; text-align: center;
        }
        .dark .tvs-bulk-item { background: #0b0f19; border-color: #1f2937; }
        .tvs-bulk-item img { width: 100%; height: 68px; object-fit: cover; border-radius: 5px; }
        .tvs-pin-overlay {
          position: fixed; inset: 0; z-index: 99999; background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(6px); display: none; align-items: center; justify-content: center; padding: 16px;
        }
        .tvs-pin-box {
          width: 100%; max-width: 340px; background: #ffffff; color: #0f172a;
          border-radius: 16px; padding: 22px; text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,0.3);
        }
        .dark .tvs-pin-box { background: #111827; color: #f8fafc; border: 1px solid #1f2937; }
        .tvs-pin-box input {
          width: 100%; padding: 10px; border-radius: 10px; border: 1.5px solid #cbd5e1;
          text-align: center; font-size: 18px; letter-spacing: 4px; margin: 12px 0; box-sizing: border-box;
        }
        .dark .tvs-pin-box input { background: #0b0f19; border-color: #334155; color: #fff; }
      </style>

      <div class="tvs-wrap">
        <div id="tvsPaneCard" style="display:${activeMode === "card" ? "block" : "none"};">
          <div class="tvs-grid">
            <div>
              <div class="tvs-card">
                <h3>১. মোড ও চ্যানেল ডিজাইন</h3>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
                  <button type="button" class="tvs-sub-btn active" id="tvsSubDate">তারিখ কার্ড</button>
                  <button type="button" class="tvs-sub-btn" id="tvsSubNews">সংবাদ হেডলাইন</button>
                </div>
                <div class="tvs-themes">
                  <button type="button" class="tvs-theme-btn active" data-theme="1">একাত্তর টিভি</button>
                  <button type="button" class="tvs-theme-btn" data-theme="2">Red Alert</button>
                  <button type="button" class="tvs-theme-btn" data-theme="3">Matrix</button>
                  <button type="button" class="tvs-theme-btn" data-theme="4">Blue Grid</button>
                  <button type="button" class="tvs-theme-btn" data-theme="5">Minimal</button>
                  <button type="button" class="tvs-theme-btn" data-theme="6">National</button>
                </div>
              </div>

              <div class="tvs-card">
                <h3>২. ব্যাকগ্রাউন্ড ও লোগো</h3>
                <div class="tvs-row"><label>ব্যাকগ্রাউন্ড ছবি আপলোড:</label><input type="file" id="tvsBgIn" accept="image/*" /></div>
                <div class="tvs-row"><label>কাস্টম লোগো আপলোড (পাসওয়ার্ড মুক্ত):</label><input type="file" id="tvsLogoIn" accept="image/*" /></div>
                <div class="tvs-row">
                  <label>লোগো সাইজ: <span id="tvsLogoZoomVal">1.0x</span></label>
                  <input type="range" id="tvsLogoZoom" min="0.4" max="2.2" step="0.05" value="1" style="width:100%;" />
                </div>
              </div>

              <div class="tvs-card">
                <h3>৩. ইমেজ টিউনিং ও ফিল্টার</h3>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <div><label style="font-size:11px;">উজ্জ্বলতা: <span id="tvsBriV">100%</span></label><input type="range" id="tvsBri" min="40" max="180" value="100" style="width:100%;" /></div>
                  <div><label style="font-size:11px;">কনট্রাস্ট: <span id="tvsConV">100%</span></label><input type="range" id="tvsCon" min="60" max="180" value="100" style="width:100%;" /></div>
                  <div><label style="font-size:11px;">স্যাচুরেশন: <span id="tvsSatV">100%</span></label><input type="range" id="tvsSat" min="0" max="200" value="100" style="width:100%;" /></div>
                  <div><label style="font-size:11px;">ব্লার: <span id="tvsBluV">0px</span></label><input type="range" id="tvsBlu" min="0" max="15" value="0" style="width:100%;" /></div>
                </div>
                <label style="display:flex;align-items:center;gap:6px;margin-top:8px;font-size:12px;font-weight:600;cursor:pointer;">
                  <input type="checkbox" id="tvsVig" checked /> ডার্ক ভিনিয়েট লেয়ার (লেখা স্পষ্ট রাখার জন্য)
                </label>
              </div>

              <div class="tvs-card">
                <h3>৪. তথ্য ও সংবাদ বিবরণ</h3>
                <div style="display:flex;gap:14px;margin-bottom:10px;font-size:12.5px;font-weight:600;">
                  <label style="cursor:pointer;"><input type="checkbox" id="tvsLive" /> LIVE</label>
                  <label style="cursor:pointer;"><input type="checkbox" id="tvsBreaking" /> BREAKING NEWS</label>
                </div>
                <div id="tvsDateBox">
                  <div class="tvs-row"><label>ইংরেজি তারিখ (ফাঁকা রাখলে আজকের দিন):</label><input type="date" id="tvsDate" /></div>
                  <div class="tvs-row"><label>হিজরি দিন সমন্বয় (+১ বা -১):</label><input type="number" id="tvsHijriOff" value="0" /></div>
                </div>
                <div id="tvsNewsBox" style="display:none;">
                  <div class="tvs-row"><label>প্রধান শিরোনাম:</label><input type="text" id="tvsHead" placeholder="সংবাদের প্রধান শিরোনাম..." /></div>
                  <div class="tvs-row">
                    <label>বিস্তারিত বিবরণ (সাইজ: <span id="tvsSubSzV">28px</span>)</label>
                    <input type="range" id="tvsSubSz" min="18" max="48" value="28" style="width:100%;margin-bottom:6px;" />
                    <textarea id="tvsSub" rows="3" placeholder="বিস্তারিত সংবাদ লিখুন..."></textarea>
                  </div>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <button type="button" class="tvs-btn tvs-btn-primary" id="tvsResetPos">🔄 রিসেট পজিশন</button>
                <button type="button" class="tvs-btn tvs-btn-green" id="tvsDownloadCard">📥 কার্ড ডাউনলোড</button>
              </div>
            </div>

            <div class="tvs-canvas-box">
              <canvas id="tvsCanvas" width="1080" height="1080"></canvas>
              <div style="margin-top:8px;font-size:11.5px;color:#38bdf8;">💡 ছবি টেনে সরান এবং মাউস হুইল / দুই আঙুলে জুম করুন।</div>
            </div>
          </div>
        </div>

        <div id="tvsPaneBulk" style="display:${activeMode === "bulk" ? "block" : "none"};">
          <div class="tvs-card">
            <h3>বাল্ক ওয়াটারমার্ক স্টুডিও (একসাথে অনেক ছবিতে লোগো বসান)</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
              <div class="tvs-row"><label>একাধিক ছবি সিলেক্ট করুন:</label><input type="file" id="tvsBulkFiles" multiple accept="image/*" /></div>
              <div class="tvs-row"><label>ওয়াটারমার্ক লোগো আপলোড (পাসওয়ার্ড মুক্ত):</label><input type="file" id="tvsBulkLogo" accept="image/*" /></div>
              <div class="tvs-row">
                <label>লোগোর অবস্থান:</label>
                <select id="tvsBulkPos">
                  <option value="top-right">উপরের ডান কোণে (Top Right)</option>
                  <option value="top-left">উপরের বাম কোণে (Top Left)</option>
                  <option value="bottom-right">নিচের ডান কোণে (Bottom Right)</option>
                  <option value="bottom-left">নিচের বাম কোণে (Bottom Left)</option>
                  <option value="center">ছবির একদম মাঝে (Center)</option>
                </select>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:6px 0 12px;">
              <div><label style="font-size:12px;font-weight:600;">লোগো সাইজ</label><input type="range" id="tvsBulkScale" min="0.06" max="0.45" step="0.02" value="0.22" style="width:100%;" /></div>
              <div><label style="font-size:12px;font-weight:600;">অপাসিটি</label><input type="range" id="tvsBulkAlpha" min="0.2" max="1" step="0.05" value="0.9" style="width:100%;" /></div>
            </div>
            <div style="background:#0b0f19;border-radius:12px;padding:10px;text-align:center;margin-bottom:12px;">
              <div id="tvsBulkStat" style="font-size:12px;color:#38bdf8;margin-bottom:6px;">প্রথম ছবির লাইভ প্রিভিউ:</div>
              <canvas id="tvsBulkPreview" style="max-width:100%;max-height:320px;border-radius:8px;"></canvas>
            </div>
            <button type="button" class="tvs-btn tvs-btn-green" id="tvsBulkDownAll" style="width:100%;">⚡ সব ছবি একসাথে ডাউনলোড</button>
            <div id="tvsBulkProg" style="margin-top:8px;font-size:13px;color:#4f46e5;font-weight:700;text-align:center;"></div>
            <div class="tvs-bulk-grid" id="tvsBulkList" style="display:none;"></div>
          </div>
        </div>
      </div>

      <div class="tvs-pin-overlay" id="tvsPinModal">
        <div class="tvs-pin-box">
          <h3 style="margin:0 0 6px;font-size:18px;font-weight:800;color:#4f46e5;">লোগো ভেরিফিকেশন</h3>
          <p style="margin:0;font-size:13px;color:#64748b;">ডিফল্ট লোগো ব্যবহার করে ডাউনলোডের জন্য সিকিউরিটি পাসওয়ার্ড দিন:</p>
          <input type="password" id="tvsPinInput" maxlength="10" placeholder="••••" autocomplete="off" />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" class="tvs-btn" id="tvsPinCancel" style="background:#e2e8f0;color:#0f172a;">বাতিল</button>
            <button type="button" class="tvs-btn tvs-btn-primary" id="tvsPinConfirm">নিশ্চিত করুন</button>
          </div>
        </div>
      </div>
    `;

    const $ = (id) => container.querySelector("#" + id);
    const DEFAULT_LOGO_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBf15DyUEuscZ6w0b08NrhlMpytWlwd4-fzbfIm23s1pUs-A5gDY0h6LyzChhbcrfQmwBg3_F5koJ_uSisT9FwiffyBA914ZB6PUVrNvl4f7_jsBGr2q_fMfov2uc3ReC2oYQCAraMKL3P_nyZUShsV8hXi-jtyqzifwmbR8FAyYX-DJpQbDF7YTimgA/s320/logo_1771581604.webp";
    const LOGO_STORE_KEY = "mi_tv_studio_custom_logo";
    const REQUIRED_PIN = "2233";

    let subMode = "date";
    let theme = 1;
    let bgImg = null;
    let logoImg = new Image();
    const savedLogo = localStorage.getItem(LOGO_STORE_KEY);
    let isCustomLogoActive = Boolean(savedLogo);
    let isPinUnlocked = false;
    let pendingAction = null;

    function makeLogoTransparent(imgEl, cb) {
      try {
        const w = imgEl.naturalWidth || imgEl.width;
        const h = imgEl.naturalHeight || imgEl.height;
        if (!w || !h) return cb(imgEl);
        const oc = document.createElement("canvas");
        oc.width = w; oc.height = h;
        const octx = oc.getContext("2d");
        octx.drawImage(imgEl, 0, 0);
        const imgData = octx.getImageData(0, 0, w, h);
        const d = imgData.data;
        const r0 = d[0], g0 = d[1], b0 = d[2], a0 = d[3];
        if (a0 < 20) return cb(imgEl);
        const isLight = r0 > 220 && g0 > 220 && b0 > 220;
        const isDark = r0 < 35 && g0 < 35 && b0 < 35;
        if (isLight || isDark) {
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            if ((isLight && r > 215 && g > 215 && b > 215) || (isDark && r < 35 && g < 35 && b < 35)) {
              d[i + 3] = 0;
            }
          }
          octx.putImageData(imgData, 0, 0);
          const clean = new Image();
          clean.onload = () => cb(clean);
          clean.src = oc.toDataURL("image/png");
          return;
        }
        cb(imgEl);
      } catch { cb(imgEl); }
    }

    function loadLogoSource(src) {
      const base = window.location.pathname.startsWith("/Clone") ? "/Clone" : "";
      const fetchUrl = /^https?:\/\//i.test(src) ? `${base}/api/proxy-image?url=${encodeURIComponent(src)}` : src;
      fetch(fetchUrl)
        .then((r) => r.blob())
        .then((blob) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const im = new Image();
            im.onload = () => makeLogoTransparent(im, (clean) => { logoImg = clean; draw(); drawBulkPreview(); });
            im.src = reader.result;
          };
          reader.readAsDataURL(blob);
        })
        .catch(() => {
          const im = new Image();
          im.crossOrigin = "anonymous";
          im.onload = () => makeLogoTransparent(im, (clean) => { logoImg = clean; draw(); drawBulkPreview(); });
          im.src = src;
        });
    }

    loadLogoSource(savedLogo || DEFAULT_LOGO_URL);

    function runWithPinCheck(fn) {
      if (window.__miCanDownload && !window.__miCanDownload()) return;
      if (isCustomLogoActive || isPinUnlocked) {
        fn();
        return;
      }
      pendingAction = fn;
      $("tvsPinInput").value = "";
      $("tvsPinModal").style.display = "flex";
      $("tvsPinInput").focus();
    }

    $("tvsPinCancel").onclick = () => { $("tvsPinModal").style.display = "none"; pendingAction = null; };
    function confirmPin() {
      if ($("tvsPinInput").value.trim() === REQUIRED_PIN) {
        isPinUnlocked = true;
        const fn = pendingAction;
        $("tvsPinModal").style.display = "none";
        pendingAction = null;
        if (fn) fn();
      } else {
        alert("ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিন।");
        $("tvsPinInput").value = "";
        $("tvsPinInput").focus();
      }
    }
    $("tvsPinConfirm").onclick = confirmPin;
    $("tvsPinInput").onkeyup = (e) => { if (e.key === "Enter") confirmPin(); };

    const canvas = $("tvsCanvas");
    const ctx = canvas.getContext("2d");
    let logoZoom = 1, subSz = 28, bri = 100, con = 100, sat = 100, blu = 0;
    let bgZoom = 1, bgPanX = 0, bgPanY = 0, isPan = false, panX0 = 0, panY0 = 0, pinch0 = null, z0 = 1;

    const toBn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
    const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

    function bnDate(d) {
      const day = d.getDate(), m = d.getMonth() + 1, y = d.getFullYear();
      const by = (m < 4 || (m === 4 && day < 14)) ? y - 594 : y - 593;
      const ms = ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"];
      const dm = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, isLeap(y) ? 30 : 29, 30];
      let diff = Math.floor((d - new Date(y, 3, 14)) / 86400000);
      if (diff < 0) { diff = Math.floor((d - new Date(y - 1, 3, 14)) / 86400000); dm[10] = isLeap(y - 1) ? 30 : 29; }
      let tot = 0, bd = 1, bm = 0;
      for (let i = 0; i < 12; i++) { if (diff < tot + dm[i]) { bm = i; bd = diff - tot + 1; break; } tot += dm[i]; }
      return `${toBn(bd)} ${ms[bm]} ${toBn(by)}`;
    }

    function hijriDate(d, off) {
      const x = new Date(d); x.setDate(x.getDate() + (parseInt(off || 0, 10) || 0));
      const hm = ["মহররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি", "জমাদিউল আউয়াল", "জমাদিউস সানি", "রজব", "শাবান", "রমজান", "শাওয়াল", "জিলকদ", "জিলহজ"];
      try {
        const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(x);
        let hd = 1, hmo = 1, hy = 1446;
        parts.forEach((p) => { if (p.type === "day") hd = p.value; if (p.type === "month") hmo = parseInt(p.value, 10); if (p.type === "year") hy = p.value; });
        return `${toBn(hd)} ${hm[hmo - 1] || ""} ${toBn(hy)} হিজরি`;
      } catch { return ""; }
    }

    function wrapLines(c, txt, maxW) {
      const out = [];
      String(txt || "").split("\n").forEach((para) => {
        let line = "";
        para.split(" ").forEach((w) => {
          if (!w) return;
          const t = line ? line + " " + w : w;
          if (c.measureText(t).width < maxW) line = t;
          else { if (line) out.push(line); line = w; }
        });
        if (line) out.push(line);
      });
      return out;
    }

    function draw() {
      const W = 1080, H = 1080;
      const showLive = $("tvsLive").checked, showBrk = $("tvsBreaking").checked, vig = $("tvsVig").checked;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = theme === 4 ? "#020e17" : "#0d0203";
      ctx.fillRect(0, 0, W, H);

      if (bgImg) {
        ctx.save();
        ctx.filter = `brightness(${bri}%) contrast(${con}%) saturate(${sat}%) blur(${blu}px)`;
        if (theme === 3 || theme === 4) {
          ctx.strokeStyle = theme === 4 ? "#38bdf8" : "#ef4444"; ctx.lineWidth = 6;
          ctx.strokeRect(50, 110, W - 100, H - 340);
          ctx.beginPath(); ctx.rect(50, 110, W - 100, H - 340); ctx.clip();
        }
        const ratio = Math.max(W / bgImg.width, H / bgImg.height);
        const fw = bgImg.width * ratio * bgZoom, fh = bgImg.height * ratio * bgZoom;
        ctx.drawImage(bgImg, (W - fw) / 2 + bgPanX, (H - fh) / 2 + bgPanY, fw, fh);
        ctx.restore();
        if (vig) {
          const g = ctx.createLinearGradient(0, H - 550, 0, H);
          g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, "rgba(2,6,10,0.65)"); g.addColorStop(1, "rgba(0,0,0,0.95)");
          ctx.fillStyle = g; ctx.fillRect(0, H - 550, W, 550);
        }
      } else {
        ctx.fillStyle = "#071724"; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#38bdf8"; ctx.font = "bold 32px 'Hind Siliguri', sans-serif"; ctx.textAlign = "center";
        ctx.fillText("একটি ব্যাকগ্রাউন্ড ছবি আপলোড করুন", W / 2, H / 2);
      }

      if (showLive) {
        ctx.fillStyle = theme === 4 ? "#0284c7" : "#dc2626";
        ctx.fillRect(W - 170, 50, 120, 42);
        ctx.fillStyle = "#fff"; ctx.font = "bold 22px 'Hind Siliguri', sans-serif"; ctx.textAlign = "center";
        ctx.fillText("● LIVE", W - 110, 78);
      }

      const isNews = subMode === "news";
      const head = $("tvsHead").value.trim() || "এখানে সংবাদের প্রধান শিরোনাম থাকবে";
      const sub = $("tvsSub").value.trim();
      ctx.font = "bold 44px 'Hind Siliguri', sans-serif";
      const hLines = isNews ? wrapLines(ctx, head, 920) : [];
      ctx.font = `500 ${subSz}px 'Hind Siliguri', sans-serif`;
      const sLines = (isNews && sub) ? wrapLines(ctx, sub, 920) : [];
      const sLH = Math.round(subSz * 1.36);
      const bH = isNews ? Math.max((hLines.length * 54) + (sLines.length * sLH) + (showBrk ? 60 : 20) + 60, 220) : 310;
      const bY = H - bH - 20;

      if (theme === 1) {
        const eg = ctx.createLinearGradient(0, bY, 0, H);
        eg.addColorStop(0, "rgba(130,0,0,0.96)"); eg.addColorStop(1, "rgba(45,0,0,1)");
        ctx.fillStyle = eg; ctx.fillRect(0, bY, W, bH + 20);
        ctx.fillStyle = "#fff"; ctx.fillRect(0, bY, W, 4);
        ctx.fillStyle = "#facc15"; ctx.fillRect(0, bY + 4, W, 2);
      } else if (theme === 2) {
        ctx.fillStyle = "#fff"; ctx.fillRect(30, bY + (showBrk ? 40 : 10), W - 60, bH - (showBrk ? 40 : 10));
        if (showBrk) {
          ctx.fillStyle = "#dc2626"; ctx.fillRect(30, bY, 330, 52);
          ctx.fillStyle = "#fff"; ctx.font = "bold 28px 'Hind Siliguri', sans-serif"; ctx.textAlign = "left";
          ctx.fillText("BREAKING NEWS", 50, bY + 36);
        }
        ctx.fillStyle = "#991b1b"; ctx.fillRect(30, H - 30, W - 60, 10);
      } else if (theme === 3) {
        ctx.fillStyle = "#1e0407"; ctx.fillRect(40, bY, W - 80, bH);
        ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 4; ctx.strokeRect(40, bY, W - 80, bH);
      } else if (theme === 4) {
        ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fillRect(40, bY, W - 80, bH);
        ctx.fillStyle = "#0284c7"; ctx.fillRect(40, H - 30, W - 80, 10);
      } else if (theme === 5) {
        ctx.fillStyle = "rgba(10,1,2,0.95)"; ctx.fillRect(40, bY, W - 80, bH);
        ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3; ctx.strokeRect(40, bY, W - 80, bH);
      } else {
        ctx.fillStyle = "#031c12"; ctx.fillRect(30, bY, W - 60, bH);
        ctx.fillStyle = "#dc2626"; ctx.fillRect(30, bY, W - 60, 10);
        ctx.fillStyle = "#16a34a"; ctx.fillRect(30, bY + 10, W - 60, 4);
      }

      if (logoImg && (logoImg.naturalWidth > 0 || logoImg.width > 0)) {
        const lW = 210 * logoZoom;
        const lH = lW * ((logoImg.naturalHeight || logoImg.height) / (logoImg.naturalWidth || logoImg.width));
        const lX = theme === 1 ? (W - lW) / 2 : (W - lW - 55);
        const lY = bY - lH / 2 + (theme === 1 ? 0 : 5);
        ctx.drawImage(logoImg, lX, lY, lW, lH);
      }

      const tCol = (theme === 2 || theme === 4) ? "#0f172a" : "#ffffff";
      const sCol = (theme === 2 || theme === 4) ? "#334155" : "#f1f5f9";
      ctx.textAlign = "center";

      if (!isNews) {
        const d = $("tvsDate").value ? new Date($("tvsDate").value) : new Date();
        const wdays = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
        const gmos = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
        ctx.fillStyle = theme === 2 ? "#dc2626" : (theme === 4 ? "#0284c7" : "#fde047");
        ctx.font = "bold 56px 'Hind Siliguri', sans-serif";
        ctx.fillText("আজ " + wdays[d.getDay()], W / 2, bY + 100);
        ctx.fillStyle = tCol; ctx.font = "bold 42px 'Hind Siliguri', sans-serif";
        ctx.fillText(`${toBn(d.getDate())} ${gmos[d.getMonth()]} ${toBn(d.getFullYear())} , ${bnDate(d)}`, W / 2, bY + 175);
        ctx.font = "bold 40px 'Hind Siliguri', sans-serif";
        ctx.fillText(hijriDate(d, $("tvsHijriOff").value), W / 2, bY + 245);
      } else {
        ctx.fillStyle = tCol; ctx.font = "bold 44px 'Hind Siliguri', sans-serif";
        let y = bY + (showBrk ? 90 : 65) + (theme === 1 ? 15 : 0);
        hLines.forEach((l) => { ctx.fillText(l, W / 2, y); y += 54; });
        if (sLines.length) {
          ctx.fillStyle = sCol; ctx.font = `500 ${subSz}px 'Hind Siliguri', sans-serif`; y += 8;
          sLines.forEach((l) => { ctx.fillText(l, W / 2, y); y += sLH; });
        }
      }
    }

    $("tvsSubDate").onclick = () => { subMode = "date"; $("tvsSubDate").classList.add("active"); $("tvsSubNews").classList.remove("active"); $("tvsDateBox").style.display = "block"; $("tvsNewsBox").style.display = "none"; draw(); };
    $("tvsSubNews").onclick = () => { subMode = "news"; $("tvsSubNews").classList.add("active"); $("tvsSubDate").classList.remove("active"); $("tvsNewsBox").style.display = "block"; $("tvsDateBox").style.display = "none"; draw(); };

    container.querySelectorAll(".tvs-theme-btn").forEach((b) => {
      b.onclick = () => {
        theme = Number(b.dataset.theme);
        container.querySelectorAll(".tvs-theme-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); draw();
      };
    });

    $("tvsBgIn").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const im = new Image(); im.onload = () => { bgImg = im; bgZoom = 1; bgPanX = 0; bgPanY = 0; draw(); };
      im.src = URL.createObjectURL(f);
    };
    const onLogo = (f) => {
      if (!f) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        isCustomLogoActive = true;
        try { localStorage.setItem(LOGO_STORE_KEY, dataUrl); } catch {}
        loadLogoSource(dataUrl);
      };
      reader.readAsDataURL(f);
    };
    $("tvsLogoIn").onchange = (e) => onLogo(e.target.files[0]);
    $("tvsBulkLogo").onchange = (e) => onLogo(e.target.files[0]);

    $("tvsLogoZoom").oninput = (e) => { logoZoom = parseFloat(e.target.value); $("tvsLogoZoomVal").textContent = logoZoom.toFixed(1) + "x"; draw(); };
    $("tvsBri").oninput = (e) => { bri = e.target.value; $("tvsBriV").textContent = bri + "%"; draw(); };
    $("tvsCon").oninput = (e) => { con = e.target.value; $("tvsConV").textContent = con + "%"; draw(); };
    $("tvsSat").oninput = (e) => { sat = e.target.value; $("tvsSatV").textContent = sat + "%"; draw(); };
    $("tvsBlu").oninput = (e) => { blu = e.target.value; $("tvsBluV").textContent = blu + "px"; draw(); };
    $("tvsSubSz").oninput = (e) => { subSz = parseInt(e.target.value, 10); $("tvsSubSzV").textContent = subSz + "px"; draw(); };
    ["tvsVig", "tvsLive", "tvsBreaking", "tvsDate", "tvsHijriOff", "tvsHead", "tvsSub"].forEach((id) => { $(id).oninput = draw; $(id).onchange = draw; });
    $("tvsResetPos").onclick = () => { bgZoom = 1; bgPanX = 0; bgPanY = 0; draw(); };

    canvas.onmousedown = (e) => { if (!bgImg) return; isPan = true; const r = 1080 / canvas.getBoundingClientRect().width; panX0 = e.clientX * r - bgPanX; panY0 = e.clientY * r - bgPanY; };
    window.addEventListener("mousemove", (e) => { if (!isPan) return; const r = 1080 / canvas.getBoundingClientRect().width; bgPanX = e.clientX * r - panX0; bgPanY = e.clientY * r - panY0; draw(); });
    window.addEventListener("mouseup", () => { isPan = false; });
    canvas.addEventListener("wheel", (e) => { if (!bgImg) return; e.preventDefault(); bgZoom = Math.min(4, Math.max(0.4, bgZoom * (e.deltaY < 0 ? 1.06 : 0.94))); draw(); }, { passive: false });
    canvas.addEventListener("touchstart", (e) => {
      if (!bgImg) return;
      if (e.touches.length === 1) { isPan = true; const r = 1080 / canvas.getBoundingClientRect().width; panX0 = e.touches[0].clientX * r - bgPanX; panY0 = e.touches[0].clientY * r - bgPanY; }
      else if (e.touches.length === 2) { isPan = false; pinch0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); z0 = bgZoom; }
    }, { passive: false });
    canvas.addEventListener("touchmove", (e) => {
      if (!bgImg) return;
      if (isPan && e.touches.length === 1) { const r = 1080 / canvas.getBoundingClientRect().width; bgPanX = e.touches[0].clientX * r - panX0; bgPanY = e.touches[0].clientY * r - panY0; draw(); e.preventDefault(); }
      else if (e.touches.length === 2 && pinch0) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); bgZoom = Math.min(4, Math.max(0.4, z0 * (d / pinch0))); draw(); e.preventDefault(); }
    }, { passive: false });
    canvas.addEventListener("touchend", () => { isPan = false; pinch0 = null; });

    $("tvsDownloadCard").onclick = () => {
      runWithPinCheck(() => {
        const a = document.createElement("a");
        a.download = "mi-tv-card-" + Date.now() + ".jpg";
        a.href = canvas.toDataURL("image/jpeg", 0.95);
        a.click();
      });
    };

    // Bulk Watermark
    let bulkFiles = [];
    const bPrev = $("tvsBulkPreview"), bCtx = bPrev.getContext("2d");

    function drawWatermarkOn(c, ctx2, w, h) {
      if (!logoImg || !(logoImg.naturalWidth > 0 || logoImg.width > 0)) return;
      const pos = $("tvsBulkPos").value, sc = parseFloat($("tvsBulkScale").value), al = parseFloat($("tvsBulkAlpha").value);
      const lW = w * sc, lH = ((logoImg.naturalHeight || logoImg.height) / (logoImg.naturalWidth || logoImg.width)) * lW;
      const pad = w * 0.03;
      let lx = pad, ly = pad;
      if (pos === "top-right") { lx = w - lW - pad; ly = pad; }
      else if (pos === "bottom-left") { lx = pad; ly = h - lH - pad; }
      else if (pos === "bottom-right") { lx = w - lW - pad; ly = h - lH - pad; }
      else if (pos === "center") { lx = (w - lW) / 2; ly = (h - lH) / 2; }
      ctx2.save(); ctx2.globalAlpha = al; ctx2.drawImage(logoImg, lx, ly, lW, lH); ctx2.restore();
    }

    async function drawBulkPreview() {
      if (!bulkFiles.length) { bCtx.clearRect(0, 0, bPrev.width, bPrev.height); return; }
      const bmp = await createImageBitmap(bulkFiles[0]);
      bPrev.width = bmp.width; bPrev.height = bmp.height;
      bCtx.drawImage(bmp, 0, 0);
      drawWatermarkOn(bPrev, bCtx, bmp.width, bmp.height);
      bmp.close();
    }

    async function downloadSingleBulk(file) {
      const bmp = await createImageBitmap(file);
      const oc = document.createElement("canvas"); oc.width = bmp.width; oc.height = bmp.height;
      const octx = oc.getContext("2d"); octx.drawImage(bmp, 0, 0);
      drawWatermarkOn(oc, octx, oc.width, oc.height);
      const a = document.createElement("a");
      a.download = "wm_" + file.name.replace(/\.[^/.]+$/, "") + ".jpg";
      a.href = oc.toDataURL("image/jpeg", 0.95);
      a.click();
      bmp.close();
    }

    function renderBulkList() {
      const list = $("tvsBulkList");
      if (!bulkFiles.length) { list.style.display = "none"; list.innerHTML = ""; return; }
      list.style.display = "grid"; list.innerHTML = "";
      bulkFiles.forEach((f, idx) => {
        const d = document.createElement("div"); d.className = "tvs-bulk-item";
        d.innerHTML = `<img src="${URL.createObjectURL(f)}"><div style="display:flex;gap:4px;margin-top:5px;"><button type="button" class="tvs-btn tvs-btn-green" style="flex:1;padding:4px;font-size:11px;">#${idx + 1}</button><button type="button" class="tvs-btn" style="background:#dc2626;color:#fff;padding:4px 7px;font-size:11px;">✕</button></div>`;
        const btns = d.querySelectorAll("button");
        btns[0].onclick = () => runWithPinCheck(() => downloadSingleBulk(f));
        btns[1].onclick = () => { bulkFiles.splice(idx, 1); $("tvsBulkStat").textContent = bulkFiles.length ? `${bulkFiles.length}টি ছবি` : "কোনো ছবি নেই"; drawBulkPreview(); renderBulkList(); };
        list.appendChild(d);
      });
    }

    $("tvsBulkFiles").onchange = (e) => {
      bulkFiles = bulkFiles.concat(Array.from(e.target.files));
      $("tvsBulkStat").textContent = `${bulkFiles.length}টি ছবি লোড হয়েছে। প্রথম ছবির প্রিভিউ:`;
      drawBulkPreview(); renderBulkList();
    };
    ["tvsBulkPos", "tvsBulkScale", "tvsBulkAlpha"].forEach((id) => { $(id).oninput = drawBulkPreview; $(id).onchange = drawBulkPreview; });
    $("tvsBulkDownAll").onclick = () => {
      if (!bulkFiles.length) return alert("অনুগ্রহ করে ছবি সিলেক্ট করুন!");
      runWithPinCheck(async () => {
        const btn = $("tvsBulkDownAll"), prog = $("tvsBulkProg"); btn.disabled = true;
        for (let i = 0; i < bulkFiles.length; i++) {
          prog.textContent = `ডাউনলোড হচ্ছে (${i + 1} / ${bulkFiles.length})...`;
          await downloadSingleBulk(bulkFiles[i]);
          await new Promise((r) => setTimeout(r, 600));
        }
        prog.textContent = "সব ছবি সফলভাবে ডাউনলোড হয়েছে ✓"; btn.disabled = false;
      });
    };

    if (document.fonts) document.fonts.ready.then(draw);
    else draw();
  };
})();
