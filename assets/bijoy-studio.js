(function() {
  'use strict';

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




  function buildSvgLayers(tpl) {
    const c1 = tpl.bgColor1 || '#ecfdf5';
    const c2 = tpl.bgColor2 || '#a7f3d0';
    const isRadial = ['typo-16', 'shapla-watercolor', 'heart-frame'].includes(tpl.layoutType);
    const isDiag = tpl.layoutType === 'diagonal-spotlight';
    const memorialMain = tpl.isDark ? 'rgba(255,251,235,0.92)' : '#ffffff';
    const memorialShadow = tpl.isDark ? 'rgba(245,158,11,0.5)' : '#cbd5e1';

    let bgDef = isRadial
      ? `<radialGradient id="bgG" cx="50%" cy="52%" r="68%"><stop offset="24%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></radialGradient>`
      : `<linearGradient id="bgG" x1="0%" y1="0%" x2="25%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>`;

    let bgFill = isDiag
      ? `<rect width="1200" height="1200" fill="${c1}"/><polygon points="1200,0 1200,1200 0,1200" fill="${c2}"/>`
      : `<rect width="1200" height="1200" fill="url(#bgG)"/>`;

    let rays = '';
    if (tpl.showBgRays !== false) {
      const rayCol = tpl.isDark ? '#fde68a' : '#006A4E';
      const glowCol = tpl.isDark ? '#fde68a' : '#ffffff';
      rays = `
        <radialGradient id="scG" cx="50%" cy="65%" r="55%"><stop offset="0%" stop-color="${glowCol}" stop-opacity="${tpl.isDark ? 0.2 : 0.6}"/><stop offset="100%" stop-color="${glowCol}" stop-opacity="0"/></radialGradient>
        <circle cx="600" cy="780" r="620" fill="url(#scG)"/>
        <g opacity="${tpl.isDark ? 0.08 : 0.13}" fill="${rayCol}">
          <polygon points="600,740 240,0 420,0"/>
          <polygon points="600,740 780,0 960,0"/>
          <polygon points="600,740 0,420 0,620"/>
          <polygon points="600,740 1200,420 1200,620"/>
        </g>`;
    }

    let decor = '';
    const lt = String(tpl.layoutType || '');
    if (lt === 'neo-emerald-night') {
      decor += `<circle cx="1020" cy="640" r="320" fill="#F42A41" opacity="0.92"/>
        <g transform="translate(390,620) scale(5.4)"><path d="${MAPPATH}" fill="#0c8f68" stroke="rgba(255,255,255,0.75)" stroke-width="0.6" stroke-linejoin="round"/></g>`;
    } else if (lt === 'neo-sun-minimal') {
      decor += `<circle cx="1020" cy="620" r="350" fill="#F42A41"/>
        <text x="20" y="1140" font-family="sans-serif" font-weight="800" font-size="460" fill="rgba(0,106,78,0.08)">১৬</text>
        <g transform="translate(520,630) scale(5.1)"><path d="${MAPPATH}" fill="#006A4E" stroke="#f6f3ec" stroke-width="1.4" stroke-linejoin="round"/></g>`;
    } else if (lt === 'neo-aurora') {
      decor += `<circle cx="1040" cy="140" r="320" fill="#F42A41" opacity="0.32"/>
        <circle cx="120" cy="1080" r="360" fill="#14d4a0" opacity="0.25"/>
        <g transform="translate(390,620) scale(5.4)"><path d="${MAPPATH}" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.8)" stroke-width="0.7" stroke-linejoin="round"/></g>`;
    } else if (lt === 'neo-flag-block') {
      decor += `<circle cx="600" cy="860" r="380" fill="#F42A41"/>
        <g transform="translate(410,635) scale(5.1)"><path d="${MAPPATH}" fill="#006A4E" stroke="#ffffff" stroke-width="1.1" stroke-linejoin="round"/></g>`;
    } else if (lt === 'neo-paper-hatch') {
      decor += `<g transform="translate(390,620) scale(5.4)"><path d="${MAPPATH}" fill="#d1eadf" stroke="#006A4E" stroke-width="1.2" stroke-linejoin="round"/></g>`;
    } else if (lt === 'neo-dawn') {
      decor += `<path d="M80,1140 A520,420 0 0 1 1120,1140 Z" fill="#F42A41" opacity="0.88"/>
        <g transform="translate(390,620) scale(5.4)"><path d="${MAPPATH}" fill="#159971" stroke="rgba(255,255,255,0.6)" stroke-width="0.6" stroke-linejoin="round"/></g>`;
    } else if (lt === 'typo-16') {
      decor += `<path d="M0,0 L330,0 C220,72 110,124 0,210 Z" fill="#006A4E"/><path d="M0,0 L230,0 C150,48 76,88 0,148 Z" fill="#F42A41"/>`;
    } else if (lt === 'ribbon-poetry') {
      decor += `<path d="M-40,1020 C300,960 560,700 1240,620 L1240,730 C600,810 340,1060 -40,1120 Z" fill="#006A4E" opacity="0.85"/>
        <path d="M-40,1090 C340,1030 620,780 1240,700 L1240,770 C650,850 370,1090 -40,1150 Z" fill="#F42A41" opacity="0.88"/>`;
    } else if (lt === 'split-brand-wave') {
      decor += `<path d="M0,740 Q0,660 88,660 L1112,660 Q1200,660 1200,740 L1200,1200 L0,1200 Z" fill="#006A4E"/>`;
    } else if (lt === 'sage-pillar') {
      decor += `<rect x="0" y="0" width="28" height="1200" fill="#006A4E"/><rect x="0" y="400" width="28" height="400" fill="#F42A41"/>`;
    } else if (lt === 'pastel-hills') {
      decor += `<path d="M0,960 Q320,840 640,980 T1200,920 L1200,1200 L0,1200 Z" fill="#10b981" opacity="0.4"/>
        <path d="M0,1020 Q440,900 840,1030 T1200,980 L1200,1200 L0,1200 Z" fill="#059669" opacity="0.58"/>`;
    } else if (lt === 'swiss-corporate') {
      decor += `<rect x="32" y="32" width="1136" height="1136" fill="none" stroke="rgba(0,106,78,0.35)" stroke-width="4"/><rect x="32" y="32" width="96" height="12" fill="#F42A41"/>`;
    }

    if (tpl.showSun) {
      if (lt === 'blush-sun-right') decor += `<circle cx="1020" cy="840" r="280" fill="#F42A41" opacity="0.88"/>`;
      else decor += `<circle cx="600" cy="860" r="230" fill="#F42A41" opacity="0.82"/>`;
    }

    if (tpl.showMap) {
      decor += `<g transform="translate(420,620) scale(4.8)"><path d="${MAPPATH}" fill="rgba(0,106,78,0.18)"/></g>`;
    }

    if (tpl.showFlag) {
      decor += `
        <g transform="translate(40,700) scale(1.8)">
          <rect x="172" y="18" width="6" height="235" rx="3" fill="#3f2e21"/>
          <circle cx="175" cy="15" r="5" fill="#d97706"/>
          <path d="M172,28 C135,16 95,42 52,28 C35,23 22,28 14,33 L14,118 C25,112 40,108 58,114 C98,128 136,102 172,114 Z" fill="#006A4E"/>
          <circle cx="96" cy="71" r="27" fill="#F42A41"/>
        </g>`;
    }

    if (tpl.showMemorial) {
      decor += `
        <g transform="translate(580,680) scale(1.45)" opacity="0.9">
          <polygon points="200,15 10,300 55,300" fill="${memorialShadow}"/>
          <polygon points="200,15 390,300 345,300" fill="${memorialMain}"/>
          <polygon points="200,45 45,300 85,300" fill="${memorialMain}"/>
          <polygon points="200,45 355,300 315,300" fill="${memorialShadow}"/>
          <polygon points="200,78 80,300 115,300" fill="${memorialShadow}"/>
          <polygon points="200,78 320,300 285,300" fill="${memorialMain}"/>
          <polygon points="200,112 112,300 142,300" fill="${memorialMain}"/>
          <polygon points="200,112 288,300 258,300" fill="${memorialShadow}"/>
          <polygon points="200,5 184,300 200,300" fill="${memorialMain}"/>
          <polygon points="200,5 216,300 200,300" fill="${memorialShadow}"/>
        </g>`;
    }

    if (tpl.showSpecialEmblem) {
      decor += `
        <g transform="translate(820,680) scale(1.1)" opacity="0.92">
          <circle cx="170" cy="115" r="85" fill="#F42A41" opacity="0.16"/>
          <polygon points="170,20 125,200 170,200" fill="#cbd5e1"/>
          <polygon points="170,20 215,200 170,200" fill="#ffffff"/>
        </g>`;
    }

    if (tpl.showBirds) {
      const bc = tpl.isDark ? '#fde68a' : '#1e293b';
      decor += `
        <g transform="translate(840,580) scale(1.6)" opacity="0.65" fill="${bc}">
          <path d="M20,50 Q30,38 40,48 Q50,38 60,50 Q50,43 40,52 Q30,43 20,50 Z"/>
          <path d="M75,30 Q83,20 91,28 Q99,20 107,30 Q99,24 91,32 Q83,24 75,30 Z"/>
          <path d="M120,55 Q127,46 134,53 Q141,46 148,55 Q141,50 134,57 Q127,50 120,55 Z"/>
        </g>`;
    }

    if (tpl.showBottomWave) {
      decor += `
        <path d="M0,1110 C300,1030 600,1190 900,1090 C1040,1044 1130,1070 1200,1100 L1200,1200 L0,1200 Z" fill="#006A4E" opacity="0.9"/>
        <path d="M0,1144 C360,1200 720,1070 1200,1136 L1200,1200 L0,1200 Z" fill="#F42A41" opacity="0.88"/>`;
    }

    if (tpl.showFlora) {
      decor += `
        <path d="M0,1200 L0,1150 Q50,1100 90,1160 Q150,1105 210,1165 Q290,1100 360,1162 Q450,1110 530,1166 Q620,1100 700,1162 Q800,1108 890,1166 Q990,1100 1080,1162 Q1150,1114 1200,1154 L1200,1200 Z" fill="#006A4E" opacity="0.88"/>`;
    }

    return { bgDef, bgFill, rays, decor };
  }

  function buildBijoyOverlaySvg(tpl) {
    const { bgDef, bgFill, rays, decor } = buildSvgLayers(tpl);
    const catLabel = escHtml(tpl.categoryLabel || 'বিজয় দিবস');
    const footerText = escHtml(tpl.footer || '');
    const footerBg = tpl.footerBgColor || '#006A4E';
    const footerCol = tpl.footerColor || '#ffffff';
    const footerSvg = footerText ? `
      <g>
        <rect x="64" y="1068" width="1072" height="68" rx="34" fill="${footerBg}"/>
        <text x="600" y="1112" text-anchor="middle" font-family="'Hind Siliguri', sans-serif" font-weight="700" font-size="28" fill="${footerCol}">${footerText}</text>
      </g>` : '';
    const topBadgeSvg = `
      <g>
        <rect x="44" y="40" width="190" height="44" rx="22" fill="rgba(0,0,0,0.55)"/>
        <text x="139" y="69" text-anchor="middle" font-family="'Hind Siliguri', sans-serif" font-weight="700" font-size="22" fill="#ffffff">${catLabel}</text>
        <circle cx="1142" cy="62" r="11" fill="#F42A41" stroke="rgba(255,255,255,0.5)" stroke-width="4"/>
      </g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200" width="1200" height="1200">
      <defs>${bgDef}</defs>
      ${bgFill}
      ${rays}
      ${decor}
      ${topBadgeSvg}
      ${footerSvg}
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const OVERLAY_CACHE = {};
  function getOverlayUrl(tpl) {
    if (!OVERLAY_CACHE[tpl.id]) {
      OVERLAY_CACHE[tpl.id] = buildBijoyOverlaySvg(tpl);
    }
    return OVERLAY_CACHE[tpl.id];
  }

  const TRANSPARENT_PX = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  function toPhotocardTemplate(tpl) {
    const id = 'custom-bijoy-' + tpl.id;
    const bg1 = tpl.bgColor1 || '#006A4E';
    const bg2 = tpl.bgColor2 || '#047857';
    const headline = String(tpl.headline || 'মহান বিজয় দিবস').replace(/\n+/g, ' ').trim();
    return {
      id,
      name: tpl.name || 'বিজয় দিবস টেমপ্লেট',
      category: tpl.categoryLabel || 'বিজয় দিবস',
      styleType: 'psd-overlay',
      canvasWidth: 1200,
      canvasHeight: 1200,
      overlayUrl: getOverlayUrl(tpl),
      defaultPhotoSrc: TRANSPARENT_PX,
      photoBox: { x: 440, y: 680, width: 320, height: 320 },
      photoClipPadding: 0,
      headlineBox: { centerX: 600, centerY: 440, maxWidth: 960, maxHeight: 340, baseFontSize: 78, singleLineFontSize: 88 },
      headlineAlign: tpl.textAlign || 'center',
      defaultTextColor: tpl.headlineColor || (tpl.isDark ? '#ffffff' : '#0f172a'),
      defaultHighlightColor: tpl.taglineColor || (tpl.isDark ? '#fde047' : '#006A4E'),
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
        headline: headline || 'মহান বিজয় দিবস',
        highlights: [],
        fontId: 'kalpurush',
        settings: {}
      }
    };
  }

  // Register all Bijoy templates immediately on script load so direct URLs (/editor/custom-bijoy-...) always work
  window.__MI_DYNAMIC_TEMPLATES__ = window.__MI_DYNAMIC_TEMPLATES__ || {};
  TEMPLATES.forEach(tpl => {
    const mapped = toPhotocardTemplate(tpl);
    window.__MI_DYNAMIC_TEMPLATES__[mapped.id] = mapped;
  });

  const CATEGORIES = [
    { id: 'all', label: 'সব' },
    { id: 'general', label: 'ক্লাসিক' },
    { id: 'job', label: 'চাকরিজীবী' },
    { id: 'designer', label: 'গ্রাফিক ডিজাইনার' },
    { id: 'freelancer', label: 'ফ্রিল্যান্সার' },
    { id: 'business', label: 'উদ্যোক্তা' },
    { id: 'student', label: 'শিক্ষার্থী ও শিক্ষক' },
    { id: 'tech', label: 'টেক ও আইটি' },
    { id: 'health', label: 'চিকিৎসা ও সেবা' },
    { id: 'creative', label: 'ফটোগ্রাফি ও মিডিয়া' }
  ];

  function escHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function toBnNum(n) {
    return String(n).replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  }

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
              }
            }
          }
        }
      };
    }
    return loadExternalScript('https://unpkg.com/lucide@0.468.0');
  }

  function renderBijoyCardPreview(tpl, isLarge) {
    const { bgDef, bgFill, rays, decor } = buildSvgLayers(tpl);
    const cardSvg = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">${bgDef ? '<defs>' + bgDef + '</defs>' : ''}${bgFill}${rays}${decor}</svg>`
    );
    const tagline = escHtml(tpl.tagline || '১৬ ডিসেম্বর');
    const headline = escHtml(tpl.headline || '').replace(/\n/g, '<br/>');
    const subtext = escHtml(tpl.subtext || '').replace(/\n/g, '<br/>');
    const footer = escHtml(tpl.footer || 'মহান বিজয় দিবস');
    return `
      <div class="aspect-square w-full relative flex flex-col justify-between overflow-hidden select-none ${isLarge ? 'p-6 rounded-xl' : 'p-4'}">
        <img src="${cardSvg}" alt="" class="absolute inset-0 w-full h-full object-cover pointer-events-none" />
        <div class="relative z-10 flex items-center justify-between gap-2">
          <span class="inline-block rounded-full bg-black/55 px-2.5 py-0.5 ${isLarge ? 'text-xs' : 'text-[10px]'} font-semibold text-white backdrop-blur-sm truncate">${escHtml(tpl.categoryLabel || 'বিজয় দিবস')}</span>
          <span class="h-2.5 w-2.5 rounded-full bg-[#F42A41] ring-2 ring-white/40 shrink-0"></span>
        </div>
        <div class="relative z-10 my-auto py-2 text-center space-y-1.5">
          <div class="${isLarge ? 'text-sm' : 'text-[11px]'} font-semibold tracking-wide opacity-95" style="color: ${tpl.taglineColor || '#fde047'};">${tagline}</div>
          <div class="${tpl.headlineFont || 'font-siliguri'} ${isLarge ? 'text-3xl' : 'text-lg sm:text-xl'} font-extrabold leading-tight drop-shadow-sm" style="color: ${tpl.headlineColor || '#ffffff'};">${headline}</div>
          <div class="${isLarge ? 'text-sm' : 'text-[11px]'} font-medium leading-snug opacity-90 line-clamp-2" style="color: ${tpl.subtextColor || '#e2e8f0'};">${subtext}</div>
        </div>
        <div class="relative z-10 rounded-lg px-2.5 py-1 text-center ${isLarge ? 'text-xs' : 'text-[10px]'} font-bold truncate shadow-sm" style="background: ${tpl.footerBgColor || '#006A4E'}; color: ${tpl.footerColor || '#ffffff'};">
          ${footer}
        </div>
      </div>
    `;
  }

  function initBijoyGallery(container, navigate) {
    let currentCategory = 'all';
    let searchQuery = '';
    let sortMode = 'popular';
    let previewIndex = null;

    const categoryCounts = { all: TEMPLATES.length };
    TEMPLATES.forEach(t => {
      categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1;
    });

    function openInEditor(index) {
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

    function goHome() {
      if (typeof navigate === 'function') {
        navigate('/');
      } else {
        const base = window.location.pathname.startsWith('/Clone') ? '/Clone' : '';
        window.location.href = base + '/';
      }
    }

    function getFilteredTemplates() {
      const q = searchQuery.trim().toLowerCase();
      const list = TEMPLATES
        .map((tpl, idx) => ({ tpl, idx }))
        .filter(({ tpl }) => {
          const catMatch = currentCategory === 'all' || tpl.category === currentCategory;
          if (!catMatch) return false;
          if (!q) return true;
          return (
            (tpl.name || '').toLowerCase().includes(q) ||
            (tpl.categoryLabel || '').toLowerCase().includes(q) ||
            (tpl.headline || '').toLowerCase().includes(q) ||
            (tpl.tagline || '').toLowerCase().includes(q) ||
            (tpl.subtext || '').toLowerCase().includes(q)
          );
        });
      if (sortMode === 'name') {
        list.sort((a, b) => (a.tpl.name || '').localeCompare(b.tpl.name || '', 'bn'));
      }
      return list;
    }

    function renderGrid() {
      const grid = container.querySelector('#bijoy-template-grid');
      const emptyEl = container.querySelector('#bijoy-empty-state');
      if (!grid) return;
      const items = getFilteredTemplates();
      grid.innerHTML = '';

      if (items.length === 0) {
        if (emptyEl) emptyEl.classList.remove('hidden');
        return;
      }
      if (emptyEl) emptyEl.classList.add('hidden');

      items.forEach(({ tpl, idx }) => {
        const card = document.createElement('div');
        card.className = 'group relative flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-all duration-150 hover:border-[#4F46E5]/60 hover:shadow-md dark:border-[#1F2937] dark:bg-[#111827]';
        card.innerHTML = `
          <div class="relative overflow-hidden cursor-pointer" data-open-editor="${idx}">
            ${renderBijoyCardPreview(tpl, false)}
            <div class="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-slate-950/50 opacity-0 backdrop-blur-[1.5px] transition-opacity duration-150 group-hover:opacity-100">
              <button type="button" data-edit-btn="${idx}" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-[13.5px] font-semibold text-[#0F172A] shadow-md transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]">
                <span>এডিট করুন</span>
              </button>
              <button type="button" data-preview-btn="${idx}" class="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-medium text-white/90 hover:text-white">
                <span>প্রিভিউ</span>
              </button>
            </div>
          </div>
          <div class="flex items-center justify-between gap-2 px-3 py-2.5 border-t border-[#E5E7EB] dark:border-[#1F2937]">
            <div class="min-w-0">
              <div class="truncate text-[13.5px] font-semibold text-[#0F172A] dark:text-slate-100">${escHtml(tpl.name)}</div>
              <div class="truncate text-[11.5px] text-[#64748B] dark:text-slate-400">${escHtml(tpl.categoryLabel || 'বিজয় দিবস')}</div>
            </div>
            <button type="button" data-edit-btn="${idx}" class="shrink-0 cursor-pointer rounded-md bg-[#EEF2FF] px-2.5 py-1 text-[12px] font-semibold text-[#4F46E5] hover:bg-[#E0E7FF] dark:bg-[#4F46E5]/20 dark:text-[#818CF8]">
              এডিট
            </button>
          </div>
        `;
        card.querySelectorAll('[data-edit-btn]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openInEditor(idx);
          });
        });
        card.querySelectorAll('[data-preview-btn]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openPreviewModal(idx);
          });
        });
        card.querySelector('[data-open-editor]')?.addEventListener('click', () => openInEditor(idx));
        grid.appendChild(card);
      });
    }

    function renderCategoryTabs() {
      const bar = container.querySelector('#bijoy-category-bar');
      if (!bar) return;
      bar.innerHTML = '';
      CATEGORIES.forEach(cat => {
        const count = categoryCounts[cat.id] || 0;
        if (cat.id !== 'all' && count === 0) return;
        const active = currentCategory === cat.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(active));
        btn.className = `inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
          active
            ? 'bg-[#0F172A] text-white dark:bg-[#4F46E5]'
            : 'border border-[#E5E7EB] bg-white text-[#0F172A] hover:bg-slate-50 dark:border-[#1F2937] dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-gray-800'
        }`;
        btn.innerHTML = `<span>${cat.label}</span><span class="text-[11px] tabular-nums ${active ? 'text-white/75' : 'text-[#64748B] dark:text-slate-400'}">${toBnNum(count)}</span>`;
        btn.addEventListener('click', () => {
          currentCategory = cat.id;
          renderCategoryTabs();
          renderGrid();
        });
        bar.appendChild(btn);
      });
    }

    function openPreviewModal(index) {
      previewIndex = index;
      const tpl = TEMPLATES[index];
      const modal = container.querySelector('#bijoy-preview-modal');
      const body = container.querySelector('#bijoy-preview-body');
      const title = container.querySelector('#bijoy-preview-title');
      if (!modal || !body || !tpl) return;
      if (title) title.textContent = tpl.name || 'টেমপ্লেট প্রিভিউ';
      body.innerHTML = renderBijoyCardPreview(tpl, true);
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closePreviewModal() {
      previewIndex = null;
      const modal = container.querySelector('#bijoy-preview-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    container.innerHTML = `
      <div class="mx-auto w-full max-w-[1280px] px-2 py-3 sm:px-4 sm:py-4">
        <nav aria-label="ব্রেডক্রাম্ব" class="mb-3 flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] dark:text-slate-400">
          <button type="button" id="bijoy-home-link" class="cursor-pointer hover:text-[#0F172A] dark:hover:text-slate-200">হোম</button>
          <span>/</span>
          <span class="text-[#0F172A] dark:text-slate-200">বিজয় স্টুডিও টেমপ্লেট</span>
        </nav>

        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 class="text-[28px] font-bold tracking-tight text-[#0F172A] sm:text-[32px] dark:text-white">বিজয় স্টুডিও টেমপ্লেট</h1>
            <p class="mt-1 text-[14px] text-[#64748B] dark:text-slate-400">${toBnNum(TEMPLATES.length)}টি ডিজাইন থেকে বেছে নিন, তারপর “এডিট করুন” চাপুন</p>
          </div>
          <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div class="relative min-w-0 sm:w-[270px]">
              <input id="bijoy-search-input" type="text" placeholder="টেমপ্লেট খুঁজুন..." aria-label="টেমপ্লেট খুঁজুন"
                class="h-10 w-full rounded-lg border border-[#E5E7EB] bg-white pl-3.5 pr-8 text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-[#1F2937] dark:bg-[#111827] dark:text-slate-100" />
              <button type="button" id="bijoy-search-clear" aria-label="খোঁজা মুছুন" class="hidden absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-[#64748B] hover:text-[#0F172A]">✕</button>
            </div>
            <select id="bijoy-sort-select" aria-label="সাজানোর ধরন"
              class="h-10 cursor-pointer rounded-lg border border-[#E5E7EB] bg-white px-3 text-[13.5px] font-medium text-[#0F172A] focus:border-[#4F46E5] focus:outline-none dark:border-[#1F2937] dark:bg-[#111827] dark:text-slate-100">
              <option value="popular">জনপ্রিয়</option>
              <option value="name">নাম অনুযায়ী</option>
            </select>
          </div>
        </div>

        <div id="bijoy-category-bar" role="tablist" aria-label="টেমপ্লেট ক্যাটাগরি" class="mt-5 flex items-center gap-2 overflow-x-auto pb-2"></div>

        <section id="bijoy-template-grid" class="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"></section>

        <div id="bijoy-empty-state" class="hidden mt-10 rounded-xl border border-[#E5E7EB] bg-white p-8 text-center text-sm text-[#64748B] dark:border-[#1F2937] dark:bg-[#111827] dark:text-slate-400">
          কোনো টেমপ্লেট পাওয়া যায়নি। অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন।
        </div>
      </div>

      <div id="bijoy-preview-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
        <div class="w-full max-w-md overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xl dark:border-[#1F2937] dark:bg-[#111827]">
          <div class="mb-3 flex items-center justify-between">
            <h3 id="bijoy-preview-title" class="text-base font-bold text-[#0F172A] dark:text-white">টেমপ্লেট প্রিভিউ</h3>
            <button type="button" id="bijoy-preview-close" class="cursor-pointer rounded-lg px-2 py-1 text-sm text-[#64748B] hover:bg-slate-100 dark:hover:bg-slate-800">✕</button>
          </div>
          <div id="bijoy-preview-body"></div>
          <div class="mt-4 flex justify-end gap-2">
            <button type="button" id="bijoy-preview-cancel" class="cursor-pointer rounded-lg border border-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#0F172A] dark:border-[#1F2937] dark:text-slate-200">বন্ধ করুন</button>
            <button type="button" id="bijoy-preview-edit" class="cursor-pointer rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4338CA]">এডিট করুন</button>
          </div>
        </div>
      </div>
    `;

    const searchInput = container.querySelector('#bijoy-search-input');
    const searchClear = container.querySelector('#bijoy-search-clear');
    const sortSelect = container.querySelector('#bijoy-sort-select');

    container.querySelector('#bijoy-home-link')?.addEventListener('click', goHome);
    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      if (searchClear) searchClear.classList.toggle('hidden', !searchQuery);
      renderGrid();
    });
    searchClear?.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      searchClear.classList.add('hidden');
      renderGrid();
    });
    sortSelect?.addEventListener('change', (e) => {
      sortMode = e.target.value || 'popular';
      renderGrid();
    });

    container.querySelector('#bijoy-preview-close')?.addEventListener('click', closePreviewModal);
    container.querySelector('#bijoy-preview-cancel')?.addEventListener('click', closePreviewModal);
    container.querySelector('#bijoy-preview-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'bijoy-preview-modal') closePreviewModal();
    });
    container.querySelector('#bijoy-preview-edit')?.addEventListener('click', () => {
      if (previewIndex !== null) openInEditor(previewIndex);
    });

    renderCategoryTabs();
    renderGrid();
  }

  window.mountMiBijoyStudio = async function(container, navigate) {
    if (!container) return;
    await ensureDependencies();
    initBijoyGallery(container, navigate);
  };
})();
