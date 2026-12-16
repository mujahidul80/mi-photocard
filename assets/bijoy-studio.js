(function() {
  'use strict';

  if (typeof window !== 'undefined' && window.location && window.location.pathname.includes('/editor/custom-bijoy-')) {
    const m = window.location.pathname.match(/\/editor\/custom-bijoy-([^/]+)/);
    const base = window.location.pathname.startsWith('/Clone') ? '/Clone' : '';
    window.location.replace(base + '/bijoy-dibosh' + (m ? '?tpl=' + encodeURIComponent(m[1]) : ''));
  }


  const BIJOY_CSS = '\n    #bijoy-studio-root {\n      font-family: \'Hind Siliguri\', sans-serif;\n      background-color: #0f172a;\n      color: #f8fafc;\n      margin: 0;\n      padding: 0;\n      height: 100dvh;\n      overflow: hidden;\n      display: flex;\n      flex-direction: column;\n    }\n\n    @media (max-width: 899px) {\n      #bijoy-studio-root {\n        height: auto;\n        min-height: 100dvh;\n        overflow-y: auto;\n        overflow-x: hidden;\n      }\n    }\n\n    /* Custom Scrollbar */\n    #bijoy-studio-root ::-webkit-scrollbar {\n      width: 6px;\n      height: 6px;\n    }\n    #bijoy-studio-root ::-webkit-scrollbar-track {\n      background: #1e293b;\n    }\n    #bijoy-studio-root ::-webkit-scrollbar-thumb {\n      background: #475569;\n      border-radius: 999px;\n    }\n    #bijoy-studio-root ::-webkit-scrollbar-thumb:hover {\n      background: #64748b;\n    }\n\n    /* Subtle Paper, Linen & Halftone Textures for Poster Backgrounds */\n    .bg-paper-pattern {\n      background-image: radial-gradient(rgba(0, 106, 78, 0.11) 1.2px, transparent 0);\n      background-size: 16px 16px;\n    }\n    .bg-linen-pattern {\n      background-image:\n        linear-gradient(90deg, rgba(0, 106, 78, 0.04) 1px, transparent 1px),\n        linear-gradient(rgba(244, 42, 65, 0.04) 1px, transparent 1px);\n      background-size: 20px 20px;\n    }\n    .bg-diagonal-lines {\n      background-image: repeating-linear-gradient(\n        45deg,\n        rgba(255, 255, 255, 0.03) 0px,\n        rgba(255, 255, 255, 0.03) 2px,\n        transparent 2px,\n        transparent 10px\n      );\n    }\n\n    /* Range Input Styling */\n    input[type="range"] {\n      -webkit-appearance: none;\n      appearance: none;\n      background: #334155;\n      height: 6px;\n      border-radius: 999px;\n      outline: none;\n    }\n    input[type="range"]::-webkit-slider-thumb {\n      -webkit-appearance: none;\n      appearance: none;\n      width: 16px;\n      height: 16px;\n      border-radius: 50%;\n      background: #10b981;\n      cursor: pointer;\n      border: 2px solid #ffffff;\n      box-shadow: 0 1px 4px rgba(0,0,0,0.4);\n    }\n\n    /* Poster Canvas Scaling Wrapper */\n    #poster-stage-wrapper {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 100%;\n      height: 100%;\n      flex: 1;\n      min-height: 0;\n      overflow: hidden;\n      position: relative;\n    }\n\n    /* Locked Split-Pane Layout Architecture (Desktop >= 900px & Mobile Sticky < 900px) */\n    #studio-main {\n      flex: 1;\n      display: flex;\n      flex-direction: row;\n      height: calc(100dvh - 56px);\n      overflow: hidden;\n      width: 100%;\n      max-width: 1750px;\n      margin: 0 auto;\n    }\n\n    #preview-column {\n      width: 470px;\n      min-width: 420px;\n      max-width: 500px;\n      height: calc(100dvh - 56px);\n      position: sticky;\n      top: 56px;\n      flex-shrink: 0;\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n      border-right: 1px solid #1e293b;\n      z-index: 25;\n      overflow: hidden;\n    }\n\n    #editor-column {\n      flex: 1;\n      height: calc(100dvh - 56px);\n      display: flex;\n      flex-direction: column;\n      overflow: hidden;\n      min-width: 0;\n    }\n\n    @media (min-width: 1280px) {\n      #preview-column {\n        width: 500px;\n      }\n    }\n\n    @media (max-width: 899px) {\n      #studio-main {\n        flex-direction: column;\n        height: auto;\n        overflow: visible;\n      }\n      #preview-column {\n        width: 100%;\n        min-width: 100%;\n        max-width: 100%;\n        height: 45dvh;\n        max-height: 46dvh;\n        min-height: 300px;\n        position: sticky;\n        top: 52px;\n        z-index: 30;\n        border-right: none;\n        border-bottom: 1px solid #1e293b;\n        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);\n        transition: height 0.25s ease, min-height 0.25s ease, max-height 0.25s ease;\n      }\n      #preview-column.is-collapsed {\n        height: 44px !important;\n        min-height: 44px !important;\n        max-height: 44px !important;\n      }\n      #preview-column.is-collapsed #poster-stage-wrapper,\n      #preview-column.is-collapsed #preview-bottom-bar {\n        display: none !important;\n      }\n      #editor-column {\n        width: 100%;\n        height: auto;\n        overflow: visible;\n      }\n      #editor-scroll-area {\n        overflow-y: visible !important;\n      }\n    }\n\n    #poster-canvas {\n      width: 600px;\n      height: 600px;\n      position: relative;\n      overflow: hidden;\n      flex-shrink: 0;\n      box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255,255,255,0.12);\n      transform-origin: center center;\n      user-select: none;\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n      transition: none;\n    }\n\n    /* Ensure all inner safe zones stay transparent so scenic backgrounds shine through */\n    .top-safe-zone,\n    .main-text-zone,\n    .bottom-footer {\n      background: transparent;\n    }\n\n    /* Editable highlight hover inside canvas */\n    .canvas-editable {\n      transition: outline 0.15s ease, box-shadow 0.15s ease;\n      cursor: grab;\n      touch-action: none;\n    }\n    .canvas-editable:hover {\n      outline: 2px dashed rgba(16, 185, 129, 0.9);\n      outline-offset: 4px;\n      border-radius: 8px;\n    }\n    .canvas-editable.is-dragging {\n      cursor: grabbing !important;\n      outline: 2.5px solid #10b981 !important;\n      outline-offset: 4px;\n      border-radius: 8px;\n      z-index: 45 !important;\n      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.22);\n    }\n    .canvas-editable.is-selected {\n      outline: 2px solid rgba(16, 185, 129, 0.65);\n      outline-offset: 3px;\n      border-radius: 8px;\n    }\n\n    /* Clip-Path Shapes for User Photo Frame */\n    .shape-circle {\n      border-radius: 9999px;\n      clip-path: circle(50% at 50% 50%);\n    }\n    .shape-squircle {\n      border-radius: 26%;\n      clip-path: inset(0% round 26%);\n    }\n    .shape-hexagon {\n      border-radius: 12px;\n      clip-path: polygon(50% 2%, 95% 25%, 95% 75%, 50% 98%, 5% 75%, 5% 25%);\n    }\n    .shape-arch {\n      border-radius: 9999px 9999px 24px 24px;\n      clip-path: inset(0% round 50% 50% 24px 24px);\n    }\n    .shape-diamond {\n      border-radius: 18px;\n      clip-path: polygon(50% 3%, 97% 50%, 50% 97%, 3% 50%);\n    }\n    .shape-blob {\n      border-radius: 42% 58% 48% 52% / 46% 40% 60% 54%;\n      clip-path: ellipse(48% 45% at 50% 50%);\n    }\n\n    /* Animations for Flag */\n    @keyframes gentleWave {\n      0%, 100% { transform: skewY(0deg) scaleX(1); }\n      50% { transform: skewY(-2deg) scaleX(0.98); }\n    }\n    .flag-wave-anim {\n      animation: gentleWave 4s ease-in-out infinite;\n      transform-origin: left center;\n    }\n  \n#poster-canvas .z-4{z-index:4} #poster-canvas .z-15{z-index:15} #poster-canvas .z-25{z-index:25}\n#poster-canvas h2,#poster-canvas p{overflow-wrap:anywhere;max-width:100%}\n#poster-canvas .flag-wave-anim{animation:none}\n#studio-tools{display:flex;flex-wrap:wrap;gap:6px;padding:8px;background:#172337;border-bottom:1px solid #334155;font-size:12px}\n#studio-tools button,#studio-tools select{background:#24354a;color:white;border:1px solid #475569;border-radius:6px;padding:5px 8px}\n@media(min-width:900px){#btn-toggle-mobile-preview{display:none}}\n@media(max-width:899px){#preview-column{min-height:220px} header{height:auto!important;min-height:52px} #btn-reset-pos span{display:none} #editor-column .tab-btn{font-size:10px} }\n .z-3{z-index:3}.z-4{z-index:4}.z-8{z-index:8}.z-15{z-index:15}.z-16{z-index:16}.z-25{z-index:25}\n\n\n#bijoy-studio-root {background:#edf2f5!important} #studio-main{max-width:none} #preview-column{width:60%;max-width:none;min-width:0;background:#e4e9ee!important;border-right:1px solid #cbd5e1} #editor-column{background:#fff!important;color:#182b32} #editor-column .tab-panel>div{border-radius:12px} #editor-scroll-area{background:#f3f6f8} #editor-column .tab-panel{color:#172b35} #studio-tools{background:#fff;border-color:#dce4e8} #studio-tools button,#studio-tools select{background:#f1f5f9;color:#173b35;border-color:#cbd5e1} #layer-manager{background:#123b34} #preview-bottom-bar{border-color:#cbd5e1} #active-drag-indicator{color:#334155} #poster-canvas{transition:none} #poster-stage-wrapper{overflow:hidden} .studio-handle{position:absolute;width:14px;height:14px;background:white;border:2px solid #008c72;border-radius:3px;pointer-events:auto;touch-action:none;box-sizing:border-box} .studio-selection{position:absolute;pointer-events:none;border:1.5px solid #008c72;z-index:9999;box-sizing:border-box;transform-origin:center} #editor-column .tab-btn{min-height:42px} #editor-column .tab-btn:not(.bg-emerald-600){color:#334155} #editor-column>.grid{background:white} #template-grid{grid-template-columns:repeat(2,minmax(0,1fr))} #quick-guide{color:#24433d;font-size:12px;padding:6px 10px;text-align:center;background:#fff;border-radius:8px;margin:5px 0} @media(max-width:899px){#preview-column{width:100%;min-width:100%;max-width:100%;height:48dvh;max-height:48dvh;min-height:260px;top:52px} #editor-column>.grid{position:static} #btn-toggle-mobile-preview{display:flex!important} #quick-guide{font-size:10px} #studio-tools{position:static} } \n\n#quick-edit{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:7px;background:white;border:1px solid #cbd5e1;border-radius:9px;color:#173b32;font-size:12px}#quick-edit button{background:#e8f2ee;border:1px solid #c3d9ce;border-radius:6px;padding:5px 9px}#quick-edit #quick-delete{background:#fee2e2;color:#991b1b;border-color:#fecaca}#quick-edit button:disabled{opacity:.4;cursor:not-allowed}#quick-selected{flex:1;min-width:100px}.studio-handle{touch-action:none}#layer-list button:focus-visible,#quick-edit button:focus-visible{outline:2px solid #059669}\n#bijoy-studio-root {\n  font-family: \'Hind Siliguri\', sans-serif;\n  background-color: #0f172a;\n  color: #f8fafc;\n  border-radius: 16px;\n  overflow: hidden;\n  border: 1px solid #1e293b;\n  box-shadow: 0 20px 50px rgba(0,0,0,0.35);\n}\n#bijoy-studio-root[data-view="gallery"] #preview-column {\n  display: none !important;\n}\n#bijoy-studio-root[data-view="gallery"] #studio-main {\n  height: auto !important;\n  min-height: 520px;\n  display: block !important;\n}\n#bijoy-studio-root[data-view="gallery"] #editor-column {\n  width: 100% !important;\n  height: auto !important;\n  min-height: 520px;\n}\n#bijoy-studio-root[data-view="gallery"] #editor-scroll-area {\n  overflow-y: visible !important;\n  padding: 20px !important;\n}\n#bijoy-studio-root[data-view="gallery"] #template-grid {\n  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)) !important;\n  gap: 14px !important;\n}\n#bijoy-studio-root[data-view="gallery"] #studio-tools,\n#bijoy-studio-root[data-view="gallery"] #btn-back-templates,\n#bijoy-studio-root[data-view="gallery"] #btn-reset-pos,\n#bijoy-studio-root[data-view="gallery"] #btn-download {\n  display: none !important;\n}\n#bijoy-studio-root[data-view="editor"] #studio-main {\n  height: calc(100vh - 140px);\n  min-height: 620px;\n}\n#bijoy-studio-root[data-view="editor"] #preview-column,\n#bijoy-studio-root[data-view="editor"] #editor-column {\n  height: calc(100vh - 140px);\n  min-height: 620px;\n  top: 0;\n}\n@media (max-width: 899px) {\n  #bijoy-studio-root[data-view="editor"] #studio-main {\n    height: auto;\n    min-height: 0;\n  }\n  #bijoy-studio-root[data-view="editor"] #preview-column {\n    height: 45dvh;\n    min-height: 300px;\n    top: 56px;\n  }\n  #bijoy-studio-root[data-view="editor"] #editor-column {\n    height: auto;\n    min-height: 0;\n  }\n}\n';
  const BIJOY_HTML = '<!-- Top Navigation Header (Fixed 56px Desktop / 52px Mobile) -->\n  <div class="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-3 sm:px-4 h-[52px] md:h-[56px] sticky top-0 z-40 shrink-0 flex items-center">\n    <div class="w-full max-w-[1750px] mx-auto flex items-center justify-between gap-2 sm:gap-3">\n      <div class="flex items-center gap-2.5 min-w-0">\n        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#006A4E] to-[#047857] flex items-center justify-center shadow-lg border border-emerald-400/30 shrink-0">\n          <div class="w-3.5 h-3.5 rounded-full bg-[#F42A41] shadow-sm"></div>\n        </div>\n        <div class="min-w-0">\n          <h1 class="text-sm sm:text-base font-bold tracking-tight text-white flex items-center gap-2 truncate">\n            <span class="truncate">বিজয় দিবস পোস্টার স্টুডিও Pro</span>\n            <span class="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">১০০টি ডিজাইন</span>\n          </h1>\n          <p class="text-[10px] text-slate-400 hidden xl:block">লাইভ প্রিভিউ · ১০০টি ডিজাইন · ড্র্যাগ করে সাজান · HD এক্সপোর্ট</p>\n        </div>\n      </div>\n\n      <div id="header-tools-slot"></div>\n      <!-- Top Header Global Actions -->\n      <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">\n        <button id="btn-back-templates" onclick="backToTemplates()" class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-bold border border-emerald-500/40 flex items-center gap-1.5 transition active:scale-95"><span>← সব টেমপ্লেট</span></button>\n<button id="btn-reset" onclick="resetCurrentTemplate()" class="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-1.5 transition active:scale-95" title="সম্পূর্ণ টেমপ্লেট রিসেট">\n          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>\n          <span class="hidden sm:inline">সব রিসেট</span>\n        </button>\n\n        <button id="btn-reset-pos" onclick="resetLayerPositions()" class="px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-xs font-semibold border border-amber-500/40 flex items-center gap-1.5 transition active:scale-95" title="সব লেয়ারের অবস্থান আগের জায়গায় ফেরান">\n          <i data-lucide="move" class="w-3.5 h-3.5"></i>\n          <span>পজিশন রিসেট</span>\n        </button>\n\n        <button id="btn-download" onclick="downloadPoster()" class="px-3.5 py-1.5 sm:px-4 rounded-xl bg-gradient-to-r from-[#006A4E] via-emerald-600 to-[#059669] hover:from-emerald-600 hover:to-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/60 border border-emerald-400/30 flex items-center gap-1.5 transition active:scale-95">\n          <i data-lucide="download" class="w-3.5 h-3.5"></i>\n          <span>ডাউনলোড</span>\n        </button>\n      </div>\n    </div>\n  </div>\n\n  <!-- Main Locked Split-Pane Workspace -->\n  <div id="studio-main">\n\n    <!-- LEFT / TOP PINNED COLUMN: Fixed Live Preview Stage -->\n    <section id="preview-column" class="bg-slate-950 bg-diagonal-lines px-3 py-2 sm:px-4 sm:py-3">\n      \n      <!-- Preview Top Control Bar (Aspect Ratio, Zoom Fit & Mobile Collapse Toggle) -->\n      <div class="w-full flex items-center justify-between gap-2 text-xs z-10 shrink-0">\n        <!-- Aspect Ratio Pills -->\n        <div class="flex items-center bg-slate-900/95 p-0.5 rounded-lg border border-slate-700/90 text-[11px]">\n          <button id="ratio-1-1" onclick="setAspectRatio(\'1:1\')" class="ratio-btn px-2 py-1 rounded-md font-bold bg-emerald-600 text-white transition">1:1</button>\n          <button id="ratio-4-5" onclick="setAspectRatio(\'4:5\')" class="ratio-btn px-2 py-1 rounded-md font-semibold text-slate-400 hover:text-white transition">4:5</button>\n          <button id="ratio-9-16" onclick="setAspectRatio(\'9:16\')" class="ratio-btn px-2 py-1 rounded-md font-semibold text-slate-400 hover:text-white transition">9:16</button>\n        </div>\n\n        <button onclick="setAspectRatio(\'16:9\')" id="ratio-16-9" class="ratio-btn px-2 py-1 rounded-md text-xs">16:9</button>\n        <!-- Zoom / Fit & Dimension Badge -->\n        <div class="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-full text-[11px] text-slate-300">\n          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>\n          <span id="canvas-dim-label" class="truncate">1080×1080</span>\n          <span id="canvas-zoom-label" class="text-emerald-400 font-bold border-l border-slate-700 pl-1.5">Fit 100%</span>\n        </div>\n\n        <!-- Mobile Collapse / Expand Preview Button (< 900px) -->\n        <button id="btn-toggle-mobile-preview" onclick="toggleMobilePreview()" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-[11px] font-bold flex items-center gap-1 shrink-0">\n          <i id="icon-toggle-preview" data-lucide="chevron-up" class="w-3.5 h-3.5"></i>\n          <span id="text-toggle-preview">প্রিভিউ লুকান</span>\n        </button>\n      </div>\n\n      <div id="poster-stage-wrapper" class="my-1">\n        <div id="poster-canvas" class="shadow-2xl">\n          <!-- Dynamically Rendered Poster Layers -->\n        </div>\n      </div>\n\n      <!-- Preview Bottom Action Bar (Quick Reset, Drag Hint & Direct HD Download) -->\n      <div id="preview-bottom-bar" class="w-full flex items-center justify-between gap-2 pt-2 shrink-0"><span id="active-drag-indicator" class="truncate">লেখায় ডাবল-ক্লিক করে সরাসরি লিখুন · টেনে সরান · কোণ ধরে বড়-ছোট করুন</span><button id="btn-add-text" onclick="addText()">＋ লেখা</button></div>\n\n\n    </section>\n\n    <!-- RIGHT / BOTTOM COLUMN: Independent Scrollable Editor & 32 Templates Browser -->\n    <aside id="editor-column" class="bg-slate-900">\n      \n      <!-- Sticky Top Tab Navigation -->\n      <div class="grid grid-cols-4 border-b border-slate-800 bg-slate-900/95 backdrop-blur-md p-1.5 gap-1.5 shrink-0 sticky top-[52px] md:top-0 z-20">\n        <button onclick="switchTab(\'templates\')" id="tab-btn-templates" class="tab-btn active flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold bg-emerald-600 text-white shadow transition">\n          <i data-lucide="layout-grid" class="w-3.5 h-3.5"></i>\n          <span>১. টেমপ্লেট</span>\n        </button>\n        <button onclick="switchTab(\'text\')" id="tab-btn-text" class="tab-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition">\n          <i data-lucide="type" class="w-3.5 h-3.5"></i>\n          <span>২. লেখা ও তথ্য</span>\n        </button>\n        <button onclick="switchTab(\'media\')" id="tab-btn-media" class="tab-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition">\n          <i data-lucide="image-plus" class="w-3.5 h-3.5"></i>\n          <span>৩. ছবি ও লোগো</span>\n        </button>\n        <button onclick="switchTab(\'style\')" id="tab-btn-style" class="tab-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition">\n          <i data-lucide="palette" class="w-3.5 h-3.5"></i>\n          <span>৪. রঙ ও ডাউনলোড</span>\n        </button>\n      </div>\n\n      <!-- Independent Scrollable Control Panels -->\n      <div id="studio-tools"><button onclick="undoEdit()">↶ ফেরান</button><button onclick="redoEdit()">↷ আবার</button><button onclick="saveProject()">প্রজেক্ট সেভ</button><button onclick="document.getElementById(\'project-file\').click()">প্রজেক্ট খুলুন</button><button onclick="restoreHidden()">লুকানো ফেরান</button><input id="project-file" type="file" accept=".json" hidden onchange="openProject(this)"><select id="export-size" aria-label="Export resolution"><option value="1080">1080 px</option><option value="2160">2160 px</option><option value="4096">4096 px</option><option value="8192">8192 px</option></select><select id="export-format" aria-label="Export format"><option value="png">PNG</option><option value="jpeg">JPG</option></select></div><div id="editor-scroll-area" class="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4">\n\n        <!-- TAB 1: 32 TEMPLATES GALLERY WITH STICKY CATEGORY FILTERS -->\n        <div id="panel-templates" class="tab-panel space-y-3"><div class="rounded-xl bg-gradient-to-r from-emerald-950/90 to-slate-900 border border-emerald-500/30 p-3 mb-2 flex flex-wrap items-center justify-between gap-2"><div><div class="text-xs sm:text-sm font-bold text-emerald-300">ধাপ ১: ক্যাটাগরি থেকে আপনার পছন্দের টেমপ্লেট বেছে নিন</div><div class="text-[11px] text-slate-300">যেকোনো একটি ডিজাইনে ক্লিক করলেই ধাপে ধাপে লেখা, ছবি ও ট্রান্সপারেন্ট লোগো সেট করে ডাউনলোড করতে পারবেন।</div></div><span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">১০০% ফ্রি ডাউনলোড</span></div>\n          <div class="sticky -top-4 z-10 bg-slate-900/95 backdrop-blur-md pt-2 pb-2 -mx-1 px-1 border-b border-slate-800/80 space-y-2">\n            <div class="flex items-center justify-between">\n              <h2 class="text-xs font-bold text-slate-200">১০০টি বিজয় দিবস টেমপ্লেট</h2>\n              <span id="template-count-badge" class="text-[11px] font-semibold text-emerald-400">সবগুলো ১০০টি</span>\n            </div>\n\n            <!-- Category Filter Pills -->\n            <div id="category-filter-bar" class="flex items-center gap-1.5 overflow-x-auto pb-1">\n              <button onclick="setTemplateCategory(\'all\')" data-cat="all" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap bg-emerald-600 text-white transition">সবগুলো ১০০টি</button>\n              <button onclick="setTemplateCategory(\'general\')" data-cat="general" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">ক্লাসিক ২৬টি</button>\n              <button onclick="setTemplateCategory(\'job\')" data-cat="job" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">চাকরিজীবী</button>\n              <button onclick="setTemplateCategory(\'designer\')" data-cat="designer" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">গ্রাফিক ডিজাইনার</button>\n              <button onclick="setTemplateCategory(\'freelancer\')" data-cat="freelancer" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">ফ্রিল্যান্সার</button>\n              <button onclick="setTemplateCategory(\'business\')" data-cat="business" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">উদ্যোক্তা</button>\n              <button onclick="setTemplateCategory(\'student\')" data-cat="student" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">শিক্ষার্থী ও শিক্ষক</button>\n              <button onclick="setTemplateCategory(\'tech\')" data-cat="tech" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">টেক ও আইটি</button>\n              <button onclick="setTemplateCategory(\'health\')" data-cat="health" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">চিকিৎসা ও সেবা</button>\n              <button onclick="setTemplateCategory(\'creative\')" data-cat="creative" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">ফটোগ্রাফি ও মিডিয়া</button>\n            </div>\n          </div>\n\n          <input id="template-search" type="search" placeholder="টেমপ্লেট খুঁজুন…" class="w-full rounded-lg border border-slate-300 bg-white text-slate-900 p-2" oninput="filterVisibleTemplates()"><div id="template-grid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">\n            <!-- Populated dynamically via JS -->\n          </div>\n        </div>\n\n        <!-- TAB 2: INDEPENDENT 4 TEXT LAYERS & SAFE ZONE CONTROLS -->\n        <div id="panel-text" class="tab-panel hidden space-y-3.5">\n<p class="ts-note">লেখা বদলাতে পোস্টারের লেখায় ডাবল-ক্লিক করুন। টেনে সরান, কোণ ধরে বড়-ছোট করুন। রং ও ফন্ট নির্বাচিত লেখার ওপরের বারে পাবেন।</p>\n<div class="ts-row"><span>অ্যালাইন</span><div class="ts-seg"><button data-al="left">বাম</button><button data-al="center">মাঝ</button><button data-al="right">ডান</button></div></div>\n<label class="ts-row"><span>লেখায় শ্যাডো</span><input type="checkbox" id="ts-shadow"></label>\n<label class="ts-row"><span>লেখার পেছনে ব্যাকড্রপ</span><input type="checkbox" id="ts-backdrop"></label>\n<label class="ts-row col"><span>শিরোনামের আউটলাইন</span><input type="range" id="ts-stroke" min="0" max="5" step="0.5"></label>\n<button type="button" id="ts-add" class="ts-add">＋ নতুন লেখা যোগ করুন</button>\n<div id="legacy-controls">\n          \n          <div class="bg-slate-800 rounded-xl p-3 space-y-2"><h3 class="font-bold text-emerald-300">অতিরিক্ত টেক্সট ও স্ট্রোক</h3><textarea id="extraText" class="w-full bg-slate-950 rounded p-2" placeholder="নতুন লেখা" oninput="updateState(\'extraText\',this.value)"></textarea><label class="block text-xs">Size<input id="extraSize" type="range" min="10" max="100" class="w-full" oninput="updateState(\'extraSize\',+this.value)"></label><label class="block text-xs">X<input id="extraX" type="range" min="-300" max="300" class="w-full" oninput="updateState(\'extraX\',+this.value)"></label><label class="block text-xs">Y<input id="extraY" type="range" min="-500" max="500" class="w-full" oninput="updateState(\'extraY\',+this.value)"></label><label class="block text-xs">Headline stroke<input id="headlineStroke" type="range" min="0" max="5" class="w-full" oninput="updateState(\'headlineStroke\',+this.value)"></label><label class="text-xs">extraColor <input id="extraColor" type="color" oninput="updateState(\'extraColor\',this.value)"></label> <label class="text-xs">headlineStrokeColor <input id="headlineStrokeColor" type="color" oninput="updateState(\'headlineStrokeColor\',this.value)"></label> </div><!-- Safe Zone Positioning Helper -->\n          <div class="bg-emerald-950/40 border border-emerald-700/40 rounded-xl p-3 space-y-2.5">\n            <div class="flex items-center justify-between">\n              <span class="text-xs font-bold text-emerald-300 flex items-center gap-1.5">\n                <i data-lucide="move-vertical" class="w-3.5 h-3.5"></i>\n                <span>টেক্সট ব্লক পজিশন (ড্র্যাগ বা স্লাইডার)</span>\n              </span>\n              <button onclick="resetLayerPositions()" class="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-semibold">পজিশন রিসেট</button>\n            </div>\n            <div class="grid grid-cols-2 gap-3">\n              <div>\n                <label class="text-[11px] text-slate-300 flex justify-between mb-1">\n                  <span>ডানে-বামে (X):</span>\n                  <span id="val-text-offset-x">0px</span>\n                </label>\n                <input type="range" id="input-text-offset-x" min="-220" max="220" value="0" oninput="updateState(\'textOffsetX\', Number(this.value))" class="w-full" />\n              </div>\n              <div>\n                <label class="text-[11px] text-slate-300 flex justify-between mb-1">\n                  <span>উপরে-নিচে (Y):</span>\n                  <span id="val-text-offset-y">0px</span>\n                </label>\n                <input type="range" id="input-text-offset-y" min="-60" max="340" value="0" oninput="updateState(\'textOffsetY\', Number(this.value))" class="w-full" />\n              </div>\n            </div>\n            <div>\n              <label class="text-[11px] text-slate-300 flex justify-between mb-1">\n                <span>ব্লক প্রস্থ (Width):</span>\n                <span id="val-text-width">100%</span>\n              </label>\n              <input type="range" id="input-text-width" min="50" max="100" value="100" oninput="updateState(\'textBlockWidth\', Number(this.value))" class="w-full" />\n            </div>\n            <div class="flex items-center justify-between pt-1">\n              <div class="flex items-center gap-1.5">\n                <span class="text-[11px] text-slate-400">অ্যালাইন:</span>\n                <div class="inline-flex bg-slate-900 p-0.5 rounded-lg border border-slate-700">\n                  <button onclick="updateState(\'textAlign\', \'left\')" id="align-left" class="px-2 py-1 rounded text-xs"><i data-lucide="align-left" class="w-3.5 h-3.5"></i></button>\n                  <button onclick="updateState(\'textAlign\', \'center\')" id="align-center" class="px-2 py-1 rounded text-xs"><i data-lucide="align-center" class="w-3.5 h-3.5"></i></button>\n                  <button onclick="updateState(\'textAlign\', \'right\')" id="align-right" class="px-2 py-1 rounded text-xs"><i data-lucide="align-right" class="w-3.5 h-3.5"></i></button>\n                </div>\n              </div>\n              <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-200 cursor-pointer">\n                <input type="checkbox" id="toggle-text-backdrop" onchange="updateState(\'textBackdrop\', this.checked)" class="rounded accent-emerald-500" />\n                <span>টেক্সট ব্যাকড্রপ বক্স</span>\n              </label>\n            </div>\n          </div>\n\n          <!-- LAYER 1: TOP KICKER / TAGLINE -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3 space-y-2.5">\n            <div class="flex items-center justify-between">\n              <label class="text-xs font-bold text-emerald-400">লেয়ার ১: উপরের ছোট বার্তা (Kicker)</label>\n              <div class="flex items-center gap-2">\n                <label class="text-[11px] text-slate-300 flex items-center gap-1 cursor-pointer">\n                  <input type="checkbox" id="toggle-tagline-shadow" onchange="updateState(\'taglineShadow\', this.checked)" class="accent-emerald-500" />\n                  <span>শ্যাডো</span>\n                </label>\n                <input type="color" id="input-tagline-color" oninput="updateState(\'taglineColor\', this.value)" class="w-6 h-6 rounded cursor-pointer bg-transparent border-0" />\n              </div>\n            </div>\n            <input type="text" id="input-tagline" oninput="updateState(\'tagline\', this.value)" placeholder="উপরের ছোট লেখা লিখুন..." class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none" />\n            <div class="grid grid-cols-2 gap-2">\n              <select id="input-tagline-font" onchange="updateState(\'taglineFont\', this.value)" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white">\n                <option value="font-siliguri">Hind Siliguri</option>\n                <option value="font-serifbn">Noto Serif Bengali</option>\n                <option value="font-galada">Galada</option>\n                <option value="font-atma">Atma</option>\n                <option value="font-mina">Mina</option>\n              </select>\n              <div class="flex items-center gap-2">\n                <input type="range" id="input-tagline-size" min="12" max="34" oninput="updateState(\'taglineSize\', Number(this.value))" class="flex-1" />\n                <span id="val-tagline-size" class="text-[11px] text-slate-300 w-8 text-right">18px</span>\n              </div>\n            </div>\n          </div>\n\n          <!-- LAYER 2: MAIN HEADLINE -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3 space-y-2.5">\n            <div class="flex items-center justify-between">\n              <label class="text-xs font-bold text-rose-400">লেয়ার ২: মূল শিরোনাম (Headline)</label>\n              <div class="flex items-center gap-2">\n                <label class="text-[11px] text-slate-300 flex items-center gap-1 cursor-pointer">\n                  <input type="checkbox" id="toggle-headline-shadow" onchange="updateState(\'headlineShadow\', this.checked)" class="accent-emerald-500" />\n                  <span>শ্যাডো</span>\n                </label>\n                <input type="color" id="input-headline-color" oninput="updateState(\'headlineColor\', this.value)" class="w-6 h-6 rounded cursor-pointer bg-transparent border-0" />\n              </div>\n            </div>\n            <textarea id="input-headline" rows="2" oninput="updateState(\'headline\', this.value)" placeholder="মূল শিরোনাম লিখুন..." class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-base font-bold text-white focus:border-emerald-500 focus:outline-none"></textarea>\n            <div class="grid grid-cols-2 gap-2">\n              <select id="input-headline-font" onchange="updateState(\'headlineFont\', this.value)" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white">\n                <option value="font-galada">Galada (ক্যালিগ্রাফি)</option>\n                <option value="font-atma">Atma (আর্টিস্টিক)</option>\n                <option value="font-siliguri">Hind Siliguri (আধুনিক)</option>\n                <option value="font-serifbn">Noto Serif Bengali (ক্লাসিক)</option>\n                <option value="font-mina">Mina (বোল্ড জ্যামিতিক)</option>\n                <option value="font-tiro">Tiro Bangla (সাহিত্যিক)</option>\n              </select>\n              <div class="flex items-center gap-2">\n                <span class="text-[11px] text-slate-400">সাইজ:</span>\n                <input type="range" id="input-headline-size" min="26" max="86" oninput="updateState(\'headlineSize\', Number(this.value))" class="flex-1" />\n                <span id="val-headline-size" class="text-[11px] text-slate-300 w-8 text-right">54px</span>\n              </div>\n            </div>\n          </div>\n\n          <!-- LAYER 3: SUB-HEADLINE / GREETING QUOTE -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3 space-y-2.5">\n            <div class="flex items-center justify-between">\n              <label class="text-xs font-bold text-amber-400">লেয়ার ৩: শুভেচ্ছা বার্তা / সাব-টাইটেল</label>\n              <div class="flex items-center gap-2">\n                <label class="text-[11px] text-slate-300 flex items-center gap-1 cursor-pointer">\n                  <input type="checkbox" id="toggle-subtext-shadow" onchange="updateState(\'subtextShadow\', this.checked)" class="accent-emerald-500" />\n                  <span>শ্যাডো</span>\n                </label>\n                <input type="color" id="input-subtext-color" oninput="updateState(\'subtextColor\', this.value)" class="w-6 h-6 rounded cursor-pointer bg-transparent border-0" />\n              </div>\n            </div>\n            <textarea id="input-subtext" rows="2" oninput="updateState(\'subtext\', this.value)" placeholder="বিস্তারিত শুভেচ্ছা বার্তা লিখুন..." class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none"></textarea>\n            <div class="grid grid-cols-2 gap-2">\n              <select id="input-subtext-font" onchange="updateState(\'subtextFont\', this.value)" class="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white">\n                <option value="font-siliguri">Hind Siliguri</option>\n                <option value="font-tiro">Tiro Bangla</option>\n                <option value="font-serifbn">Noto Serif Bengali</option>\n                <option value="font-mina">Mina</option>\n                <option value="font-atma">Atma</option>\n              </select>\n              <div class="flex items-center gap-2">\n                <input type="range" id="input-subtext-size" min="12" max="34" oninput="updateState(\'subtextSize\', Number(this.value))" class="flex-1" />\n                <span id="val-subtext-size" class="text-[11px] text-slate-300 w-8 text-right">20px</span>\n              </div>\n            </div>\n          </div>\n\n          <!-- LAYER 4: FOOTER SAFE ZONE BAR -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3 space-y-2.5">\n            <div class="flex items-center justify-between">\n              <label class="text-xs font-bold text-sky-400">লেয়ার ৪: নিচের ফুটার (Safe Zone Bar)</label>\n              <div class="flex items-center gap-2">\n                <input type="color" id="input-footer-color" oninput="updateState(\'footerColor\', this.value)" class="w-6 h-6 rounded cursor-pointer bg-transparent border-0" title="ফুটার টেক্সট রং" />\n                <input type="color" id="input-footer-bg" oninput="updateState(\'footerBgColor\', this.value)" class="w-6 h-6 rounded cursor-pointer bg-transparent border-0" title="ফুটার ব্যাকগ্রাউন্ড রং" />\n              </div>\n            </div>\n            <input type="text" id="input-footer" oninput="updateState(\'footer\', this.value)" placeholder="প্রতিষ্ঠানের নাম • ওয়েবসাইট • ফোন নম্বর" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none" />\n          </div>\n        </div>\n</div>\n\n        <div class="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between gap-2"><button type="button" onclick="backToTemplates()" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700">← ধাপ ১: টেমপ্লেট</button><button type="button" onclick="switchTab(\'media\')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">পরবর্তী ধাপ: ছবি ও লোগো →</button></div>\n<!-- TAB 3: DUAL BRAND LOGOS & HERO IMAGE UPLOAD -->\n        <div id="panel-media" class="tab-panel hidden space-y-3.5">\n          \n          <!-- Primary & Secondary Brand Logos (Dedicated Top Safe Zone) -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3.5 space-y-3">\n            <div class="flex items-center justify-between">\n              <h3 class="text-xs font-bold text-emerald-400 uppercase flex items-center gap-1.5">\n                <i data-lucide="shield-check" class="w-4 h-4"></i>\n                <span>টপ হেডার লোগো (Safe Zone)</span>\n              </h3>\n              <label class="inline-flex items-center gap-1.5 text-xs cursor-pointer">\n                <input type="checkbox" id="toggle-logo" checked onchange="updateState(\'showLogo\', this.checked)" class="rounded accent-emerald-500" />\n                <span>দেখান</span>\n              </label>\n            </div>\n\n            <div class="grid grid-cols-2 gap-2">\n              <!-- Primary Logo -->\n              <div class="space-y-1.5">\n                <label class="block cursor-pointer bg-slate-900 hover:bg-slate-950 border border-dashed border-slate-600 hover:border-emerald-500 rounded-xl p-2.5 text-center transition">\n                  <span class="text-[11px] text-slate-200 font-medium flex flex-col items-center gap-1">\n                    <i data-lucide="upload" class="w-4 h-4 text-emerald-400"></i>\n                    <span>মূল লোগো (Logo 1)</span>\n                  </span>\n                  <input type="file" accept="image/*" onchange="handleImageUpload(event, \'logoUrl\')" class="hidden" />\n                </label>\n                <button onclick="updateState(\'logoUrl\', \'\')" class="w-full py-1 text-[10px] text-slate-400 hover:text-rose-400 bg-slate-900/60 rounded-lg">ডিফল্ট লোগো</button>\n              </div>\n\n              <!-- Secondary Partner Logo -->\n              <div class="space-y-1.5">\n                <label class="block cursor-pointer bg-slate-900 hover:bg-slate-950 border border-dashed border-slate-600 hover:border-sky-500 rounded-xl p-2.5 text-center transition">\n                  <span class="text-[11px] text-slate-200 font-medium flex flex-col items-center gap-1">\n                    <i data-lucide="plus-circle" class="w-4 h-4 text-sky-400"></i>\n                    <span>২য় লোগো (Partner)</span>\n                  </span>\n                  <input type="file" accept="image/*" onchange="handleImageUpload(event, \'secondaryLogoUrl\')" class="hidden" />\n                </label>\n                <button onclick="updateState(\'secondaryLogoUrl\', \'\')" class="w-full py-1 text-[10px] text-slate-400 hover:text-rose-400 bg-slate-900/60 rounded-lg">২য় লোগো সরান</button>\n              </div>\n            </div>\n\n            <div class="grid grid-cols-2 gap-2.5 pt-1">\n              <div>\n                <label class="text-[11px] text-slate-400 block mb-1">লোগো অবস্থান</label>\n                <select id="input-logo-pos" onchange="updateState(\'logoPosition\', this.value)" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white">\n                  <option value="top-right">উপরে ডানে (Top Right)</option>\n                  <option value="top-left">উপরে বামে (Top Left)</option>\n                  <option value="top-center">উপরে মাঝে (Top Center)</option>\n                  <option value="split-dual">দুই পাশে ২টি লোগো (Split)</option>\n                </select>\n              </div>\n              <div>\n                <label class="text-[11px] text-slate-400 block mb-1">লোগো উচ্চতা: <span id="val-logo-size">54px</span></label>\n                <input type="range" id="input-logo-size" min="32" max="80" value="54" oninput="updateState(\'logoSize\', Number(this.value))" class="w-full mt-2" />\n              </div>\n            </div>\n\n            <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">\n              <input type="checkbox" id="toggle-logo-pill" onchange="updateState(\'logoPillBg\', this.checked)" class="rounded accent-emerald-500" />\n              <span>লোগোর নিচে সাদা ব্যাজ দিন (ডিফল্ট: ট্রান্সপারেন্ট)</span>\n            </label>\n          </div>\n\n          <!-- Hero Subject / Product / Food / Portrait Photo -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3.5 space-y-3">\n            <div class="flex items-center justify-between">\n              <h3 class="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">\n                <i data-lucide="user-square-2" class="w-4 h-4"></i>\n                <span>ব্যবহারকারীর ছবি, শেপ ও নাম</span>\n              </h3>\n              <button onclick="removeSubjectPhoto()" class="text-xs text-rose-400 hover:underline">ছবি মুছুন</button>\n            </div>\n\n            <label class="block cursor-pointer bg-slate-900 hover:bg-slate-950 border border-dashed border-slate-600 hover:border-amber-500 rounded-xl p-3 text-center transition">\n              <span class="text-xs text-slate-200 font-medium flex items-center justify-center gap-2">\n                <i data-lucide="image" class="w-4 h-4 text-amber-400"></i>\n                <span>নিজের ছবি বা প্রোডাক্ট আপলোড করুন</span>\n              </span>\n              <input type="file" accept="image/*" onchange="handleImageUpload(event, \'subjectImage\')" class="hidden" />\n            </label>\n\n            <!-- Photo Name / Caption Below Photo -->\n            <div class="bg-slate-900/80 border border-slate-700/70 rounded-xl p-2.5 space-y-2">\n              <div class="flex items-center justify-between">\n                <label class="text-[11px] font-bold text-emerald-300">ছবির নিচে নাম / ক্যাপশন</label>\n                <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-200 cursor-pointer">\n                  <input type="checkbox" id="toggle-photo-caption" onchange="updateState(\'showPhotoCaption\', this.checked)" class="rounded accent-emerald-500" />\n                  <span>নাম দেখান</span>\n                </label>\n              </div>\n              <input type="text" id="input-photo-caption" oninput="updateState(\'photoCaption\', this.value)" placeholder="আপনার নাম বা পদবি লিখুন..." class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-emerald-500 focus:outline-none" />\n              <div class="grid grid-cols-3 gap-1.5">\n                <input type="color" id="input-photo-caption-color" oninput="updateState(\'photoCaptionColor\', this.value)" class="w-full h-7 rounded cursor-pointer bg-slate-950 border border-slate-700 p-0.5" title="নামের রং" />\n                <input type="color" id="input-photo-caption-bg" oninput="updateState(\'photoCaptionBg\', this.value)" class="w-full h-7 rounded cursor-pointer bg-slate-950 border border-slate-700 p-0.5" title="ব্যাজ ব্যাকগ্রাউন্ড রং" />\n                <div class="flex items-center justify-center bg-slate-950 border border-slate-700 rounded-lg px-1.5">\n                  <input type="range" id="input-photo-caption-size" min="11" max="24" oninput="updateState(\'photoCaptionSize\', Number(this.value))" class="w-full" title="নামের সাইজ" />\n                </div>\n              </div>\n            </div>\n\n            <div class="space-y-2 pt-1">\n              <div class="flex items-center gap-3">\n                <span class="text-xs text-slate-400 w-20">ছবির সাইজ:</span>\n                <input type="range" id="input-subj-size" min="90" max="360" value="185" oninput="updateState(\'subjectSize\', Number(this.value))" class="flex-1" />\n                <span id="val-subj-size" class="text-xs text-slate-300 w-11 text-right">185px</span>\n              </div>\n              <div class="flex items-center gap-3">\n                <span class="text-xs text-slate-400 w-20">ডানে-বামে (X):</span>\n                <input type="range" id="input-subj-x" min="-240" max="240" value="0" oninput="updateState(\'subjectX\', Number(this.value))" class="flex-1" />\n                <span id="val-subj-x" class="text-xs text-slate-300 w-11 text-right">0px</span>\n              </div>\n              <div class="flex items-center gap-3">\n                <span class="text-xs text-slate-400 w-20">উপরে-নিচে (Y):</span>\n                <input type="range" id="input-subj-y" min="-220" max="260" value="110" oninput="updateState(\'subjectY\', Number(this.value))" class="flex-1" />\n                <span id="val-subj-y" class="text-xs text-slate-300 w-11 text-right">110px</span>\n              </div>\n              <div class="grid grid-cols-2 gap-2 pt-1">\n                <div>\n                  <label class="text-[11px] text-slate-400 block mb-1">রাউন্ড / ক্লিপ শেপ</label>\n                  <select id="input-subj-shape" onchange="updateState(\'subjectShape\', this.value)" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white">\n                    <option value="shape-circle">বৃত্ত (Circle)</option>\n                    <option value="shape-squircle">সফট স্কয়ার (Squircle)</option>\n                    <option value="shape-hexagon">হেক্সাগন (Hexagon)</option>\n                    <option value="shape-arch">খিলান / পিল (Arch)</option>\n                    <option value="shape-diamond">ডায়মন্ড (Diamond)</option>\n                    <option value="shape-blob">সফট ব্লব (Organic Blob)</option>\n                  </select>\n                </div>\n                <div>\n                  <label class="text-[11px] text-slate-400 block mb-1">ফ্রেম বর্ডার রং</label>\n                  <input type="color" id="input-subj-border" value="#ffffff" oninput="updateState(\'subjectBorderColor\', this.value)" class="w-full h-8 rounded bg-slate-900 border border-slate-700 cursor-pointer" />\n                </div>\n              </div>\n            </div>\n          </div>\n\n          <div class="bg-slate-800 border border-emerald-700 rounded-xl p-3 space-y-3"><h3 class="font-bold text-emerald-300">AI Photo Studio • ব্যাকগ্রাউন্ড রিমুভ</h3><p class="text-xs text-slate-300">নিজের ছবি আপলোড করে AI দিয়ে ব্যাকগ্রাউন্ড সরান। প্রথমবার ইন্টারনেট লাগবে।</p><div class="flex flex-wrap gap-2"><button id="remove-ai" class="px-3 py-2 bg-emerald-600 rounded-lg text-xs" onclick="removeAI()">AI Background Remove</button><button class="px-3 py-2 bg-slate-700 rounded-lg text-xs" onclick="restorePhoto()">Original</button><button class="px-3 py-2 bg-slate-700 rounded-lg text-xs" onclick="saveCutout()">PNG Cutout</button></div><p id="ai-status" role="status" class="text-xs text-amber-300"></p><label class="text-xs block"><input id="cutout" type="checkbox" onchange="updateState(\'cutout\',this.checked)"> ফ্রেম ছাড়া ছবি</label><label class="block text-xs">Rotation<input id="photoRotation" type="range" min="-180" max="180" class="w-full" oninput="updateState(\'photoRotation\',+this.value)"></label><label class="block text-xs">Zoom<input id="photoZoom" type="range" min="50" max="200" class="w-full" oninput="updateState(\'photoZoom\',+this.value)"></label><label class="block text-xs">Opacity<input id="photoOpacity" type="range" min="0" max="100" class="w-full" oninput="updateState(\'photoOpacity\',+this.value)"></label></div><!-- Full Background Photo -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3.5 space-y-2.5">\n            <div class="flex items-center justify-between">\n              <h3 class="text-xs font-bold text-sky-400 uppercase flex items-center gap-1.5">\n                <i data-lucide="wallpaper" class="w-4 h-4"></i>\n                <span>কাস্টম ব্যাকগ্রাউন্ড ছবি (ঐচ্ছিক)</span>\n              </h3>\n              <button onclick="updateState(\'bgImage\', \'\')" class="text-xs text-rose-400 hover:underline">সরান</button>\n            </div>\n            <label class="block cursor-pointer bg-slate-900 hover:bg-slate-950 border border-dashed border-slate-600 hover:border-sky-500 rounded-xl p-2.5 text-center transition">\n              <span class="text-xs text-slate-300 font-medium flex items-center justify-center gap-2">\n                <i data-lucide="upload-cloud" class="w-4 h-4 text-sky-400"></i>\n                <span>ব্যাকগ্রাউন্ড ছবি নির্বাচন করুন</span>\n              </span>\n              <input type="file" accept="image/*" onchange="handleImageUpload(event, \'bgImage\')" class="hidden" />\n            </label>\n            <div class="flex items-center gap-3">\n              <span class="text-xs text-slate-400 w-24">ওভারলে হালকা ভাব:</span>\n              <input type="range" id="input-bg-overlay" min="0" max="75" value="15" oninput="updateState(\'bgOverlayOpacity\', Number(this.value))" class="flex-1" />\n            </div>\n          </div>\n        </div>\n\n        <div class="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between gap-2"><button type="button" onclick="switchTab(\'text\')" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700">← ধাপ ২: লেখা</button><button type="button" onclick="switchTab(\'style\')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow">পরবর্তী ধাপ: রঙ ও ডাউনলোড →</button></div>\n<!-- TAB 4: BACKGROUND CUSTOMIZE, COLORS & DECORATIVE VECTORS -->\n        <div id="panel-style" class="tab-panel hidden space-y-3.5">\n          \n          <label class="block text-xs"><input id="transparentBg" type="checkbox" onchange="updateState(\'transparentBg\',this.checked)"> Transparent background (PNG)</label><!-- Dedicated Background Customize Card -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3.5 space-y-3">\n            <div class="flex items-center justify-between">\n              <h3 class="text-xs font-bold text-emerald-400 uppercase flex items-center gap-1.5">\n                <i data-lucide="sparkles" class="w-4 h-4"></i>\n                <span>ব্যাকগ্রাউন্ড কাস্টমাইজ (Background Customize)</span>\n              </h3>\n              <button onclick="resetBackgroundStyle()" class="text-[10px] px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-950 text-emerald-300 border border-slate-700 font-semibold">রিসেট</button>\n            </div>\n\n            <div class="grid grid-cols-2 gap-2.5">\n              <div class="bg-slate-900 p-2 rounded-lg border border-slate-700 flex items-center justify-between">\n                <span class="text-xs text-slate-300">প্রাথমিক রং</span>\n                <input type="color" id="input-bg-color1" oninput="updateState(\'bgColor1\', this.value)" class="w-7 h-7 rounded cursor-pointer bg-transparent border-0" />\n              </div>\n              <div class="bg-slate-900 p-2 rounded-lg border border-slate-700 flex items-center justify-between">\n                <span class="text-xs text-slate-300">দ্বিতীয় রং</span>\n                <input type="color" id="input-bg-color2" oninput="updateState(\'bgColor2\', this.value)" class="w-7 h-7 rounded cursor-pointer bg-transparent border-0" />\n              </div>\n            </div>\n\n            <!-- Background Brightness & Contrast Controls -->\n            <div class="grid grid-cols-2 gap-3 pt-1">\n              <div>\n                <label class="text-[11px] text-slate-300 flex justify-between mb-1">\n                  <span>উজ্জ্বলতা (Brightness):</span>\n                  <span id="val-bg-brightness">100%</span>\n                </label>\n                <input type="range" id="input-bg-brightness" min="70" max="130" value="100" oninput="updateState(\'bgBrightness\', Number(this.value))" class="w-full" />\n              </div>\n              <div>\n                <label class="text-[11px] text-slate-300 flex justify-between mb-1">\n                  <span>কনট্রাস্ট (Contrast):</span>\n                  <span id="val-bg-contrast">100%</span>\n                </label>\n                <input type="range" id="input-bg-contrast" min="80" max="135" value="100" oninput="updateState(\'bgContrast\', Number(this.value))" class="w-full" />\n              </div>\n            </div>\n\n            <!-- Scenic Texture & Light Rays Toggles -->\n            <div class="grid grid-cols-2 gap-2 pt-1 text-xs">\n              <label class="flex items-center justify-between bg-slate-900/90 px-2.5 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="text-slate-200">পেপার টেক্সচার</span>\n                <input type="checkbox" id="toggle-bg-texture" checked onchange="updateState(\'showBgTexture\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n              <label class="flex items-center justify-between bg-slate-900/90 px-2.5 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="text-slate-200">আলোকরশ্মি (Rays)</span>\n                <input type="checkbox" id="toggle-bg-rays" checked onchange="updateState(\'showBgRays\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n            </div>\n\n            <div>\n              <span class="text-[11px] text-slate-400 block mb-1.5">কুইক হাই-কনট্রাস্ট ব্যাকগ্রাউন্ড প্যালেট:</span>\n              <div class="flex flex-wrap gap-2">\n                <button onclick="applyColorPreset(\'#ecfdf5\', \'#a7f3d0\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #ecfdf5, #a7f3d0);" title="মিন্ট গ্রিন"></button>\n                <button onclick="applyColorPreset(\'#fffbeb\', \'#fed7aa\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #fffbeb, #fed7aa);" title="সোনালী সকাল"></button>\n                <button onclick="applyColorPreset(\'#fff1f2\', \'#fecdd3\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #fff1f2, #fecdd3);" title="ব্লাশ রোজ"></button>\n                <button onclick="applyColorPreset(\'#f0f9ff\', \'#bae6fd\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #f0f9ff, #bae6fd);" title="স্কাই মিস্ট"></button>\n                <button onclick="applyColorPreset(\'#451a03\', \'#b45309\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #451a03, #b45309);" title="সোনালী সূর্যাস্ত"></button>\n                <button onclick="applyColorPreset(\'#7f1d1d\', \'#991b1b\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #7f1d1d, #991b1b);" title="রয়্যাল মেরুন"></button>\n                <button onclick="applyColorPreset(\'#022c22\', \'#065f46\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #022c22, #065f46);" title="ডিপ ফরেস্ট গ্রিন"></button>\n                <button onclick="applyColorPreset(\'#0f172a\', \'#1e293b\')" class="w-7 h-7 rounded-full border-2 border-white shadow" style="background: linear-gradient(135deg, #0f172a, #1e293b);" title="মিডনাইট নেভি"></button>\n              </div>\n            </div>\n          </div>\n\n          <!-- Decorative Vector Toggles -->\n          <div class="bg-slate-800/70 border border-slate-700/80 rounded-xl p-3.5 space-y-2.5">\n            <div class="flex items-center justify-between">\n              <h3 class="text-xs font-bold text-rose-400 uppercase">ভেক্টর গ্রাফিক্স ও আর্টওয়ার্ক</h3>\n              <button onclick="resetLayerPositions()" class="text-[10px] px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-950 text-amber-300 border border-slate-700 font-semibold">আর্ট পজিশন রিসেট</button>\n            </div>\n            \n            <div class="space-y-2 text-xs">\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <span class="w-3 h-3 rounded-full bg-[#006A4E] inline-block border border-white/40"></span>\n                  জাতীয় স্মৃতিসৌধ (Smriti Soudho)\n                </span>\n                <input type="checkbox" id="toggle-memorial" onchange="updateState(\'showMemorial\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <span class="w-3 h-3 rounded-sm bg-[#F42A41] inline-block"></span>\n                  বাংলাদেশের পতাকা (Waving Flag)\n                </span>\n                <input type="checkbox" id="toggle-flag" onchange="updateState(\'showFlag\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <span class="w-3 h-3 rounded-full bg-red-600 inline-block"></span>\n                  রক্তিম সূর্য বৃত্ত (Crimson Sun)\n                </span>\n                <input type="checkbox" id="toggle-sun" onchange="updateState(\'showSun\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400"></i>\n                  বিশেষ ১৬ / ৫৫ টাইপো এমব্লেম\n                </span>\n                <input type="checkbox" id="toggle-emblem" onchange="updateState(\'showSpecialEmblem\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-400"></i>\n                  বাংলাদেশের মানচিত্র (BD Map)\n                </span>\n                <input type="checkbox" id="toggle-map" onchange="updateState(\'showMap\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <i data-lucide="bird" class="w-3.5 h-3.5 text-slate-400"></i>\n                  মুক্ত আকাশের পাখি (Flying Birds)\n                </span>\n                <input type="checkbox" id="toggle-birds" onchange="updateState(\'showBirds\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <i data-lucide="flower-2" class="w-3.5 h-3.5 text-rose-400"></i>\n                  ঘাসফুল ও শাপলা ফোরগ্রাউন্ড\n                </span>\n                <input type="checkbox" id="toggle-flora" onchange="updateState(\'showFlora\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n\n              <label class="flex items-center justify-between bg-slate-900/90 px-3 py-2 rounded-lg border border-slate-700/70 cursor-pointer">\n                <span class="flex items-center gap-2 text-slate-200">\n                  <i data-lucide="waves" class="w-3.5 h-3.5 text-emerald-400"></i>\n                  নিচের লাল-সবুজ ঢেউ (Bottom Wave)\n                </span>\n                <input type="checkbox" id="toggle-bottom-wave" onchange="updateState(\'showBottomWave\', this.checked)" class="w-4 h-4 accent-emerald-500 rounded" />\n              </label>\n            </div>\n          </div>\n\n        <div class="pt-3 mt-3 border-t border-slate-800 flex items-center justify-between gap-2"><button type="button" onclick="switchTab(\'media\')" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700">← ধাপ ৩: ছবি ও লোগো</button><button type="button" onclick="downloadPoster()" class="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold shadow-lg">HD পোস্টার ডাউনলোড করুন</button></div></div>\n\n      </div>\n    </aside>\n\n  </div>\n\n  <!-- Toast Notification Box -->\n  <div id="toast-box" class="fixed bottom-5 right-5 z-50 transform translate-y-20 opacity-0 transition-all duration-300 pointer-events-none">\n    <div class="bg-slate-900 border border-emerald-500/50 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3">\n      <div class="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">\n        <i data-lucide="check-circle-2" class="w-5 h-5"></i>\n      </div>\n      <div>\n        <p id="toast-title" class="text-sm font-bold">সফল হয়েছে!</p>\n        <p id="toast-msg" class="text-xs text-slate-300">পোস্টারটি ডাউনলোড হচ্ছে...</p>\n      </div>\n    </div>\n  </div>';

  function loadExternalScript(src) {
    return new Promise((resolve) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }

  function ensureDependencies() {
    if (!window.tailwind) {
      window.tailwind = {
        config: {
          corePlugins: { preflight: false },
          theme: {
            extend: {
              fontFamily: {
                siliguri: ['"Hind Siliguri"', 'sans-serif'],
                galada: ['"Galada"', 'cursive'],
                atma: ['"Atma"', 'cursive'],
                serifbn: ['"Noto Serif Bengali"', 'serif'],
                mina: ['"Mina"', 'sans-serif'],
                tiro: ['"Tiro Bangla"', 'serif'],
                jakarta: ['"Plus Jakarta Sans"', 'sans-serif']
              },
              colors: { bdgreen: '#006A4E', bdred: '#F42A41' }
            }
          }
        }
      };
    }
    return Promise.all([
      loadExternalScript('https://cdn.tailwindcss.com'),
      loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'),
      loadExternalScript('https://unpkg.com/lucide@0.468.0')
    ]);
  }

  function initBijoyStudioEngine() {

    // =========================================================================
    // 1. 32 DISTINCT VICTORY DAY TEMPLATES (16 Classic + 16 Category-Wise)
    // =========================================================================
    const BASE_TEMPLATE_DEFAULTS = {
      bgColor1: '#ecfdf5',
      bgColor2: '#a7f3d0',
      bgBrightness: 100,
      bgContrast: 100,
      showBgTexture: true,
      showBgRays: true,
      textAlign: 'left',
      textOffsetX: 0,
      textOffsetY: 0,
      textBlockWidth: 100,
      textBackdrop: false,
      taglineShadow: false,
      headlineShadow: false,
      subtextShadow: false,
      footerColor: '#FFFFFF',
      footerBgColor: '#006A4E',
      showMemorial: true,
      showFlag: true,
      showSun: false,
      showSpecialEmblem: false,
      showMap: false,
      showBirds: true,
      showFlora: true,
      showBottomWave: false,
      logoPosition: 'top-right',
      logoSize: 54,
      logoOffsetX: 0,
      logoOffsetY: 0,
      logoPillBg: false,
      showLogo: true,
      artworkOffsetX: 0,
      artworkOffsetY: 0,
      subjectImage: '', subjectOriginal: '', cutout: false, photoRotation: 0, photoZoom: 100, photoOpacity: 100, extraText: '', extraColor: '#ffffff', extraSize: 24, extraX: 0, extraY: 0, transparentBg: false, headlineStroke: 0, headlineStrokeColor: '#006a4e',
      subjectSize: 185,
      subjectX: 120,
      subjectY: 110,
      subjectShape: 'shape-circle',
      subjectBorderColor: '#ffffff',
      photoCaption: 'আপনার নাম • পদবি / প্রতিষ্ঠান',
      photoCaptionColor: '#ffffff',
      photoCaptionBg: '#006A4E',
      photoCaptionSize: 14,
      showPhotoCaption: false,
      bgImage: '',
      bgOverlayOpacity: 15
    };

    const RAW_TEMPLATES = [
      // --- 16 CLASSIC VICTORY DAY TEMPLATES (CATEGORY: general) ---
      {
        id: 'bijoyer-nishan',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'বিজয়ের নিশান',
        badge: 'ক্লাসিক স্মৃতিসৌধ',
        bgColor1: '#ecfdf5',
        bgColor2: '#99d5c5',
        thumbGradient: 'linear-gradient(165deg, #ecfdf5 0%, #99d5c5 100%)',
        layoutType: 'classic-nishan',
        isDark: false,
        tagline: 'তীরহারা এই ঢেউয়ের সাগর পাড়ি দেবো রে',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'বিজয়ের নিশান',
        headlineColor: '#D90429',
        headlineFont: 'font-galada',
        headlineSize: 58,
        subtext: 'রক্তে রাঙা এই বিজয়, জানাই বিনম্র সম্মান',
        subtextColor: '#0F172A',
        subtextFont: 'font-siliguri',
        subtextSize: 20,
        footer: 'মহান বিজয় দিবসের শুভেচ্ছা • ১৬ ডিসেম্বর',
        subjectX: 135,
        subjectY: 110
      },
      {
        id: 'sculpted-16-art',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: '১৬ ডিসেম্বর আর্ট',
        badge: 'টাইপোগ্রাফি ১৬',
        bgColor1: '#ffffff',
        bgColor2: '#bbf7d0',
        thumbGradient: 'radial-gradient(circle, #ffffff 25%, #bbf7d0 100%)',
        layoutType: 'typo-16',
        isDark: false,
        tagline: 'লাখো প্রাণের বিনিময়ে অর্জিত স্বাধীনতা',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'মহান বিজয় দিবস',
        headlineColor: '#D90429',
        headlineFont: 'font-atma',
        headlineSize: 50,
        subtext: 'সবাইকে জানাই বিজয়ের আন্তরিক শুভেচ্ছা ও অভিনন্দন',
        subtextColor: '#064E3B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'আমাদের গর্ব • আমাদের বাংলাদেশ',
        footerBgColor: '#064E3B',
        textAlign: 'center',
        showMemorial: false,
        showFlag: false,
        showSpecialEmblem: true,
        showFlora: false,
        showBottomWave: true,
        subjectX: 0,
        subjectY: 115,
        subjectBorderColor: '#006A4E'
      },
      {
        id: 'swadhinatar-surjodoy',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'স্বাধীনতার সূর্যোদয়',
        badge: 'মর্নিং মিস্ট ও সূর্য',
        bgColor1: '#fffbeb',
        bgColor2: '#fed7aa',
        thumbGradient: 'linear-gradient(170deg, #fffbeb 0%, #fed7aa 55%, #bbf7d0 100%)',
        layoutType: 'morning-sunrise',
        isDark: false,
        tagline: 'পূব আকাশে উদিত হলো নতুন সূর্য',
        taglineColor: '#9A3412',
        taglineFont: 'font-serifbn',
        taglineSize: 18,
        headline: 'স্বাধীনতার নতুন ভোর',
        headlineColor: '#B91C1C',
        headlineFont: 'font-galada',
        headlineSize: 54,
        subtext: 'মুক্তির আলোয় উদ্ভাসিত হোক প্রতিটি বাঙালির প্রাণ',
        subtextColor: '#1E293B',
        subtextFont: 'font-tiro',
        subtextSize: 20,
        footer: '১৬ ডিসেম্বর • বিজয়ের আনন্দ',
        footerBgColor: '#991B1B',
        textAlign: 'right',
        showFlag: false,
        showSun: true,
        logoPosition: 'top-left',
        subjectX: -125,
        subjectY: 105
      },
      {
        id: 'lal-sobujer-kabbo',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'লাল-সবুজের কাব্য',
        badge: 'সিল্ক রিবন ও কবিতা',
        bgColor1: '#fafaf9',
        bgColor2: '#fecdd3',
        thumbGradient: 'linear-gradient(155deg, #fafaf9 0%, #f5f5f4 60%, #fecdd3 100%)',
        layoutType: 'ribbon-poetry',
        isDark: false,
        tagline: 'আমার সোনার বাংলা, আমি তোমায় ভালোবাসি',
        taglineColor: '#006A4E',
        taglineFont: 'font-tiro',
        taglineSize: 18,
        headline: 'লাল-সবুজের বাংলাদেশ',
        headlineColor: '#006A4E',
        headlineFont: 'font-serifbn',
        headlineSize: 48,
        subtext: 'বিজয়ের গৌরবময় দিনে সকলকে জানাই সশ্রদ্ধ সালাম',
        subtextColor: '#BE123C',
        subtextFont: 'font-siliguri',
        subtextSize: 20,
        footer: 'চির অম্লান একাত্তর • ১৬ ডিসেম্বর',
        footerBgColor: '#D90429',
        showMemorial: false,
        showSun: true,
        showFlora: false,
        subjectShape: 'shape-squircle',
        subjectX: 115,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      {
        id: 'bijoyer-55-bochor',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'বিজয়ের ৫৫ বছর',
        badge: 'এডিটোরিয়াল ৫৫',
        bgColor1: '#ffffff',
        bgColor2: '#e2e8f0',
        thumbGradient: 'linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%)',
        layoutType: 'editorial-55',
        isDark: false,
        tagline: 'CELEBRATING 55 YEARS OF VICTORY',
        taglineColor: '#006A4E',
        taglineFont: 'font-jakarta',
        taglineSize: 16,
        headline: 'গৌরবের ৫৫ বছর',
        headlineColor: '#D90429',
        headlineFont: 'font-mina',
        headlineSize: 52,
        subtext: 'স্বাধীনতার সুদীর্ঘ পথচলায় অপ্রতিরোধ্য বাংলাদেশ',
        subtextColor: '#1E293B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'মহান বিজয় দিবস • ১৬ ডিসেম্বর',
        footerBgColor: '#0F172A',
        textAlign: 'center',
        showMemorial: false,
        showFlag: false,
        showSpecialEmblem: true,
        showMap: true,
        showFlora: false,
        logoPosition: 'split-dual',
        subjectShape: 'shape-squircle',
        subjectX: 0,
        subjectY: 115,
        subjectBorderColor: '#006A4E'
      },
      {
        id: 'chetonay-ekattor',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'চেতনায় একাত্তর',
        badge: 'সোনালী ওক ও সিল',
        bgColor1: '#fefce8',
        bgColor2: '#dcfce7',
        thumbGradient: 'linear-gradient(165deg, #fefce8 0%, #fef08a 45%, #dcfce7 100%)',
        layoutType: 'heritage-seal',
        isDark: false,
        tagline: 'প্রজন্ম থেকে প্রজন্মে ছড়িয়ে থাকুক',
        taglineColor: '#065F46',
        taglineFont: 'font-serifbn',
        taglineSize: 18,
        headline: 'চেতনায় একাত্তর',
        headlineColor: '#991B1B',
        headlineFont: 'font-serifbn',
        headlineSize: 54,
        subtext: 'বীর মুক্তিযোদ্ধাদের আত্মত্যাগে অর্জিত আমাদের এই মানচিত্র',
        subtextColor: '#1C1917',
        subtextFont: 'font-tiro',
        subtextSize: 19,
        footer: 'বিনম্র শ্রদ্ধাঞ্জলি • ১৬ ডিসেম্বর',
        footerColor: '#FEFCE8',
        footerBgColor: '#065F46',
        textAlign: 'center',
        showBirds: false,
        showFlora: false,
        logoPosition: 'top-center',
        subjectX: 0,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      {
        id: 'bijoy-utshob-brand',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'বিজয় উৎসব ও শুভেচ্ছা',
        badge: 'ডুয়াল-টোন ব্র্যান্ড কার্ড',
        bgColor1: '#ffffff',
        bgColor2: '#f0fdf4',
        thumbGradient: 'linear-gradient(180deg, #ffffff 54%, #006A4E 55%)',
        layoutType: 'split-brand-wave',
        isDark: false,
        tagline: 'বিজয়ের আনন্দে মেতে উঠুক সবাই',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'বিজয়ের আনন্দ ছড়িয়ে পড়ুক',
        headlineColor: '#D90429',
        headlineFont: 'font-galada',
        headlineSize: 48,
        subtext: 'আপনার ও আপনার পরিবারের প্রতি রইল আন্তরিক শুভেচ্ছা',
        subtextColor: '#334155',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'www.yourbrand.com • ১৬ ডিসেম্বর',
        footerColor: '#006A4E',
        footerBgColor: '#FFFFFF',
        textAlign: 'center',
        showFlag: false,
        showSun: true,
        showFlora: false,
        logoPosition: 'top-left',
        subjectX: 0,
        subjectY: 115
      },
      {
        id: 'muktir-joyogan',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'মুক্তির জয়গান',
        badge: 'সেজ-মিন্ট আর্কিটেকচার',
        bgColor1: '#ecfdf5',
        bgColor2: '#a7f3d0',
        thumbGradient: 'linear-gradient(160deg, #ecfdf5 0%, #a7f3d0 100%)',
        layoutType: 'sage-pillar',
        isDark: false,
        tagline: 'বাংলার আকাশে-বাতাসে মুক্তির সুর',
        taglineColor: '#047857',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'মুক্তির জয়গান গাই',
        headlineColor: '#064E3B',
        headlineFont: 'font-atma',
        headlineSize: 54,
        subtext: 'অন্যায়ের বিরুদ্ধে মাথা উঁচু করে দাঁড়াবার চিরন্তন প্রেরণা',
        subtextColor: '#B91C1C',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • মহান বিজয় দিবস',
        textAlign: 'left',
        textBlockWidth: 92,
        showMemorial: false,
        showMap: true,
        subjectShape: 'shape-arch',
        subjectX: 115,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      {
        id: 'gorber-16-december',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'গর্বের ১৬ ডিসেম্বর',
        badge: 'ব্লাশ ক্রিম ও লাল সূর্য',
        bgColor1: '#fff1f2',
        bgColor2: '#ffe4e6',
        thumbGradient: 'linear-gradient(150deg, #fff1f2 0%, #ffe4e6 55%, #f0fdf4 100%)',
        layoutType: 'blush-sun-right',
        isDark: false,
        tagline: 'ইতিহাসের পাতায় স্বর্ণাক্ষরে লেখা দিন',
        taglineColor: '#9F1239',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'গর্বের ১৬ ডিসেম্বর',
        headlineColor: '#D90429',
        headlineFont: 'font-mina',
        headlineSize: 50,
        subtext: 'রক্তস্নাত বিজয়ের এই দিনে জানাই লাল-সবুজের শুভেচ্ছা',
        subtextColor: '#064E3B',
        subtextFont: 'font-siliguri',
        subtextSize: 20,
        footer: 'আমাদের অহংকার • স্বাধীন বাংলাদেশ',
        footerBgColor: '#9F1239',
        textBlockWidth: 95,
        showSun: true,
        showFlora: false,
        logoPosition: 'top-left',
        subjectX: -115,
        subjectY: 105
      },
      {
        id: 'odommo-ogrojatra',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'অদম্য অগ্রযাত্রা',
        badge: 'টিল-মিস্ট রেজ ও স্পায়ার',
        bgColor1: '#f0fdfa',
        bgColor2: '#99f6e4',
        thumbGradient: 'linear-gradient(180deg, #f0fdfa 0%, #99f6e4 100%)',
        layoutType: 'teal-rays',
        isDark: false,
        tagline: 'সমৃদ্ধির পথে এগিয়ে যাচ্ছে বাংলাদেশ',
        taglineColor: '#0F766E',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'অদম্য বাংলাদেশের অগ্রযাত্রা',
        headlineColor: '#006A4E',
        headlineFont: 'font-siliguri',
        headlineSize: 46,
        subtext: 'বিজয়ের চেতনায় গড়ি আগামীর স্মার্ট ও স্বনির্ভর স্বদেশ',
        subtextColor: '#BE123C',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'মহান বিজয় দিবস • ১৬ ডিসেম্বর',
        footerBgColor: '#0F766E',
        textAlign: 'center',
        showSun: true,
        showFlora: false,
        showBottomWave: true,
        logoPosition: 'split-dual',
        subjectShape: 'shape-squircle',
        subjectX: 0,
        subjectY: 110,
        subjectBorderColor: '#0F766E'
      },
      {
        id: 'shohider-rokte-kena',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'শহীদের রক্তে কেনা',
        badge: 'শাপলা ও জলরঙ আর্ট',
        bgColor1: '#ffffff',
        bgColor2: '#fecdd3',
        thumbGradient: 'radial-gradient(circle at 50% 60%, #fecdd3 0%, #ffffff 65%)',
        layoutType: 'shapla-watercolor',
        isDark: false,
        tagline: '৩০ লক্ষ শহীদের আত্মত্যাগের ফসল',
        taglineColor: '#991B1B',
        taglineFont: 'font-tiro',
        taglineSize: 18,
        headline: 'শহীদের রক্তে কেনা স্বাধীনতা',
        headlineColor: '#B91C1C',
        headlineFont: 'font-galada',
        headlineSize: 50,
        subtext: 'জাতির শ্রেষ্ঠ সন্তানদের প্রতি জানাই গভীর শ্রদ্ধাঞ্জলি',
        subtextColor: '#064E3B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'তোমাদের ভুলব না কোনোদিন • ১৬ ডিসেম্বর',
        footerBgColor: '#991B1B',
        textAlign: 'center',
        showFlag: false,
        showSun: true,
        showBirds: false,
        subjectX: 0,
        subjectY: 105,
        subjectBorderColor: '#B91C1C'
      },
      {
        id: 'bijoyer-potaka-ore',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'বিজয়ের পতাকা ওড়ে',
        badge: 'স্কাই আইভরি ও পতাকা',
        bgColor1: '#f0f9ff',
        bgColor2: '#bae6fd',
        thumbGradient: 'linear-gradient(165deg, #f0f9ff 0%, #bae6fd 55%, #dcfce7 100%)',
        layoutType: 'sky-flag-sweep',
        isDark: false,
        tagline: 'মুক্ত আকাশে গর্বের সাথে',
        taglineColor: '#0369A1',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'বিজয়ের পতাকা ওড়ে',
        headlineColor: '#006A4E',
        headlineFont: 'font-atma',
        headlineSize: 54,
        subtext: 'বিশ্ব দরবারে মাথা উঁচু করে থাকুক প্রিয় বাংলাদেশ',
        subtextColor: '#D90429',
        subtextFont: 'font-siliguri',
        subtextSize: 20,
        footer: 'শুভ বিজয় দিবস • ১৬ ডিসেম্বর',
        textAlign: 'right',
        textBlockWidth: 92,
        showMemorial: false,
        subjectX: 115,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      {
        id: 'sobuj-shyamol-bangla',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'সবুজ শ্যামল বাংলা',
        badge: 'প্যাস্টেল হিলস ও সূর্য',
        bgColor1: '#f0fdf4',
        bgColor2: '#86efac',
        thumbGradient: 'linear-gradient(180deg, #f0fdf4 0%, #86efac 100%)',
        layoutType: 'pastel-hills',
        isDark: false,
        tagline: 'সুজলা সুফলা শস্য শ্যামলা',
        taglineColor: '#065F46',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'সবুজ শ্যামল সোনার বাংলা',
        headlineColor: '#006A4E',
        headlineFont: 'font-galada',
        headlineSize: 52,
        subtext: 'প্রকৃতি ও ভালোবাসায় ভরে উঠুক স্বাধীনতার প্রতিটি মুহূর্ত',
        subtextColor: '#B91C1C',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • মহান বিজয় দিবস',
        footerBgColor: '#065F46',
        textAlign: 'center',
        showFlag: false,
        showSun: true,
        logoPosition: 'top-left',
        subjectX: 0,
        subjectY: 105
      },
      {
        id: 'bijoy-corporate-swiss',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'বিজয় দিবস কর্পোরেট',
        badge: 'সুইস মিনিমাল গ্রিড',
        bgColor1: '#fafafa',
        bgColor2: '#e4e4e7',
        thumbGradient: 'linear-gradient(180deg, #fafafa 0%, #e4e4e7 100%)',
        layoutType: 'swiss-corporate',
        isDark: false,
        tagline: '১৬ ডিসেম্বর • গৌরবময় বিজয় দিবস',
        taglineColor: '#006A4E',
        taglineFont: 'font-mina',
        taglineSize: 17,
        headline: 'মহান বিজয় দিবস',
        headlineColor: '#18181B',
        headlineFont: 'font-mina',
        headlineSize: 54,
        subtext: 'দেশের উন্নয়ন ও অগ্রগতিতে আমরা আছি আপনাদের পাশে',
        subtextColor: '#D90429',
        subtextFont: 'font-siliguri',
        subtextSize: 20,
        footer: 'আপনার প্রতিষ্ঠানের নাম • www.company.com',
        textAlign: 'center',
        showMemorial: false,
        showFlag: false,
        showSpecialEmblem: true,
        showBirds: false,
        showFlora: false,
        logoPosition: 'top-center',
        subjectShape: 'shape-squircle',
        subjectX: 0,
        subjectY: 110,
        subjectBorderColor: '#18181B'
      },
      {
        id: 'hridoye-bangladesh',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'হৃদয়ে বাংলাদেশ',
        badge: 'গোল্ডেন গ্লো ও ফ্রেম',
        bgColor1: '#fffbeb',
        bgColor2: '#fde68a',
        thumbGradient: 'radial-gradient(circle, #fffbeb 30%, #fde68a 100%)',
        layoutType: 'heart-frame',
        isDark: false,
        tagline: 'ভালোবাসা ও অহংকারের নাম',
        taglineColor: '#B45309',
        taglineFont: 'font-serifbn',
        taglineSize: 18,
        headline: 'হৃদয়ে অম্লান বাংলাদেশ',
        headlineColor: '#D90429',
        headlineFont: 'font-galada',
        headlineSize: 52,
        subtext: 'মহান বিজয় দিবসে সকল দেশবাসীকে জানাই প্রাণঢালা শুভেচ্ছা',
        subtextColor: '#065F46',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • বিজয় দিবস',
        footerBgColor: '#B45309',
        textAlign: 'center',
        showMap: true,
        showFlora: false,
        showBottomWave: true,
        subjectX: 0,
        subjectY: 105,
        subjectBorderColor: '#D90429'
      },
      {
        id: 'bijoyer-shuvechha-card',
        category: 'general',
        categoryLabel: 'ক্লাসিক ২৬টি',
        name: 'বিজয়ের শুভেচ্ছা বার্তা',
        badge: 'ডায়াগোনাল স্পটলাইট',
        bgColor1: '#ffffff',
        bgColor2: '#bbf7d0',
        thumbGradient: 'linear-gradient(135deg, #ffffff 50%, #bbf7d0 51%)',
        layoutType: 'diagonal-spotlight',
        isDark: false,
        tagline: '১৬ ডিসেম্বর • বিজয়ের আনন্দ',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'শুভ বিজয় দিবস',
        headlineColor: '#D90429',
        headlineFont: 'font-atma',
        headlineSize: 58,
        subtext: 'শান্তি, সম্প্রীতি ও সমৃদ্ধিতে ভরে উঠুক প্রিয় মাতৃভূমি',
        subtextColor: '#0F172A',
        subtextFont: 'font-siliguri',
        subtextSize: 20,
        footer: 'আন্তরিক শুভেচ্ছান্তে • আপনার নাম বা প্রতিষ্ঠান',
        textBlockWidth: 95,
        showSun: true,
        showFlora: false,
        subjectX: 0,
        subjectY: 115,
        subjectBorderColor: '#006A4E'
      },

      // --- 16 CATEGORY-WISE TEMPLATES (2 PER PROFESSION / CATEGORY) ---
      // 17. চাকরিজীবী (Job Holder) - 1
      {
        id: 'job-holder-pride',
        category: 'job',
        categoryLabel: 'চাকরিজীবী',
        name: 'কর্মক্ষেত্রে বিজয়ের চেতনা',
        badge: 'চাকরিজীবী • প্রফেশনাল',
        bgColor1: '#f0fdf4',
        bgColor2: '#99f6e4',
        thumbGradient: 'linear-gradient(165deg, #f0fdf4 0%, #99f6e4 100%)',
        layoutType: 'classic-nishan',
        isDark: false,
        tagline: 'সততা, নিষ্ঠা ও পেশাদারিত্বের অঙ্গীকার',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'বিজয়ের প্রেরণায় কর্মমুখর',
        headlineColor: '#D90429',
        headlineFont: 'font-mina',
        headlineSize: 48,
        subtext: 'দায়িত্ববোধ ও আন্তরিকতায় এগিয়ে যাক আমাদের কর্মক্ষেত্র ও দেশ',
        subtextColor: '#0F172A',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'মহান বিজয় দিবসের শুভেচ্ছা • ১৬ ডিসেম্বর',
        showPhotoCaption: true,
        photoCaption: 'সিনিয়র এক্সিকিউটিভ • বিজয় শুভেচ্ছা',
        subjectShape: 'shape-circle',
        subjectX: 130,
        subjectY: 110
      },
      // 18. চাকরিজীবী (Job Holder) - 2
      {
        id: 'job-holder-office-tribute',
        category: 'job',
        categoryLabel: 'চাকরিজীবী',
        name: 'অফিস ও সহকর্মী শুভেচ্ছা',
        badge: 'চাকরিজীবী • কর্পোরেট',
        bgColor1: '#ffffff',
        bgColor2: '#bae6fd',
        thumbGradient: 'radial-gradient(circle, #ffffff 25%, #bae6fd 100%)',
        layoutType: 'typo-16',
        isDark: false,
        tagline: 'সহকর্মী ও শুভানুধ্যায়ীদের প্রতি',
        taglineColor: '#0369A1',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'শুভ বিজয় দিবস',
        headlineColor: '#006A4E',
        headlineFont: 'font-atma',
        headlineSize: 52,
        subtext: 'বিজয়ের আনন্দ ও সমৃদ্ধি ছড়িয়ে পড়ুক প্রতিটি কর্মদিবসে',
        subtextColor: '#1E293B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • গৌরবময় বিজয় দিবস',
        footerBgColor: '#0369A1',
        textAlign: 'center',
        showMemorial: false,
        showFlag: false,
        showSpecialEmblem: true,
        showFlora: false,
        showPhotoCaption: true,
        photoCaption: 'আপনার নাম • পদবি',
        subjectShape: 'shape-squircle',
        subjectX: 0,
        subjectY: 115,
        subjectBorderColor: '#0369A1'
      },

      // 19. গ্রাফিক ডিজাইনার (Graphic Designer) - 1
      {
        id: 'designer-grid-art',
        category: 'designer',
        categoryLabel: 'গ্রাফিক ডিজাইনার',
        name: 'ভিজ্যুয়াল ক্যানভাস ৭১',
        badge: 'গ্রাফিক ডিজাইনার • আর্ট',
        bgColor1: '#fafaf9',
        bgColor2: '#bbf7d0',
        thumbGradient: 'linear-gradient(155deg, #fafaf9 0%, #bbf7d0 100%)',
        layoutType: 'ribbon-poetry',
        isDark: false,
        tagline: 'রং, রেখা ও টাইপোগ্রাফিতে বিজয়ের গল্প',
        taglineColor: '#006A4E',
        taglineFont: 'font-mina',
        taglineSize: 17,
        headline: 'ডিজাইনে বিজয়ের ছোঁয়া',
        headlineColor: '#D90429',
        headlineFont: 'font-galada',
        headlineSize: 52,
        subtext: 'সৃজনশীলতার প্রতিটি ফ্রেমে বেঁচে থাকুক একাত্তরের চেতনা',
        subtextColor: '#1E293B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'Graphic Designer • ১৬ ডিসেম্বর',
        showMemorial: false,
        showSun: true,
        showFlora: false,
        showPhotoCaption: true,
        photoCaption: 'Visual & Brand Designer',
        photoCaptionBg: '#D90429',
        subjectShape: 'shape-hexagon',
        subjectX: 120,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      // 20. গ্রাফিক ডিজাইনার (Graphic Designer) - 2
      {
        id: 'designer-typo-emblem',
        category: 'designer',
        categoryLabel: 'গ্রাফিক ডিজাইনার',
        name: 'টাইপোগ্রাফি ও ভেক্টর ১৬',
        badge: 'গ্রাফিক ডিজাইনার • ভেক্টর',
        bgColor1: '#ffffff',
        bgColor2: '#e2e8f0',
        thumbGradient: 'linear-gradient(180deg, #ffffff 0%, #e2e8f0 100%)',
        layoutType: 'editorial-55',
        isDark: false,
        tagline: 'CREATIVE VECTOR & TYPOGRAPHY',
        taglineColor: '#D90429',
        taglineFont: 'font-jakarta',
        taglineSize: 15,
        headline: 'শিল্পে ও সৃজনে বিজয়',
        headlineColor: '#006A4E',
        headlineFont: 'font-atma',
        headlineSize: 50,
        subtext: 'নতুন ভাবনা ও নান্দনিক নির্মাণে সমৃদ্ধ হোক আমাদের সংস্কৃতি',
        subtextColor: '#0F172A',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • বিজয় দিবসের শুভেচ্ছা',
        textAlign: 'center',
        showMemorial: false,
        showFlag: false,
        showSpecialEmblem: true,
        showFlora: false,
        logoPosition: 'split-dual',
        showPhotoCaption: true,
        photoCaption: 'Creative Art Director',
        subjectShape: 'shape-diamond',
        subjectX: 0,
        subjectY: 112,
        subjectBorderColor: '#D90429'
      },

      // 21. ফ্রিল্যান্সার (Freelancer) - 1
      {
        id: 'freelancer-global-pride',
        category: 'freelancer',
        categoryLabel: 'ফ্রিল্যান্সার',
        name: 'বিশ্বমঞ্চে লাল-সবুজ',
        badge: 'ফ্রিল্যান্সার • গ্লোবাল',
        bgColor1: '#f0f9ff',
        bgColor2: '#bbf7d0',
        thumbGradient: 'linear-gradient(165deg, #f0f9ff 0%, #bbf7d0 100%)',
        layoutType: 'sky-flag-sweep',
        isDark: false,
        tagline: 'রিমোট ওয়ার্কে গ্লোবাল মার্কেটপ্লেস',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'ফ্রিল্যান্সিংয়ে বিজয়',
        headlineColor: '#D90429',
        headlineFont: 'font-atma',
        headlineSize: 52,
        subtext: 'নিজের দক্ষতায় বৈশ্বিক অঙ্গনে তুলে ধরছি বাংলাদেশের নাম',
        subtextColor: '#0F172A',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'Independent Freelancer • ১৬ ডিসেম্বর',
        textAlign: 'right',
        textBlockWidth: 92,
        showMemorial: false,
        showPhotoCaption: true,
        photoCaption: 'Freelancer • Bangladesh',
        subjectShape: 'shape-arch',
        subjectX: 115,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      // 22. ফ্রিল্যান্সার (Freelancer) - 2
      {
        id: 'freelancer-freedom-work',
        category: 'freelancer',
        categoryLabel: 'ফ্রিল্যান্সার',
        name: 'স্বাধীন কাজের আনন্দ',
        badge: 'ফ্রিল্যান্সার • মডার্ন',
        bgColor1: '#ecfdf5',
        bgColor2: '#fef08a',
        thumbGradient: 'linear-gradient(160deg, #ecfdf5 0%, #fef08a 100%)',
        layoutType: 'sage-pillar',
        isDark: false,
        tagline: 'স্বাধীনতার দিনে স্বাধীন পেশার গর্ব',
        taglineColor: '#065F46',
        taglineFont: 'font-siliguri',
        taglineSize: 18,
        headline: 'বিজয়ের দিনে শুভেচ্ছা',
        headlineColor: '#B91C1C',
        headlineFont: 'font-galada',
        headlineSize: 54,
        subtext: 'আত্মনির্ভরশীলতা ও মেধার শক্তিতে এগিয়ে চলুক তরুণ প্রজন্ম',
        subtextColor: '#1E293B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • মহান বিজয় দিবস',
        textAlign: 'left',
        textBlockWidth: 92,
        showMemorial: false,
        showMap: true,
        showPhotoCaption: true,
        photoCaption: 'Digital Freelancer',
        subjectShape: 'shape-circle',
        subjectX: 115,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },

      // 23. উদ্যোক্তা (Entrepreneur / Business) - 1
      {
        id: 'business-founder-vision',
        category: 'business',
        categoryLabel: 'উদ্যোক্তা',
        name: 'উদ্যোক্তা ও স্বনির্ভরতা',
        badge: 'উদ্যোক্তা • বিজনেস',
        bgColor1: '#ffffff',
        bgColor2: '#ecfdf5',
        thumbGradient: 'linear-gradient(180deg, #ffffff 54%, #006A4E 55%)',
        layoutType: 'split-brand-wave',
        isDark: false,
        tagline: 'দেশীয় উদ্যোগ ও কর্মসংস্থানের অঙ্গীকার',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'উদ্যোগে বিজয়ের আলো',
        headlineColor: '#D90429',
        headlineFont: 'font-galada',
        headlineSize: 52,
        subtext: 'গ্রাহক, পার্টনার ও দেশবাসীকে জানাই বিজয় দিবসের শুভেচ্ছা',
        subtextColor: '#334155',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'আপনার প্রতিষ্ঠানের নাম • ১৬ ডিসেম্বর',
        footerColor: '#006A4E',
        footerBgColor: '#FFFFFF',
        textAlign: 'center',
        showFlag: false,
        showSun: true,
        showFlora: false,
        logoPosition: 'top-left',
        showPhotoCaption: true,
        photoCaption: 'Founder & Entrepreneur',
        subjectShape: 'shape-squircle',
        subjectX: 0,
        subjectY: 115
      },
      // 24. উদ্যোক্তা (Entrepreneur / Business) - 2
      {
        id: 'business-growth-16',
        category: 'business',
        categoryLabel: 'উদ্যোক্তা',
        name: 'অর্থনৈতিক সমৃদ্ধির বিজয়',
        badge: 'উদ্যোক্তা • এডিটোরিয়াল',
        bgColor1: '#f0fdfa',
        bgColor2: '#99f6e4',
        thumbGradient: 'linear-gradient(180deg, #f0fdfa 0%, #99f6e4 100%)',
        layoutType: 'teal-rays',
        isDark: false,
        tagline: 'নতুন উদ্ভাবন ও ব্যবসায়িক অগ্রগতি',
        taglineColor: '#0F766E',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'সমৃদ্ধির পথে বিজয় দিবস',
        headlineColor: '#006A4E',
        headlineFont: 'font-mina',
        headlineSize: 48,
        subtext: 'স্বপ্ন, সাহস ও পরিশ্রমে গড়ে উঠুক আত্মনির্ভর বাংলাদেশ',
        subtextColor: '#BE123C',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • বিজয়ের শুভেচ্ছা',
        footerBgColor: '#0F766E',
        textAlign: 'center',
        showSun: true,
        showFlora: false,
        showBottomWave: true,
        logoPosition: 'split-dual',
        showPhotoCaption: true,
        photoCaption: 'Managing Director',
        subjectShape: 'shape-circle',
        subjectX: 0,
        subjectY: 110,
        subjectBorderColor: '#0F766E'
      },

      // 25. শিক্ষার্থী ও শিক্ষক (Student & Educator) - 1
      {
        id: 'student-history-respect',
        category: 'student',
        categoryLabel: 'শিক্ষার্থী ও শিক্ষক',
        name: 'ইতিহাস জানবো, দেশ গড়বো',
        badge: 'শিক্ষার্থী • ক্যাম্পাস',
        bgColor1: '#fefce8',
        bgColor2: '#bbf7d0',
        thumbGradient: 'linear-gradient(165deg, #fefce8 0%, #bbf7d0 100%)',
        layoutType: 'heritage-seal',
        isDark: false,
        tagline: 'একাত্তরের ইতিহাস হোক আগামী প্রজন্মের শক্তি',
        taglineColor: '#065F46',
        taglineFont: 'font-serifbn',
        taglineSize: 17,
        headline: 'বিজয়ের চেতনায় প্রজন্ম',
        headlineColor: '#991B1B',
        headlineFont: 'font-atma',
        headlineSize: 50,
        subtext: 'জ্ঞান, বিজ্ঞান ও মানবিকতায় আলোকিত হোক আগামীর বাংলাদেশ',
        subtextColor: '#1C1917',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • মহান বিজয় দিবস',
        footerColor: '#FEFCE8',
        footerBgColor: '#065F46',
        textAlign: 'center',
        showBirds: false,
        showFlora: false,
        logoPosition: 'top-center',
        showPhotoCaption: true,
        photoCaption: 'শিক্ষার্থী • ১৬ ডিসেম্বর',
        subjectShape: 'shape-circle',
        subjectX: 0,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      // 26. শিক্ষার্থী ও শিক্ষক (Student & Educator) - 2
      {
        id: 'educator-light-of-freedom',
        category: 'student',
        categoryLabel: 'শিক্ষার্থী ও শিক্ষক',
        name: 'শিক্ষায় আলোকিত বিজয়',
        badge: 'শিক্ষক • অ্যাকাডেমিক',
        bgColor1: '#fffbeb',
        bgColor2: '#bbf7d0',
        thumbGradient: 'linear-gradient(170deg, #fffbeb 0%, #bbf7d0 100%)',
        layoutType: 'morning-sunrise',
        isDark: false,
        tagline: 'শিক্ষক ও শিক্ষার্থীদের প্রতি বিজয় শুভেচ্ছা',
        taglineColor: '#065F46',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'আলোর পথে বিজয় দিবস',
        headlineColor: '#B91C1C',
        headlineFont: 'font-galada',
        headlineSize: 52,
        subtext: 'মুক্তচিন্তা ও আলোকিত শিক্ষায় গড়ে উঠুক সোনার বাংলা',
        subtextColor: '#1E293B',
        subtextFont: 'font-tiro',
        subtextSize: 19,
        footer: 'মহান বিজয় দিবস • ১৬ ডিসেম্বর',
        footerBgColor: '#065F46',
        textAlign: 'right',
        showFlag: false,
        showSun: true,
        logoPosition: 'top-left',
        showPhotoCaption: true,
        photoCaption: 'শিক্ষক • প্রেরণায় একাত্তর',
        subjectShape: 'shape-arch',
        subjectX: -120,
        subjectY: 105
      },

      // 27. টেক ও আইটি (Tech & IT) - 1
      {
        id: 'tech-smart-bangladesh',
        category: 'tech',
        categoryLabel: 'টেক ও আইটি',
        name: 'প্রযুক্তিতে এগিয়ে বাংলাদেশ',
        badge: 'টেক ও আইটি • ডিজিটাল',
        bgColor1: '#fafafa',
        bgColor2: '#bae6fd',
        thumbGradient: 'linear-gradient(180deg, #fafafa 0%, #bae6fd 100%)',
        layoutType: 'swiss-corporate',
        isDark: false,
        tagline: 'INNOVATION & DIGITAL VICTORY',
        taglineColor: '#006A4E',
        taglineFont: 'font-jakarta',
        taglineSize: 15,
        headline: 'ডিজিটাল বিজয়ের গর্ব',
        headlineColor: '#18181B',
        headlineFont: 'font-mina',
        headlineSize: 50,
        subtext: 'কোড, উদ্ভাবন ও প্রযুক্তির শক্তিতে সমৃদ্ধ হোক আমাদের দেশ',
        subtextColor: '#D90429',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'Tech & IT Community • ১৬ ডিসেম্বর',
        textAlign: 'center',
        showMemorial: false,
        showFlag: false,
        showSpecialEmblem: true,
        showBirds: false,
        showFlora: false,
        logoPosition: 'top-center',
        showPhotoCaption: true,
        photoCaption: 'Software & Tech Professional',
        subjectShape: 'shape-squircle',
        subjectX: 0,
        subjectY: 110,
        subjectBorderColor: '#006A4E'
      },
      // 28. টেক ও আইটি (Tech & IT) - 2
      {
        id: 'tech-future-builders',
        category: 'tech',
        categoryLabel: 'টেক ও আইটি',
        name: 'আগামীর প্রযুক্তিতে বিজয়',
        badge: 'টেক ও আইটি • মডার্ন',
        bgColor1: '#ffffff',
        bgColor2: '#bbf7d0',
        thumbGradient: 'linear-gradient(135deg, #ffffff 50%, #bbf7d0 51%)',
        layoutType: 'diagonal-spotlight',
        isDark: false,
        tagline: 'ভবিষ্যৎ নির্মাণে বিজয়ের চেতনা',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'শুভ বিজয় দিবস',
        headlineColor: '#D90429',
        headlineFont: 'font-atma',
        headlineSize: 54,
        subtext: 'তথ্যপ্রযুক্তির অগ্রযাত্রায় এগিয়ে যাক স্বাধীন বাংলাদেশ',
        subtextColor: '#0F172A',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • বিজয় শুভেচ্ছা',
        textBlockWidth: 95,
        showSun: true,
        showFlora: false,
        showPhotoCaption: true,
        photoCaption: 'Tech Innovator',
        subjectShape: 'shape-hexagon',
        subjectX: 0,
        subjectY: 115,
        subjectBorderColor: '#006A4E'
      },

      // 29. চিকিৎসা ও সেবা (Healthcare & Doctors) - 1
      {
        id: 'health-care-humanity',
        category: 'health',
        categoryLabel: 'চিকিৎসা ও সেবা',
        name: 'সেবায় ও মানবতায় বিজয়',
        badge: 'চিকিৎসা ও সেবা • হেলথ',
        bgColor1: '#f0fdf4',
        bgColor2: '#fecdd3',
        thumbGradient: 'radial-gradient(circle at 50% 60%, #fecdd3 0%, #f0fdf4 80%)',
        layoutType: 'shapla-watercolor',
        isDark: false,
        tagline: 'সুস্থ ও সুন্দর আগামীর অঙ্গীকার',
        taglineColor: '#006A4E',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'মানবতার সেবায় বিজয়',
        headlineColor: '#B91C1C',
        headlineFont: 'font-galada',
        headlineSize: 52,
        subtext: 'সুস্বাস্থ্য, সহমর্মিতা ও সেবার ব্রতে জানাই বিজয় দিবসের শুভেচ্ছা',
        subtextColor: '#064E3B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • মহান বিজয় দিবস',
        footerBgColor: '#006A4E',
        textAlign: 'center',
        showFlag: false,
        showSun: true,
        showBirds: false,
        showPhotoCaption: true,
        photoCaption: 'স্বাস্থ্যসেবা ও মানবতা',
        photoCaptionBg: '#006A4E',
        subjectShape: 'shape-circle',
        subjectX: 0,
        subjectY: 105,
        subjectBorderColor: '#006A4E'
      },
      // 30. চিকিৎসা ও সেবা (Healthcare & Doctors) - 2
      {
        id: 'health-wellness-16',
        category: 'health',
        categoryLabel: 'চিকিৎসা ও সেবা',
        name: 'সুস্থতার অঙ্গীকারে ১৬ ডিসেম্বর',
        badge: 'চিকিৎসা ও সেবা • ক্লিনিক',
        bgColor1: '#fff1f2',
        bgColor2: '#dcfce7',
        thumbGradient: 'linear-gradient(150deg, #fff1f2 0%, #dcfce7 100%)',
        layoutType: 'blush-sun-right',
        isDark: false,
        tagline: 'নিরাপদ ও সুস্থ জীবনের শুভেচ্ছা',
        taglineColor: '#9F1239',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'বিজয় দিবসের শুভেচ্ছা',
        headlineColor: '#006A4E',
        headlineFont: 'font-mina',
        headlineSize: 48,
        subtext: 'সবার সুস্বাস্থ্য ও দীর্ঘায়ু কামনায় লাল-সবুজের শুভেচ্ছা',
        subtextColor: '#1E293B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • বিজয় দিবস',
        footerBgColor: '#9F1239',
        textBlockWidth: 95,
        showSun: true,
        showFlora: false,
        logoPosition: 'top-left',
        showPhotoCaption: true,
        photoCaption: 'চিকিৎসা ও সেবা বিভাগ',
        subjectShape: 'shape-circle',
        subjectX: -115,
        subjectY: 105
      },

      // 31. ফটোগ্রাফি ও মিডিয়া (Photography & Media) - 1
      {
        id: 'creative-lens-of-71',
        category: 'creative',
        categoryLabel: 'ফটোগ্রাফি ও মিডিয়া',
        name: 'লেন্সে বন্দী বিজয়ের গল্প',
        badge: 'ফটোগ্রাফি • মিডিয়া',
        bgColor1: '#fffbeb',
        bgColor2: '#bbf7d0',
        thumbGradient: 'radial-gradient(circle, #fffbeb 30%, #bbf7d0 100%)',
        layoutType: 'heart-frame',
        isDark: false,
        tagline: 'আলোকচিত্র ও সংবাদে সত্যের প্রকাশ',
        taglineColor: '#065F46',
        taglineFont: 'font-serifbn',
        taglineSize: 17,
        headline: 'ফ্রেমে বিজয়ের বাংলাদেশ',
        headlineColor: '#D90429',
        headlineFont: 'font-galada',
        headlineSize: 52,
        subtext: 'প্রতিটি ফ্রেমে ধরা থাকুক বাংলার প্রকৃতি, মানুষ ও বিজয়ের আনন্দ',
        subtextColor: '#1E293B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: 'Photography & Media • ১৬ ডিসেম্বর',
        footerBgColor: '#006A4E',
        textAlign: 'center',
        showMap: true,
        showFlora: false,
        showBottomWave: true,
        showPhotoCaption: true,
        photoCaption: 'Photographer • Visual Storyteller',
        subjectShape: 'shape-blob',
        subjectX: 0,
        subjectY: 105,
        subjectBorderColor: '#D90429'
      },
      // 32. ফটোগ্রাফি ও মিডিয়া (Photography & Media) - 2
      {
        id: 'creative-media-voice',
        category: 'creative',
        categoryLabel: 'ফটোগ্রাফি ও মিডিয়া',
        name: 'মিডিয়া ও সৃজনশীলতায় বিজয়',
        badge: 'ফটোগ্রাফি • ক্রিয়েটিভ',
        bgColor1: '#f0fdf4',
        bgColor2: '#86efac',
        thumbGradient: 'linear-gradient(180deg, #f0fdf4 0%, #86efac 100%)',
        layoutType: 'pastel-hills',
        isDark: false,
        tagline: 'কথা, ছবি ও গল্পে বিজয়ের উদযাপন',
        taglineColor: '#065F46',
        taglineFont: 'font-siliguri',
        taglineSize: 17,
        headline: 'সৃজনে বিজয় দিবস',
        headlineColor: '#B91C1C',
        headlineFont: 'font-atma',
        headlineSize: 52,
        subtext: 'মুক্তির চেতনায় উদ্দীপ্ত হোক আমাদের প্রতিটি সৃষ্টি ও প্রকাশ',
        subtextColor: '#064E3B',
        subtextFont: 'font-siliguri',
        subtextSize: 19,
        footer: '১৬ ডিসেম্বর • মহান বিজয় দিবস',
        footerBgColor: '#065F46',
        textAlign: 'center',
        showFlag: false,
        showSun: true,
        logoPosition: 'top-left',
        showPhotoCaption: true,
        photoCaption: 'Media & Content Creator',
        subjectShape: 'shape-squircle',
        subjectX: 0,
        subjectY: 105
      }
    ];

    const extraStyles = [
['Modern Minimalist','#ffffff','#e6f5ef','classic-nishan',false],['Historical 1971','#f5e5c3','#c8ad79','classic-nishan',false],['Premium Golden','#022c22','#065f46','typo-16',true],['Cinematic Sunset','#451a03','#b45309','classic-nishan',true],['Personal Photo Card','#ffffff','#b7e4d0','heart-frame',false],['Corporate Branding','#0f172a','#164e63','diagonal-spotlight',true],['Traditional Alpana','#fff7ed','#fecaca','ribbon-poetry',false],['Artistic Watercolor','#f0fdfa','#bae6fd','shapla-watercolor',false],['3D Typography','#064e3b','#111827','typo-16',true],['55 Years of Victory','#7f1d1d','#022c22','typo-16',true]];
    extraStyles.forEach(([name,a,b,layoutType,isDark],i)=>RAW_TEMPLATES.push({...RAW_TEMPLATES[i],id:'new-'+i,name,category:'general',categoryLabel:'নতুন ডিজাইন',bgColor1:a,bgColor2:b,thumbGradient:`linear-gradient(145deg,${a},${b})`,layoutType,isDark,headline:i===9?'বিজয়ের ৫৫ বছর':'মহান বিজয় দিবস',tagline:i===9?'১৯৭১–২০২৬':'১৬ ডিসেম্বর',headlineColor:isDark?'#fde68a':'#b91c1c',taglineColor:isDark?'#ffffff':'#006a4e',subtextColor:isDark?'#ffffff':'#064e3b',subtext:'বীর শহীদদের প্রতি গভীর শ্রদ্ধা',footer:'মহান বিজয় দিবসের শুভেচ্ছা'}));

    const newThemes = [
      ['Editorial Grid','#fffdf5','#dcece4',false],['Crimson Tribute','#430b18','#8e1728',true],['Emerald Heritage','#032e25','#08745a',true],['Ivory Memorial','#fffaf0','#e8d5b0',false],['Midnight Honor','#101827','#243b55',true],['River Dawn','#e0f2fe','#c7ead9',false],['Copper Archive','#39251d','#855d37',true],['Rose Paper','#fff1f2','#fbcfe8',false],['Forest Light','#052e16','#166534',true],['Monochrome Press','#f8fafc','#cbd5e1',false]];
    const compositions=['Corner frame','Diagonal bands','Concentric rings','Editorial split','Arch window','Geometric mosaic'];
    for(let i=0;i<58;i++){
      const [name,a,b,dark]=newThemes[i%10], c=Math.floor(i/10), base=RAW_TEMPLATES[(i*7)%32];
      RAW_TEMPLATES.push({...base,id:'studio100-'+i,name:name+' / '+compositions[c],category:'general',categoryLabel:'Studio 100',bgColor1:a,bgColor2:b,isDark:dark,thumbGradient:`linear-gradient(${35+c*25}deg,${a},${b})`,layoutType:['classic-nishan','diagonal-spotlight','typo-16','swiss-corporate','heart-frame','ribbon-poetry'][c],headline:['মহান বিজয় দিবস','বিজয়ের গৌরব','লাল সবুজের বিজয়','বিজয়ের ৫৫ বছর'][i%4],tagline:'১৬ ডিসেম্বর • ১৯৭১–২০২৬',subtext:'বীর শহীদদের প্রতি গভীর শ্রদ্ধা',headlineColor:dark?'#fff2c5':'#a6192e',taglineColor:dark?'#ffffff':'#006a4e',subtextColor:dark?'#ffffff':'#064e3b',textAlign:['center','left','right'][i%3],headlineFont:['font-galada','font-atma','font-serifbn','font-siliguri','font-mina'][i%5],showSun:i%3!==1,showFlag:i%4!==2,showMemorial:true,showSpecialEmblem:false,showLogo:false,showMap:i%5===0,showBirds:i%3===0,showFlora:i%4===0,showBottomWave:i%2===0,studioDecor:c+1});
    }

    // ---- NEW MODEL: modern decor layouts (accurate Bangladesh map) ----
    const MAPPATH = "M16.3,77.5 L16.3,74.3 L14.2,68.1 L13.1,61.1 L14.3,58.6 L11.1,57.4 L10.8,56.7 L11.4,54.2 L8.6,50.1 L10.7,44.4 L11.1,39.7 L9.8,38.8 L5.9,37.7 L4.2,36.2 L3.2,36.5 L1.9,36.1 L0.0,33.6 L2.0,28.7 L4.6,29.2 L6.9,23.9 L12.6,24.1 L13.7,23.8 L14.7,22.7 L12.6,20.9 L11.8,18.7 L9.0,18.6 L7.6,17.9 L5.4,15.1 L3.6,13.5 L2.0,13.1 L1.0,11.8 L2.0,8.4 L6.6,3.5 L6.5,2.3 L5.2,1.5 L5.5,0.1 L6.3,0.0 L9.5,2.4 L10.4,3.8 L10.4,4.8 L12.7,5.5 L15.0,5.5 L15.2,4.9 L14.3,3.4 L14.7,2.8 L15.8,2.8 L16.5,3.4 L17.2,6.4 L18.4,8.1 L21.3,9.8 L22.9,10.2 L24.2,9.8 L24.8,8.6 L24.7,6.7 L26.1,6.2 L28.5,10.9 L28.1,20.7 L28.7,22.1 L38.3,24.5 L51.8,24.1 L54.7,24.7 L63.8,24.3 L66.2,25.3 L70.4,28.2 L70.7,28.9 L70.0,29.8 L66.6,29.2 L66.6,31.1 L64.6,37.4 L62.2,38.3 L61.0,41.1 L60.5,41.4 L58.7,40.9 L55.5,42.9 L53.0,42.9 L52.5,44.2 L50.8,45.9 L49.8,51.7 L51.2,55.3 L52.1,60.0 L53.0,60.5 L53.0,58.4 L54.1,58.3 L55.9,61.9 L57.0,62.1 L59.0,60.9 L59.4,59.9 L59.1,56.8 L62.0,53.0 L61.9,49.9 L63.7,50.1 L65.4,49.3 L65.9,50.1 L66.9,50.0 L68.3,56.2 L68.7,63.0 L70.8,67.2 L73.0,91.1 L72.0,91.8 L71.5,90.8 L68.2,88.8 L66.3,90.2 L66.0,92.9 L67.2,95.3 L68.1,100.0 L63.9,93.4 L63.1,84.5 L61.6,81.1 L60.2,75.1 L60.8,73.0 L59.8,73.9 L58.1,70.3 L55.5,66.8 L54.7,63.8 L50.6,68.0 L46.3,68.8 L44.4,66.6 L41.7,61.3 L41.3,60.1 L41.7,57.1 L40.9,51.6 L40.2,52.5 L40.1,54.5 L35.6,53.9 L37.5,55.4 L39.6,55.8 L40.7,57.2 L40.7,59.5 L38.7,60.8 L38.9,62.0 L40.1,63.4 L38.6,63.8 L38.2,66.1 L41.1,72.8 L40.6,74.6 L36.9,78.2 L35.0,82.0 L33.8,82.2 L32.4,81.0 L32.7,78.8 L34.6,76.4 L30.6,78.7 L30.0,77.1 L29.6,73.7 L31.1,71.0 L29.4,72.4 L28.3,79.4 L24.5,83.1 L23.1,74.3 L23.4,80.6 L21.1,83.9 L19.2,83.9 L17.0,81.3Z";
    function neoMap(style, fill, stroke, sw, extra = '') {
      return `<div class="absolute pointer-events-none" style="${style}"><svg viewBox="-3 -3 79 106" style="height:100%;width:auto;overflow:visible;display:block">${extra}<path d="${MAPPATH}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="37.8" cy="47.8" r="4.8" fill="#F42A41" opacity=".3"/><circle cx="37.8" cy="47.8" r="2.1" fill="#F42A41" stroke="#fff" stroke-width=".8"/></svg></div>`;
    }
    function neoDecor(t) {
      const dots = (c, a = .09, g = 22) => `<div class="absolute inset-0 pointer-events-none" style="background-image:radial-gradient(rgba(${c},${a}) 1px,transparent 1.2px);background-size:${g}px ${g}px"></div>`;
      const wrap = h => `<div class="absolute inset-0 overflow-hidden pointer-events-none z-5">${h}</div>`;
      const mapStyle = 'left:50%;bottom:62px;height:43%;transform:translateX(-50%)';
      if (t === 'neo-emerald-night') return wrap(
        dots('255,255,255') +
        `<div class="absolute rounded-full" style="right:-70px;top:30%;width:340px;height:340px;background:radial-gradient(circle at 35% 30%,#ff6b7c,#F42A41 55%,#b80f27);box-shadow:0 0 140px rgba(244,42,65,.5)"></div>` +
        neoMap(mapStyle, 'url(#nm1)', 'rgba(255,255,255,.7)', .5, '<defs><linearGradient id="nm1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#19c28f"/><stop offset="1" stop-color="#006A4E"/></linearGradient></defs>'));
      if (t === 'neo-sun-minimal') return wrap(
        `<div class="absolute rounded-full" style="right:-90px;top:26%;width:390px;height:390px;background:#F42A41"></div>` +
        `<div class="absolute font-mina leading-none select-none" style="left:-10px;bottom:22px;font-size:330px;color:rgba(0,106,78,.09)">১৬</div>` +
        `<div class="absolute" style="left:34px;right:34px;bottom:60px;height:1px;background:rgba(11,46,37,.25)"></div>` +
        neoMap('left:44%;bottom:72px;height:42%', '#006A4E', '#f6f3ec', 1.4));
      if (t === 'neo-aurora') return wrap(
        `<div class="absolute rounded-full" style="right:-80px;top:-60px;width:380px;height:380px;background:#F42A41;filter:blur(110px);opacity:.55"></div>` +
        `<div class="absolute rounded-full" style="left:-120px;bottom:-60px;width:420px;height:420px;background:#14d4a0;filter:blur(120px);opacity:.4"></div>` +
        dots('255,255,255', .07, 26) +
        neoMap(mapStyle, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.85)', .7));
      if (t === 'neo-flag-block') return wrap(
        `<div class="absolute rounded-full" style="left:50%;bottom:44px;width:430px;height:430px;transform:translateX(-50%);background:#F42A41;box-shadow:0 30px 80px rgba(0,0,0,.35)"></div>` +
        neoMap('left:50%;bottom:76px;height:42%;transform:translateX(-50%)', '#006A4E', '#fff', 1.1));
      if (t === 'neo-paper-hatch') return wrap(
        `<div class="absolute inset-0" style="background-image:radial-gradient(rgba(244,42,65,.55) 1.6px,transparent 2px);background-size:14px 14px;-webkit-mask-image:radial-gradient(circle at 100% 0,#000 0,transparent 55%);mask-image:radial-gradient(circle at 100% 0,#000 0,transparent 55%)"></div>` +
        neoMap(mapStyle, 'url(#nh1)', '#006A4E', 1.2, '<defs><pattern id="nh1" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3.2" height="3.2" fill="#e3f2ea"/><rect width="1.3" height="3.2" fill="#006A4E"/></pattern></defs>'));
      if (t === 'neo-dawn') return wrap(
        dots('255,255,255', .06, 24) +
        `<div class="absolute" style="left:50%;bottom:40px;width:520px;height:260px;transform:translateX(-50%);border-radius:260px 260px 0 0;background:linear-gradient(180deg,#ff8a5b,#F42A41 60%,rgba(244,42,65,0))"></div>` +
        neoMap(mapStyle, 'url(#nd1)', 'rgba(255,255,255,.55)', .5, '<defs><linearGradient id="nd1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2ee6b0"/><stop offset="1" stop-color="#005a42"/></linearGradient></defs>'));
      return '';
    }
    const NEO_COMMON = { category: 'general', categoryLabel: 'নতুন মডেল ✦', showMemorial: false, showFlag: false, showBirds: false, showFlora: false, showMap: false, showBottomWave: false, showSun: false, showBgRays: false, headlineFont: 'font-mina', taglineFont: 'font-siliguri', subtextFont: 'font-siliguri', headlineSize: 58, taglineSize: 17, subtextSize: 19, taglineShadow: false, headlineShadow: false, subtextShadow: false };
    const NEO_TEMPLATES = [
      { id: 'neo-emerald-night', name: 'এমারেল্ড নাইট', badge: 'নতুন • ডার্ক', bgColor1: '#031c16', bgColor2: '#0b4d3a', thumbGradient: 'linear-gradient(160deg,#031c16,#0b4d3a)', layoutType: 'neo-emerald-night', isDark: true, tagline: '৫৫তম মহান বিজয় দিবস', taglineColor: '#7ff0c8', headline: '১৬ ডিসেম্বর', headlineColor: '#ffffff', subtext: 'রক্তে কেনা স্বাধীনতা, গর্বের বাংলাদেশ', subtextColor: '#cdeee2', footer: 'বিজয় দিবসের শুভেচ্ছা', footerColor: '#ffffff', footerBgColor: '#F42A41' },
      { id: 'neo-sun-minimal', name: 'সান মিনিমাল', badge: 'নতুন • লাইট', bgColor1: '#f8f5ee', bgColor2: '#ece5d4', thumbGradient: 'linear-gradient(160deg,#f8f5ee,#ece5d4)', layoutType: 'neo-sun-minimal', isDark: false, textAlign: 'left', tagline: 'মহান বিজয় দিবস', taglineColor: '#006A4E', headline: 'বিজয়ের\nসূর্য', headlineColor: '#0b2e25', subtext: 'স্বাধীনতার সূর্য কখনো অস্ত যায় না', subtextColor: '#35524a', footer: '১৬ ডিসেম্বর • শুভ বিজয় দিবস', footerColor: '#ffffff', footerBgColor: '#0b2e25' },
      { id: 'neo-aurora', name: 'অরোরা গ্লো', badge: 'নতুন • গ্লো', bgColor1: '#02130f', bgColor2: '#073d30', thumbGradient: 'linear-gradient(160deg,#02130f,#0e6b52)', layoutType: 'neo-aurora', isDark: true, tagline: 'বাংলাদেশ • ১৯৭১', taglineColor: '#9af5d6', headline: 'জয় বাংলার\nবিজয়', headlineColor: '#ffffff', headlineSize: 54, subtext: 'নতুন প্রজন্মের গর্ব, নতুন দিনের শপথ', subtextColor: '#d7f3ea', footer: 'শুভ বিজয় দিবস ২০২৬', footerColor: '#031c16', footerBgColor: '#8cf0cf' },
      { id: 'neo-flag-block', name: 'ফ্ল্যাগ ব্লক', badge: 'নতুন • বোল্ড', bgColor1: '#0a5a43', bgColor2: '#063a2b', thumbGradient: 'linear-gradient(160deg,#0a5a43,#063a2b)', layoutType: 'neo-flag-block', isDark: true, tagline: 'লাল-সবুজের পতাকা', taglineColor: '#ffd3d8', headline: 'বিজয় দিবস', headlineColor: '#ffffff', headlineSize: 62, subtext: '১৬ ডিসেম্বর ১৯৭১ – চির অম্লান', subtextColor: '#d9f3e8', footer: 'মহান বিজয় দিবসের শুভেচ্ছা', footerColor: '#006A4E', footerBgColor: '#ffffff' },
      { id: 'neo-paper-hatch', name: 'পেপার হ্যাচ', badge: 'নতুন • আর্ট', bgColor1: '#fffaf0', bgColor2: '#f3ead6', thumbGradient: 'linear-gradient(160deg,#fffaf0,#f3ead6)', layoutType: 'neo-paper-hatch', isDark: false, tagline: 'শ্রদ্ধা • গর্ব • ভালোবাসা', taglineColor: '#d1203a', headline: 'বিজয় ২০২৬', headlineColor: '#006A4E', subtext: 'শহীদদের প্রতি অশেষ শ্রদ্ধা', subtextColor: '#3b4b45', footer: '১৬ ডিসেম্বর', footerColor: '#ffffff', footerBgColor: '#006A4E' },
      { id: 'neo-dawn', name: 'বিজয়ের ভোর', badge: 'নতুন • ড্র', bgColor1: '#0b1630', bgColor2: '#16315a', thumbGradient: 'linear-gradient(160deg,#0b1630,#1c3d6e)', layoutType: 'neo-dawn', isDark: true, tagline: 'নতুন সূর্যের ডাক', taglineColor: '#ffb59c', headline: 'বিজয়ের ভোর', headlineColor: '#ffffff', subtext: 'একাত্তরের অগ্নিঝরা দিন আজও আমাদের পথ দেখায়', subtextColor: '#d6e2f5', footer: 'মহান বিজয় দিবসের শুভেচ্ছা', footerColor: '#ffffff', footerBgColor: '#F42A41' }
    ].map(t => ({ ...NEO_COMMON, ...t }));
    RAW_TEMPLATES.unshift(...NEO_TEMPLATES);
    const TEMPLATES = RAW_TEMPLATES.map(tpl => ({
      ...BASE_TEMPLATE_DEFAULTS,
      independentLayers:true, layerJSON:"", studioDecor:0,
      ...tpl
    }));

    // Active Application State
    let currentTemplateIndex = 0;
    let currentCategoryFilter = 'all';
    let currentAspectRatio = '1:1';
    let selectedLayerKey = null;
    const DEFAULT_BIJOY_LOGO = '/api/proxy-image?url=' + encodeURIComponent('https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBf15DyUEuscZ6w0b08NrhlMpytWlwd4-fzbfIm23s1pUs-A5gDY0h6LyzChhbcrfQmwBg3_F5koJ_uSisT9FwiffyBA914ZB6PUVrNvl4f7_jsBGr2q_fMfov2uc3ReC2oYQCAraMKL3P_nyZUShsV8hXi-jtyqzifwmbR8FAyYX-DJpQbDF7YTimgA/s320/logo_1771581604.webp');
let userCustomLogo = null;

    let state = JSON.parse(JSON.stringify(TEMPLATES[0]));
    state.logoUrl = DEFAULT_BIJOY_LOGO;
    state.showLogo = true;
    state.logoPillBg = false;

    // =========================================================================
    // 2. INLINE SVG ARTWORKS (Architectural, Sculpted Typography & Flora)
    // =========================================================================
    const SVG_ASSETS = {
      smritiSoudho: (fillMain = '#ffffff', fillShadow = '#cbd5e1', opacity = 1) => `
        <svg viewBox="0 0 400 320" class="w-full h-full drop-shadow-xl" style="opacity:${opacity}">
          <polygon points="200,15 10,300 55,300" fill="${fillShadow}" />
          <polygon points="200,15 390,300 345,300" fill="${fillMain}" />
          <polygon points="200,45 45,300 85,300" fill="${fillMain}" />
          <polygon points="200,45 355,300 315,300" fill="${fillShadow}" />
          <polygon points="200,78 80,300 115,300" fill="${fillShadow}" />
          <polygon points="200,78 320,300 285,300" fill="${fillMain}" />
          <polygon points="200,112 112,300 142,300" fill="${fillMain}" />
          <polygon points="200,112 288,300 258,300" fill="${fillShadow}" />
          <polygon points="200,148 140,300 165,300" fill="${fillShadow}" />
          <polygon points="200,148 260,300 235,300" fill="${fillMain}" />
          <polygon points="200,185 165,300 183,300" fill="${fillMain}" />
          <polygon points="200,185 235,300 217,300" fill="${fillShadow}" />
          <polygon points="200,5 184,300 200,300" fill="${fillMain}" />
          <polygon points="200,5 216,300 200,300" fill="${fillShadow}" />
          <rect x="5" y="298" width="390" height="8" rx="2" fill="${fillShadow}" />
        </svg>
      `,
      sculpted16Monument: () => `
        <svg viewBox="0 0 360 280" class="w-full h-full drop-shadow-xl">
          <polygon points="180,12 135,235 162,235" fill="#e2e8f0" />
          <polygon points="180,12 225,235 198,235" fill="#ffffff" />
          <polygon points="180,45 152,235 180,235" fill="#cbd5e1" />
          <polygon points="180,45 208,235 180,235" fill="#f8fafc" />
          <path d="M180,22 C196,17 212,26 226,21 L226,52 C212,57 196,48 180,53 Z" fill="#006A4E" />
          <circle cx="202" cy="37" r="9" fill="#F42A41" />
          <path d="M85,220 C130,255 230,255 275,220 C245,265 115,265 85,220 Z" fill="#006A4E" />
          <text x="180" y="232" text-anchor="middle" font-family="'Atma', cursive" font-weight="700" font-size="168" fill="#D90429" stroke="#ffffff" stroke-width="4">১৬</text>
          <rect x="82" y="236" width="196" height="8" rx="4" fill="#006A4E" />
        </svg>
      `,
      editorial55Emblem: () => `
        <svg viewBox="0 0 360 260" class="w-full h-full drop-shadow-lg">
          <circle cx="180" cy="135" r="105" fill="#F42A41" opacity="0.14" />
          <circle cx="180" cy="135" r="78" fill="#006A4E" opacity="0.14" />
          <polygon points="180,18 140,220 180,220" fill="#cbd5e1" />
          <polygon points="180,18 220,220 180,220" fill="#ffffff" />
          <text x="180" y="210" text-anchor="middle" font-family="'Mina', sans-serif" font-weight="700" font-size="145" fill="#006A4E" stroke="#ffffff" stroke-width="5">৫৫</text>
          <rect x="95" y="216" width="170" height="24" rx="12" fill="#D90429" />
          <text x="180" y="232" text-anchor="middle" font-family="'Hind Siliguri', sans-serif" font-weight="700" font-size="13" fill="#ffffff">YEARS OF VICTORY • বিজয়</text>
        </svg>
      `,
      swiss16Badge: () => `
        <svg viewBox="0 0 340 250" class="w-full h-full drop-shadow-md">
          <rect x="45" y="25" width="250" height="200" rx="24" fill="#ffffff" stroke="#e4e4e7" stroke-width="2" />
          <circle cx="170" cy="115" r="65" fill="#F42A41" />
          <polygon points="170,35 125,185 170,185" fill="#f4f4f5" />
          <polygon points="170,35 215,185 170,185" fill="#ffffff" />
          <text x="170" y="198" text-anchor="middle" font-family="'Mina', sans-serif" font-weight="700" font-size="78" fill="#006A4E" stroke="#ffffff" stroke-width="4">১৬</text>
          <text x="170" y="215" text-anchor="middle" font-family="'Hind Siliguri', sans-serif" font-weight="700" font-size="13" fill="#18181B" letter-spacing="2">ডিসেম্বর • বিজয় দিবস</text>
        </svg>
      `,
      wavingFlag: () => `
        <svg viewBox="0 0 220 260" class="w-full h-full drop-shadow-lg">
          <rect x="172" y="18" width="6" height="235" rx="3" fill="#3f2e21" />
          <circle cx="175" cy="15" r="5" fill="#d97706" />
          <g class="flag-wave-anim">
            <path d="M172,28 C135,16 95,42 52,28 C35,23 22,28 14,33 L14,118 C25,112 40,108 58,114 C98,128 136,102 172,114 Z" fill="#006A4E" />
            <path d="M172,28 C135,16 95,42 52,28 L52,112 C95,126 135,100 172,114 Z" fill="rgba(255,255,255,0.06)" />
            <circle cx="96" cy="71" r="27" fill="#F42A41" />
          </g>
        </svg>
      `,
      rightWavingFlag: () => `
        <svg viewBox="0 0 240 270" class="w-full h-full drop-shadow-lg">
          <rect x="34" y="14" width="6" height="245" rx="3" fill="#3f2e21" />
          <circle cx="37" cy="11" r="5" fill="#d97706" />
          <g class="flag-wave-anim">
            <path d="M40,26 C85,12 135,44 190,26 C206,21 218,26 226,32 L226,126 C214,119 198,115 178,122 C132,138 84,108 40,122 Z" fill="#006A4E" />
            <circle cx="128" cy="74" r="30" fill="#F42A41" />
          </g>
        </svg>
      `,
      grassAndShaplaForeground: (hasShapla = false) => `
        <svg viewBox="0 0 600 90" preserveAspectRatio="none" class="w-full h-full">
          <path d="M0,90 L0,55 Q12,30 18,62 Q28,22 36,65 Q48,35 55,68 Q70,25 80,64 Q95,38 105,68 Q125,28 138,65 Q155,40 168,70 Q190,32 205,66 Q230,42 248,70 Q275,30 292,66 Q320,40 340,68 Q365,28 382,65 Q410,38 428,68 Q455,25 472,64 Q498,35 515,68 Q540,24 558,64 Q578,34 600,58 L600,90 Z" fill="#006A4E" opacity="0.88" />
          <path d="M0,90 L0,68 Q25,45 45,74 Q75,48 105,76 Q145,45 180,75 Q225,50 265,76 Q310,45 350,75 Q400,48 445,76 Q495,45 540,75 Q575,52 600,72 L600,90 Z" fill="#064E3B" />
          ${hasShapla ? `
            <g transform="translate(275, 22)">
              <ellipse cx="25" cy="44" rx="26" ry="7" fill="#047857" />
              <path d="M25,40 L10,22 L20,34 L25,12 L30,34 L40,22 Z" fill="#F42A41" />
              <path d="M25,40 L16,26 L25,18 L34,26 Z" fill="#FDA4AF" />
            </g>
          ` : ''}
        </svg>
      `,
      silkRibbonSweep: () => `
        <svg viewBox="0 0 600 400" preserveAspectRatio="none" class="w-full h-full">
          <path d="M-20,310 C150,280 280,150 620,110 L620,165 C300,205 170,330 -20,360 Z" fill="#006A4E" opacity="0.88" />
          <path d="M-20,345 C170,315 310,190 620,150 L620,185 C325,225 185,345 -20,375 Z" fill="#F42A41" opacity="0.9" />
        </svg>
      `,
      bdMapSilhouette: (fill = 'rgba(0, 106, 78, 0.16)', stroke = 'none', sw = 0, dot = false) => `
        <svg viewBox="-3 -3 79 106" class="w-full h-full" style="overflow:visible">
          <path d="M16.3,77.5 L16.3,74.3 L14.2,68.1 L13.1,61.1 L14.3,58.6 L11.1,57.4 L10.8,56.7 L11.4,54.2 L8.6,50.1 L10.7,44.4 L11.1,39.7 L9.8,38.8 L5.9,37.7 L4.2,36.2 L3.2,36.5 L1.9,36.1 L0.0,33.6 L2.0,28.7 L4.6,29.2 L6.9,23.9 L12.6,24.1 L13.7,23.8 L14.7,22.7 L12.6,20.9 L11.8,18.7 L9.0,18.6 L7.6,17.9 L5.4,15.1 L3.6,13.5 L2.0,13.1 L1.0,11.8 L2.0,8.4 L6.6,3.5 L6.5,2.3 L5.2,1.5 L5.5,0.1 L6.3,0.0 L9.5,2.4 L10.4,3.8 L10.4,4.8 L12.7,5.5 L15.0,5.5 L15.2,4.9 L14.3,3.4 L14.7,2.8 L15.8,2.8 L16.5,3.4 L17.2,6.4 L18.4,8.1 L21.3,9.8 L22.9,10.2 L24.2,9.8 L24.8,8.6 L24.7,6.7 L26.1,6.2 L28.5,10.9 L28.1,20.7 L28.7,22.1 L38.3,24.5 L51.8,24.1 L54.7,24.7 L63.8,24.3 L66.2,25.3 L70.4,28.2 L70.7,28.9 L70.0,29.8 L66.6,29.2 L66.6,31.1 L64.6,37.4 L62.2,38.3 L61.0,41.1 L60.5,41.4 L58.7,40.9 L55.5,42.9 L53.0,42.9 L52.5,44.2 L50.8,45.9 L49.8,51.7 L51.2,55.3 L52.1,60.0 L53.0,60.5 L53.0,58.4 L54.1,58.3 L55.9,61.9 L57.0,62.1 L59.0,60.9 L59.4,59.9 L59.1,56.8 L62.0,53.0 L61.9,49.9 L63.7,50.1 L65.4,49.3 L65.9,50.1 L66.9,50.0 L68.3,56.2 L68.7,63.0 L70.8,67.2 L73.0,91.1 L72.0,91.8 L71.5,90.8 L68.2,88.8 L66.3,90.2 L66.0,92.9 L67.2,95.3 L68.1,100.0 L63.9,93.4 L63.1,84.5 L61.6,81.1 L60.2,75.1 L60.8,73.0 L59.8,73.9 L58.1,70.3 L55.5,66.8 L54.7,63.8 L50.6,68.0 L46.3,68.8 L44.4,66.6 L41.7,61.3 L41.3,60.1 L41.7,57.1 L40.9,51.6 L40.2,52.5 L40.1,54.5 L35.6,53.9 L37.5,55.4 L39.6,55.8 L40.7,57.2 L40.7,59.5 L38.7,60.8 L38.9,62.0 L40.1,63.4 L38.6,63.8 L38.2,66.1 L41.1,72.8 L40.6,74.6 L36.9,78.2 L35.0,82.0 L33.8,82.2 L32.4,81.0 L32.7,78.8 L34.6,76.4 L30.6,78.7 L30.0,77.1 L29.6,73.7 L31.1,71.0 L29.4,72.4 L28.3,79.4 L24.5,83.1 L23.1,74.3 L23.4,80.6 L21.1,83.9 L19.2,83.9 L17.0,81.3Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />
          ${dot ? '<circle cx="37.8" cy="47.8" r="4.6" fill="#F42A41" opacity=".35"/><circle cx="37.8" cy="47.8" r="2" fill="#F42A41" stroke="#fff" stroke-width=".7"/>' : ''}
        </svg>
      `,
      flyingBirds: (color = '#1e293b') => `
        <svg viewBox="0 0 200 100" class="w-full h-full" style="opacity:0.75">
          <path d="M20,50 Q30,38 40,48 Q50,38 60,50 Q50,43 40,52 Q30,43 20,50 Z" fill="${color}" />
          <path d="M75,30 Q83,20 91,28 Q99,20 107,30 Q99,24 91,32 Q83,24 75,30 Z" fill="${color}" />
          <path d="M120,55 Q127,46 134,53 Q141,46 148,55 Q141,50 134,57 Q127,50 120,55 Z" fill="${color}" />
          <path d="M55,72 Q61,65 67,70 Q73,65 79,72 Q73,68 67,73 Q61,68 55,72 Z" fill="${color}" />
          <path d="M145,22 Q150,15 155,20 Q160,15 165,22 Q160,18 155,23 Q150,18 145,22 Z" fill="${color}" />
        </svg>
      `,
      bottomWave: () => `
        <svg viewBox="0 0 600 120" preserveAspectRatio="none" class="w-full h-full">
          <path d="M0,75 C150,35 300,115 450,65 C520,42 565,55 600,70 L600,120 L0,120 Z" fill="#006A4E" opacity="0.92" />
          <path d="M0,92 C180,120 360,55 600,88 L600,120 L0,120 Z" fill="#F42A41" opacity="0.9" />
        </svg>
      `,
      scenicLightRays: (isDark = false) => `
        <svg viewBox="0 0 600 600" preserveAspectRatio="none" class="w-full h-full">
          <defs>
            <radialGradient id="scenicGlow" cx="50%" cy="62%" r="60%">
              <stop offset="0%" stop-color="${isDark ? '#fde68a' : '#ffffff'}" stop-opacity="${isDark ? '0.24' : '0.72'}" />
              <stop offset="100%" stop-color="${isDark ? '#fde68a' : '#ffffff'}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <circle cx="300" cy="370" r="340" fill="url(#scenicGlow)" />
          <g opacity="${isDark ? '0.08' : '0.16'}" fill="${isDark ? '#fde68a' : '#006A4E'}">
            <polygon points="300,370 120,0 210,0" />
            <polygon points="300,370 390,0 480,0" />
            <polygon points="300,370 0,210 0,310" />
            <polygon points="300,370 600,210 600,310" />
          </g>
        </svg>
      `,
      defaultBrandBadge: () => `
        <div class="w-full h-full rounded-full bg-white shadow-md border-2 border-[#006A4E] flex flex-col items-center justify-center px-2 py-1 text-center aspect-square">
          <div class="w-3.5 h-3.5 rounded-full bg-[#F42A41] mb-0.5"></div>
          <span class="text-[8px] font-extrabold text-[#006A4E] leading-none">১৬ ডিসেম্বর</span>
          <span class="text-[7px] font-bold text-slate-700 leading-tight">বিজয় দিবস</span>
        </div>
      `,
      partnerBadge: () => `
        <div class="h-full px-2.5 rounded-lg bg-white/95 shadow-sm border border-slate-300 flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-[#006A4E]"></span>
          <span class="text-[10px] font-extrabold text-slate-800 tracking-tight">BRAND LOGO</span>
        </div>
      `
    };

    // =========================================================================
    // 3. RENDER POSTER CANVAS WITH GUARANTEED VISIBLE BACKGROUND & SAFE ZONES
    // =========================================================================
    function renderPoster() {
      const canvas = document.getElementById('poster-canvas');
      
      // Guaranteed Rich & Visible Background Gradient Layer
      const c1 = state.bgColor1 || '#ecfdf5';
      const c2 = state.bgColor2 || '#a7f3d0';
      let bgGradientCss = `linear-gradient(165deg, ${c1} 0%, ${c2} 100%)`;
      if (['typo-16', 'shapla-watercolor', 'heart-frame'].includes(state.layoutType)) {
        bgGradientCss = `radial-gradient(circle at 50% 52%, ${c1} 24%, ${c2} 100%)`;
      } else if (state.layoutType === 'diagonal-spotlight') {
        bgGradientCss = `linear-gradient(135deg, ${c1} 52%, ${c2} 52.5%)`;
      }

      const bgBrightness = state.bgBrightness ?? 100;
      const bgContrast = state.bgContrast ?? 100;

      // Alignment classes for Text Block
      const alignClass = state.textAlign === 'left' ? 'items-start text-left mr-auto' :
                         state.textAlign === 'right' ? 'items-end text-right ml-auto' :
                         'items-center text-center mx-auto';

      // Format multi-line text safely
      const formatLines = (str) => (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>');

      // High-contrast Shadow Helpers
      const getShadow = (enabled, isDark) => {
        if (!enabled) return 'none';
        return isDark
          ? '0 3px 12px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.9)'
          : '0 2px 10px rgba(255, 255, 255, 0.95), 0 1px 2px rgba(0, 0, 0, 0.12)';
      };

      const selectedCls = (key) => (selectedLayerKey === key ? 'is-selected' : '');

      const memorialMain = state.isDark ? 'rgba(255, 251, 235, 0.95)' : '#ffffff';
      const memorialShadow = state.isDark ? 'rgba(245, 158, 11, 0.55)' : '#cbd5e1';

      // -----------------------------------------------------------------------
      // ZONE A: TOP HEADER SAFE ZONE (Transparent Background, Draggable Logo)
      // -----------------------------------------------------------------------
      let headerJustify = 'justify-end';
      if (state.logoPosition === 'top-left') headerJustify = 'justify-start';
      if (state.logoPosition === 'top-center') headerJustify = 'justify-center';
      if (state.logoPosition === 'split-dual') headerJustify = 'justify-between';

      const pillWrapperClass = state.logoPillBg
        ? 'bg-white/95 backdrop-blur-md px-2.5 py-1.5 rounded-xl shadow-md border border-slate-200'
        : '';

      const primaryLogoHtml = `
        <div data-drag-layer="logo" class="canvas-editable ${selectedCls('logo')} flex items-center justify-center ${pillWrapperClass}"
             style="height: ${state.logoSize}px; transform: translate(${state.logoOffsetX || 0}px, ${state.logoOffsetY || 0}px);">
          ${state.logoUrl
            ? `<img src="${state.logoUrl}" class="h-full w-auto max-w-[170px] object-contain pointer-events-none" />`
            : `<div class="pointer-events-none h-full">${SVG_ASSETS.defaultBrandBadge()}</div>`
          }
        </div>
      `;

      const secondaryLogoHtml = state.logoPosition === 'split-dual' ? `
        <div data-drag-layer="logo" class="canvas-editable ${selectedCls('logo')} flex items-center justify-center ${pillWrapperClass}"
             style="height: ${state.logoSize}px; transform: translate(${state.logoOffsetX || 0}px, ${state.logoOffsetY || 0}px);">
          ${state.secondaryLogoUrl
            ? `<img src="${state.secondaryLogoUrl}" class="h-full w-auto max-w-[170px] object-contain pointer-events-none" />`
            : `<div class="pointer-events-none h-full">${SVG_ASSETS.partnerBadge()}</div>`
          }
        </div>
      ` : '';

      const topSafeZoneHtml = `
        <div class="top-safe-zone relative z-30 w-full min-h-[82px] px-7 pt-5 pb-1 flex items-center ${headerJustify} shrink-0">
          ${state.showLogo ? (
            state.logoPosition === 'split-dual'
              ? `${primaryLogoHtml}${secondaryLogoHtml}`
              : primaryLogoHtml
          ) : ''}
        </div>
      `;

      // -----------------------------------------------------------------------
      // UNIQUE LAYOUT ARCHITECTURAL ELEMENTS (Scenic Background Accents)
      // -----------------------------------------------------------------------
      let customLayoutDecorHtml = '';

      if (String(state.layoutType).startsWith('neo-')) {
        customLayoutDecorHtml = neoDecor(state.layoutType);
      } else if (state.layoutType === 'typo-16') {
        customLayoutDecorHtml = `
          <svg viewBox="0 0 180 120" class="absolute top-0 left-0 w-36 h-24 pointer-events-none z-5 opacity-95">
            <path d="M0,0 L165,0 C110,36 55,62 0,105 Z" fill="#006A4E" />
            <path d="M0,0 L115,0 C75,24 38,44 0,74 Z" fill="#F42A41" />
          </svg>
        `;
      } else if (state.layoutType === 'ribbon-poetry') {
        customLayoutDecorHtml = `
          <div class="absolute inset-x-0 bottom-0 h-[380px] pointer-events-none z-6">
            ${SVG_ASSETS.silkRibbonSweep()}
          </div>
        `;
      } else if (state.layoutType === 'heritage-seal') {
        customLayoutDecorHtml = `
          <div class="absolute bottom-14 left-1/2 -translate-x-1/2 w-[310px] h-[310px] rounded-full border-[6px] border-double border-[#006A4E]/40 bg-white/35 pointer-events-none z-6"></div>
        `;
      } else if (state.layoutType === 'split-brand-wave') {
        customLayoutDecorHtml = `
          <div class="absolute bottom-0 inset-x-0 h-[44%] bg-[#006A4E] rounded-t-[44px] pointer-events-none z-6 shadow-inner"></div>
        `;
      } else if (state.layoutType === 'sage-pillar') {
        customLayoutDecorHtml = `
          <div class="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-b from-[#006A4E] via-[#F42A41] to-[#006A4E] pointer-events-none z-20"></div>
        `;
      } else if (state.layoutType === 'teal-rays') {
        customLayoutDecorHtml = `
          <svg viewBox="0 0 600 400" class="absolute bottom-0 inset-x-0 h-[360px] pointer-events-none z-5 opacity-40">
            <polygon points="300,120 0,400 120,400" fill="#14b8a6" />
            <polygon points="300,120 220,400 380,400" fill="#14b8a6" />
            <polygon points="300,120 480,400 600,400" fill="#14b8a6" />
          </svg>
        `;
      } else if (state.layoutType === 'pastel-hills') {
        customLayoutDecorHtml = `
          <svg viewBox="0 0 600 180" preserveAspectRatio="none" class="absolute bottom-0 inset-x-0 h-44 pointer-events-none z-6">
            <path d="M0,70 Q160,10 320,80 T600,50 L600,180 L0,180 Z" fill="#10b981" opacity="0.4" />
            <path d="M0,100 Q220,40 420,105 T600,80 L600,180 L0,180 Z" fill="#059669" opacity="0.6" />
          </svg>
        `;
      } else if (state.layoutType === 'swiss-corporate') {
        customLayoutDecorHtml = `
          <div class="absolute inset-4 border-2 border-[#006A4E]/35 pointer-events-none z-20"></div>
          <div class="absolute top-4 left-4 w-12 h-1.5 bg-[#F42A41] pointer-events-none z-20"></div>
        `;
      } else if (state.layoutType === 'heart-frame') {
        customLayoutDecorHtml = `
          <div class="absolute bottom-14 left-1/2 -translate-x-1/2 w-[320px] h-[270px] rounded-t-full border-4 border-[#F42A41]/30 bg-white/40 pointer-events-none z-6"></div>
        `;
      }

      // -----------------------------------------------------------------------
      // BACKGROUND VECTOR LAYERS (Sun, Map + Draggable Artwork/Flag/Emblem)
      // -----------------------------------------------------------------------
      let sunHtml = '';
      if (state.showSun) {
        if (state.layoutType === 'blush-sun-right') {
          sunHtml = `<div class="absolute -right-14 bottom-16 w-[310px] h-[310px] rounded-full bg-gradient-to-br from-[#F42A41] to-[#be123c] opacity-90 pointer-events-none z-5"></div>`;
        } else if (state.layoutType === 'morning-sunrise') {
          sunHtml = `<div class="absolute left-12 bottom-24 w-[270px] h-[270px] rounded-full bg-gradient-to-t from-[#f97316] via-[#ef4444] to-[#fca5a5] opacity-85 pointer-events-none z-5"></div>`;
        } else if (state.layoutType === 'shapla-watercolor') {
          sunHtml = `<div class="absolute left-1/2 bottom-16 -translate-x-1/2 w-[280px] h-[280px] rounded-full bg-[#F42A41]/25 blur-xl pointer-events-none z-5"></div>`;
        } else {
          sunHtml = `<div class="absolute left-1/2 bottom-20 -translate-x-1/2 w-[235px] h-[235px] rounded-full bg-[#F42A41]/85 pointer-events-none z-5"></div>`;
        }
      }

      let mapHtml = '';
      if (state.showMap) {
        mapHtml = `<div class="absolute left-1/2 bottom-16 -translate-x-1/2 w-[235px] h-[322px] pointer-events-none z-6">${SVG_ASSETS.bdMapSilhouette('rgba(0, 106, 78, 0.16)')}</div>`;
      }

      let memorialHtml = '';
      if (state.showMemorial) {
        if (state.layoutType === 'classic-nishan') {
          memorialHtml = `<div class="w-[315px] h-[255px] pointer-events-none">${SVG_ASSETS.smritiSoudho('#ffffff', '#94a3b8', 0.98)}</div>`;
        } else if (state.layoutType === 'morning-sunrise') {
          memorialHtml = `<div class="w-[295px] h-[245px] pointer-events-none">${SVG_ASSETS.smritiSoudho('#ffffff', '#cbd5e1', 0.98)}</div>`;
        } else if (state.layoutType === 'blush-sun-right') {
          memorialHtml = `<div class="w-[280px] h-[230px] pointer-events-none">${SVG_ASSETS.smritiSoudho('#ffffff', '#cbd5e1', 0.98)}</div>`;
        } else {
          memorialHtml = `<div class="w-[310px] h-[250px] pointer-events-none">${SVG_ASSETS.smritiSoudho(memorialMain, memorialShadow, 0.95)}</div>`;
        }
      }

      let specialEmblemHtml = '';
      if (state.showSpecialEmblem) {
        if (state.layoutType === 'typo-16') {
          specialEmblemHtml = `<div class="w-[340px] h-[265px] pointer-events-none">${SVG_ASSETS.sculpted16Monument()}</div>`;
        } else if (state.layoutType === 'editorial-55') {
          specialEmblemHtml = `<div class="w-[340px] h-[250px] pointer-events-none">${SVG_ASSETS.editorial55Emblem()}</div>`;
        } else {
          specialEmblemHtml = `<div class="w-[320px] h-[235px] pointer-events-none">${SVG_ASSETS.swiss16Badge()}</div>`;
        }
      }

      let flagHtml = '';
      if (state.showFlag) {
        if (state.layoutType === 'classic-nishan') {
          flagHtml = `<div class="w-[195px] h-[230px] pointer-events-none">${SVG_ASSETS.wavingFlag()}</div>`;
        } else if (state.layoutType === 'sky-flag-sweep' || state.layoutType === 'sage-pillar') {
          flagHtml = `<div class="w-[225px] h-[260px] pointer-events-none">${SVG_ASSETS.rightWavingFlag()}</div>`;
        } else if (state.layoutType === 'ribbon-poetry') {
          flagHtml = `<div class="w-[180px] h-[215px] pointer-events-none">${SVG_ASSETS.wavingFlag()}</div>`;
        } else {
          flagHtml = `<div class="w-[165px] h-[200px] pointer-events-none">${SVG_ASSETS.wavingFlag()}</div>`;
        }
      }

      const hasDraggableArtwork = Boolean(memorialHtml || specialEmblemHtml || flagHtml);
      const artPosClass = state.layoutType === 'classic-nishan'
        ? 'bottom-12 inset-x-6 justify-between'
        : 'bottom-12 inset-x-6 justify-center gap-4';

      const draggableArtworkLayerHtml = hasDraggableArtwork ? `
        <div data-drag-layer="artwork" class="canvas-editable ${selectedCls('artwork')} absolute z-15 flex items-end ${artPosClass}"
             style="transform: translate(${state.artworkOffsetX || 0}px, ${state.artworkOffsetY || 0}px);">
          ${flagHtml.replace('<div ', '<div data-ind="flag" ')}
          ${memorialHtml.replace('<div ', '<div data-ind="memorial" ')}
          ${specialEmblemHtml.replace('<div ', '<div data-ind="emblem" ')}
        </div>
      ` : '';

      // -----------------------------------------------------------------------
      // ZONE B: MAIN TEXT SAFE ZONE (Transparent Wrapper, Draggable Text Block)
      // -----------------------------------------------------------------------
      const backdropStyle = state.textBackdrop
        ? 'background: rgba(255, 255, 255, 0.88); backdrop-filter: blur(8px); padding: 14px 20px; border-radius: 16px; border: 1px solid rgba(0,0,0,0.08); box-shadow: 0 8px 24px rgba(0,0,0,0.06);'
        : 'background: transparent;';

      const mainTextSafeZoneHtml = `
        <div class="main-text-zone relative z-30 w-full px-7 pt-1 flex-1 flex flex-col justify-start pointer-events-none">
          <div data-drag-layer="text" class="canvas-editable ${selectedCls('text')} flex flex-col ${alignClass} pointer-events-auto"
               style="width: ${state.textBlockWidth}%; transform: translate(${state.textOffsetX || 0}px, ${state.textOffsetY || 0}px); ${backdropStyle}">
            
            <!-- Layer 1: Kicker / Tagline -->
            ${state.tagline ? `
              <p data-ind="tagline" class="${state.taglineFont || 'font-siliguri'} font-semibold tracking-wide mb-1 pointer-events-none"
                 style="color: ${state.taglineColor}; font-size: ${state.taglineSize}px; text-shadow: ${getShadow(state.taglineShadow, state.isDark)};">
                ${formatLines(state.tagline)}
              </p>
            ` : ''}

            <!-- Layer 2: Main Headline -->
            ${state.headline ? `
              <h2 data-ind="headline" class="${state.headlineFont} font-bold leading-[1.15] my-0.5 pointer-events-none"
                  style="color: ${state.headlineColor}; font-size: ${state.headlineSize}px; text-shadow: ${getShadow(state.headlineShadow, state.isDark)};">
                ${formatLines(state.headline)}
              </h2>
            ` : ''}

            <!-- Layer 3: Subtext / Greeting -->
            ${state.subtext ? `
              <p data-ind="subtext" class="${state.subtextFont || 'font-siliguri'} font-medium leading-snug mt-1.5 pointer-events-none"
                 style="color: ${state.subtextColor}; font-size: ${state.subtextSize}px; text-shadow: ${getShadow(state.subtextShadow, state.isDark)};">
                ${formatLines(state.subtext)}
              </p>
            ` : ''}

          </div>
        </div>
      `;

      // -----------------------------------------------------------------------
      // ZONE C: FOOTER SAFE ZONE (Transparent Wrapper + Footer Pill)
      // -----------------------------------------------------------------------
      const footerSafeZoneHtml = `
        <div class="bottom-footer relative z-30 w-full pb-3.5 pt-2 px-6 flex items-center justify-center shrink-0">
          ${state.footer ? `
            <div data-ind="footer" onclick="focusControl('input-footer')" class="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-md cursor-pointer"
                 style="color: ${state.footerColor}; background-color: ${state.footerBgColor || '#006A4E'};">
              ${formatLines(state.footer)}
            </div>
          ` : ''}
        </div>
      `;

      // -----------------------------------------------------------------------
      // USER PHOTO FRAME (Draggable + 6 Clip Shapes + Name Caption Below)
      // -----------------------------------------------------------------------
      const userPhotoLayerHtml = state.subjectImage ? `
        <div data-drag-layer="subject" class="canvas-editable ${selectedCls('subject')} absolute z-25 flex flex-col items-center"
             style="left: 50%; top: 50%; transform: translate(calc(-50% + ${state.subjectX}px), calc(-50% + ${state.subjectY}px));">
          <div class="${state.cutout ? '' : 'p-1 shadow-2xl ' + state.subjectShape}" style="width: ${state.subjectSize}px; height: ${state.subjectSize}px; background-color: ${state.cutout ? 'transparent' : state.subjectBorderColor}; transform:rotate(${state.photoRotation||0}deg); opacity:${(state.photoOpacity??100)/100};">
            <img src="${state.subjectImage}" class="w-full h-full pointer-events-none ${state.cutout ? 'object-contain' : 'object-cover ' + state.subjectShape}" style="transform:scale(${(state.photoZoom||100)/100})" />
          </div>
          ${state.showPhotoCaption && state.photoCaption ? `
            <div class="mt-2 px-3.5 py-1 rounded-full font-bold shadow-lg whitespace-nowrap pointer-events-none border border-white/40"
                 style="color: ${state.photoCaptionColor || '#ffffff'}; background-color: ${state.photoCaptionBg || '#006A4E'}; font-size: ${state.photoCaptionSize || 14}px;">
              ${formatLines(state.photoCaption)}
            </div>
          ` : ''}
        </div>
      ` : '';

      // Assemble All Layers Inside Poster Canvas with Dedicated Visible Background Stack
      canvas.style.background = state.transparentBg ? 'transparent' : bgGradientCss;
      if(state.studioDecor){const k=state.studioDecor;const shapes=[`<rect x="18" y="18" width="564" height="564" rx="12" fill="none" stroke="#b68b45" stroke-width="3"/>`,`<path d="M0 0H200L0 200M600 600H400L600 400" fill="#006a4e" opacity=".35"/>`,`<circle cx="300" cy="370" r="245" fill="none" stroke="#b68b45" stroke-width="2"/><circle cx="300" cy="370" r="225" fill="none" stroke="#b68b45"/>`,`<path d="M420 0V600M430 0V600" stroke="#b68b45" stroke-width="2"/>`,`<path d="M90 580V290A210 210 0 0 1 510 290V580" fill="none" stroke="#b68b45" stroke-width="4"/>`,`<path d="M0 0L120 0L0 120ZM600 0L480 0L600 120ZM0 600L0 480L120 600Z" fill="#f42a41" opacity=".35"/>`];customLayoutDecorHtml+=`<div class="absolute inset-0 pointer-events-none"><svg viewBox="0 0 600 600" width="100%" height="100%" preserveAspectRatio="none">${shapes[k-1]||''}</svg></div>`;}
      canvas.innerHTML = `
        <!-- 1. Dedicated Full-Bleed Visible Background Layer (Gradient + Brightness/Contrast) -->
        <div class="absolute inset-0 pointer-events-none z-0"
             style="background: ${bgGradientCss}; filter: brightness(${bgBrightness}%) contrast(${bgContrast}%);">
        </div>

        <!-- 2. Subtle Paper & Linen Grain Texture Overlay -->
        ${state.showBgTexture !== false ? `
          <div class="absolute inset-0 bg-paper-pattern bg-linen-pattern pointer-events-none z-1"></div>
        ` : ''}

        <!-- 3. Scenic Ambient Light Rays Overlay -->
        ${state.showBgRays !== false ? `
          <div class="absolute inset-0 pointer-events-none z-2">
            ${SVG_ASSETS.scenicLightRays(state.isDark)}
          </div>
        ` : ''}

        <!-- 4. Optional Custom Full Background Photo -->
        ${state.bgImage ? `
          <img src="${state.bgImage}" class="absolute inset-0 w-full h-full object-cover pointer-events-none z-3" />
          <div class="absolute inset-0 pointer-events-none z-4" style="background: rgba(255, 255, 255, ${state.bgOverlayOpacity / 100});"></div>
        ` : ''}

        <!-- 5. Layout Architectural Elements -->
        ${customLayoutDecorHtml}

        <!-- 6. Background Vector Graphics -->
        ${sunHtml.replace('<div ', '<div data-ind="sun" ')}
        ${mapHtml.replace('<div ', '<div data-ind="map" ')}
        ${state.showBirds ? `
          <div data-ind="birds" class="absolute top-36 right-12 w-40 h-20 pointer-events-none z-8">
            ${SVG_ASSETS.flyingBirds(state.isDark ? '#fde68a' : '#1e293b')}
          </div>
        ` : ''}
        ${draggableArtworkLayerHtml}

        <!-- 7. Custom Uploaded Hero / Portrait Photo -->
        ${userPhotoLayerHtml}

        <!-- 8. Grass & Shapla Foreground -->
        ${state.showFlora ? `
          <div data-ind="flora" class="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-16">
            ${SVG_ASSETS.grassAndShaplaForeground(state.layoutType === 'shapla-watercolor')}
          </div>
        ` : ''}

        <!-- 9. Bottom Red-Green Wave Accent -->
        ${state.showBottomWave ? `
          <div data-ind="wave" class="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-15">
            ${SVG_ASSETS.bottomWave()}
          </div>
        ` : ''}

        <!-- 10. STRICT SAFE ZONE FLEX STACK (Transparent Wrappers) -->
        ${topSafeZoneHtml}
        ${mainTextSafeZoneHtml}
        ${footerSafeZoneHtml}
      `;

      if(state.transparentBg){const bg=canvas.firstElementChild;if(bg)bg.style.display='none';}
      if(state.extraText){const e=document.createElement('div');e.dataset.ind='extra';e.textContent=state.extraText;Object.assign(e.style,{position:'absolute',left:'50%',top:'50%',transform:`translate(calc(-50% + ${state.extraX}px),calc(-50% + ${state.extraY}px))`,color:state.extraColor,fontSize:state.extraSize+'px',zIndex:40,whiteSpace:'pre-wrap',textAlign:'center',pointerEvents:'none'});canvas.append(e);}
      const h=canvas.querySelector('.main-text-zone h2');if(h)h.style.webkitTextStroke=`${state.headlineStroke||0}px ${state.headlineStrokeColor}`;
      syncExtra(); if(state.independentLayers) applyIndependentLayers(canvas); else attachCanvasDragListeners();
      renderLayerManager();
      drawSelection();
      recordHistory();
    }

    // =========================================================================
    // 4. DIRECT MOUSE & TOUCH DRAG-AND-DROP ENGINE
    // =========================================================================
    function getCanvasScale() {
      const canvas = document.getElementById('poster-canvas');
      if (!canvas) return 1;
      const rect = canvas.getBoundingClientRect();
      const baseW = parseInt(canvas.style.width) || 600;
      return rect.width / baseW || 1;
    }

    function attachCanvasDragListeners() {
      const draggables = document.querySelectorAll('#poster-canvas [data-drag-layer]');
      draggables.forEach(el => {
        el.addEventListener('pointerdown', startLayerDrag);
      });
    }

    function startLayerDrag(e) {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      e.stopPropagation();

      const el = e.currentTarget;
      const layerType = el.getAttribute('data-drag-layer');
      selectedLayerKey = layerType;

      const scale = getCanvasScale();
      const startClientX = e.clientX;
      const startClientY = e.clientY;
      let hasMoved = false;

      let initX = 0;
      let initY = 0;
      if (layerType === 'text') {
        initX = state.textOffsetX || 0;
        initY = state.textOffsetY || 0;
      } else if (layerType === 'artwork') {
        initX = state.artworkOffsetX || 0;
        initY = state.artworkOffsetY || 0;
      } else if (layerType === 'subject') {
        initX = state.subjectX || 0;
        initY = state.subjectY || 0;
      } else if (layerType === 'logo') {
        initX = state.logoOffsetX || 0;
        initY = state.logoOffsetY || 0;
      }

      el.classList.add('is-dragging');
      if (el.setPointerCapture) {
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      }

      const layerNamesBn = {
        text: 'টেক্সট ব্লক',
        artwork: 'পতাকা ও স্মৃতিসৌধ',
        subject: 'ব্যবহারকারীর ছবি',
        logo: 'লোগো'
      };
      const ind = document.getElementById('active-drag-indicator');
      if (ind) ind.textContent = `ড্র্যাগ করছেন: ${layerNamesBn[layerType] || layerType}`;

      function onPointerMove(moveEvent) {
        const dx = (moveEvent.clientX - startClientX) / scale;
        const dy = (moveEvent.clientY - startClientY) / scale;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) hasMoved = true;

        const nextX = Math.round(initX + dx);
        const nextY = Math.round(initY + dy);

        if (layerType === 'text') {
          state.textOffsetX = Math.max(-220, Math.min(220, nextX));
          state.textOffsetY = Math.max(-60, Math.min(340, nextY));
          el.style.transform = `translate(${state.textOffsetX}px, ${state.textOffsetY}px)`;
          const xInp = document.getElementById('input-text-offset-x');
          const yInp = document.getElementById('input-text-offset-y');
          if (xInp) xInp.value = state.textOffsetX;
          if (yInp) yInp.value = state.textOffsetY;
          const xVal = document.getElementById('val-text-offset-x');
          const yVal = document.getElementById('val-text-offset-y');
          if (xVal) xVal.textContent = `${state.textOffsetX}px`;
          if (yVal) yVal.textContent = `${state.textOffsetY}px`;
        } else if (layerType === 'artwork') {
          state.artworkOffsetX = Math.max(-240, Math.min(240, nextX));
          state.artworkOffsetY = Math.max(-260, Math.min(180, nextY));
          el.style.transform = `translate(${state.artworkOffsetX}px, ${state.artworkOffsetY}px)`;
        } else if (layerType === 'subject') {
          state.subjectX = Math.max(-240, Math.min(240, nextX));
          state.subjectY = Math.max(-220, Math.min(260, nextY));
          el.style.transform = `translate(calc(-50% + ${state.subjectX}px), calc(-50% + ${state.subjectY}px))`;
          const sx = document.getElementById('input-subj-x');
          const sy = document.getElementById('input-subj-y');
          const sxVal = document.getElementById('val-subj-x');
          const syVal = document.getElementById('val-subj-y');
          if (sx) sx.value = state.subjectX;
          if (sy) sy.value = state.subjectY;
          if (sxVal) sxVal.textContent = `${state.subjectX}px`;
          if (syVal) syVal.textContent = `${state.subjectY}px`;
        } else if (layerType === 'logo') {
          state.logoOffsetX = Math.max(-240, Math.min(240, nextX));
          state.logoOffsetY = Math.max(-20, Math.min(320, nextY));
          el.style.transform = `translate(${state.logoOffsetX}px, ${state.logoOffsetY}px)`;
        }
      }

      function onPointerUp(upEvent) {
        el.classList.remove('is-dragging');
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerup', onPointerUp);
        el.removeEventListener('pointercancel', onPointerUp);
        if (el.releasePointerCapture) {
          try { el.releasePointerCapture(upEvent.pointerId); } catch (_) {}
        }

        recordHistory();
        if (!hasMoved) {
          if (layerType === 'text') focusControl('input-headline');
          else if (layerType === 'subject') switchTab('media');
          else if (layerType === 'logo') switchTab('media');
          else if (layerType === 'artwork') switchTab('style');
        }
      }

      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerup', onPointerUp);
      el.addEventListener('pointercancel', onPointerUp);
    }

    function resetLayerPositions() {
      const tpl = TEMPLATES[currentTemplateIndex];
      state.textOffsetX = tpl.textOffsetX || 0;
      state.textOffsetY = tpl.textOffsetY || 0;
      state.artworkOffsetX = 0;
      state.artworkOffsetY = 0;
      state.logoOffsetX = 0;
      state.logoOffsetY = 0;
      state.subjectX = tpl.subjectX ?? 0;
      state.subjectY = tpl.subjectY ?? 110;
      selectedLayerKey = null;

      syncControlsWithState();
      renderPoster();
      showToast('পজিশন রিসেট হয়েছে', 'টেক্সট, ছবি, পতাকা ও লোগো আগের অবস্থানে ফিরে এসেছে।');
    }

    function resetBackgroundStyle() {
      const tpl = TEMPLATES[currentTemplateIndex];
      state.bgColor1 = tpl.bgColor1;
      state.bgColor2 = tpl.bgColor2;
      state.bgBrightness = 100;
      state.bgContrast = 100;
      state.showBgTexture = true;
      state.showBgRays = true;
      state.bgImage = '';
      syncControlsWithState();
      renderPoster();
      showToast('ব্যাকগ্রাউন্ড রিসেট হয়েছে', 'মূল টেমপ্লেটের ব্যাকগ্রাউন্ড পুনরায় চালু হয়েছে।');
    }

    // =========================================================================
    // 5. UI SYNC, CATEGORY FILTERING & INTERACTIVITY HANDLERS
    // =========================================================================
    function setTemplateCategory(category) {
      currentCategoryFilter = category;
      document.querySelectorAll('.cat-filter-btn').forEach(btn => {
        const isMatch = btn.getAttribute('data-cat') === category;
        btn.className = isMatch
          ? 'cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap bg-emerald-600 text-white transition'
          : 'cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition';
      });
      buildTemplateGallery();
    }

    function buildTemplateGallery() {
      const grid = document.getElementById('template-grid');
      const badge = document.getElementById('template-count-badge');
      grid.innerHTML = '';

      const filtered = TEMPLATES.map((tpl, idx) => ({ tpl, idx }))
        .filter(({ tpl }) => currentCategoryFilter === 'all' || tpl.category === currentCategoryFilter);

      if (badge) {
        badge.textContent = currentCategoryFilter === 'all'
          ? 'সবগুলো ১০০টি'
          : `${filtered.length}টি ডিজাইন`;
      }

      filtered.forEach(({ tpl, idx }) => {
        const isActive = idx === currentTemplateIndex;

        // Sidebar Visual Mini-Preview Card
        const card = document.createElement('button');
        card.onclick = () => selectTemplate(idx);
        card.className = `group text-left rounded-xl overflow-hidden border-2 transition-all bg-slate-800/70 hover:bg-slate-800 ${
          isActive ? 'border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg' : 'border-slate-700/80 hover:border-slate-500'
        }`;
        card.innerHTML = `
          <div class="h-24 w-full relative flex flex-col items-center justify-center p-2 text-center overflow-hidden" style="background: ${tpl.thumbGradient};">
            <span class="text-[9px] font-bold px-2 py-0.5 rounded-full bg-black/65 text-white backdrop-blur-sm mb-1">${tpl.categoryLabel}</span>
            <span class="${tpl.headlineFont} text-sm font-bold leading-tight drop-shadow" style="color: ${tpl.headlineColor};">${tpl.headline.split('\n')[0]}</span>
            <span class="text-[9px] font-medium truncate max-w-full mt-0.5 opacity-85" style="color: ${tpl.subtextColor};">${tpl.subtext.split('\n')[0]}</span>
            ${isActive ? `<span class="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow"><i data-lucide="check" class="w-2.5 h-2.5"></i></span>` : ''}
          </div>
          <div class="px-2 py-1.5 flex items-center justify-between bg-slate-900/80">
            <span class="text-[11px] font-bold text-slate-200 truncate">${idx + 1}. ${tpl.name}</span>
          </div>
        `;
        grid.appendChild(card);
      });

      window.lucide?.createIcons();
    }

    function syncControlsWithState() {
      // Safe Zone Text Controls
      document.getElementById('input-text-offset-x').value = state.textOffsetX || 0;
      document.getElementById('val-text-offset-x').textContent = `${state.textOffsetX || 0}px`;
      document.getElementById('input-text-offset-y').value = state.textOffsetY || 0;
      document.getElementById('val-text-offset-y').textContent = `${state.textOffsetY || 0}px`;
      document.getElementById('input-text-width').value = state.textBlockWidth || 100;
      document.getElementById('val-text-width').textContent = `${state.textBlockWidth || 100}%`;
      document.getElementById('toggle-text-backdrop').checked = !!state.textBackdrop;

      // Layer 1: Tagline
      document.getElementById('input-tagline').value = state.tagline || '';
      document.getElementById('input-tagline-color').value = state.taglineColor || '#006A4E';
      document.getElementById('input-tagline-font').value = state.taglineFont || 'font-siliguri';
      document.getElementById('input-tagline-size').value = state.taglineSize || 18;
      document.getElementById('val-tagline-size').textContent = `${state.taglineSize}px`;
      document.getElementById('toggle-tagline-shadow').checked = !!state.taglineShadow;

      // Layer 2: Headline
      document.getElementById('input-headline').value = state.headline || '';
      document.getElementById('input-headline-color').value = state.headlineColor || '#D91B2C';
      document.getElementById('input-headline-font').value = state.headlineFont || 'font-galada';
      document.getElementById('input-headline-size').value = state.headlineSize || 54;
      document.getElementById('val-headline-size').textContent = `${state.headlineSize}px`;
      document.getElementById('toggle-headline-shadow').checked = !!state.headlineShadow;

      // Layer 3: Subtext
      document.getElementById('input-subtext').value = state.subtext || '';
      document.getElementById('input-subtext-color').value = state.subtextColor || '#1e293b';
      document.getElementById('input-subtext-font').value = state.subtextFont || 'font-siliguri';
      document.getElementById('input-subtext-size').value = state.subtextSize || 20;
      document.getElementById('val-subtext-size').textContent = `${state.subtextSize}px`;
      document.getElementById('toggle-subtext-shadow').checked = !!state.subtextShadow;

      // Layer 4: Footer
      document.getElementById('input-footer').value = state.footer || '';
      document.getElementById('input-footer-color').value = state.footerColor || '#ffffff';
      document.getElementById('input-footer-bg').value = state.footerBgColor || '#006A4E';

      // Alignment buttons
      ['left', 'center', 'right'].forEach(al => {
        const btn = document.getElementById(`align-${al}`);
        if (state.textAlign === al) {
          btn.className = 'px-2 py-1 rounded text-xs bg-emerald-600 text-white';
        } else {
          btn.className = 'px-2 py-1 rounded text-xs text-slate-400 hover:text-white';
        }
      });

      // Media & Logo
      document.getElementById('toggle-logo').checked = !!state.showLogo;
      document.getElementById('input-logo-pos').value = state.logoPosition || 'top-right';
      document.getElementById('input-logo-size').value = state.logoSize || 54;
      document.getElementById('val-logo-size').textContent = `${state.logoSize}px`;
      document.getElementById('toggle-logo-pill').checked = !!state.logoPillBg;

      // Photo Caption / Name Controls
      document.getElementById('toggle-photo-caption').checked = !!state.showPhotoCaption;
      document.getElementById('input-photo-caption').value = state.photoCaption || '';
      document.getElementById('input-photo-caption-color').value = state.photoCaptionColor || '#ffffff';
      document.getElementById('input-photo-caption-bg').value = state.photoCaptionBg || '#006A4E';
      document.getElementById('input-photo-caption-size').value = state.photoCaptionSize || 14;

      // User Photo Frame Controls
      document.getElementById('input-subj-size').value = state.subjectSize || 185;
      document.getElementById('val-subj-size').textContent = `${state.subjectSize}px`;
      document.getElementById('input-subj-x').value = state.subjectX || 0;
      document.getElementById('val-subj-x').textContent = `${state.subjectX || 0}px`;
      document.getElementById('input-subj-y').value = state.subjectY ?? 110;
      document.getElementById('val-subj-y').textContent = `${state.subjectY ?? 110}px`;
      document.getElementById('input-subj-shape').value = state.subjectShape || 'shape-circle';
      document.getElementById('input-subj-border').value = state.subjectBorderColor || '#ffffff';
      document.getElementById('input-bg-overlay').value = state.bgOverlayOpacity ?? 15;

      // Background Customize & Decorative Toggles
      document.getElementById('input-bg-color1').value = state.bgColor1 || '#ecfdf5';
      document.getElementById('input-bg-color2').value = state.bgColor2 || '#a7f3d0';
      document.getElementById('input-bg-brightness').value = state.bgBrightness ?? 100;
      document.getElementById('val-bg-brightness').textContent = `${state.bgBrightness ?? 100}%`;
      document.getElementById('input-bg-contrast').value = state.bgContrast ?? 100;
      document.getElementById('val-bg-contrast').textContent = `${state.bgContrast ?? 100}%`;
      document.getElementById('toggle-bg-texture').checked = state.showBgTexture !== false;
      document.getElementById('toggle-bg-rays').checked = state.showBgRays !== false;

      document.getElementById('toggle-memorial').checked = !!state.showMemorial;
      document.getElementById('toggle-flag').checked = !!state.showFlag;
      document.getElementById('toggle-sun').checked = !!state.showSun;
      document.getElementById('toggle-emblem').checked = !!state.showSpecialEmblem;
      document.getElementById('toggle-map').checked = !!state.showMap;
      document.getElementById('toggle-birds').checked = !!state.showBirds;
      document.getElementById('toggle-flora').checked = !!state.showFlora;
      document.getElementById('toggle-bottom-wave').checked = !!state.showBottomWave;
    }

    function updateState(key, value) {
      state[key] = value;

      if (key === 'textOffsetX') document.getElementById('val-text-offset-x').textContent = `${value}px`;
      if (key === 'textOffsetY') document.getElementById('val-text-offset-y').textContent = `${value}px`;
      if (key === 'textBlockWidth') document.getElementById('val-text-width').textContent = `${value}%`;
      if (key === 'taglineSize') document.getElementById('val-tagline-size').textContent = `${value}px`;
      if (key === 'headlineSize') document.getElementById('val-headline-size').textContent = `${value}px`;
      if (key === 'subtextSize') document.getElementById('val-subtext-size').textContent = `${value}px`;
      if (key === 'logoSize') document.getElementById('val-logo-size').textContent = `${value}px`;
      if (key === 'subjectSize') document.getElementById('val-subj-size').textContent = `${value}px`;
      if (key === 'subjectX') document.getElementById('val-subj-x').textContent = `${value}px`;
      if (key === 'subjectY') document.getElementById('val-subj-y').textContent = `${value}px`;
      if (key === 'bgBrightness') document.getElementById('val-bg-brightness').textContent = `${value}%`;
      if (key === 'bgContrast') document.getElementById('val-bg-contrast').textContent = `${value}%`;
      if (key === 'textAlign') syncControlsWithState();

      renderPoster();
    }

    

    let historyStack = [];
    let historyIndex = -1;
    let isRestoringHistory = false;
    let originalSubjectImage = null;

    function showToast(msg, isError = false) {
      const box = document.getElementById('toast-box');
      if (!box) return;
      box.textContent = msg;
      box.className = `fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl text-xs font-bold shadow-2xl transition-all duration-300 ${
        isError ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
      } translate-y-0 opacity-100`;
      clearTimeout(box._timer);
      box._timer = setTimeout(() => {
        box.classList.add('translate-y-20', 'opacity-0');
        box.classList.remove('translate-y-0', 'opacity-100');
      }, 2800);
    }

    function recordHistory() {
      if (isRestoringHistory) return;
      const snap = JSON.stringify(state);
      if (historyIndex >= 0 && historyStack[historyIndex] === snap) return;
      historyStack = historyStack.slice(0, historyIndex + 1);
      historyStack.push(snap);
      if (historyStack.length > 35) historyStack.shift();
      historyIndex = historyStack.length - 1;
    }

    function undoEdit() {
      if (historyIndex <= 0) return showToast('আর পেছনে যাওয়ার ধাপ নেই');
      historyIndex--;
      isRestoringHistory = true;
      state = JSON.parse(historyStack[historyIndex]);
      syncControlsWithState();
      renderPoster();
      isRestoringHistory = false;
      showToast('আনডু করা হয়েছে');
    }

    function redoEdit() {
      if (historyIndex >= historyStack.length - 1) return showToast('আর সামনে যাওয়ার ধাপ নেই');
      historyIndex++;
      isRestoringHistory = true;
      state = JSON.parse(historyStack[historyIndex]);
      syncControlsWithState();
      renderPoster();
      isRestoringHistory = false;
      showToast('রিডু করা হয়েছে');
    }

    function backToTemplates() {
      const root = document.getElementById('bijoy-studio-root');
      if (root) root.setAttribute('data-view', 'gallery');
      switchTab('templates');
      const scroller = document.getElementById('editor-scroll-area');
      if (scroller) scroller.scrollTop = 0;
    }

    function selectTemplate(index) {
      currentTemplateIndex = index;
      const existingLogo = userCustomLogo || state.logoUrl || DEFAULT_BIJOY_LOGO;
      const existingShowLogo = state.showLogo !== false;
      const existingSubj = state.subjectImage || '';
      const existingCutout = !!state.cutout;
      const tpl = TEMPLATES[index] || TEMPLATES[0];
      state = JSON.parse(JSON.stringify(tpl));
      state.logoUrl = existingLogo;
      state.showLogo = existingShowLogo;
      state.logoPillBg = false;
      if (existingSubj) {
        state.subjectImage = existingSubj;
        state.cutout = existingCutout;
      }
      const root = document.getElementById('bijoy-studio-root');
      if (root) root.setAttribute('data-view', 'editor');
      buildTemplateGallery();
      syncControlsWithState();
      renderPoster();
      switchTab('text');
      fitPosterToStage();
      showToast('টেমপ্লেট নির্বাচিত হয়েছে! এখন ধাপে ধাপে এডিট করুন');
    }

    function resetCurrentTemplate() {
      const tpl = TEMPLATES[currentTemplateIndex] || TEMPLATES[0];
      state = JSON.parse(JSON.stringify(tpl));
      userCustomLogo = null;
      state.logoUrl = DEFAULT_BIJOY_LOGO;
      state.showLogo = true;
      state.logoPillBg = false;
      syncControlsWithState();
      renderPoster();
      showToast('টেমপ্লেট ও ট্রান্সপারেন্ট লোগো রিসেট করা হয়েছে');
    }

    function switchTab(tab) {
      const root = document.getElementById('bijoy-studio-root');
      if (tab === 'templates') {
        if (root) root.setAttribute('data-view', 'gallery');
      } else {
        if (root && root.getAttribute('data-view') !== 'editor') {
          root.setAttribute('data-view', 'editor');
        }
      }
      document.querySelectorAll('#bijoy-studio-root .tab-panel').forEach(p => p.classList.add('hidden'));
      const panel = document.getElementById('panel-' + tab);
      if (panel) panel.classList.remove('hidden');
      document.querySelectorAll('#bijoy-studio-root .tab-btn').forEach(btn => {
        const active = btn.id === 'tab-btn-' + tab;
        btn.classList.toggle('bg-emerald-600', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('text-slate-400', !active);
      });
      if (tab !== 'templates') fitPosterToStage();
    }

    function setAspectRatio(ratio) {
      currentAspectRatio = ratio || '1:1';
      const canvas = document.getElementById('poster-canvas');
      if (canvas) {
        let w = 600, h = 600;
        if (ratio === '4:5') { w = 600; h = 750; }
        else if (ratio === '9:16') { w = 540; h = 960; }
        else if (ratio === '16:9') { w = 800; h = 450; }
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
      }
      document.querySelectorAll('#bijoy-studio-root .ratio-btn, #bijoy-studio-root [data-ratio]').forEach(btn => {
        const isAct = btn.getAttribute('data-ratio') === ratio || btn.id === 'ratio-' + ratio.replace(':', '-');
        btn.classList.toggle('bg-emerald-600', isAct);
        btn.classList.toggle('text-white', isAct);
      });
      fitPosterToStage();
    }

    function fitPosterToStage() {
      const wrap = document.getElementById('poster-stage-wrapper');
      const canvas = document.getElementById('poster-canvas');
      if (!wrap || !canvas || wrap.offsetParent === null) return;
      const bw = parseInt(canvas.style.width) || 600;
      const bh = parseInt(canvas.style.height) || 600;
      const availW = Math.max(220, wrap.clientWidth - 20);
      const availH = Math.max(220, wrap.clientHeight - 20);
      const scale = Math.min(availW / bw, availH / bh, 1);
      canvas.style.transform = `scale(${scale.toFixed(3)})`;
    }

    function handleImageUpload(event, target) {
      const file = event && event.target && event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const dataUrl = e.target.result;
        if (target === 'logo') {
          userCustomLogo = dataUrl;
          state.logoUrl = dataUrl;
          state.showLogo = true;
          state.logoPillBg = false;
          const tgl = document.getElementById('toggle-logo');
          if (tgl) tgl.checked = true;
          const tglPill = document.getElementById('toggle-logo-pill');
          if (tglPill) tglPill.checked = false;
          showToast('নতুন ট্রান্সপারেন্ট লোগো সেট হয়েছে');
        } else if (target === 'bg') {
          state.bgImage = dataUrl;
          showToast('ব্যাকগ্রাউন্ড ছবি যোগ হয়েছে');
        } else {
          originalSubjectImage = dataUrl;
          state.subjectImage = dataUrl;
          state.cutout = false;
          showToast('ছবি যোগ হয়েছে! ড্র্যাগ করে বসান');
        }
        renderPoster();
      };
      reader.readAsDataURL(file);
    }

    function removeSubjectPhoto() {
      state.subjectImage = '';
      state.cutout = false;
      originalSubjectImage = null;
      const inp = document.getElementById('input-subject-file');
      if (inp) inp.value = '';
      renderPoster();
      showToast('ছবি সরানো হয়েছে');
    }

    function applyColorPreset(c1, c2, dark) {
      state.bgColor1 = c1;
      state.bgColor2 = c2;
      if (typeof dark === 'boolean') state.isDark = dark;
      syncControlsWithState();
      renderPoster();
    }

    function focusControl(id) {
      const el = document.getElementById(id);
      if (!el) return;
      if (id.includes('headline') || id.includes('tagline') || id.includes('subtext') || id.includes('footer')) {
        switchTab('text');
      }
      setTimeout(() => { el.focus(); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
    }

    function applyIndependentLayers(canvas) {
      if (!canvas || !state.layerOffsets) return;
      Object.keys(state.layerOffsets).forEach(k => {
        const el = canvas.querySelector(`[data-ind="${k}"], [data-drag-layer="${k}"]`);
        const off = state.layerOffsets[k];
        if (el && off) {
          el.style.transform = `translate(${off.x || 0}px, ${off.y || 0}px)`;
        }
      });
      attachCanvasDragListeners();
    }

    function drawSelection() {
      const canvas = document.getElementById('poster-canvas');
      if (!canvas) return;
      canvas.querySelectorAll('.canvas-editable').forEach(el => {
        const k = el.getAttribute('data-drag-layer');
        el.classList.toggle('is-selected', k && k === selectedLayerKey);
      });
    }

    function renderLayerManager() {}
    function syncExtra() {}

    function filterVisibleTemplates() {
      const qEl = document.getElementById('template-search');
      const q = (qEl ? qEl.value : '').trim().toLowerCase();
      document.querySelectorAll('#template-grid > button').forEach(btn => {
        const txt = (btn.textContent || '').toLowerCase();
        btn.style.display = (!q || txt.includes(q)) ? '' : 'none';
      });
    }

    function addText() {
      const val = window.prompt('অতিরিক্ত লেখা লিখুন:', state.extraText || '১৬ ডিসেম্বর ২০২৬');
      if (val === null) return;
      state.extraText = val;
      state.extraColor = state.extraColor || (state.isDark ? '#ffffff' : '#0f172a');
      state.extraSize = state.extraSize || 20;
      state.extraX = state.extraX || 0;
      state.extraY = state.extraY || 0;
      renderPoster();
    }

    function restoreHidden() {
      state.showLogo = true;
      state.showFlag = true;
      state.showMemorial = true;
      state.showSun = true;
      state.showFlora = true;
      state.showBottomWave = true;
      syncControlsWithState();
      renderPoster();
      showToast('সব লুকানো লেয়ার ফেরানো হয়েছে');
    }

    function saveProject() {
      try {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'bijoy-poster-project.json';
        a.click();
        showToast('প্রজেক্ট সেভ হয়েছে');
      } catch (e) { showToast('সেভ করা যায়নি', true); }
    }

    function openProject() {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = '.json,application/json';
      inp.onchange = (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = (ev) => {
          try {
            state = JSON.parse(ev.target.result);
            syncControlsWithState();
            renderPoster();
            showToast('প্রজেক্ট লোড হয়েছে');
          } catch (err) { showToast('সঠিক প্রজেক্ট ফাইল নয়', true); }
        };
        r.readAsText(f);
      };
      inp.click();
    }

    async function removeAI() {
      if (!state.subjectImage) return showToast('আগে একটি ছবি আপলোড করুন', true);
      showToast('AI ব্যাকগ্রাউন্ড রিমুভ হচ্ছে... অপেক্ষা করুন');
      try {
        if (!originalSubjectImage) originalSubjectImage = state.subjectImage;
        const mod = await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm');
        const blob = await mod.removeBackground(state.subjectImage);
        const url = URL.createObjectURL(blob);
        state.subjectImage = url;
        state.cutout = true;
        renderPoster();
        showToast('ব্যাকগ্রাউন্ড রিমুভ সফল হয়েছে!');
      } catch (e) {
        console.error(e);
        showToast('AI রিমুভ ব্যর্থ হয়েছে', true);
      }
    }

    function restorePhoto() {
      if (!originalSubjectImage) return showToast('আগের ছবি পাওয়া যায়নি', true);
      state.subjectImage = originalSubjectImage;
      state.cutout = false;
      renderPoster();
      showToast('মূল ছবি ফেরানো হয়েছে');
    }

    function saveCutout() {
      if (!state.subjectImage) return showToast('কোনো ছবি নেই', true);
      const a = document.createElement('a');
      a.href = state.subjectImage;
      a.download = 'cutout-photo.png';
      a.click();
    }

    function toggleMobilePreview() {
      const col = document.getElementById('preview-column');
      if (col) {
        col.classList.toggle('is-collapsed');
        setTimeout(fitPosterToStage, 260);
      }
    }

    async function downloadPoster(format) {
      const canvasEl = document.getElementById('poster-canvas');
      if (!canvasEl) return;
      if (typeof window.html2canvas !== 'function') {
        showToast('এক্সপোর্ট লাইব্রেরি লোড হচ্ছে...', true);
        return;
      }
      const fmtSel = document.getElementById('export-format');
      const sizeSel = document.getElementById('export-size');
      const fmt = format || (fmtSel ? fmtSel.value : 'png') || 'png';
      const targetPx = Number(sizeSel ? sizeSel.value : 1800) || 1800;
      const baseW = parseInt(canvasEl.style.width) || 600;
      const exportScale = Math.max(2, Math.min(6, targetPx / baseW));

      showToast('HD পোস্টার তৈরি হচ্ছে...');
      const prevTransform = canvasEl.style.transform;
      const prevSelected = selectedLayerKey;
      selectedLayerKey = null;
      drawSelection();
      canvasEl.style.transform = 'none';
      try {
        const rendered = await window.html2canvas(canvasEl, {
          scale: exportScale,
          useCORS: true,
          allowTaint: false,
          backgroundColor: state.transparentBg ? null : '#ffffff',
          logging: false
        });
        const mime = fmt === 'jpeg' || fmt === 'jpg' ? 'image/jpeg' : 'image/png';
        const ext = fmt === 'jpeg' || fmt === 'jpg' ? 'jpg' : 'png';
        const link = document.createElement('a');
        link.download = `bijoy-dibosh-poster-${Date.now()}.${ext}`;
        link.href = rendered.toDataURL(mime, 0.95);
        link.click();
        showToast('HD পোস্টার ডাউনলোড সম্পন্ন!');
      } catch (err) {
        console.error('Export error:', err);
        showToast('ডাউনলোড ব্যর্থ হয়েছে: ' + (err.message || ''), true);
      } finally {
        canvasEl.style.transform = prevTransform;
        selectedLayerKey = prevSelected;
        drawSelection();
      }
    }

    Object.assign(window, {
      selectTemplate, backToTemplates, setTemplateCategory, updateState,
      resetLayerPositions, resetBackgroundStyle, switchTab, setAspectRatio,
      handleImageUpload, removeSubjectPhoto, applyColorPreset, downloadPoster,
      resetCurrentTemplate, focusControl, undoEdit, redoEdit, saveProject,
      openProject, restoreHidden, addText, filterVisibleTemplates, removeAI,
      restorePhoto, saveCutout, toggleMobilePreview
    });

    buildTemplateGallery();
    syncControlsWithState();
    renderPoster();
    const tplParam = new URLSearchParams(window.location.search).get('tpl');
    const tplIdx = tplParam ? TEMPLATES.findIndex(t => t.id === tplParam) : -1;
    if (tplIdx >= 0) {
      selectTemplate(tplIdx);
    } else {
      backToTemplates();
    }
    window.addEventListener('resize', fitPosterToStage);
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  window.mountMiBijoyStudio = async function(container) {
    if (!container) return;
    if (!document.getElementById('bijoy-studio-css')) {
      const st = document.createElement('style');
      st.id = 'bijoy-studio-css';
      st.textContent = BIJOY_CSS;
      document.head.appendChild(st);
    }
    container.innerHTML = `<div id="bijoy-studio-root" data-view="gallery">${BIJOY_HTML}</div>`;
    await ensureDependencies();
    initBijoyStudioEngine();
  };
})();
