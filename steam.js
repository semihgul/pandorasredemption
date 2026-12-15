(() => {
  /* ========================================================================
     1. Steam Media Carousel (Videos + Screenshots Filmstrip)
     ======================================================================== */
  const slides = Array.from(document.querySelectorAll('.stage-slide'));
  const thumbs = Array.from(document.querySelectorAll('.strip-thumb'));
  const stripTrack = document.getElementById('stripTrack');
  const progressThumb = document.getElementById('stripProgressThumb');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');

  let activeIndex = 0;

  function pauseAllVideos() {
    document.querySelectorAll('.stage-slide video').forEach((v) => {
      if (!v.paused) v.pause();
    });
  }

  function updateProgress(index) {
    if (!progressThumb || slides.length <= 1) return;
    const maxTravel = 80; // percentage travel for a 20%-wide thumb
    const pct = (index / (slides.length - 1)) * maxTravel;
    progressThumb.style.left = `${pct}%`;
  }

  function selectSlide(index, autoPlayVideo = false) {
    if (!slides.length) return;
    const nextIdx = (index + slides.length) % slides.length;
    pauseAllVideos();

    slides.forEach((s, i) => s.classList.toggle('active', i === nextIdx));
    thumbs.forEach((t, i) => {
      const isCurrent = i === nextIdx;
      t.classList.toggle('active', isCurrent);
      t.setAttribute('aria-selected', String(isCurrent));
    });

    activeIndex = nextIdx;
    updateProgress(activeIndex);

    const activeThumb = thumbs[activeIndex];
    if (activeThumb && stripTrack) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }

    if (autoPlayVideo) {
      const video = slides[activeIndex]?.querySelector('video');
      const overlay = slides[activeIndex]?.querySelector('.stage-play-overlay');
      if (video) {
        overlay?.classList.add('hidden');
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    }
  }

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      selectSlide(Number(thumb.dataset.slide), false);
    });
  });

  prevBtn?.addEventListener('click', () => selectSlide(activeIndex - 1, false));
  nextBtn?.addEventListener('click', () => selectSlide(activeIndex + 1, false));

  document.querySelectorAll('.stage-play-overlay').forEach((overlay) => {
    overlay.addEventListener('click', () => {
      const video = document.getElementById(overlay.dataset.playVideo);
      if (!video) return;
      overlay.classList.add('hidden');
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    });
  });

  document.querySelectorAll('.stage-slide video').forEach((video) => {
    const overlay = video.parentElement?.querySelector('.stage-play-overlay');
    video.addEventListener('play', () => overlay?.classList.add('hidden'));
    video.addEventListener('ended', () => overlay?.classList.remove('hidden'));
  });

  function jumpToGameplay() {
    document.getElementById('media')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    selectSlide(1, true);
  }

  document.getElementById('jumpGameplayBtn')?.addEventListener('click', jumpToGameplay);
  document.getElementById('eventGameplayCard')?.addEventListener('click', jumpToGameplay);

  updateProgress(0);

  /* ========================================================================
     2. Interactive Wishlist & Follow State
     ======================================================================== */
  const wishlistBtn = document.getElementById('wishlistBtn');
  const wishlistIcon = document.getElementById('wishlistIcon');
  const wishlistText = document.getElementById('wishlistText');
  const followBtn = document.getElementById('followBtn');
  const followText = document.getElementById('followText');
  const queueToast = document.getElementById('queueToast');

  let isWishlisted = false;
  let isFollowed = false;
  let currentLang = 'en';

  try {
    isWishlisted = localStorage.getItem('pr_steam_wishlist') === '1';
    isFollowed = localStorage.getItem('pr_steam_follow') === '1';
  } catch (_) {}

  function renderQueueButtons() {
    if (wishlistBtn && wishlistIcon && wishlistText) {
      wishlistBtn.classList.toggle('active', isWishlisted);
      wishlistIcon.textContent = isWishlisted ? '✓' : '+';
      wishlistText.textContent = isWishlisted
        ? (currentLang === 'tr' ? 'İstek Listende' : 'On your wishlist')
        : (currentLang === 'tr' ? 'İstek Listesine Ekle' : 'Add to your wishlist');
    }
    if (followBtn && followText) {
      followBtn.classList.toggle('active', isFollowed);
      followText.textContent = isFollowed
        ? (currentLang === 'tr' ? '✓ Takip Ediliyor' : '✓ Following')
        : (currentLang === 'tr' ? 'Takip Et' : 'Follow');
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!queueToast) return;
    queueToast.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      queueToast.textContent = '';
    }, 2800);
  }

  wishlistBtn?.addEventListener('click', () => {
    isWishlisted = !isWishlisted;
    try { localStorage.setItem('pr_steam_wishlist', isWishlisted ? '1' : '0'); } catch (_) {}
    renderQueueButtons();
    showToast(isWishlisted
      ? (currentLang === 'tr' ? 'Pandora\'s Redemption istek listene eklendi!' : 'Added Pandora\'s Redemption to your wishlist!')
      : (currentLang === 'tr' ? 'İstek listesinden çıkarıldı.' : 'Removed from wishlist.'));
  });

  followBtn?.addEventListener('click', () => {
    isFollowed = !isFollowed;
    try { localStorage.setItem('pr_steam_follow', isFollowed ? '1' : '0'); } catch (_) {}
    renderQueueButtons();
    showToast(isFollowed
      ? (currentLang === 'tr' ? 'Geliştirme güncellemeleri takip ediliyor.' : 'Now following Pandora\'s Redemption updates.')
      : (currentLang === 'tr' ? 'Takip bırakıldı.' : 'Unfollowed.'));
  });

  /* ========================================================================
     3. About Section Tabs (Weapons / Traumas / 3D Assets)
     ======================================================================== */
  const stabBtns = document.querySelectorAll('.steam-tab');
  const stabPanels = document.querySelectorAll('.steam-tab-panel');

  stabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.stab;
      stabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      stabPanels.forEach((p) => {
        p.classList.toggle('active', p.id === `stab-${target}`);
      });
    });
  });

  /* ========================================================================
     4. Steam Dark Lightbox
     ======================================================================== */
  const lightbox = document.getElementById('steamLightbox');
  const slbImg = document.getElementById('slbImg');
  const slbCaption = document.getElementById('slbCaption');
  const slbCounter = document.getElementById('slbCounter');
  const slbClose = document.getElementById('slbClose');
  const slbPrev = document.getElementById('slbPrev');
  const slbNext = document.getElementById('slbNext');

  const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  let lbIndex = 0;

  function openLightbox(idx) {
    if (!triggers.length || !lightbox || !slbImg) return;
    lbIndex = (idx + triggers.length) % triggers.length;
    const item = triggers[lbIndex];
    slbImg.src = item.dataset.lightbox;
    slbImg.alt = item.dataset.caption || '';
    if (slbCaption) slbCaption.textContent = item.dataset.caption || '';
    if (slbCounter) slbCounter.textContent = `${lbIndex + 1} / ${triggers.length}`;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach((el, idx) => {
    el.addEventListener('click', () => openLightbox(idx));
  });

  slbClose?.addEventListener('click', closeLightbox);
  slbPrev?.addEventListener('click', () => openLightbox(lbIndex - 1));
  slbNext?.addEventListener('click', () => openLightbox(lbIndex + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox?.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
    }
  });

  /* ========================================================================
     5. Bilingual EN / TR Switcher (synced with gdd.html via pr_gdd_lang)
     ======================================================================== */
  const trDict = {
    'global.store': 'MAĞAZA',
    'global.about': 'HAKKINDA',
    'global.capsules': 'KAPSÜLLER',
    'global.gddArchive': 'GDD ARŞİVİ',
    'global.portfolio': 'PORTFOLYO',
    'global.pdfBtn': '<span aria-hidden="true">⬇</span> GDD İndir (PDF)',

    'subnav.media': 'Medya & Oynanış',
    'subnav.events': 'Devlog & Duyurular',
    'subnav.about': 'Oyun Hakkında',
    'subnav.arsenal': 'Silahlar & Bosslar',
    'subnav.capsules': 'Steam Kapsülleri',
    'subnav.sysreq': 'Sistem Gereksinimleri',

    'crumb.all': 'Tüm Oyunlar',
    'crumb.action': 'Aksiyon Roguelite',
    'crumb.indie': 'Bullet Heaven',
    'hero.gddHubBtn': 'Editoryal GDD Arşivi',

    'media.playTeaser': 'Resmi Oynanış Fragmanı · 0:45',
    'media.playGameplay': 'Canlı Savaş Oynanış Kaydı · 1:01',
    'media.zoom': 'Büyütmek için tıkla',
    'thumb.teaser': 'FRAGMAN',
    'thumb.gameplay': 'OYNANIŞ',

    'hero.shortDesc': 'İçindeki kötülüklerle yüzleş. Mneme Terapisi adı verilen deneysel tedaviyle Pandora, gerçek hayat travmalarının mitolojik forma büründüğü Elpis Dünyası\'na adım atıyor — Unreal Engine ile geliştirilen 3D Yunan mitolojisi bullet-heaven roguelite.',
    'meta.statusLabel': 'YAPI DURUMU:',
    'meta.statusVal': 'Oynanabilir Prototip v0.2.1',
    'meta.releaseLabel': 'ÇIKIŞ TARİHİ:',
    'meta.releaseVal': '2026 · Pek Yakında',
    'meta.devLabel': 'GELİŞTİRİCİ:',
    'meta.pubLabel': 'YAYINCI:',
    'meta.pubVal': 'Semih Gül (Bireysel Bitirme Projesi)',
    'meta.tagsCaption': 'Bu ürün için popüler kullanıcı tanımlı etiketler:',
    'tag.1': 'Bullet Heaven',
    'tag.2': 'Aksiyon Roguelite',
    'tag.3': 'Yunan Mitolojisi',
    'tag.4': 'Psikolojik',
    'tag.5': '3D Aksiyon',

    'queue.wishlist': 'İstek Listesine Ekle',
    'queue.follow': 'Takip Et',
    'queue.gdd': 'Editoryal GDD Arşivini Aç ↗',
    'queue.pdf': 'Tam GDD (PDF) ↗',

    'coming.title': 'Pek Yakında · Pandora\'s Redemption',
    'coming.planned': 'Planlanan Çıkış Tarihi:',
    'coming.dateVal': '2026 (PC · Steam)',
    'coming.sub': 'Oyunu yakından incelemek ister misin? 1 dakikalık canlı Unreal Engine savaş kaydını izle veya eksiksiz Oyun Tasarım Dokümanı (GDD) arşivine göz at.',
    'coming.watchGameplay': '▶ Canlı Oynanışı İzle (1:01)',
    'coming.openGdd': 'Tam GDD Arşivini İncele',
    'coming.downloadPdf': 'PDF İndir',

    'events.heading': 'SON ETKİNLİKLER VE DUYURULAR',
    'events.viewAll': 'Devlog\'u GDD\'de Gör →',
    'events.e1Badge': 'DEVLOG · V0.2.1',
    'events.e1Title': 'Unreal Engine PCG ile Prosedürel Çevre Tasarımı',
    'events.e1Desc': 'Özel PCG_Bridge spline grafikleriyle üretilen modüler Yunan sütunlu galerileri, yükseltilmiş yürüyüş yolları ve arena sınırları.',
    'events.e2Badge': '▶ CANLI OYNANIŞ',
    'events.e2Title': 'Canlı Savaş Döngüsü & El Çizimi Mürekkep Power-Up Arayüzü',
    'events.e2Desc': 'Düşman dalgalarından kaçınmayı, kızıl alan yeteneklerini, ruh taşlarını ve Thakiyta / Katara / Moira güçlendirme ekranını izleyin.',

    'about.heading': 'BU OYUN HAKKINDA',
    'about.quote': '“Kutuda bir şey daha vardı. Hepsinden daha tehlikeli olanı. Umut.”',
    'about.p1': '<strong>Pandora\'s Redemption</strong>, Yunan mitolojisindeki Pandora\'nın Kutusu efsanesinden esinlenen, <strong>Unreal Engine (C++ & Blueprints + PCG)</strong> ile tek kişi tarafından geliştirilen 3D üçüncü şahıs psikolojik fantastik <strong>bullet-heaven roguelite</strong> oyunudur.',
    'about.p2': 'Pandora, modern dünyanın yarattığı çözümlenmemiş travmaları taşıyan genç bir kadındır. Geleneksel terapiler sonuç vermeyince psikolog <strong>Epimetheus</strong> onu <strong>Mneme Terapisi</strong> adlı deneysel bir sürece alır — ve Pandora, kutudaki on kötülüğün fiziksel forma büründüğü bilinçaltı diyarı <strong>Elpis Dünyası</strong>\'na geçer.',
    'about.featuresHeading': 'ÖNE ÇIKAN ÖZELLİKLER',
    'about.f1': '<strong>Katartik Bullet-Heaven Savaşı:</strong> 3–4 arena, 3–4 mini-boss ve 1 ana boss içeren 15–25 dakikalık terapi seansları; otomatik ateşli aksiyon, dash ve aktif yeteneklerle (<code>Q</code> / <code>E</code>) birleşir.',
    'about.f2': '<strong>Mitolojiye Dönüşen Travmalar:</strong> Her düşman ailesi ve canlanan mermer boss gerçek bir psikolojik mücadeleyi temsil eder — Kayıp & Yas (<em>Thanatos</em>) ile Kimlik Krizi (<em>Eris</em>) gibi.',
    'about.f3': '<strong>Olimpos Silahları & Evrimler:</strong> 6 mitolojik silahı (Thyrsus, Kentauros Yayı, Xiphos, Hekate\'nin Meşalesi, Zeus\'un Yıldırımı, Khrysomallos Asası) Evrim Taşlarıyla efsanevi formlarına dönüştür.',
    'about.f4': '<strong>Elementel Ruh Taşları (Psykhe) & Meta İlerleme:</strong> Düşmanlardan düşen ruhlarla koşu sırasında Ruh Sunaklarını aç, <strong>Psyche Essence (Ψ)</strong> ile kalıcı yükseltmeler kazan.',
    'about.f5': '<strong>El Çizimi Yunan Mürekkebi & PCG Arenalar:</strong> Unreal Engine PCG ile üretilen stilize 3D arenalar, İyonik yazı tipleri, taş oyma ikonlar ve uyarlanabilir trajik müzikler.',

    'stab.weapons': 'Silahlar & Evrimler (6)',
    'stab.traumas': 'Travmalar & Bosslar (7)',
    'stab.assets': '3D Modeller & Objeler (4)',
    'tbl.weapon': 'Silah',
    'tbl.element': 'Element',
    'tbl.evo': 'Evrim',
    'tbl.trauma': 'Gerçek Hayat Travması',
    'tbl.elpis': 'Elpis Yansıması',
    'tbl.boss': 'Boss Formu',
    'tr.1': 'Kayıp ve Yas',
    'tr.2': 'Maddi Zorluklar',
    'tr.3': 'Kronik Hastalık',
    'tr.4': 'İçsel Boşluk',
    'tr.5': 'Ego ve Yalnızlık',
    'tr.6': 'Kıskançlık ve Yetersizlik',
    'tr.7': 'Kimlik Krizi',
    'asset.a1': 'Ana Karakter',
    'asset.a2': 'Buz Düşmanı',
    'asset.a3': 'Nekrotik Düşman',
    'asset.a4Title': 'Psyche Taşı',
    'asset.a4': 'Rün Objesi',
    'about.gddPrompt': 'Tüm teknik detayları (pasif yadigarlar, ruh taşı matematiği, kontroller, PCG grafikleri ve tam PDF) görmek ister misin?',
    'about.gddLink': 'Editoryal GDD Arşivini Aç →',

    'caps.heading': 'STEAM MAĞAZA KAPSÜL GÖRSELLERİ',
    'caps.meta': 'İNCELEMEK İÇİN KAPSÜLLERE TIKLAYIN',

    'sysreq.heading': 'SİSTEM GEREKSİNİMLERİ',
    'sysreq.target': 'HEDEF PC ÖZELLİKLERİ · WINDOWS',
    'sysreq.min': 'MİNİMUM:',
    'sysreq.rec': 'ÖNERİLEN:',
    'sysreq.os': 'İşletim Sistemi:',
    'sysreq.cpu': 'İşlemci:',
    'sysreq.ram': 'Bellek:',
    'sysreq.gpu': 'Ekran Kartı:',
    'sysreq.storage': 'Depolama:',

    'side.relTitle': 'Bu oyun sana göre mi?',
    'side.r1': '<strong>Vampire Survivors</strong>, <strong>Hades</strong> ve <strong>Megabonk</strong> tarzında',
    'side.r2': 'Tek kişi tarafından <strong>Unreal Engine</strong> (C++ & Blueprints + PCG) ile geliştirildi',
    'side.r3': '15–25 dk roguelite oturumları · 3–4 prosedürel arena',
    'side.r4': 'Dijital Oyun Tasarımı Bitirme Projesi (2026)',
    'side.f1': 'Tek Oyunculu',
    'side.f2': 'Oto-Saldırı + Aktif Yetenekler (Q/E)',
    'side.f3': 'Prosedürel Yunan Arenaları (PCG)',
    'side.f4': 'El Çizimi Yunan Mürekkebi Arayüz',
    'side.f5': 'Erişilebilirlik: Sarsıntı & Flaş Ayarı',
    'side.langTitle': 'Diller:',
    'side.langInt': 'Arayüz',
    'side.langAudio': 'Ses',
    'side.langSub': 'Altyazı',
    'side.turkish': 'Türkçe',
    'side.libTitle': 'Steam Kütüphane Dikey Kapak',
    'side.dTitle': 'BAŞLIK:',
    'side.dGenre': 'TÜR:',
    'side.dGenreVal': 'Aksiyon, Bağımsız, Roguelite',
    'side.dDev': 'GELİŞTİRİCİ:',
    'side.dEngine': 'MOTOR:',
    'side.dRelease': 'ÇIKIŞ TARİHİ:',
    'side.linkGdd': 'Editoryal GDD Arşivini Aç →',
    'side.linkPdf': 'Tam GDD İndir (PDF) ↗',
    'side.linkGit': 'GitHub Deposunu Görüntüle ↗',
    'side.linkPort': 'Geliştirici Portfolyosuna Git ↗',

    'footer.disclaimer': 'Semih Gül\'ün bireysel Dijital Oyun Tasarımı bitirme projesi için hazırlanan Steam Mağaza vitrini. Tüm 3D modeller, kapsüller, oynanış kayıtları ve Unreal Engine prototipleri Semih Gül\'e aittir.',
    'footer.gdd': 'Editoryal GDD Arşivi',
    'footer.pdf': 'Tam GDD (PDF)'
  };

  const enDict = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    enDict[el.dataset.i18n] = el.innerHTML;
  });

  const langBtns = document.querySelectorAll('.steam-lang-btn');

  function applyLang(lang) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    const dict = currentLang === 'tr' ? trDict : enDict;
    document.documentElement.lang = currentLang;
    document.title = currentLang === 'tr'
      ? 'Pandora\'s Redemption — Steam\'de'
      : 'Pandora\'s Redemption on Steam';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });

    langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    renderQueueButtons();

    try {
      localStorage.setItem('pr_gdd_lang', currentLang);
    } catch (_) {}
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  try {
    const saved = localStorage.getItem('pr_gdd_lang');
    if (saved === 'tr' || saved === 'en') {
      applyLang(saved);
    } else {
      renderQueueButtons();
    }
  } catch (_) {
    renderQueueButtons();
  }
})();
