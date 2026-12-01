document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons({ attrs: { 'stroke-width': 1.8, 'aria-hidden': 'true' } });
  }

  function drawCanvasArt(canvas) {
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const palette = {
      blog: ['#17101f', '#241735', '#a78bfa'],
      game: ['#13101c', '#302146', '#bb9cff'],
      hermes: ['#101018', '#21152d', '#9d83eb'],
      academy: ['#0d1712', '#17271d', '#69b98c'],
      podcast: ['#0d1712', '#1c3224', '#86cfa5'],
      community: ['#0c1520', '#172a3b', '#67b7ff']
    };
    const [dark, middle, accent] = palette[canvas.dataset.art] || palette.community;

    const background = ctx.createLinearGradient(0, 0, width, height);
    background.addColorStop(0, dark);
    background.addColorStop(1, middle);
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = accent;
    ctx.fillStyle = accent;
    ctx.lineWidth = 3;

    const kind = canvas.dataset.art;
    if (kind === 'podcast') {
      for (let i = 0; i < 12; i++) {
        const barHeight = 24 + ((i * 29) % 86);
        ctx.fillRect(22 + i * ((width - 44) / 12), (height - barHeight) / 2, 5, barHeight);
      }
    } else if (kind === 'academy') {
      ctx.beginPath();
      ctx.moveTo(width * 0.5, height * 0.18);
      ctx.lineTo(width * 0.74, height * 0.37);
      ctx.lineTo(width * 0.62, height * 0.37);
      ctx.lineTo(width * 0.62, height * 0.68);
      ctx.lineTo(width * 0.38, height * 0.68);
      ctx.lineTo(width * 0.38, height * 0.37);
      ctx.lineTo(width * 0.26, height * 0.37);
      ctx.closePath();
      ctx.fill();
    } else if (kind === 'community') {
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.arc(width * (0.18 + i * 0.11), height * (0.5 + Math.sin(i) * 0.12), 18 + i % 3 * 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.48, Math.min(width, height) * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(width * 0.32, height * 0.48);
      ctx.lineTo(width * 0.68, height * 0.48);
      ctx.moveTo(width * 0.5, height * 0.30);
      ctx.lineTo(width * 0.5, height * 0.66);
      ctx.stroke();
    }

    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.15;
    ctx.beginPath();
    ctx.arc(width * 0.82, height * 0.18, 52, 0, Math.PI * 2);
    ctx.fill();
  }

  document.querySelectorAll('canvas.canvas-art').forEach((canvas) => drawCanvasArt(canvas));
  window.addEventListener('resize', () => {
    document.querySelectorAll('canvas.canvas-art').forEach((canvas) => drawCanvasArt(canvas));
  });

  const langBackdrop = document.getElementById('langBackdrop');
  const langButtons = document.querySelectorAll('.lang-btn');
  const openLangBtn = document.getElementById('openLangBtn');
  const translations = {
    en: {
      pageTitle: 'Cyber Community Portal', languageBadge: 'LANGUAGE SELECT', languageTitle: 'Choose Interface Language',
      languagePrompt: 'Select your language.', navLabel: 'Main navigation',
      contactTitle: 'CONTACT US', offlineTitle: 'THE OFFLINE PLATFORM',
      offlineDescription: 'Thank you for being part of our community.',
      onlineTitle: 'THE ONLINE PLATFORM', onlineDescription: 'Enjoy the online experience.',
      directMessage: 'Direct message', discordServer: 'Discord server',
      supportPlatformTitle: 'THE SUPPORT PLATFORM',
      supportPlatformDescription: 'Thank you for showing your love and support.',
      emailMe: 'EMAIL ME', marketShop: 'Market shop', youtubeMembership: 'YouTube Membership',
      visitFromHere: 'VISIT FROM HERE', blogLabel: 'BLOG S4H', gameLabel: 'F4H CLONE',
      hermesLabel: 'HERMES 4H', academyLabel: 'ACADEMY M4H', podcastLabel: 'PODCAST',
      communityLabel: 'COMMUNITY T4H',
      communityDescription: 'A place where you can express yourself freely.',
      footerQuote: "I'm just doing it. I'm not trying to be the best or prove anything; I'm doing it because I enjoy it.",
      backToTop: 'Back to top', blogArtwork: 'Abstract purple blog artwork',
      gameArtwork: 'Abstract purple game artwork', hermesArtwork: 'Abstract purple Hermes artwork',
      academyArtwork: 'Academy artwork', podcastArtwork: 'Podcast artwork',
      communityArtwork: 'Community artwork'
    },
    ja: {
      pageTitle: 'サイバーコミュニティポータル', languageBadge: '言語選択', languageTitle: '表示言語を選択',
      languagePrompt: '使用する言語を選択してください。', navLabel: 'メインナビゲーション',
      contactTitle: 'お問い合わせ', offlineTitle: 'オフラインプラットフォーム',
      offlineDescription: 'コミュニティに参加していただき、ありがとうございます。',
      onlineTitle: 'オンラインプラットフォーム', onlineDescription: 'オンラインでの体験をお楽しみください。',
      directMessage: 'ダイレクトメッセージ', discordServer: 'Discordサーバー',
      supportPlatformTitle: 'サポートプラットフォーム',
      supportPlatformDescription: '応援とサポートをありがとうございます。',
      emailMe: 'メールを送る', marketShop: '公式ショップ', youtubeMembership: 'YouTubeメンバーシップ',
      visitFromHere: 'こちらからアクセス', blogLabel: 'ブログ S4H', gameLabel: 'F4H クローン',
      hermesLabel: 'HERMES 4H', academyLabel: 'アカデミー M4H', podcastLabel: 'ポッドキャスト',
      communityLabel: 'コミュニティ T4H',
      communityDescription: '自由に自分を表現できる場所。',
      footerQuote: 'ただ自分のやりたいことをしています。誰かに勝ったり、何かを証明したりするためではなく、好きだから続けています。',
      backToTop: 'ページの先頭へ', blogArtwork: '紫色を基調としたブログの抽象アート',
      gameArtwork: '紫色を基調としたゲームの抽象アート', hermesArtwork: '紫色を基調としたHermesの抽象アート',
      academyArtwork: 'アカデミーの画像', podcastArtwork: 'ポッドキャストの画像',
      communityArtwork: 'コミュニティの画像'
    },
    ar: {
      pageTitle: 'بوابة مجتمع سايبر', languageBadge: 'اختيار اللغة', languageTitle: 'اختر لغة الواجهة',
      languagePrompt: 'اختر لغتك.', navLabel: 'التنقل الرئيسي',
      contactTitle: 'تواصل معنا', offlineTitle: 'منصة خارج الإنترنت',
      offlineDescription: 'شكراً لكونك جزءاً من مجتمعنا.',
      onlineTitle: 'المنصة عبر الإنترنت', onlineDescription: 'استمتع بالتجربة عبر الإنترنت.',
      directMessage: 'رسالة مباشرة', discordServer: 'خادم ديسكورد',
      supportPlatformTitle: 'منصة الدعم',
      supportPlatformDescription: 'شكراً لمحبتكم ودعمكم.',
      emailMe: 'راسلني', marketShop: 'المتجر', youtubeMembership: 'عضوية يوتيوب',
      visitFromHere: 'تفضل بالزيارة من هنا', blogLabel: 'مدونة S4H', gameLabel: 'نسخة F4H',
      hermesLabel: 'HERMES 4H', academyLabel: 'أكاديمية M4H', podcastLabel: 'بودكاست',
      communityLabel: 'مجتمع T4H',
      communityDescription: 'مكان يمكنك فيه التعبير عن نفسك بحرية.',
      footerQuote: 'أفعل ما أحب. لا أحاول أن أكون الأفضل أو أن أثبت شيئاً؛ أفعله لأنني أستمتع به.',
      backToTop: 'العودة إلى الأعلى', blogArtwork: 'تصميم فني تجريدي للمدونة باللون البنفسجي',
      gameArtwork: 'تصميم فني تجريدي للعبة باللون البنفسجي', hermesArtwork: 'تصميم فني تجريدي لهيرميس باللون البنفسجي',
      academyArtwork: 'صورة الأكاديمية', podcastArtwork: 'صورة البودكاست',
      communityArtwork: 'صورة المجتمع'
    }
  };

  function readSavedLanguage() {
    try {
      const saved = localStorage.getItem('portal_lang');
      return Object.hasOwn(translations, saved) ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function applyLanguage(lang) {
    const chosen = Object.hasOwn(translations, lang) ? lang : 'en';
    const dictionary = translations[chosen];
    const direction = chosen === 'ar' ? 'rtl' : 'ltr';

    document.documentElement.lang = chosen;
    document.documentElement.dir = direction;
    document.body.dir = direction;
    document.title = dictionary.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const key = element.dataset.i18nAria;
      if (dictionary[key]) element.setAttribute('aria-label', dictionary[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
      const key = element.dataset.i18nAlt;
      if (dictionary[key]) element.setAttribute('alt', dictionary[key]);
    });

    try {
      localStorage.setItem('portal_lang', chosen);
    } catch (error) {
      // The selected language still applies for this page view if storage is unavailable.
    }
  }

  const savedLang = readSavedLanguage();
  if (savedLang) {
    applyLanguage(savedLang);
    langBackdrop.classList.remove('is-open');
  } else {
    langBackdrop.classList.add('is-open');
  }

  langButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.dataset.lang);
      langBackdrop.classList.remove('is-open');
    });
  });

  if (openLangBtn) {
    openLangBtn.addEventListener('click', () => langBackdrop.classList.add('is-open'));
  }

  langBackdrop.addEventListener('click', (event) => {
    if (event.target === langBackdrop && readSavedLanguage()) {
      langBackdrop.classList.remove('is-open');
    }
  });
});