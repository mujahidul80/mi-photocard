(function () {
  const GAS_URL = "https://script.google.com/macros/s/AKfycbwrc2Bq8fsDtVjmEtk201BeWvBcHZUVJGOxWNlDhCQvCMtITqTumWQQzziWNLWoXG8/exec";

  const CACHE_KEY = "mi_saas_config_v3";
  const USER_KEY = "mi_saas_user_v3";

  let liveConfig = { settings: {}, packages: [] };

  function getStoredUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
      return null;
    }
  }

  function setStoredUser(u) {
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u));
    else localStorage.removeItem(USER_KEY);
  }

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[m]));
  }

  function injectStyles() {
    if (document.getElementById("mi-saas-styles")) return;
    const style = document.createElement("style");
    style.id = "mi-saas-styles";
    style.textContent = `
      @keyframes miPop {
        from { opacity: 0; transform: translateY(10px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      #mi-home-promo { display: none; }
      #mi-notice-bar {
        background: linear-gradient(90deg, #4338ca, #4f46e5, #6366f1);
        color: #fff; font-size: 13px; font-weight: 600;
        padding: 9px 16px; text-align: center; position: relative; z-index: 60;
        letter-spacing: 0.1px;
      }
      .mi-overlay {
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(15, 23, 42, 0.72); backdrop-filter: blur(8px);
        display: flex; align-items: center; justify-content: center; padding: 16px;
        font-family: "Hind Siliguri", "Noto Sans Bengali", system-ui, sans-serif;
      }
      .mi-card {
        width: 100%; max-width: 440px; background: #ffffff; color: #0f172a;
        border-radius: 20px; padding: 26px;
        border: 1px solid rgba(226, 232, 240, 0.9);
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.25);
        max-height: 92vh; overflow-y: auto;
        animation: miPop 0.22s ease-out;
      }
      .mi-card.wide { max-width: 860px; }
      .mi-brand-top {
        display: flex; align-items: center; gap: 10px; margin-bottom: 18px;
      }
      .mi-logo-badge {
        width: 38px; height: 38px; border-radius: 11px;
        background: linear-gradient(135deg, #4f46e5, #6366f1);
        color: #fff; font-weight: 800; font-size: 16px;
        display: inline-flex; align-items: center; justify-content: center;
        box-shadow: 0 6px 14px rgba(79, 70, 229, 0.3);
      }
      .mi-tabs {
        display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
        background: #f1f5f9; padding: 4px; border-radius: 12px; margin-bottom: 16px;
      }
      .mi-tab {
        border: 0; background: transparent; padding: 9px; border-radius: 9px;
        font-weight: 700; font-size: 14px; cursor: pointer; color: #475569;
        font-family: inherit; transition: 0.15s ease;
      }
      .mi-tab.active {
        background: #fff; color: #4f46e5;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08);
      }
      .mi-label {
        display: block; font-size: 12.5px; font-weight: 700; color: #334155;
      }
      .mi-input {
        width: 100%; box-sizing: border-box; padding: 10px 13px;
        border: 1.5px solid #e2e8f0; border-radius: 11px; font-size: 14px;
        margin-top: 5px; margin-bottom: 12px; font-family: inherit;
        background: #f8fafc; color: #0f172a; transition: 0.15s ease;
      }
      .mi-input:focus {
        outline: none; border-color: #4f46e5; background: #fff;
        box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.14);
      }
      .mi-btn {
        border: 0; border-radius: 11px; padding: 11px 18px; font-weight: 700;
        font-size: 14px; cursor: pointer; font-family: inherit;
        display: inline-flex; align-items: center; justify-content: center; gap: 7px;
        transition: 0.15s ease;
      }
      .mi-btn:hover:not(:disabled) { transform: translateY(-1px); }
      .mi-btn:disabled { opacity: 0.6; cursor: not-allowed; }
      .mi-btn-primary {
        background: linear-gradient(135deg, #4f46e5, #6366f1); color: #fff;
        box-shadow: 0 6px 16px rgba(79, 70, 229, 0.25);
      }
      .mi-btn-bkash {
        background: linear-gradient(135deg, #e2136e, #c8105e); color: #fff;
        box-shadow: 0 6px 16px rgba(226, 19, 110, 0.25);
      }
      .mi-btn-secondary {
        background: #f1f5f9; color: #0f172a; border: 1px solid #e2e8f0;
      }
      .mi-err {
        background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c;
        padding: 9px 12px; border-radius: 10px; font-size: 13px;
        margin-bottom: 12px; font-weight: 600;
      }
      .mi-ok {
        background: #ecfdf5; border: 1px solid #a7f3d0; color: #047857;
        padding: 9px 12px; border-radius: 10px; font-size: 13px;
        margin-bottom: 12px; font-weight: 600;
      }
      .mi-pkg-grid {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
        gap: 16px; margin: 16px 0;
      }
      .mi-pkg {
        border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 18px;
        display: flex; flex-direction: column; justify-content: space-between;
        background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        transition: 0.18s ease;
      }
      .mi-pkg:hover { border-color: #6366f1; box-shadow: 0 10px 24px rgba(79, 70, 229, 0.08); }
      .mi-pkg-badge {
        display: inline-block; background: #eef2ff; color: #4f46e5;
        font-size: 11px; font-weight: 800; padding: 3px 10px;
        border-radius: 999px; margin-bottom: 8px;
      }
      .mi-feat-list { list-style: none; padding: 0; margin: 10px 0 16px; font-size: 13px; color: #334155; }
      .mi-feat-list li { padding: 3px 0; display: flex; align-items: center; gap: 6px; }
      .mi-feat-list li::before { content: "✓"; color: #10b981; font-weight: 800; }
      .mi-profile-banner {
        background: linear-gradient(135deg, #4f46e5, #6366f1); color: #fff;
        border-radius: 14px; padding: 16px; margin-bottom: 16px;
        display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      }
      .mi-float-bar {
        position: fixed; bottom: 16px; right: 16px; z-index: 9000;
        display: flex; gap: 6px; align-items: center;
        background: rgba(15, 23, 42, 0.92); backdrop-filter: blur(8px);
        color: #fff; padding: 6px 8px 6px 10px; border-radius: 999px;
        font-size: 12.5px; box-shadow: 0 10px 28px rgba(15, 23, 42, 0.28);
        border: 1px solid rgba(255, 255, 255, 0.12);
      }
      .mi-avatar {
        width: 24px; height: 24px; border-radius: 999px;
        background: linear-gradient(135deg, #4f46e5, #818cf8);
        color: #fff; font-weight: 800; font-size: 12px;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .mi-float-bar button {
        background: #4f46e5; color: #fff; border: 0; border-radius: 999px;
        padding: 5px 11px; font-size: 12px; font-weight: 600; cursor: pointer;
        font-family: inherit; transition: 0.15s ease;
      }
      .mi-float-bar button:hover { opacity: 0.9; }
      .mi-float-bar button.sec { background: #334155; }
      .mi-float-bar button.danger { background: #dc2626; }
    `;
    document.head.appendChild(style);
  }

  async function postGas(payload) {
    const resp = await fetch(GAS_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return resp.json();
  }

  function applySettings(cfg) {
    if (!cfg || !cfg.settings) return;
    liveConfig = cfg;
    const s = cfg.settings;

    if (s.site_name) document.title = `${s.site_name} — নিউজ ফটো কার্ড জেনারেটর`;

    const oldBar = document.getElementById("mi-notice-bar");
    if (oldBar) oldBar.remove();
    if (String(s.notice_show).toUpperCase() === "TRUE" && s.notice_text) {
      const bar = document.createElement("div");
      bar.id = "mi-notice-bar";
      bar.textContent = s.notice_text;
      document.body.prepend(bar);
    }

    if (s.whatsapp) {
      document.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
        a.href = a.href.replace(/wa\.me\/\d+/, `wa.me/${s.whatsapp}`);
      });
    }

    applyHomeBanner(s);
    applyHomePackages(cfg);

    const oldMaint = document.getElementById("mi-maint-overlay");
    if (oldMaint) oldMaint.remove();
    if (String(s.maintenance).toUpperCase() === "TRUE") {
      const ov = document.createElement("div");
      ov.id = "mi-maint-overlay";
      ov.className = "mi-overlay";
      ov.innerHTML = `
        <div class="mi-card" style="text-align:center">
          <div style="font-size:40px;margin-bottom:8px;">🛠️</div>
          <h2 style="margin:0 0 8px;">সাইট আপডেটের কাজ চলছে</h2>
          <p style="color:#64748b;font-size:14px;margin:0;">কিছুক্ষণের মধ্যেই আবার চালু হবে।</p>
        </div>`;
      document.body.appendChild(ov);
      return;
    }

    const oldGate = document.getElementById("mi-auth-overlay");
    if (oldGate) oldGate.remove();

    const user = getStoredUser();
    renderFloatBar();
  }

  window.__miCanDownload = function () {
    const s = liveConfig.settings || {};
    if (!GAS_URL || String(s.require_login).toUpperCase() !== "TRUE") return true;
    const user = getStoredUser();
    if (!user) {
      showAuthModal("ডাউনলোড করতে লগইন বা ফ্রি রেজিস্ট্রেশন করুন।");
      return false;
    }
    if (!user.is_active_sub) {
      showPackageModal(false, "কার্ড ডাউনলোড করতে একটি অ্যাক্টিভ প্যাকেজ বা ট্রায়াল প্রয়োজন।");
      return false;
    }
    return true;
  };

  function showAuthModal(infoMsg) {
    if (typeof infoMsg !== "string") infoMsg = "";
    if (document.getElementById("mi-auth-overlay")) return;
    const siteName = (liveConfig.settings && liveConfig.settings.site_name) || "Mi ফটোকার্ড";
    const ov = document.createElement("div");
    ov.id = "mi-auth-overlay";
    ov.className = "mi-overlay";
    ov.innerHTML = `
      <div class="mi-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
          <div class="mi-brand-top">
            <span class="mi-logo-badge">Mi</span>
            <div>
              <div style="font-weight:800;font-size:17px;">${esc(siteName)}</div>
              <div style="font-size:12px;color:#64748b;">প্রফেশনাল নিউজ ফটোকার্ড প্ল্যাটফর্ম</div>
            </div>
          </div>
          <button class="mi-btn mi-btn-secondary" id="mi-auth-close" style="padding:5px 10px;font-size:12px;">✕</button>
        </div>
        ${infoMsg ? `<div class="mi-ok" style="background:#eef2ff;border-color:#c7d2fe;color:#4338ca;">${esc(infoMsg)}</div>` : ""}

        <div class="mi-tabs">
          <button class="mi-tab active" id="tab-login">লগইন</button>
          <button class="mi-tab" id="tab-reg">নতুন রেজিস্ট্রেশন</button>
        </div>
        <div class="mi-err" id="mi-auth-err" style="display:none;"></div>

        <div id="pane-login">
          <label class="mi-label">মোবাইল নম্বর *</label>
          <input class="mi-input" id="l-phone" type="tel" maxlength="11" placeholder="01XXXXXXXXX" />
          <label class="mi-label">পাসওয়ার্ড *</label>
          <input class="mi-input" id="l-pass" type="password" placeholder="••••••" />
          <button class="mi-btn mi-btn-primary" id="btn-login" style="width:100%;">লগইন করুন</button>
        </div>

        <div id="pane-reg" style="display:none;">
          <label class="mi-label">আপনার নাম *</label>
          <input class="mi-input" id="r-name" placeholder="যেমন: রাকিব হাসান" />
          <label class="mi-label">মোবাইল নম্বর (লগইনের জন্য) *</label>
          <input class="mi-input" id="r-phone" type="tel" maxlength="11" placeholder="01XXXXXXXXX" />
          <label class="mi-label">ইমেইল / Gmail *</label>
          <input class="mi-input" id="r-email" type="email" placeholder="example@gmail.com" />
          <label class="mi-label">পাসওয়ার্ড *</label>
          <input class="mi-input" id="r-pass" type="password" placeholder="কমপক্ষে ৪ অক্ষর" />
          <button class="mi-btn mi-btn-primary" id="btn-reg" style="width:100%;">অ্যাকাউন্ট তৈরি করুন</button>
        </div>
      </div>
    `;
    document.body.appendChild(ov);

    const errEl = ov.querySelector("#mi-auth-err");
    ov.querySelector("#mi-auth-close").onclick = () => ov.remove();
    const tLogin = ov.querySelector("#tab-login");
    const tReg = ov.querySelector("#tab-reg");
    const pLogin = ov.querySelector("#pane-login");
    const pReg = ov.querySelector("#pane-reg");

    tLogin.onclick = () => {
      tLogin.classList.add("active"); tReg.classList.remove("active");
      pLogin.style.display = "block"; pReg.style.display = "none"; errEl.style.display = "none";
    };
    tReg.onclick = () => {
      tReg.classList.add("active"); tLogin.classList.remove("active");
      pReg.style.display = "block"; pLogin.style.display = "none"; errEl.style.display = "none";
    };

    ov.querySelector("#btn-login").onclick = async () => {
      const btn = ov.querySelector("#btn-login");
      errEl.style.display = "none"; btn.disabled = true; btn.textContent = "যাচাই হচ্ছে...";
      try {
        const res = await postGas({
          action: "login",
          phone: ov.querySelector("#l-phone").value,
          password: ov.querySelector("#l-pass").value,
        });
        if (!res.ok) throw new Error(res.error || "লগইন ব্যর্থ হয়েছে");
        setStoredUser(res.user);
        ov.remove();
        renderFloatBar();
        if (!res.user.is_active_sub) {
          showPackageModal(false, "স্বাগতম! ডাউনলোড করতে নিচের যেকোনো একটি প্যাকেজ বেছে নিন।");
        }
      } catch (e) {
        errEl.textContent = e.message; errEl.style.display = "block";
      } finally {
        btn.disabled = false; btn.textContent = "লগইন করুন";
      }
    };

    ov.querySelector("#btn-reg").onclick = async () => {
      const btn = ov.querySelector("#btn-reg");
      errEl.style.display = "none"; btn.disabled = true; btn.textContent = "রেজিস্ট্রেশন হচ্ছে...";
      try {
        const res = await postGas({
          action: "register",
          name: ov.querySelector("#r-name").value,
          email: ov.querySelector("#r-email").value,
          phone: ov.querySelector("#r-phone").value,
          password: ov.querySelector("#r-pass").value,
        });
        if (!res.ok) throw new Error(res.error || "রেজিস্ট্রেশন ব্যর্থ হয়েছে");
        setStoredUser(res.user);
        ov.remove();
        renderFloatBar();
        if (!res.user.is_active_sub) {
          showPackageModal(false, "স্বাগতম! ডাউনলোড করতে নিচের যেকোনো একটি প্যাকেজ বেছে নিন।");
        }
      } catch (e) {
        errEl.textContent = e.message; errEl.style.display = "block";
      } finally {
        btn.disabled = false; btn.textContent = "অ্যাকাউন্ট তৈরি করুন";
      }
    };
  }

  function showProfileModal() {
    const old = document.getElementById("mi-profile-overlay");
    if (old) old.remove();
    const user = getStoredUser();
    if (!user) return;

    const ov = document.createElement("div");
    ov.id = "mi-profile-overlay";
    ov.className = "mi-overlay";
    ov.innerHTML = `
      <div class="mi-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h2 style="margin:0;font-size:20px;">আমার প্রোফাইল</h2>
          <button class="mi-btn mi-btn-secondary" id="pf-close" style="padding:6px 12px;font-size:13px;">বন্ধ করুন</button>
        </div>

        <div class="mi-profile-banner">
          <div>
            <div style="font-size:12px;opacity:0.85;">মোবাইল: ${esc(user.phone || user.username)}</div>
            <div style="font-size:18px;font-weight:800;margin-top:2px;">${esc(user.name || user.username)}</div>
          </div>
          <div style="text-align:right;">
            <span style="background:rgba(255,255,255,0.2);padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;">
              প্ল্যান: ${esc(user.plan || "free")}
            </span>
            <div style="font-size:11.5px;margin-top:5px;opacity:0.9;">
              ${user.expires_at ? `মেয়াদ: ${esc(user.expires_at)}` : "অ্যাক্টিভ প্ল্যান নেই"}
            </div>
          </div>
        </div>

        <div class="mi-err" id="pf-err" style="display:none;"></div>
        <div class="mi-ok" id="pf-ok" style="display:none;"></div>

        <label class="mi-label">আপনার নাম</label>
        <input class="mi-input" id="pf-name" value="${esc(user.name || "")}" />

        <label class="mi-label">ইমেইল / Gmail</label>
        <input class="mi-input" id="pf-email" type="email" value="${esc(user.email || "")}" />

        <label class="mi-label">মোবাইল নম্বর</label>
        <input class="mi-input" id="pf-phone" value="${esc(user.phone || "")}" />

        <div style="border-top:1px solid #e2e8f0;padding-top:12px;margin-top:4px;">
          <div style="font-size:12.5px;font-weight:700;color:#64748b;margin-bottom:8px;">পাসওয়ার্ড পরিবর্তন (ঐচ্ছিক)</div>
          <label class="mi-label">বর্তমান পাসওয়ার্ড</label>
          <input class="mi-input" id="pf-cur-pass" type="password" placeholder="না বদলালে খালি রাখুন" />
          <label class="mi-label">নতুন পাসওয়ার্ড</label>
          <input class="mi-input" id="pf-new-pass" type="password" placeholder="কমপক্ষে ৪ অক্ষর" />
        </div>

        <div style="display:flex;gap:10px;margin-top:14px;">
          <button class="mi-btn mi-btn-primary" id="pf-save" style="flex:1;">প্রোফাইল সেভ করুন</button>
          <button class="mi-btn mi-btn-secondary" id="pf-pkg">প্যাকেজ</button>
          <button class="mi-btn mi-btn-secondary" id="pf-logout" style="color:#dc2626;">লগআউট</button>
        </div>
      </div>
    `;
    document.body.appendChild(ov);

    ov.querySelector("#pf-close").onclick = () => ov.remove();
    ov.querySelector("#pf-pkg").onclick = () => { ov.remove(); showPackageModal(false); };
    ov.querySelector("#pf-logout").onclick = () => { setStoredUser(null); location.reload(); };
    ov.querySelector("#pf-save").onclick = async () => {
      const btn = ov.querySelector("#pf-save");
      const errEl = ov.querySelector("#pf-err");
      const okEl = ov.querySelector("#pf-ok");
      errEl.style.display = "none"; okEl.style.display = "none";
      btn.disabled = true; btn.textContent = "সেভ হচ্ছে...";
      try {
        const res = await postGas({
          action: "update_profile",
          username: user.username,
          session_token: user.session_token,
          name: ov.querySelector("#pf-name").value,
          email: ov.querySelector("#pf-email").value,
          phone: ov.querySelector("#pf-phone").value,
          current_password: ov.querySelector("#pf-cur-pass").value,
          new_password: ov.querySelector("#pf-new-pass").value,
        });
        if (!res.ok) throw new Error(res.error || "আপডেট ব্যর্থ হয়েছে");
        setStoredUser(res.user);
        renderFloatBar();
        okEl.textContent = res.message || "প্রোফাইল আপডেট হয়েছে!";
        okEl.style.display = "block";
        ov.querySelector("#pf-cur-pass").value = "";
        ov.querySelector("#pf-new-pass").value = "";
      } catch (e) {
        errEl.textContent = e.message; errEl.style.display = "block";
      } finally {
        btn.disabled = false; btn.textContent = "প্রোফাইল সেভ করুন";
      }
    };
  }

  function showPackageModal(isLocked, infoMsg) {
    if (typeof infoMsg !== "string") infoMsg = "";
    const old = document.getElementById("mi-pkg-overlay");
    if (old) old.remove();

    const user = getStoredUser();
    const pkgs = liveConfig.packages || [];

    const ov = document.createElement("div");
    ov.id = "mi-pkg-overlay";
    ov.className = "mi-overlay";
    ov.innerHTML = `
      <div class="mi-card wide">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <h2 style="margin:0;">প্যাকেজ নির্বাচন করুন</h2>
            <p style="margin:4px 0 0;font-size:13px;color:#64748b;">
              ${esc(infoMsg || "bKash পেমেন্টের সাথে সাথেই অটোমেটিক আপনার অ্যাকাউন্ট অ্যাক্টিভ হয়ে যাবে ও ইমেইল পাবেন।")}
            </p>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="mi-btn mi-btn-secondary" id="mi-pkg-profile">প্রোফাইল</button>
            ${isLocked ? `<button class="mi-btn mi-btn-secondary" id="mi-pkg-logout">লগআউট</button>` : `<button class="mi-btn mi-btn-secondary" id="mi-pkg-close">বন্ধ করুন</button>`}
          </div>
        </div>

        <div class="mi-pkg-grid">
          ${pkgs.map((p) => `
            <div class="mi-pkg">
              <div>
                ${p.badge ? `<span class="mi-pkg-badge">${esc(p.badge)}</span>` : ""}
                <h3 style="margin:4px 0;font-size:18px;">${esc(p.name)}</h3>
                <div style="font-size:26px;font-weight:800;color:#4f46e5;margin:6px 0;">৳${esc(p.price)} <span style="font-size:13px;color:#64748b;font-weight:500;">/ ${esc(p.duration_days)} দিন</span></div>
                <ul class="mi-feat-list">
                  ${String(p.features || "").split("|").filter(Boolean).map((f) => `<li>${esc(f)}</li>`).join("")}
                </ul>
              </div>
              <button class="mi-btn mi-btn-bkash mi-buy-btn" data-id="${esc(p.id)}">bKash দিয়ে কিনুন</button>
            </div>
          `).join("")}
        </div>

        <div id="mi-checkout" style="display:none;border-top:1px solid #e2e8f0;padding-top:16px;margin-top:10px;">
          <h3 style="margin:0 0 10px;" id="chk-title"></h3>
          <div class="mi-err" id="chk-err" style="display:none;"></div>
          <div class="mi-ok" id="chk-ok" style="display:none;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input class="mi-input" id="chk-coupon" placeholder="কুপন কোড থাকলে লিখুন (যেমন: SAVE20)" style="flex:1;min-width:200px;margin:0;" />
            <button class="mi-btn mi-btn-secondary" id="chk-apply">অ্যাপ্লাই</button>
            <button class="mi-btn mi-btn-bkash" id="chk-pay">Pay with bKash</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(ov);

    ov.querySelector("#mi-pkg-profile").onclick = showProfileModal;
    const closeBtn = ov.querySelector("#mi-pkg-close");
    if (closeBtn) closeBtn.onclick = () => ov.remove();

    const logoutBtn = ov.querySelector("#mi-pkg-logout");
    if (logoutBtn) logoutBtn.onclick = () => { setStoredUser(null); location.reload(); };

    let selectedPkg = null;
    let appliedCoupon = "";

    ov.querySelectorAll(".mi-buy-btn").forEach((btn) => {
      btn.onclick = () => {
        selectedPkg = pkgs.find((p) => p.id === btn.dataset.id);
        if (!selectedPkg) return;
        appliedCoupon = "";
        ov.querySelector("#chk-coupon").value = "";
        ov.querySelector("#mi-checkout").style.display = "block";
        ov.querySelector("#chk-title").textContent = `${selectedPkg.name} — ৳${selectedPkg.price} (${selectedPkg.duration_days} দিন)`;
        ov.querySelector("#chk-pay").textContent = `Pay ৳${selectedPkg.price} with bKash`;
        ov.querySelector("#chk-err").style.display = "none";
        ov.querySelector("#chk-ok").style.display = "none";
      };
    });

    ov.querySelector("#chk-apply").onclick = async () => {
      if (!selectedPkg) return;
      const code = ov.querySelector("#chk-coupon").value.trim();
      const errEl = ov.querySelector("#chk-err");
      const okEl = ov.querySelector("#chk-ok");
      errEl.style.display = "none"; okEl.style.display = "none";
      const res = await postGas({ action: "check_coupon", package_id: selectedPkg.id, coupon_code: code });
      if (res.valid) {
        appliedCoupon = code;
        okEl.textContent = res.message; okEl.style.display = "block";
        ov.querySelector("#chk-pay").textContent = `Pay ৳${res.final_amount} with bKash`;
      } else {
        appliedCoupon = "";
        errEl.textContent = res.message; errEl.style.display = "block";
      }
    };

    ov.querySelector("#chk-pay").onclick = async () => {
      if (!selectedPkg || !user) return;
      const errEl = ov.querySelector("#chk-err");
      const btn = ov.querySelector("#chk-pay");
      errEl.style.display = "none"; btn.disabled = true; btn.textContent = "bKash গেটওয়ে চালু হচ্ছে...";
      try {
        const res = await postGas({
          action: "create_bkash_payment",
          username: user.username,
          session_token: user.session_token,
          package_id: selectedPkg.id,
          coupon_code: appliedCoupon,
          return_url: window.location.origin + (window.location.pathname.startsWith("/Clone") ? "/Clone/" : "/"),
        });
        if (!res.ok || !res.bkashURL) throw new Error(res.error || "পেমেন্ট শুরু করা যায়নি");
        window.location.href = res.bkashURL;
      } catch (e) {
        errEl.textContent = e.message; errEl.style.display = "block";
        btn.disabled = false; btn.textContent = "Pay with bKash";
      }
    };
  }

  function renderFloatBar() {
    const old = document.getElementById("mi-float-bar");
    if (old) old.remove();
    const slot = document.getElementById("mi-header-auth");
    if (!slot || !GAS_URL) return;
    const user = getStoredUser();
    if (user) {
      const initial = esc((user.name || user.username || "U").charAt(0).toUpperCase());
      slot.innerHTML = `
        <button type="button" id="mi-hdr-profile" style="display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 10px;border-radius:8px;border:1px solid #e2e8f0;background:#f8fafc;color:#0f172a;font-size:12.5px;font-weight:700;cursor:pointer;">
          <span class="mi-avatar" style="width:20px;height:20px;font-size:11px;">${initial}</span>
          <span style="max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(user.name || user.phone || user.username)}</span>
        </button>
      `;
      slot.querySelector("#mi-hdr-profile").onclick = () => showProfileModal();
    } else {
      slot.innerHTML = `
        <button type="button" id="mi-hdr-login" style="display:inline-flex;align-items:center;height:34px;padding:0 12px;border-radius:8px;border:0;background:#4f46e5;color:#fff;font-size:12.5px;font-weight:700;cursor:pointer;">
          লগইন
        </button>
      `;
      slot.querySelector("#mi-hdr-login").onclick = () => showAuthModal();
    }
  }

  function applyHomePackages(cfg) {
    const grid = document.getElementById("mi-home-pkg-grid");
    if (!grid || !cfg || !Array.isArray(cfg.packages) || cfg.packages.length === 0) return;
    const key = JSON.stringify(cfg.packages);
    if (grid.dataset.miSynced === key) return;
    grid.dataset.miSynced = key;

    grid.innerHTML = cfg.packages.map((p, idx) => {
      const isHi = idx === 1 || String(p.badge || "").includes("জনপ্রিয়");
      const feats = String(p.features || "").split("|").filter(Boolean);
      return `
        <div class="mi-pkg" data-pkg-card="${esc(p.id)}" style="${isHi ? "border-color:#4f46e5;box-shadow:0 10px 26px rgba(79,70,229,0.12);" : ""}">
          <div>
            ${p.badge ? `<span class="mi-pkg-badge">${esc(p.badge)}</span>` : ""}
            <h3 style="margin:4px 0;font-size:19px;font-weight:800;">${esc(p.name)}</h3>
            <div style="font-size:26px;font-weight:800;color:#4f46e5;margin:6px 0;">৳${esc(p.price)} <span style="font-size:13px;color:#64748b;font-weight:500;">/ ${esc(p.duration_days)} দিন</span></div>
            <ul class="mi-feat-list">
              ${feats.map((f) => `<li>${esc(f)}</li>`).join("")}
            </ul>
          </div>
          <button type="button" class="mi-btn mi-btn-bkash mi-home-buy" data-id="${esc(p.id)}" style="width:100%;">
            bKash দিয়ে কিনুন
          </button>
        </div>
      `;
    }).join("");

    let chk = document.getElementById("mi-home-checkout");
    if (!chk) {
      chk = document.createElement("div");
      chk.id = "mi-home-checkout";
      chk.style.cssText = "display:none;margin-top:20px;padding:20px;border-radius:16px;border:1.5px solid #e2e8f0;background:#ffffff;box-shadow:0 10px 28px rgba(15,23,42,0.06);";
      grid.insertAdjacentElement("afterend", chk);
    }
    chk.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3 style="margin:0;font-size:18px;font-weight:800;color:#0f172a;" id="hchk-title"></h3>
          <p style="margin:3px 0 0;font-size:13px;color:#64748b;">bKash পেমেন্টের সাথে সাথেই অটোমেটিক আপনার অ্যাকাউন্ট অ্যাক্টিভ হয়ে যাবে ও ইমেইল পাবেন।</p>
        </div>
        <button type="button" class="mi-btn mi-btn-secondary" id="hchk-close" style="padding:6px 12px;font-size:12.5px;">✕ বন্ধ করুন</button>
      </div>
      <div class="mi-err" id="hchk-err" style="display:none;"></div>
      <div class="mi-ok" id="hchk-ok" style="display:none;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <input class="mi-input" id="hchk-coupon" placeholder="কুপন কোড থাকলে লিখুন (যেমন: SAVE20)" style="flex:1;min-width:210px;margin:0;" />
        <button type="button" class="mi-btn mi-btn-secondary" id="hchk-apply">অ্যাপ্লাই</button>
        <button type="button" class="mi-btn mi-btn-bkash" id="hchk-pay">Pay with bKash</button>
      </div>
    `;

    let selectedPkg = null;
    let appliedCoupon = "";

    chk.querySelector("#hchk-close").onclick = () => {
      chk.style.display = "none";
      grid.querySelectorAll(".mi-pkg").forEach((c) => (c.style.outline = ""));
    };

    grid.querySelectorAll(".mi-home-buy").forEach((btn) => {
      btn.onclick = () => {
        selectedPkg = cfg.packages.find((p) => p.id === btn.dataset.id);
        if (!selectedPkg) return;
        appliedCoupon = "";
        grid.querySelectorAll(".mi-pkg").forEach((c) => {
          c.style.outline = c.dataset.pkgCard === selectedPkg.id ? "2.5px solid #e2136e" : "";
        });
        chk.style.display = "block";
        chk.querySelector("#hchk-coupon").value = "";
        chk.querySelector("#hchk-title").textContent = `${selectedPkg.name} — ৳${selectedPkg.price} (${selectedPkg.duration_days} দিন)`;
        chk.querySelector("#hchk-pay").textContent = `Pay ৳${selectedPkg.price} with bKash`;
        chk.querySelector("#hchk-err").style.display = "none";
        chk.querySelector("#hchk-ok").style.display = "none";
        chk.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
    });

    chk.querySelector("#hchk-apply").onclick = async () => {
      if (!selectedPkg) return;
      const code = chk.querySelector("#hchk-coupon").value.trim();
      const errEl = chk.querySelector("#hchk-err");
      const okEl = chk.querySelector("#hchk-ok");
      errEl.style.display = "none"; okEl.style.display = "none";
      const res = await postGas({ action: "check_coupon", package_id: selectedPkg.id, coupon_code: code });
      if (res.valid) {
        appliedCoupon = code;
        okEl.textContent = res.message; okEl.style.display = "block";
        chk.querySelector("#hchk-pay").textContent = `Pay ৳${res.final_amount} with bKash`;
      } else {
        appliedCoupon = "";
        errEl.textContent = res.message; errEl.style.display = "block";
      }
    };

    chk.querySelector("#hchk-pay").onclick = async () => {
      if (!selectedPkg) return;
      const user = getStoredUser();
      if (!user) {
        showAuthModal("প্যাকেজটি কিনতে প্রথমে আপনার মোবাইল নম্বর দিয়ে লগইন বা রেজিস্ট্রেশন করুন।");
        return;
      }
      const errEl = chk.querySelector("#hchk-err");
      const btn = chk.querySelector("#hchk-pay");
      errEl.style.display = "none"; btn.disabled = true; btn.textContent = "bKash গেটওয়ে চালু হচ্ছে...";
      try {
        const res = await postGas({
          action: "create_bkash_payment",
          username: user.username,
          session_token: user.session_token,
          package_id: selectedPkg.id,
          coupon_code: appliedCoupon,
          return_url: window.location.origin + (window.location.pathname.startsWith("/Clone") ? "/Clone/" : "/"),
        });
        if (!res.ok || !res.bkashURL) throw new Error(res.error || "পেমেন্ট শুরু করা যায়নি");
        window.location.href = res.bkashURL;
      } catch (e) {
        errEl.textContent = e.message; errEl.style.display = "block";
        btn.disabled = false; btn.textContent = `Pay ৳${selectedPkg.price} with bKash`;
      }
    };
  }

  function applyHomeBanner(s) {
    if (!s) return;
    const wrapEl = document.getElementById("mi-home-promo");
    if (!wrapEl) return;
    const show = String(s.home_banner_show).toUpperCase() === "TRUE" && Boolean(s.home_banner_title);
    const key = `${show}|${s.home_banner_title || ""}|${s.home_banner_sub || ""}`;
    if (wrapEl.dataset.miBannerKey === key) return;
    wrapEl.dataset.miBannerKey = key;

    if (show) {
      wrapEl.style.display = "block";
      const titleEl = document.getElementById("mi-home-promo-title");
      const subEl = document.getElementById("mi-home-promo-sub");
      if (titleEl) titleEl.textContent = s.home_banner_title;
      if (subEl) subEl.textContent = s.home_banner_sub ? " " + s.home_banner_sub : "";
    } else {
      wrapEl.style.display = "none";
    }
  }

  async function verifySessionIfAny() {
    const user = getStoredUser();
    if (!user || (!user.username && !user.phone) || !GAS_URL) return;
    try {
      const res = await postGas({
        action: "verify_session",
        username: user.username || user.phone,
        phone: user.phone || user.username,
        session_token: user.session_token || "",
      });
      if (res && res.ok && res.user) {
        setStoredUser(res.user);
        renderFloatBar();
      } else if (res && res.blocked) {
        setStoredUser(null);
        renderFloatBar();
      }
    } catch {}
  }

  async function init() {
    injectStyles();
    renderFloatBar();
    if (!GAS_URL) return;

    let rafScheduled = false;
    const obs = new MutationObserver(() => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(() => {
        rafScheduled = false;
        if (!document.getElementById("mi-hdr-profile") && !document.getElementById("mi-hdr-login")) {
          renderFloatBar();
        }
        if (liveConfig && liveConfig.settings) {
          applyHomeBanner(liveConfig.settings);
          applyHomePackages(liveConfig);
        }
      });
    });
    const rootEl = document.getElementById("root") || document.body;
    obs.observe(rootEl, { childList: true, subtree: true });

    const payParam = new URLSearchParams(location.search).get("payment");
    if (payParam) {
      history.replaceState(null, "", location.pathname);
      setTimeout(() => {
        const toast = document.createElement("div");
        toast.style.cssText = "position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:99999;padding:12px 20px;border-radius:12px;font-weight:700;font-size:14px;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,0.25);background:" + (payParam === "success" ? "#059669" : "#d97706");
        toast.textContent = payParam === "success"
          ? "🎉 পেমেন্ট সফল হয়েছে! আপনার প্যাকেজ অ্যাক্টিভ করা হয়েছে।"
          : "⚠️ পেমেন্ট সম্পন্ন হয়নি বা বাতিল করা হয়েছে।";
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 4500);
      }, 300);
    }

    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (cached) applySettings(cached);
    } catch {}

    Promise.all([
      verifySessionIfAny(),
      fetch(`${GAS_URL}?action=config&t=${Date.now()}`, { cache: "no-store" })
        .then((r) => r.json())
        .then((data) => {
          if (data && data.ok) {
            localStorage.setItem(CACHE_KEY, JSON.stringify(data));
            applySettings(data);
          }
        })
        .catch(() => {}),
    ]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
