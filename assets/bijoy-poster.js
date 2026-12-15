(function () {
  window.mountMiBijoyPoster = function (container) {
    if (!container) return;

    container.innerHTML = `
      <style>
        .bp-wrap { color: #0f172a; }
        .dark .bp-wrap { color: #eef3ef; }
        .bp-head { margin-bottom: 16px; }
        .bp-head h1 { font-size: 1.55rem; font-weight: 800; margin: 0 0 4px; }
        .bp-head p { margin: 0; font-size: 14px; color: #64748b; }
        .dark .bp-head p { color: #94a3b8; }
        .bp-main { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 18px; align-items: start; }
        @media (max-width: 860px) { .bp-main { grid-template-columns: 1fr; } }
        .bp-stage {
          background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px;
          padding: 14px; display: flex; flex-direction: column; align-items: center;
          position: sticky; top: 80px;
        }
        .dark .bp-stage { background: #111827; border-color: #1f2937; }
        @media (max-width: 860px) { .bp-stage { position: relative; top: 0; } }
        #bpMain { max-width: 100%; max-height: 75vh; width: auto; height: auto; border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.12); touch-action: none; cursor: grab; }
        #bpMain:active { cursor: grabbing; }
        .bp-hint { margin-top: 8px; font-size: 12px; color: #64748b; text-align: center; }
        .bp-panel {
          background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px;
          padding: 16px; display: grid; gap: 11px;
        }
        .dark .bp-panel { background: #111827; border-color: #1f2937; }
        .bp-panel label { font-size: 12.5px; font-weight: 600; color: #475569; display: grid; gap: 4px; }
        .dark .bp-panel label { color: #cbd5e1; }
        .bp-panel input, .bp-panel textarea, .bp-panel select {
          font: inherit; color: #0f172a; background: #f8fafc; border: 1px solid #cbd5e1;
          border-radius: 9px; padding: 8px 10px; font-size: 13.5px; width: 100%; box-sizing: border-box;
        }
        .dark .bp-panel input, .dark .bp-panel textarea, .dark .bp-panel select {
          color: #f8fafc; background: #0b0f19; border-color: #1f2937;
        }
        .bp-panel textarea { resize: vertical; min-height: 54px; }
        .bp-panel input[type="color"] { padding: 2px; height: 38px; cursor: pointer; }
        .bp-fs { border: 1px solid #cbd5e1; border-radius: 12px; padding: 10px 12px; display: grid; gap: 8px; margin: 0; }
        .dark .bp-fs { border-color: #1f2937; }
        .bp-fs legend { font-size: 12.5px; font-weight: 700; padding: 0 6px; color: #006a4e; }
        .dark .bp-fs legend { color: #34d399; }
        .bp-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .bp-btn {
          font: inherit; font-weight: 700; font-size: 13.5px; border: 0; border-radius: 10px;
          padding: 11px 14px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        }
        .bp-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .bp-btn-green { background: #006a4e; color: #fff; }
        .bp-btn-ai { background: linear-gradient(135deg, #4f46e5, #6366f1); color: #fff; }
        .bp-btn-alt { background: #f1f5f9; color: #0f172a; border: 1px solid #cbd5e1; }
        .dark .bp-btn-alt { background: #1e293b; color: #e2e8f0; border-color: #334155; }
        .bp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(115px, 1fr)); gap: 10px; margin-top: 18px; }
        .bp-t {
          border: 2.5px solid transparent; border-radius: 10px; padding: 0; background: none;
          cursor: pointer; line-height: 0; overflow: hidden; transition: 0.15s ease;
        }
        .bp-t canvas { width: 100%; height: auto; border-radius: 8px; }
        .bp-t[aria-pressed="true"] { border-color: #f42a41; transform: scale(1.03); }
        .bp-prog { font-size: 12.5px; font-weight: 600; color: #4f46e5; background: #eef2ff; padding: 8px 10px; border-radius: 8px; display: none; }
        .dark .bp-prog { background: #1e1b4b; color: #a5b4fc; }
      </style>

      <div class="bp-wrap">
        <div class="bp-head">
          <h1>🇧🇩 মহান বিজয় দিবসের ইমেজ বানান (১৬ ডিসেম্বর)</h1>
          <p>পছন্দের ১৬টি টেমপ্লেট থেকে বেছে লেখা ও ছবি বসান, হাত দিয়ে ছবি ছোট-বড় ও সরিয়ে ডাউনলোড বা শেয়ার করুন।</p>
        </div>

        <div class="bp-main">
          <div class="bp-stage">
            <canvas id="bpMain" width="1080" height="1080" aria-label="প্রিভিউ"></canvas>
            <div class="bp-hint">💡 ছবি আপলোড করলে হাত দিয়ে টেনে সরান এবং দুই আঙুলে / মাউস হুইলে ছোট-বড় করুন।</div>
          </div>

          <div class="bp-panel">
            <label>শিরোনাম<textarea id="bpHead"></textarea></label>
            <label>ছোট লেখা<textarea id="bpSub"></textarea></label>
            <label>আপনার নাম / পেজের নাম<input id="bpFoot" value="আপনার নাম" /></label>

            <div class="bp-row">
              <label>লেখার রঙ<input type="color" id="bpTc" /></label>
              <label>হাইলাইট রঙ<input type="color" id="bpAc" /></label>
            </div>

            <div class="bp-row">
              <label>সাইজ
                <select id="bpFmt">
                  <option value="1080x1080">পোস্ট (১:১)</option>
                  <option value="1080x1350">পোর্ট্রেট (৪:৫)</option>
                  <option value="1080x1920">স্টোরি (৯:১৬)</option>
                </select>
              </label>
              <label>লেখার মাপ<input type="range" id="bpFs" min="70" max="140" value="100" /></label>
            </div>

            <fieldset class="bp-fs">
              <legend>আপনার ছবি</legend>
              <input type="file" id="bpPhoto" accept="image/*" />
              <div id="bpPhotoTools" style="display:none;gap:8px;grid-template-columns:1fr auto;">
                <button type="button" class="bp-btn bp-btn-ai" id="bpBgRm" style="padding:8px 10px;font-size:12.5px;">✨ ১-ক্লিকে ব্যাকগ্রাউন্ড রিমুভ</button>
                <button type="button" class="bp-btn bp-btn-alt" id="bpPhotoReset" title="মূল ছবি" style="padding:8px 10px;">↩</button>
              </div>
              <div class="bp-prog" id="bpProg"></div>
              <label>ছবির ধরন
                <select id="bpPm">
                  <option value="circle">গোল ফ্রেম</option>
                  <option value="sq">চৌকো ফ্রেম</option>
                  <option value="bg">পুরো ব্যাকগ্রাউন্ড</option>
                </select>
              </label>
              <label>জুম<input type="range" id="bpPz" min="100" max="300" value="100" /></label>
              <div class="bp-row">
                <label>বামে-ডানে<input type="range" id="bpPx" min="-100" max="100" value="0" /></label>
                <label>উপরে-নিচে<input type="range" id="bpPy" min="-100" max="100" value="0" /></label>
              </div>
              <button type="button" class="bp-btn bp-btn-alt" id="bpRm" style="padding:8px 12px;font-size:12.5px;">ছবি সরান</button>
            </fieldset>

            <div class="bp-row">
              <button type="button" class="bp-btn bp-btn-green" id="bpDl">⬇ PNG ডাউনলোড</button>
              <button type="button" class="bp-btn bp-btn-alt" id="bpSh">🔗 শেয়ার করুন</button>
            </div>
          </div>
        </div>

        <div class="bp-grid" id="bpGrid" role="list"></div>
      </div>
    `;

    const $ = (id) => container.querySelector("#" + id);
    const T = [
      ["#006a4e", "#003d2d", "#f42a41", "#ffffff", 0, "শুভ বিজয় দিবস", "১৬ ডিসেম্বর ১৯৭১ – লাল সবুজের বিজয়"],
      ["#003d2d", "#001a12", "#f6c945", "#ffffff", 1, "বিজয়ের ৫৫ বছর", "গর্বিত বাঙালি, অপ্রতিরোধ্য বাংলাদেশ"],
      ["#f4f1e6", "#e3ddc6", "#f42a41", "#0b3d2e", 2, "মহান বিজয় দিবস", "৩০ লক্ষ শহীদের রক্তে কেনা স্বাধীনতা"],
      ["#f42a41", "#a8111f", "#ffffff", "#ffffff", 3, "জয় বাংলা", "বিজয়ের শুভেচ্ছা সবাইকে"],
      ["#0b2a1f", "#006a4e", "#f42a41", "#ffffff", 4, "রক্তে কেনা স্বাধীনতা", "শহীদদের প্রতি বিনম্র শ্রদ্ধা"],
      ["#006a4e", "#0a8a64", "#f6c945", "#ffffff", 5, "বিজয়ের উল্লাসে", "সবাইকে বিজয় দিবসের শুভেচ্ছা"],
      ["#ffffff", "#e8f3ee", "#006a4e", "#0b2a1f", 0, "১৬ ডিসেম্বর", "আমাদের গর্বের দিন, আমাদের বিজয়"],
      ["#1a1a1a", "#000000", "#f42a41", "#ffffff", 1, "স্মরণ করি বীরদের", "যাঁদের ত্যাগে আমরা স্বাধীন"],
      ["#2b6e55", "#12392b", "#ffffff", "#ffffff", 2, "বিজয় দিবসের শুভেচ্ছা", "লাল সবুজের পতাকা উড়ুক আকাশে"],
      ["#f6c945", "#e0a92a", "#006a4e", "#0b2a1f", 3, "মুক্তির আনন্দ", "বিজয় দিবস ২০২৬"],
      ["#012a20", "#006a4e", "#f6c945", "#ffffff", 4, "সোনার বাংলার বিজয়", "৯ মাসের যুদ্ধ, এক সাগর রক্ত"],
      ["#f42a41", "#c3162b", "#f6c945", "#ffffff", 5, "বিজয় আমাদের", "বাংলাদেশ চিরজীবী হোক"],
      ["#e8f3ee", "#cfe5da", "#f42a41", "#003d2d", 0, "শুভ বিজয় দিবস", "সবার জীবনে আসুক শান্তি ও সমৃদ্ধি"],
      ["#0d3b66", "#051f3a", "#f6c945", "#ffffff", 1, "জয় বাংলা, জয় বঙ্গবন্ধু", "বিজয়ের মাসে শ্রদ্ধাঞ্জলি"],
      ["#006a4e", "#00533d", "#ffffff", "#ffffff", 2, "বিজয়ের গল্প", "আমরা ভুলি না, ভুলব না"],
      ["#fff4e0", "#ffdfa8", "#006a4e", "#5b1010", 3, "ঐতিহাসিক বিজয়", "১৬ ডিসেম্বর – স্বাধীনতার পূর্ণতা"]
    ];

    let photoImg = null, origPhotoBlob = null, origPhotoImg = null, cur = 0;
    const FONT = '"Hind Siliguri","Noto Sans Bengali","Kalpurush",sans-serif';

    function wrap(x, text, maxW) {
      const out = [];
      String(text || "").split("\n").forEach((par) => {
        const words = par.split(" ");
        let line = "";
        words.forEach((w) => {
          const t = line ? line + " " + w : w;
          if (x.measureText(t).width > maxW && line) { out.push(line); line = w; }
          else line = t;
        });
        out.push(line);
      });
      return out;
    }

    function dot(x, px, py, r, c, a) {
      x.globalAlpha = a; x.fillStyle = c; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1;
    }
    function flag(x, px, py, fw) {
      const fh = fw * 0.6;
      x.fillStyle = "#006a4e"; x.fillRect(px, py, fw, fh);
      x.fillStyle = "#f42a41"; x.beginPath(); x.arc(px + fw * 0.45, py + fh / 2, fh * 0.3, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = fw * 0.025; x.strokeRect(px, py, fw, fh);
    }
    function shapla(x, cx, cy, r, c) {
      x.save(); x.translate(cx, cy); x.globalAlpha = 0.9;
      for (let i = 0; i < 9; i++) {
        x.save(); x.rotate((i - 4) * 0.36);
        x.fillStyle = "#fff"; x.strokeStyle = c; x.lineWidth = r * 0.05;
        x.beginPath(); x.ellipse(0, -r * 0.6, r * 0.2, r * 0.6, 0, 0, Math.PI * 2); x.fill(); x.stroke();
        x.restore();
      }
      x.fillStyle = "#f6c945"; x.beginPath(); x.arc(0, -r * 0.1, r * 0.16, 0, Math.PI * 2); x.fill();
      x.restore();
    }
    function smriti(x, cx, by, sz, c) {
      x.fillStyle = c; x.globalAlpha = 0.4;
      for (let i = -3; i <= 3; i++) {
        const ht = sz * (1 - Math.abs(i) * 0.12), bx = cx + i * sz * 0.17, bw = sz * 0.13;
        x.beginPath(); x.moveTo(bx - bw / 2, by); x.lineTo(bx + bw / 2, by); x.lineTo(cx + i * sz * 0.07, by - ht); x.fill();
      }
      x.fillRect(cx - sz * 0.7, by - sz * 0.03, sz * 1.4, sz * 0.03);
      x.globalAlpha = 1;
    }
    function boat(x, cx, cy, sz, c) {
      x.fillStyle = c; x.globalAlpha = 0.9;
      x.beginPath(); x.moveTo(cx - sz / 2, cy); x.quadraticCurveTo(cx, cy + sz * 0.3, cx + sz / 2, cy); x.fill();
      x.beginPath(); x.moveTo(cx, cy - sz * 0.6); x.lineTo(cx, cy); x.lineTo(cx + sz * 0.32, cy); x.fill();
      x.globalAlpha = 1;
    }
    function drawPh(x, im, dx, dy, dw, dh, s) {
      const k = Math.max(dw / im.width, dh / im.height) * s.pz;
      const sw = dw / k, sh = dh / k;
      const sx = (im.width - sw) / 2 * (1 + s.px), sy = (im.height - sh) / 2 * (1 + s.py);
      x.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh);
    }

    function render(c, t, s) {
      const w = c.width, h = c.height, x = c.getContext("2d"), u = w / 1080;
      const g = x.createLinearGradient(0, 0, w * 0.4, h);
      g.addColorStop(0, t[0]); g.addColorStop(1, t[1]);
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      const ac = s.ac || t[2], tc = s.tc || t[3], st = t[4];

      if (photoImg && s.pm === "bg") {
        drawPh(x, photoImg, 0, 0, w, h, s);
        x.globalAlpha = 0.62; x.fillStyle = t[1]; x.fillRect(0, 0, w, h); x.globalAlpha = 1;
      }
      if (st === 0) { dot(x, w * 0.5, h * 0.46, w * 0.36, ac, 0.14); dot(x, w * 0.5, h * 0.46, w * 0.24, ac, 0.16); shapla(x, w * 0.12, h * 0.9, w * 0.09, ac); shapla(x, w * 0.88, h * 0.9, w * 0.09, ac); }
      if (st === 1) { dot(x, w * 0.5, h * 0.78, w * 0.2, ac, 0.25); smriti(x, w * 0.5, h * 0.97, h * 0.3, ac); }
      if (st === 2) {
        x.strokeStyle = ac; x.lineWidth = 8 * u; x.strokeRect(40 * u, 40 * u, w - 80 * u, h - 80 * u);
        x.lineWidth = 2 * u; x.strokeRect(62 * u, 62 * u, w - 124 * u, h - 124 * u);
        for (let i = 0; i <= 20; i++) { const qx = 62 * u + i * (w - 124 * u) / 20; dot(x, qx, 51 * u, 6 * u, ac, 0.9); dot(x, qx, h - 51 * u, 6 * u, ac, 0.9); }
        for (let j = 1; j < 20; j++) { const qy = 62 * u + j * (h - 124 * u) / 20; dot(x, 51 * u, qy, 6 * u, ac, 0.9); dot(x, w - 51 * u, qy, 6 * u, ac, 0.9); }
      }
      if (st === 3) {
        for (let i = 0; i < w; i += 6) { const y0 = h * 0.22 + Math.sin(i / 80) * 28 * u; x.globalAlpha = 0.16; x.fillStyle = ac; x.fillRect(i, y0, 6, h * 0.56); }
        x.globalAlpha = 1; dot(x, w * 0.46, h * 0.5, h * 0.14, ac, 0.25);
      }
      if (st === 4) {
        dot(x, w * 0.5, h * 0.72, w * 0.17, ac, 0.3);
        for (let k = 0; k < 3; k++) {
          x.globalAlpha = 0.2 + k * 0.1; x.fillStyle = ac; x.beginPath(); x.moveTo(0, h);
          for (let i = 0; i <= w; i += 12) x.lineTo(i, h * (0.86 + k * 0.045) + Math.sin(i / (70 * u) + k * 2) * 14 * u);
          x.lineTo(w, h); x.fill();
        }
        x.globalAlpha = 1; boat(x, w * 0.74, h * 0.865, w * 0.14, ac);
      }
      if (st === 5) {
        for (let i = 0; i < 30; i++) dot(x, (i * 163) % w, (i * 271) % (h * 0.6), (3 + (i % 4) * 2) * u, ac, 0.35);
        shapla(x, w * 0.3, h * 0.9, w * 0.11, ac); shapla(x, w * 0.5, h * 0.93, w * 0.13, ac); shapla(x, w * 0.7, h * 0.9, w * 0.11, ac);
      }

      x.textAlign = "center"; x.textBaseline = "alphabetic";
      const bw = 360 * u, bh = 70 * u, by = h * 0.075;
      x.fillStyle = ac; x.beginPath();
      if (x.roundRect) x.roundRect(w / 2 - bw / 2, by, bw, bh, bh / 2); else x.rect(w / 2 - bw / 2, by, bw, bh);
      x.fill();
      x.fillStyle = (ac === "#ffffff" || ac === "#f6c945") ? "#0b2a1f" : "#ffffff";
      x.font = "700 " + (38 * u) + "px " + FONT;
      x.fillText("১৬ ডিসেম্বর", w / 2, by + bh * 0.68);

      flag(x, w / 2 + bw / 2 + 40 * u, by + 8 * u, 130 * u);
      shapla(x, w / 2 - bw / 2 - 90 * u, by + bh * 0.8, 50 * u, ac);

      let top = h * 0.33;
      const hasP = photoImg && s.pm !== "bg";
      if (hasP) {
        const cy = h * 0.3, r = w * 0.15;
        x.save(); x.beginPath();
        if (s.pm === "sq") x.rect(w / 2 - r, cy - r, 2 * r, 2 * r); else x.arc(w / 2, cy, r, 0, Math.PI * 2);
        x.clip(); drawPh(x, photoImg, w / 2 - r, cy - r, 2 * r, 2 * r, s); x.restore();
        x.lineWidth = 8 * u; x.strokeStyle = ac; x.beginPath();
        if (s.pm === "sq") x.rect(w / 2 - r, cy - r, 2 * r, 2 * r); else x.arc(w / 2, cy, r, 0, Math.PI * 2);
        x.stroke();
        top = cy + r + h * 0.06;
      }

      const fs = w * 0.1 * (s.fs / 100);
      x.fillStyle = tc; x.font = "700 " + fs + "px " + FONT;
      const hl = wrap(x, s.head, w * 0.82);
      let y = top + fs;
      if (!hasP) y = h * 0.5 - (hl.length - 1) * fs * 0.55;
      hl.forEach((l) => { x.fillText(l, w / 2, y); y += fs * 1.2; });

      const sf = w * 0.042 * (s.fs / 100);
      x.font = "400 " + sf + "px " + FONT; x.globalAlpha = 0.92;
      y += sf * 0.3; wrap(x, s.sub, w * 0.76).forEach((l) => { x.fillText(l, w / 2, y); y += sf * 1.4; });
      x.globalAlpha = 1;

      x.font = "600 " + (34 * u) + "px " + FONT; x.fillStyle = tc;
      x.fillText(s.foot, w / 2, h - h * 0.06);
      x.fillStyle = ac; x.fillRect(w / 2 - 60 * u, h - h * 0.06 - 56 * u, 120 * u, 5 * u);
    }

    function state() {
      return {
        head: $("bpHead").value, sub: $("bpSub").value, foot: $("bpFoot").value,
        tc: $("bpTc").value, ac: $("bpAc").value, fs: +$("bpFs").value,
        pm: $("bpPm").value, pz: $("bpPz").value / 100, px: $("bpPx").value / 100, py: $("bpPy").value / 100,
      };
    }

    function draw() {
      const p = $("bpFmt").value.split("x");
      const c = $("bpMain");
      c.width = +p[0]; c.height = +p[1];
      render(c, T[cur], state());
      container.querySelectorAll(".bp-t canvas").forEach((tc, i) => {
        const s = state(); s.tc = T[i][3]; s.ac = T[i][2];
        render(tc, T[i], s);
      });
    }

    function pick(i, reset) {
      cur = i;
      container.querySelectorAll(".bp-t").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      if (reset) { $("bpHead").value = T[i][5]; $("bpSub").value = T[i][6]; }
      $("bpTc").value = T[i][3]; $("bpAc").value = T[i][2];
      draw();
    }

    T.forEach((t, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "bp-t"; b.setAttribute("aria-label", "টেমপ্লেট " + (i + 1));
      const c = document.createElement("canvas"); c.width = 300; c.height = 300;
      b.appendChild(c);
      b.onclick = () => pick(i, true);
      $("bpGrid").appendChild(b);
    });

    ["bpHead", "bpSub", "bpFoot", "bpTc", "bpAc", "bpFs", "bpFmt", "bpPm", "bpPz", "bpPx", "bpPy"].forEach((id) => {
      $(id).addEventListener("input", draw);
    });

    $("bpPhoto").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      origPhotoBlob = f;
      const im = new Image();
      im.onload = () => {
        origPhotoImg = im; photoImg = im;
        $("bpPz").value = 100; $("bpPx").value = 0; $("bpPy").value = 0;
        $("bpPhotoTools").style.display = "grid";
        draw();
      };
      im.src = URL.createObjectURL(f);
    };

    $("bpRm").onclick = () => {
      photoImg = null; origPhotoBlob = null; origPhotoImg = null;
      $("bpPhoto").value = ""; $("bpPhotoTools").style.display = "none"; $("bpProg").style.display = "none";
      draw();
    };

    $("bpPhotoReset").onclick = () => {
      if (!origPhotoImg) return;
      photoImg = origPhotoImg; $("bpProg").style.display = "none"; draw();
    };

    $("bpBgRm").onclick = async () => {
      if (!origPhotoBlob) return;
      const btn = $("bpBgRm"), prog = $("bpProg");
      btn.disabled = true; prog.style.display = "block";
      prog.textContent = "AI ব্যাকগ্রাউন্ড রিমুভ হচ্ছে (প্রথমবার একটু সময় লাগবে)...";
      try {
        const mod = await import("https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm");
        const removeBackground = mod.removeBackground || mod.default;
        const outBlob = await removeBackground(origPhotoBlob, {
          progress: (k, c, tot) => {
            if (tot > 0) prog.textContent = `ব্যাকগ্রাউন্ড রিমুভ চলছে (${Math.round((c / tot) * 100)}%)...`;
          },
        });
        const im = new Image();
        im.onload = () => { photoImg = im; prog.textContent = "✓ ব্যাকগ্রাউন্ড রিমুভ সম্পন্ন হয়েছে!"; draw(); };
        im.src = URL.createObjectURL(outBlob);
      } catch (err) {
        prog.textContent = "রিমুভ করতে সমস্যা হয়েছে: " + (err.message || "আবার চেষ্টা করুন");
      } finally { btn.disabled = false; }
    };

    // Drag to pan + two-finger pinch & mouse wheel zoom directly on canvas
    const mainC = $("bpMain");
    let dragPos = null, pinchDist0 = null, pinchZoom0 = 100;
    const clamp = (v, mn, mx) => Math.max(mn, Math.min(mx, v));

    mainC.addEventListener("mousedown", (e) => { if (!photoImg) return; dragPos = [e.clientX, e.clientY]; });
    window.addEventListener("mousemove", (e) => {
      if (!dragPos || !photoImg) return;
      const r = mainC.getBoundingClientRect();
      $("bpPx").value = clamp(+$("bpPx").value - (e.clientX - dragPos[0]) / r.width * 200, -100, 100);
      $("bpPy").value = clamp(+$("bpPy").value - (e.clientY - dragPos[1]) / r.height * 200, -100, 100);
      dragPos = [e.clientX, e.clientY]; draw();
    });
    window.addEventListener("mouseup", () => { dragPos = null; });
    mainC.addEventListener("wheel", (e) => {
      if (!photoImg) return;
      e.preventDefault();
      $("bpPz").value = clamp(+$("bpPz").value + (e.deltaY < 0 ? 12 : -12), 100, 300);
      draw();
    }, { passive: false });

    mainC.addEventListener("touchstart", (e) => {
      if (!photoImg) return;
      if (e.touches.length === 1) {
        dragPos = [e.touches[0].clientX, e.touches[0].clientY];
      } else if (e.touches.length === 2) {
        dragPos = null;
        pinchDist0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        pinchZoom0 = +$("bpPz").value;
      }
    }, { passive: false });
    mainC.addEventListener("touchmove", (e) => {
      if (!photoImg) return;
      if (dragPos && e.touches.length === 1) {
        const r = mainC.getBoundingClientRect();
        $("bpPx").value = clamp(+$("bpPx").value - (e.touches[0].clientX - dragPos[0]) / r.width * 200, -100, 100);
        $("bpPy").value = clamp(+$("bpPy").value - (e.touches[0].clientY - dragPos[1]) / r.height * 200, -100, 100);
        dragPos = [e.touches[0].clientX, e.touches[0].clientY];
        draw(); e.preventDefault();
      } else if (e.touches.length === 2 && pinchDist0) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        $("bpPz").value = clamp(Math.round(pinchZoom0 * (d / pinchDist0)), 100, 300);
        draw(); e.preventDefault();
      }
    }, { passive: false });
    mainC.addEventListener("touchend", () => { dragPos = null; pinchDist0 = null; });

    function getBlob(cb) { $("bpMain").toBlob(cb, "image/png"); }
    $("bpDl").onclick = () => {
      if (window.__miCanDownload && !window.__miCanDownload()) return;
      getBlob((b) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b); a.download = "bijoy-dibos-" + (cur + 1) + ".png"; a.click();
      });
    };
    $("bpSh").onclick = () => {
      if (window.__miCanDownload && !window.__miCanDownload()) return;
      getBlob((b) => {
        const f = new File([b], "bijoy-dibos.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) {
          navigator.share({ files: [f], title: "শুভ বিজয় দিবস" }).catch(() => {});
        } else { $("bpDl").click(); }
      });
    };

    (document.fonts && document.fonts.load
      ? Promise.all([
          document.fonts.load('700 40px "Hind Siliguri"', "বিজয়"),
          document.fonts.load('400 40px "Hind Siliguri"', "বিজয়"),
        ])
      : Promise.resolve()
    ).catch(() => {}).then(() => pick(0, true));
  };
})();
