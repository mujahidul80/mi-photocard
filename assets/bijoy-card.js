(function () {
  window.mountMiBijoyCard = function (container) {
    if (!container) return;

    container.innerHTML = `
      <style>
        .bc-wrap { color: #0b2d21; }
        .dark .bc-wrap { color: #f2eee3; }
        .bc-h1 {
          font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;
          font-weight: 800; font-size: 1.7rem; margin: 0 0 4px;
          display: flex; align-items: center; gap: 12px;
        }
        .bc-h1 i { width: 42px; height: 25px; background: #006a4e; position: relative; flex: none; display: inline-block; }
        .bc-h1 i:after { content: ""; position: absolute; left: 14px; top: 5px; width: 14px; height: 14px; border-radius: 50%; background: #e11d3a; }
        .bc-sub { margin: 0 0 18px; color: #5b6a60; font-size: 14px; }
        .dark .bc-sub { color: #9fb0a5; }
        .bc-main { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 18px; align-items: start; }
        @media (max-width: 820px) { .bc-main { grid-template-columns: 1fr; } }
        .bc-stage {
          display: flex; justify-content: center; padding: 14px;
          background: #fbf9f2; border: 1px solid #d8d2c0; border-radius: 10px;
          position: sticky; top: 80px;
        }
        .dark .bc-stage { background: #15201a; border-color: #28382f; }
        @media (max-width: 820px) { .bc-stage { position: relative; top: 0; } }
        #bcMain { max-width: 100%; max-height: 76vh; width: auto; height: auto; touch-action: none; cursor: grab; }
        .bc-panel {
          background: #fbf9f2; border: 1px solid #d8d2c0; border-radius: 10px;
          padding: 16px; display: grid; gap: 12px;
        }
        .dark .bc-panel { background: #15201a; border-color: #28382f; }
        .bc-panel label { font-size: 0.85rem; color: #5b6a60; display: grid; gap: 4px; font-weight: 600; }
        .dark .bc-panel label { color: #9fb0a5; }
        .bc-panel input, .bc-panel textarea, .bc-panel select {
          font: inherit; color: #0b2d21; background: #f2eee3; border: 1px solid #d8d2c0;
          border-radius: 6px; padding: 8px; width: 100%; box-sizing: border-box;
        }
        .dark .bc-panel input, .dark .bc-panel textarea, .dark .bc-panel select {
          color: #f2eee3; background: #0d1511; border-color: #28382f;
        }
        .bc-panel textarea { resize: vertical; min-height: 58px; }
        .bc-panel input[type="color"] { padding: 2px; height: 38px; cursor: pointer; }
        .bc-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .bc-fs { border: 1px solid #d8d2c0; display: grid; gap: 10px; margin: 0; padding: 12px; border-radius: 8px; }
        .dark .bc-fs { border-color: #28382f; }
        .bc-fs legend { padding: 0 6px; font-weight: 700; font-size: 0.9rem; }
        .bc-btn {
          font: inherit; font-weight: 600; border: 0; padding: 12px; cursor: pointer;
          background: #0b4a36; color: #fff; border-radius: 8px; width: 100%;
        }
        .bc-btn.alt { background: transparent; color: #0b2d21; border: 1px solid #d8d2c0; }
        .dark .bc-btn.alt { color: #f2eee3; border-color: #28382f; }
        .bc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin-top: 18px; }
        .bc-t { border: 3px solid transparent; padding: 0; background: none; cursor: pointer; line-height: 0; border-radius: 6px; overflow: hidden; }
        .bc-t canvas { width: 100%; height: auto; }
        .bc-t[aria-pressed="true"] { border-color: #e11d3a; }
      </style>

      <div class="bc-wrap">
        <h1 class="bc-h1"><i></i>বিজয় দিবসের কার্ড বানান</h1>
        <p class="bc-sub">একটি ডিজাইন বেছে নিন, লেখা ও ছবি বদলান, তারপর ডাউনলোড বা শেয়ার করুন।</p>

        <div class="bc-main">
          <div class="bc-stage">
            <canvas id="bcMain" width="1080" height="1080" aria-label="প্রিভিউ"></canvas>
          </div>

          <div class="bc-panel">
            <label>শিরোনাম<textarea id="bcHead"></textarea></label>
            <label>ছোট লেখা<textarea id="bcSub"></textarea></label>
            <label>আপনার নাম / পেজের নাম<input id="bcFoot" value="আপনার নাম" /></label>
            <div class="bc-row">
              <label>লেখার রঙ<input type="color" id="bcTc" /></label>
              <label>হাইলাইট রঙ<input type="color" id="bcAc" /></label>
            </div>
            <div class="bc-row">
              <label>সাইজ
                <select id="bcFmt">
                  <option value="1080x1080">পোস্ট ১:১</option>
                  <option value="1080x1350">পোর্ট্রেট ৪:৫</option>
                  <option value="1080x1920">স্টোরি ৯:১৬</option>
                </select>
              </label>
              <label>লেখার মাপ<input type="range" id="bcFs" min="70" max="130" value="100" /></label>
            </div>
            <fieldset class="bc-fs">
              <legend>আপনার ছবি</legend>
              <input type="file" id="bcPhoto" accept="image/*" />
              <label>ছবির ধরন
                <select id="bcPm">
                  <option value="circle">গোল ফ্রেম</option>
                  <option value="sq">চৌকো ফ্রেম</option>
                  <option value="bg">পুরো ব্যাকগ্রাউন্ড</option>
                </select>
              </label>
              <label>জুম<input type="range" id="bcPz" min="100" max="300" value="100" /></label>
              <div class="bc-row">
                <label>বামে-ডানে<input type="range" id="bcPx" min="-100" max="100" value="0" /></label>
                <label>উপরে-নিচে<input type="range" id="bcPy" min="-100" max="100" value="0" /></label>
              </div>
              <button type="button" class="bc-btn alt" id="bcRm">ছবি সরান</button>
            </fieldset>
            <button type="button" class="bc-btn" id="bcDl">PNG ডাউনলোড</button>
            <button type="button" class="bc-btn alt" id="bcSh">শেয়ার করুন</button>
          </div>
        </div>

        <div class="bc-grid" id="bcGrid" role="list"></div>
      </div>
    `;

    const $ = (id) => container.querySelector("#" + id);
    const T = [
      ["#f2eee3", "#0b4a36", "#0b2d21", "#e11d3a", 0, "মহান বিজয় দিবসের শুভেচ্ছা", "লাল-সবুজের পতাকা উড়ুক সবার ঘরে ঘরে।"],
      ["#0b4a36", "#072d21", "#f2eee3", "#e11d3a", 1, "ফিরে দেখা ১৯৭১", "নয় মাসের যুদ্ধ, ত্রিশ লক্ষ প্রাণ, একটি স্বাধীন দেশ।"],
      ["#e11d3a", "#b3112a", "#f2eee3", "#f2b632", 2, "আমরা ভুলিনি", "যাঁদের রক্তে এই স্বাধীনতা, তাঁদের প্রতি অনন্ত শ্রদ্ধা।"],
      ["#1b1b1b", "#0b4a36", "#f2eee3", "#e11d3a", 3, "জয় বাংলা", "বিজয়ের ৫৫তম বার্ষিকীর শুভেচ্ছা।"],
      ["#f2b632", "#0b4a36", "#1b1b1b", "#e11d3a", 4, "স্বাধীনতার সূর্য", "ঢাকার আকাশে সেদিন প্রথম মুক্ত সকাল।"],
      ["#f2eee3", "#0b4a36", "#1b1b1b", "#e11d3a", 5, "বীরের দেশ, বিজয়ের দেশ", "মুক্তিযোদ্ধাদের সাহসে গড়া আমাদের বাংলাদেশ।"],
      ["#072d21", "#0b4a36", "#f2eee3", "#f2b632", 6, "একটি পতাকার জন্য", "লক্ষ প্রাণের বিনিময়ে পাওয়া লাল-সবুজ।"],
      ["#e8f0ea", "#0b4a36", "#0b2d21", "#e11d3a", 7, "শহীদদের স্মরণে", "বিজয়ের এই দিনে বিনম্র শ্রদ্ধা।"],
      ["#fbe7a1", "#0b4a36", "#14281f", "#e11d3a", 8, "জাতির গর্ব", "১৬ ডিসেম্বর ১৯৭১, বাংলাদেশের বিজয়ের দিন।"],
      ["#0b4a36", "#e11d3a", "#f2eee3", "#f2b632", 9, "বিজয় মানে মাথা উঁচু করে বাঁচা", "এই দিনের মর্যাদা রাখি কাজে, কথায়, ভালোবাসায়।"],
      ["#dfeee6", "#0b4a36", "#0b2d21", "#e11d3a", 10, "মুক্তির গান", "সোনার বাংলায় আজ বিজয়ের উৎসব।"],
      ["#1b1b1b", "#e11d3a", "#f2eee3", "#f2b632", 11, "শুভেচ্ছা জানাই সবাইকে", "আপনার ও পরিবারের জন্য রইল বিজয় দিবসের শুভকামনা।"],
      ["#f2b632", "#e11d3a", "#1b1b1b", "#0b4a36", 12, "আজ বিজয়ের দিন", "গর্বে বুক ভরে বলি, আমি বাংলাদেশি।"],
      ["#0b4a36", "#f2b632", "#f2eee3", "#f2b632", 13, "৫৫ বছরের বিজয়", "এগিয়ে চলুক বাংলাদেশ।"],
      ["#f6efe0", "#e11d3a", "#1b1b1b", "#0b4a36", 14, "লাল সবুজের বাংলাদেশ", "শুভ বিজয় দিবস।"],
      ["#e11d3a", "#0b4a36", "#f2eee3", "#f2eee3", 15, "বিজয় দিবস ২০২৬", "শুভ হোক বিজয়ের প্রতিটি মুহূর্ত।"]
    ];

    let photoImg = null, cur = 0;
    const SERIF = '"Noto Serif Bengali","Hind Siliguri",serif';
    const SANS = '"Hind Siliguri","Noto Sans Bengali",sans-serif';

    function wrap(x, text, maxW) {
      const out = [];
      String(text || "").split("\n").forEach((par) => {
        const words = par.split(" ");
        let line = "";
        words.forEach((w) => {
          const t = line ? line + " " + w : w;
          if (x.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
        });
        out.push(line);
      });
      return out;
    }
    function dot(x, px, py, r, c, a) { x.globalAlpha = a; x.fillStyle = c; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1; }
    function flag(x, px, py, fw) { const fh = fw * 0.6; x.fillStyle = "#006a4e"; x.fillRect(px, py, fw, fh); x.fillStyle = "#f42a41"; x.beginPath(); x.arc(px + fw * 0.45, py + fh / 2, fh * 0.3, 0, Math.PI * 2); x.fill(); }
    function drawPh(x, im, dx, dy, dw, dh, s) {
      const k = Math.max(dw / im.width, dh / im.height) * s.pz, sw = dw / k, sh = dh / k;
      x.drawImage(im, (im.width - sw) / 2 * (1 + s.px), (im.height - sh) / 2 * (1 + s.py), sw, sh, dx, dy, dw, dh);
    }
    function smriti(x, cx, by, sz, c) {
      x.fillStyle = c;
      for (let i = -3; i <= 3; i++) {
        const ht = sz * (1 - Math.abs(i) * 0.12), bx = cx + i * sz * 0.17, bw = sz * 0.13;
        x.beginPath(); x.moveTo(bx - bw / 2, by); x.lineTo(bx + bw / 2, by); x.lineTo(cx + i * sz * 0.07, by - ht); x.fill();
      }
      x.fillRect(cx - sz * 0.7, by - sz * 0.03, sz * 1.4, sz * 0.03);
    }
    function wave(x, y0, th, w, u, k, c, a) {
      x.globalAlpha = a; x.fillStyle = c; x.beginPath();
      for (let i = 0; i <= w; i += 10) x.lineTo(i, y0 + Math.sin(i / (70 * u) + k) * 14 * u);
      for (let j = w; j >= 0; j -= 10) x.lineTo(j, y0 + th + Math.sin(j / (70 * u) + k) * 14 * u);
      x.fill(); x.globalAlpha = 1;
    }

    function render(c, t, s) {
      const w = c.width, h = c.height, x = c.getContext("2d"), u = w / 1080, m = 84 * u;
      const bg = t[0], bd = t[1], ink = s.ink, ac = s.ac, L = t[4], yT = m + 80 * u, sz = 0.34 * w;
      const nf = (z) => { x.font = "800 " + z + "px " + SERIF; };
      const rule = h - m * 0.9 - 66 * u;
      let by, C;

      x.fillStyle = bg; x.fillRect(0, 0, w, h);
      if (photoImg && s.pm === "bg") {
        drawPh(x, photoImg, 0, 0, w, h, s);
        x.globalAlpha = 0.78; x.fillStyle = bg; x.fillRect(0, 0, w, h); x.globalAlpha = 1;
      }
      x.textAlign = "left"; x.textBaseline = "alphabetic";

      switch (L) {
        case 0: nf(sz); x.fillStyle = bd; by = yT + 0.74 * sz; x.fillText("১৬", m, by); dot(x, m + x.measureText("১৬").width + 0.05 * w, by - 0.04 * w, 0.035 * w, ac, 1); C = ["l", "b", "l", 1, 1]; break;
        case 1: { const r1 = 0.14 * w, cy1 = yT + r1; dot(x, m + r1, cy1, r1, ac, 1); nf(0.17 * w); x.fillStyle = bg; x.textAlign = "center"; x.fillText("১৬", m + r1, cy1 + 0.06 * w); x.textAlign = "left"; C = ["l", "b", "l", 1, 1]; break; }
        case 2: x.fillStyle = bd; x.fillRect(0, 0, 30 * u, h); nf(sz); x.strokeStyle = ac; x.lineWidth = 5 * u; x.strokeText("১৬", m, yT + 0.74 * sz); C = ["l", "b", "l", 1, 1]; break;
        case 3: nf(0.24 * w); x.fillStyle = bd; by = yT + 0.74 * 0.24 * w; x.fillText("১৯৭১", m, by); x.fillStyle = ac; x.fillRect(m, by + 28 * u, 120 * u, 12 * u); C = ["l", "b", "l", 1, 1]; break;
        case 4: { const q4 = 0.42 * w; x.fillStyle = bd; x.beginPath(); x.moveTo(w, 0); x.lineTo(w - q4, 0); x.arc(w, 0, q4, Math.PI, Math.PI / 2, true); x.closePath(); x.fill(); nf(sz); x.fillStyle = ac; x.fillText("১৬", m, yT + 0.74 * sz); C = ["l", "b", "l", 1, 1]; break; }
        case 5: x.fillStyle = bd; x.fillRect(w - 72 * u, 0, 24 * u, h); x.fillStyle = ac; x.fillRect(w - 48 * u, 0, 24 * u, h); x.fillStyle = ink; x.fillRect(w - 24 * u, 0, 24 * u, h); C = ["l", "b", "l", 0.82, 1]; break;
        case 6: x.lineWidth = 10 * u; x.strokeStyle = ac; x.beginPath(); x.arc(w / 2, h * 0.47, 0.4 * w, 0, Math.PI * 2); x.stroke(); x.globalAlpha = 0.4; x.beginPath(); x.arc(w / 2, h * 0.47, 0.31 * w, 0, Math.PI * 2); x.stroke(); x.globalAlpha = 1; C = ["c", "m", "c", 0.58, 1]; break;
        case 7: x.save(); x.translate(m * 0.7, h - m); x.rotate(-Math.PI / 2); nf(0.07 * w); x.fillStyle = bd; x.fillText("১৬ ডিসেম্বর ১৯৭১", 0, 0); x.restore(); x.fillStyle = ac; x.fillRect(w - 24 * u, 0, 24 * u, h); C = ["r", "b", "r", 0.85, 1]; break;
        case 8: dot(x, w / 2, rule - 24 * u - 0.08 * w, 0.2 * w, ac, 1); smriti(x, w / 2, rule - 24 * u, 0.3 * w, bd); C = ["c", "t", "c", 1, 1]; break;
        case 9: { const q9 = 0.46 * w; x.fillStyle = bd; x.beginPath(); x.moveTo(w, h); x.lineTo(w - q9, h); x.arc(w, h, q9, Math.PI, 1.5 * Math.PI); x.closePath(); x.fill(); dot(x, w - 0.15 * w, h - 0.15 * w, 0.07 * w, ac, 1); C = ["l", "m", "l", 0.62, 1]; break; }
        case 10: dot(x, w / 2, h * 0.3, 0.1 * w, ac, 1); wave(x, h * 0.33, 34 * u, w, u, 0, bd, 1); wave(x, h * 0.33 + 50 * u, 34 * u, w, u, 1.5, bd, 0.6); wave(x, h * 0.33 + 100 * u, 34 * u, w, u, 3, bd, 0.3); C = ["c", "b", "c", 1, 1]; break;
        case 11: nf(0.26 * w); x.fillStyle = bd; by = yT + 0.8 * 0.26 * w; x.fillText("বিজয়", m, by); x.fillStyle = ac; x.fillRect(m, by + 20 * u, 0.26 * w, 14 * u); C = ["l", "b", "l", 1, 1.08]; break;
        case 12: x.strokeStyle = bd; x.lineWidth = 26 * u; x.strokeRect(30 * u, 30 * u, w - 60 * u, h - 60 * u); [[30, 30], [w / u - 30, 30], [30, h / u - 30], [w / u - 30, h / u - 30]].forEach((p) => dot(x, p[0] * u, p[1] * u, 40 * u, ac, 1)); C = ["c", "m", "c", 0.88, 1]; break;
        case 13: for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const rr = (27 - (i + j) * 1.7) * u; if (rr > 0) dot(x, w - m - i * 52 * u, m + j * 52 * u, rr, bd, 1); } C = ["r", "b", "l", 1, 1]; break;
        case 14: { const sy = rule - 30 * u, sr = 0.3 * w; x.fillStyle = ac; x.beginPath(); x.arc(w / 2, sy, sr, Math.PI, 0); x.fill(); x.fillStyle = bd; x.fillRect(m, sy, w - 2 * m, 8 * u); nf(0.2 * w); x.fillStyle = bg; x.textAlign = "center"; x.fillText("১৬", w / 2, sy - 0.04 * w); x.textAlign = "left"; C = ["l", "t", "l", 1, 1]; break; }
        default: x.fillStyle = bd; x.fillRect(0, 0, w, 60 * u); x.fillStyle = ac; x.fillRect(0, 60 * u, w, 10 * u); x.fillRect(0, h - 14 * u, w, 14 * u); C = ["c", "m", "c", 0.9, 1];
      }

      const fw = 84 * u, fp = C[2], fx = fp === "c" ? w / 2 - fw / 2 : fp === "r" ? w - m - fw : m, yTop = fp === "c" ? yT + 30 * u : yT;
      flag(x, fx, m, fw); x.fillStyle = ink; x.font = "600 " + (32 * u) + "px " + SANS;
      if (fp === "c") { x.textAlign = "center"; x.fillText("বিজয় দিবস ২০২৬", w / 2, m + fw * 0.6 + 40 * u); }
      else if (fp === "r") { x.textAlign = "right"; x.fillText("বিজয় দিবস ২০২৬", fx - 22 * u, m + 36 * u); }
      else x.fillText("বিজয় দিবস ২০২৬", fx + fw + 22 * u, m + 36 * u);

      const hasP = photoImg && s.pm !== "bg", pr = 0.17 * w, pcx = fp === "c" ? w / 2 : fp === "r" ? m + pr : w - m - pr, pcy = (fp === "c" ? yTop : m) + pr;
      if (hasP) {
        const path = () => { x.beginPath(); if (s.pm === "sq") x.rect(pcx - pr, pcy - pr, 2 * pr, 2 * pr); else x.arc(pcx, pcy, pr, 0, Math.PI * 2); };
        x.save(); path(); x.clip(); drawPh(x, photoImg, pcx - pr, pcy - pr, 2 * pr, 2 * pr, s); x.restore();
        x.lineWidth = 8 * u; x.strokeStyle = ac; path(); x.stroke();
      }

      const al = C[0], ax = al === "l" ? m : al === "r" ? w - m : w / 2, mw = (w - 2 * m) * C[3];
      const hf = 0.092 * w * s.fs / 100 * C[4], sf = 0.038 * w * s.fs / 100;
      x.textAlign = al === "l" ? "left" : al === "r" ? "right" : "center";
      x.font = "800 " + hf + "px " + SERIF; const hl = wrap(x, s.head, mw);
      x.font = "400 " + sf + "px " + SANS; const sl = wrap(x, s.sub, mw);
      const tb = hl.length * hf * 1.22 + (s.sub ? 24 * u + sl.length * sf * 1.5 : 0);
      let vp = C[1]; if (hasP && vp === "m") vp = "b";
      let y = vp === "b" ? rule - 40 * u - tb + hf : vp === "m" ? h * 0.5 - tb / 2 + hf - 20 * u : yTop + hf * 0.95;
      if (hasP && vp === "t") y = Math.max(y, pcy + pr + 40 * u + hf);

      x.fillStyle = ink; x.font = "800 " + hf + "px " + SERIF;
      hl.forEach((l) => { x.fillText(l, ax, y); y += hf * 1.22; });
      if (s.sub) { y += 24 * u - hf * 0.22 + sf * 0.5; x.font = "400 " + sf + "px " + SANS; x.globalAlpha = 0.85; sl.forEach((l) => { x.fillText(l, ax, y); y += sf * 1.5; }); x.globalAlpha = 1; }

      x.fillRect(m, rule, w - 2 * m, 3 * u);
      x.font = "600 " + (34 * u) + "px " + SANS; x.fillText(s.foot, ax, h - m * 0.9 - 12 * u);
      if (al === "l") dot(x, w - m - 14 * u, h - m * 0.9 - 24 * u, 14 * u, ac, 1);
      if (al === "r") dot(x, m + 14 * u, h - m * 0.9 - 24 * u, 14 * u, ac, 1);

      // Website Watermark at bottom
      x.save();
      x.textAlign = "center";
      x.globalAlpha = 0.65;
      x.fillStyle = ink;
      x.font = "600 " + (22 * u) + "px " + SANS;
      x.fillText("www.miphotocard.com", w / 2, h - 24 * u);
      x.restore();
    }

    function state() {
      return {
        head: $("bcHead").value, sub: $("bcSub").value, foot: $("bcFoot").value,
        ink: $("bcTc").value, ac: $("bcAc").value, fs: +$("bcFs").value,
        pm: $("bcPm").value, pz: $("bcPz").value / 100, px: $("bcPx").value / 100, py: $("bcPy").value / 100,
      };
    }

    function draw() {
      const p = $("bcFmt").value.split("x"), c = $("bcMain"), s = state();
      c.width = +p[0]; c.height = +p[1]; render(c, T[cur], s);
      container.querySelectorAll(".bc-t canvas").forEach((tc, i) => {
        const o = state(); o.ink = T[i][2]; o.ac = T[i][3]; o.head = T[i][5]; o.sub = T[i][6];
        render(tc, T[i], o);
      });
    }

    function pick(i, reset) {
      cur = i;
      container.querySelectorAll(".bc-t").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      if (reset) { $("bcHead").value = T[i][5]; $("bcSub").value = T[i][6]; }
      $("bcTc").value = T[i][2]; $("bcAc").value = T[i][3]; draw();
    }

    T.forEach((t, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "bc-t";
      b.setAttribute("aria-label", "ডিজাইন " + (i + 1)); b.setAttribute("role", "listitem");
      const c = document.createElement("canvas"); c.width = 300; c.height = 300; b.appendChild(c);
      b.onclick = () => pick(i, true); $("bcGrid").appendChild(b);
    });

    ["bcHead", "bcSub", "bcFoot", "bcTc", "bcAc", "bcFs", "bcFmt", "bcPm", "bcPz", "bcPx", "bcPy"].forEach((id) => {
      $(id).addEventListener("input", draw);
    });
    $("bcPhoto").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const im = new Image();
      im.onload = () => { photoImg = im; $("bcPz").value = 100; $("bcPx").value = 0; $("bcPy").value = 0; draw(); };
      im.src = URL.createObjectURL(f);
    };
    $("bcRm").onclick = () => { photoImg = null; $("bcPhoto").value = ""; draw(); };

    (function () {
      const c = $("bcMain"), cl = (v) => Math.max(-100, Math.min(100, v));
      let d = null, pinch0 = null, z0 = 100;
      c.onpointerdown = (e) => { if (e.pointerType !== "touch") { d = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); } };
      c.onpointerup = () => { d = null; };
      c.onpointermove = (e) => {
        if (!d || !photoImg) return;
        const r = c.getBoundingClientRect();
        $("bcPx").value = cl(+$("bcPx").value - (e.clientX - d[0]) / r.width * 200);
        $("bcPy").value = cl(+$("bcPy").value - (e.clientY - d[1]) / r.height * 200);
        d = [e.clientX, e.clientY]; draw();
      };
      c.addEventListener("wheel", (e) => {
        if (!photoImg) return; e.preventDefault();
        $("bcPz").value = Math.max(100, Math.min(300, +$("bcPz").value + (e.deltaY < 0 ? 12 : -12)));
        draw();
      }, { passive: false });
      c.addEventListener("touchstart", (e) => {
        if (!photoImg) return;
        if (e.touches.length === 1) d = [e.touches[0].clientX, e.touches[0].clientY];
        else if (e.touches.length === 2) { d = null; pinch0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); z0 = +$("bcPz").value; }
      }, { passive: false });
      c.addEventListener("touchmove", (e) => {
        if (!photoImg) return;
        if (d && e.touches.length === 1) {
          const r = c.getBoundingClientRect();
          $("bcPx").value = cl(+$("bcPx").value - (e.touches[0].clientX - d[0]) / r.width * 200);
          $("bcPy").value = cl(+$("bcPy").value - (e.touches[0].clientY - d[1]) / r.height * 200);
          d = [e.touches[0].clientX, e.touches[0].clientY]; draw(); e.preventDefault();
        } else if (e.touches.length === 2 && pinch0) {
          const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          $("bcPz").value = Math.max(100, Math.min(300, Math.round(z0 * (dist / pinch0))));
          draw(); e.preventDefault();
        }
      }, { passive: false });
      c.addEventListener("touchend", () => { d = null; pinch0 = null; });
    })();

    function blob(cb) { $("bcMain").toBlob(cb, "image/png"); }
    $("bcDl").onclick = () => {
      blob((b) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b); a.download = "bijoy-dibos-" + (cur + 1) + ".png"; a.click();
      });
    };
    $("bcSh").onclick = () => {
      blob((b) => {
        const f = new File([b], "bijoy-dibos.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) {
          navigator.share({ files: [f], title: "শুভ বিজয় দিবস" }).catch(() => {});
        } else { $("bcDl").click(); }
      });
    };

    (document.fonts && document.fonts.load
      ? Promise.all([
          document.fonts.load('800 40px "Noto Serif Bengali"', "বিজয়"),
          document.fonts.load('400 40px "Hind Siliguri"', "বিজয়"),
          document.fonts.load('600 40px "Hind Siliguri"', "বিজয়"),
        ])
      : Promise.resolve()
    ).catch(() => {}).then(() => pick(0, true));
  };
})();
