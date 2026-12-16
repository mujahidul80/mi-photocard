(function() {
  'use strict';

  const BIJOY_CSS = `
    #bijoy-studio-root {
      font-family: 'Hind Siliguri', sans-serif;
      background-color: #0f172a;
      color: #f8fafc;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid #1e293b;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    }
    #bijoy-studio-root #template-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
      gap: 14px;
    }
    #bijoy-studio-root ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    #bijoy-studio-root ::-webkit-scrollbar-track {
      background: #1e293b;
    }
    #bijoy-studio-root ::-webkit-scrollbar-thumb {
      background: #475569;
      border-radius: 999px;
    }
  `;

  const BIJOY_HTML = `
    <div class="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-3 sm:px-4 h-[52px] md:h-[56px] flex items-center">
      <div class="w-full max-w-[1750px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#006A4E] to-[#047857] flex items-center justify-center shadow-lg border border-emerald-400/30 shrink-0">
            <div class="w-3.5 h-3.5 rounded-full bg-[#F42A41] shadow-sm"></div>
          </div>
          <div class="min-w-0">
            <h1 class="text-sm sm:text-base font-bold tracking-tight text-white flex items-center gap-2 truncate">
              <span class="truncate">বিজয় দিবস টেমপ্লেট গ্যালারি</span>
              <span class="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shrink-0">১০০টি ডিজাইন</span>
            </h1>
            <p class="text-[10px] text-slate-400 hidden xl:block">যেকোনো টেমপ্লেটে ক্লিক করে নিউজ ফটোকার্ড এডিটরে এডিট ও ডাউনলোড করুন</p>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30 shrink-0">News Photocard Editor</span>
      </div>
    </div>

    <div class="p-4 sm:p-5 space-y-4">
      <div class="rounded-xl bg-gradient-to-r from-emerald-950/90 to-slate-900 border border-emerald-500/30 p-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-xs sm:text-sm font-bold text-emerald-300">ক্যাটাগরি থেকে আপনার পছন্দের বিজয় দিবস টেমপ্লেট বেছে নিন</div>
          <div class="text-[11px] text-slate-300">যেকোনো একটি ডিজাইনে ক্লিক করলেই সরাসরি নিউজ ফটোকার্ড এডিটরে ওপেন হবে।</div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">১০০% ফ্রি ডাউনলোড</span>
      </div>

      <div class="bg-slate-900/95 pt-1 pb-2 border-b border-slate-800/80 space-y-2">
        <div class="flex items-center justify-between">
          <h2 class="text-xs font-bold text-slate-200">১০০টি বিজয় দিবস টেমপ্লেট</h2>
          <span id="template-count-badge" class="text-[11px] font-semibold text-emerald-400">সবগুলো ১০০টি</span>
        </div>

        <div id="category-filter-bar" class="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button onclick="setTemplateCategory('all')" data-cat="all" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap bg-emerald-600 text-white transition">সবগুলো ১০০টি</button>
          <button onclick="setTemplateCategory('general')" data-cat="general" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">ক্লাসিক ২৬টি</button>
          <button onclick="setTemplateCategory('job')" data-cat="job" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">চাকরিজীবী</button>
          <button onclick="setTemplateCategory('designer')" data-cat="designer" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">গ্রাফিক ডিজাইনার</button>
          <button onclick="setTemplateCategory('freelancer')" data-cat="freelancer" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">ফ্রিল্যান্সার</button>
          <button onclick="setTemplateCategory('business')" data-cat="business" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">উদ্যোক্তা</button>
          <button onclick="setTemplateCategory('student')" data-cat="student" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">শিক্ষার্থী ও শিক্ষক</button>
          <button onclick="setTemplateCategory('tech')" data-cat="tech" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">টেক ও আইটি</button>
          <button onclick="setTemplateCategory('health')" data-cat="health" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">চিকিৎসা ও সেবা</button>
          <button onclick="setTemplateCategory('creative')" data-cat="creative" class="cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition">ফটোগ্রাফি ও মিডিয়া</button>
        </div>
      </div>

      <input id="template-search" type="search" placeholder="টেমপ্লেট খুঁজুন…" class="w-full rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-400 p-2.5 text-sm focus:border-emerald-500 focus:outline-none" oninput="filterVisibleTemplates()" />
      <div id="template-grid"></div>
    </div>
  `;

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
      loadExternalScript('https://unpkg.com/lucide@0.468.0')
    ]);
  }

  function initBijoyStudioEngine(navigate) {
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

    let currentCategoryFilter = 'all';

    function setTemplateCategory(category) {
      currentCategoryFilter = category;
      document.querySelectorAll('.cat-filter-btn').forEach(btn => {
        const isMatch = btn.getAttribute('data-cat') === category;
        btn.className = isMatch
          ? 'cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap bg-emerald-600 text-white transition'
          : 'cat-filter-btn px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition';
      });
      buildTemplateGallery();
      filterVisibleTemplates();
    }

    function buildTemplateGallery() {
      const grid = document.getElementById('template-grid');
      const badge = document.getElementById('template-count-badge');
      if (!grid) return;
      grid.innerHTML = '';

      const filtered = TEMPLATES.map((tpl, idx) => ({ tpl, idx }))
        .filter(({ tpl }) => currentCategoryFilter === 'all' || tpl.category === currentCategoryFilter);

      if (badge) {
        badge.textContent = currentCategoryFilter === 'all'
          ? 'সবগুলো ১০০টি'
          : `${filtered.length}টি ডিজাইন`;
      }

      filtered.forEach(({ tpl, idx }) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.onclick = () => selectTemplate(idx);
        card.className = 'group text-left rounded-xl overflow-hidden border-2 transition-all bg-slate-800/70 hover:bg-slate-800 border-slate-700/80 hover:border-emerald-500 cursor-pointer';
        card.innerHTML = `
          <div class="h-24 w-full relative flex flex-col items-center justify-center p-2 text-center overflow-hidden" style="background: ${tpl.thumbGradient};">
            <span class="text-[9px] font-bold px-2 py-0.5 rounded-full bg-black/65 text-white backdrop-blur-sm mb-1">${tpl.categoryLabel}</span>
            <span class="${tpl.headlineFont} text-sm font-bold leading-tight drop-shadow" style="color: ${tpl.headlineColor};">${tpl.headline.split('\n')[0]}</span>
            <span class="text-[9px] font-medium truncate max-w-full mt-0.5 opacity-85" style="color: ${tpl.subtextColor};">${tpl.subtext.split('\n')[0]}</span>
          </div>
          <div class="px-2 py-1.5 flex items-center justify-between bg-slate-900/80">
            <span class="text-[11px] font-bold text-slate-200 truncate">${idx + 1}. ${tpl.name}</span>
          </div>
        `;
        grid.appendChild(card);
      });

      window.lucide?.createIcons();
    }

    function filterVisibleTemplates() {
      const qEl = document.getElementById('template-search');
      const q = (qEl ? qEl.value : '').trim().toLowerCase();
      document.querySelectorAll('#template-grid > button').forEach(btn => {
        const txt = (btn.textContent || '').toLowerCase();
        btn.style.display = (!q || txt.includes(q)) ? '' : 'none';
      });
    }

    function toPhotocardTemplate(tpl) {
      const id = 'custom-bijoy-' + tpl.id;
      const bg1 = tpl.bgColor1 || '#006A4E';
      const bg2 = tpl.bgColor2 || '#047857';
      const headline = [tpl.headline, tpl.subtext]
        .filter(Boolean)
        .map(s => String(s).replace(/\n+/g, ' ').trim())
        .join(' — ');
      return {
        id,
        name: tpl.name || 'বিজয় দিবস টেমপ্লেট',
        category: tpl.categoryLabel || 'বিজয় দিবস',
        styleType: 'full-bleed-gradient',
        canvasWidth: 1200,
        canvasHeight: 1200,
        photoBox: { x: 56, y: 114, width: 1088, height: 640 },
        headlineBox: { centerX: 600, centerY: 932, maxWidth: 1030, maxHeight: 240, baseFontSize: 64, singleLineFontSize: 72 },
        headlineAlign: tpl.textAlign || 'center',
        defaultTextColor: tpl.headlineColor || '#ffffff',
        defaultHighlightColor: tpl.taglineColor || '#fde047',
        kickerText: tpl.tagline || 'মহান বিজয় দিবস',
        footerCtaText: tpl.footer || 'বিজয় দিবসের শুভেচ্ছা',
        hasWebsiteUrl: false,
        palette: {
          bgPrimary: bg1,
          bgSecondary: bg2,
          accent: '#F42A41',
          footerBg: tpl.footerBgColor || bg1,
          footerText: tpl.footerColor || '#ffffff',
          badgeBg: '#0f172a',
          badgeText: '#ffffff',
          borderColor: '#10b981'
        },
        defaultQuote: {
          headline: headline || 'মহান বিজয় দিবসের শুভেচ্ছা',
          highlights: [],
          fontId: 'kalpurush'
        }
      };
    }

    function selectTemplate(index) {
      const tpl = TEMPLATES[index] || TEMPLATES[0];
      const editorTpl = toPhotocardTemplate(tpl);
      window.__MI_DYNAMIC_TEMPLATES__ = window.__MI_DYNAMIC_TEMPLATES__ || {};
      window.__MI_DYNAMIC_TEMPLATES__[editorTpl.id] = editorTpl;
      if (typeof navigate === 'function') {
        navigate('/editor/' + editorTpl.id);
      } else {
        const base = window.location.pathname.startsWith('/Clone') ? '/Clone' : '';
        window.location.href = base + '/editor/' + editorTpl.id;
      }
    }

    Object.assign(window, {
      selectTemplate,
      setTemplateCategory,
      filterVisibleTemplates
    });

    buildTemplateGallery();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  window.mountMiBijoyStudio = async function(container, navigate) {
    if (!container) return;
    if (!document.getElementById('bijoy-studio-css')) {
      const st = document.createElement('style');
      st.id = 'bijoy-studio-css';
      st.textContent = BIJOY_CSS;
      document.head.appendChild(st);
    }
    container.innerHTML = `<div id="bijoy-studio-root">${BIJOY_HTML}</div>`;
    await ensureDependencies();
    initBijoyStudioEngine(navigate);
  };
})();
