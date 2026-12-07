(() => {
  /* ========================================================================
     1. Trailer Video Player & Overlay
     ======================================================================== */
  const video = document.getElementById('trailerVideo');
  const overlay = document.getElementById('videoOverlay');
  const heroPlayBtn = document.getElementById('heroPlayBtn');

  function startTrailer() {
    if (!video) return;
    overlay?.classList.add('hidden');
    video.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback: native controls remain accessible
      });
    }
  }

  overlay?.addEventListener('click', startTrailer);
  overlay?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startTrailer();
    }
  });
  heroPlayBtn?.addEventListener('click', startTrailer);

  video?.addEventListener('play', () => overlay?.classList.add('hidden'));
  video?.addEventListener('ended', () => overlay?.classList.remove('hidden'));

  /* ========================================================================
     2. Interactive GDD Systems Tabs
     ======================================================================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `tab-${target}`);
      });
    });
  });

  /* ========================================================================
     3. Mobile Navigation Toggle
     ======================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ========================================================================
     4. Archival Lightbox Gallery
     ======================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  let currentIndex = 0;

  function showLightbox(index) {
    if (!triggers.length || !lightbox || !lbImg || !lbCaption) return;
    currentIndex = (index + triggers.length) % triggers.length;
    const item = triggers[currentIndex];
    lbImg.src = item.dataset.lightbox;
    lbImg.alt = item.dataset.caption || '';
    lbCaption.textContent = item.dataset.caption || '';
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
    el.addEventListener('click', () => showLightbox(idx));
  });

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => showLightbox(currentIndex - 1));
  lbNext?.addEventListener('click', () => showLightbox(currentIndex + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(currentIndex + 1);
  });

  /* ========================================================================
     5. Bilingual EN / TR Switcher
     ======================================================================== */
  const translations = {
    tr: {
      'meta.left': 'GDD Arşivi · 2026 Baskısı · Bireysel Bitirme Projesi',
      'nav.trailer': 'Fragman',
      'nav.overview': 'Özet',
      'nav.story': 'Hikaye',
      'nav.gameplay': 'Oynanış',
      'nav.systems': 'Sistemler',
      'nav.gallery': 'Görseller',
      'nav.devlog': 'Devlog',
      'nav.pdf': 'Tam GDD ↗',

      'hero.kicker': 'Kat. No. 01 — Bullet-Heaven Roguelite · Psikolojik Fantastik Aksiyon',
      'hero.quote': '“Kutuda bir şey daha vardı. Hepsinden daha tehlikeli olanı. Umut.”',
      'hero.lead': 'Yunan mitolojisindeki Pandora\'nın Kutusu efsanesinden esinlenen üçüncü şahıs psikolojik fantastik aksiyon oyunu. <strong>Mneme Terapisi</strong> adı verilen deneysel tedaviyle Pandora, <strong>Elpis Dünyası</strong> içinde gerçek hayat travmalarının mitolojik yansımalarıyla yüzleşiyor.',
      'hero.watchBtn': '▶ Fragmanı İzle',
      'hero.gddBtn': 'GDD İndir (PDF)',
      'hero.portfolioBtn': 'Portfolyo ↗',
      'hero.trailerLabel': 'Gösterim Odası · Resmi Oynanış Fragmanı',
      'hero.playOverlay': 'Fragmanı Oynat',

      'spec.genreLabel': 'Tür',
      'spec.genreVal': 'Bullet-Heaven Roguelite',
      'spec.platformLabel': 'Hedef Platform',
      'spec.engineLabel': 'Oyun Motoru',
      'spec.runLabel': 'Oturum Süresi',
      'spec.runVal': '15–25 dk · 3–4 Arena',
      'spec.refsLabel': 'Benzer Oyunlar',

      'overview.eyebrow': 'Bölüm 01 · Oyun Özeti',
      'overview.title': 'Dört Temel Tasarım Sütunu',
      'overview.desc': 'Her mekanik, silah evrimi ve boss karşılaşması Antik Yunan mitolojisini modern psikolojik iyileşme yolculuğuyla birleştirir.',

      'pillars.p1Title': 'Psikolojik Derinlik',
      'pillars.p1Desc': 'Her düşman ailesi ve boss; kayıp, içsel boşluk, ego ve kimlik krizi gibi gerçek travmaların doğrudan bir metaforudur.',
      'pillars.p2Title': 'Mitoloji Odaklı Oynanış',
      'pillars.p2Desc': 'Pandora\'nın Kutusu kötülükleri, Olimpos silahları ve antik inançlar doğrudan savaş ve evrim mekaniklerine entegre edilmiştir.',
      'pillars.p3Title': 'Kademeli Ustalık',
      'pillars.p3Desc': 'Düşman desenlerini öğren, elementel Ruh Taşları (Psykhe) topla ve Psyche Essence ile kalıcı meta yükseltmeleri aç.',
      'pillars.p4Title': 'Katartik Savaş',
      'pillars.p4Desc': 'Hızlı ve ritmik otomatik ateşli bullet-heaven aksiyonu, oyuncunun tetiklediği aktif yetenekler (Q/E) ve dash ile derinleşir.',

      'story.eyebrow': 'Bölüm 02 · Hikaye & Tema',
      'story.title': 'Mneme Terapisi & Elpis Dünyası',
      'story.desc': '“Kötülükler seni bulmadı. Onları zaten sen taşıyordun.”',
      'story.p1': '<strong>Pandora</strong>, modern hayatın getirdiği travmalar yüzünden mutluluğunu yitirmiş genç bir kadındır. Geleneksel terapiler sonuç vermeyince, daha önce kimsenin denemediği <strong>Mneme Terapisi</strong> yöntemini geliştiren psikolog <strong>Epimetheus</strong>\'a başvurur.',
      'story.p2': 'Terapi seansları sırasında Pandora kendini bilinçaltına kazınmış mitolojik bir evrende — <strong>Elpis Dünyası</strong>\'nda — bulur. Pandora\'nın Kutusu\'ndan saçılan kötülükler burada fiziksel forma bürünmüştür; onlarla yüzleşmek Pandora\'nın kurtuluş yolculuğudur.',
      'story.evilsTitle': 'Pandora\'nın Kutusu\'ndaki On Kötülük',
      'story.capChar': 'ŞEK. 01 · PANDORA 3D KARAKTER MODELİ',
      'story.thTrauma': 'Gerçek Hayat Travması',
      'story.thElpis': 'Elpis Yansıması',
      'story.thBoss': 'Boss Formu',

      'trauma.t1': 'Kayıp ve Yas',
      'trauma.t2': 'Maddi Zorluklar',
      'trauma.t3': 'Kronik Hastalık',
      'trauma.t4': 'İçsel Boşluk',
      'trauma.t5': 'Ego ve Yalnızlık',
      'trauma.t6': 'Kıskançlık ve Yetersizlik',
      'trauma.t7': 'Kimlik Krizi',

      'gameplay.eyebrow': 'Bölüm 03 · Temel Döngü',
      'gameplay.title': 'Auto-Shooter Akışı & Aktif Yetenekler',
      'gameplay.desc': '15–25 dakikalık her terapi seansı 3–4 arena, 3–4 mini-boss ve 1 ana boss içerir; pozisyon alma, ruh toplama ve silah evrimlerini merkeze alır.',
      'loop.s1Title': 'Terapi Seansını Başlat',
      'loop.s1Desc': 'Elpis Dünyası\'na girmeden önce başlangıç silahını ve pasif yadigarını seç.',
      'loop.s2Title': 'Arena Savaşı & Ruhlar',
      'loop.s2Desc': 'Otomatik ateşle dalgaları temizle, mermilerden kaç ve etrafında dönen elementel ruhları topla.',
      'loop.s3Title': 'Tapınak & Boss Savaşı',
      'loop.s3Desc': 'Tapınağa yaklaşıp (“Kötülüğü Serbest Bırakacak mısın?”) elit dalgaları ve bölüm boss\'unu tetikle.',
      'loop.s4Title': 'Evrim & Meta İlerleme',
      'loop.s4Desc': 'Evrim Taşı ve Epik ödüllerle güçlen; ölüm sonrası Psyche Essence ile kalıcı yetenekler aç.',

      'controls.title': 'PC Kontrolleri',
      'controls.move': 'Hareket',
      'controls.aim': 'Nişan + Oto-Saldırı',
      'controls.dash': 'Dash / Kaçınma',
      'controls.skills': 'Aktif Yetenekler',
      'controls.interact': 'Tapınak Etkileşimi',
      'controls.inv': 'Envanter / İstatistik',

      'systems.eyebrow': 'Bölüm 04 · Sistem İndeksi',
      'systems.title': 'Savaş & İlerleme Referansı',
      'systems.desc': 'Silah evrimlerini, çok fazlı boss tasarımlarını, element/ruh taşı sistemini ve pasif yadigarları sekmelerden inceleyin.',
      'tabs.weapons': 'I. Silahlar & Evrimler',
      'tabs.bosses': 'II. Bölüm Bossları (5)',
      'tabs.elements': 'III. Elementler & Ruhlar',
      'tabs.passives': 'IV. Pasifler & Meta',

      'sys.elemHeading': 'Element Sistemi',
      'sys.diffHeading': 'Zorluk Seviyeleri',
      'sys.soulHeading': 'Ruh Taşı Sistemi (Psykhe)',
      'sys.soulNote': 'Düşmanlar %70 ihtimalle kendi element ruhunu düşürür ve bu taşlar Pandora\'nın etrafında döner. Eşik dolduğunda yeni silah kategorileri için <strong>Ruh Sunağı</strong> açılır; bosslar garanti Epik/Efsanevi silah ruhu bırakır.',
      'sys.passiveHeading': 'Öne Çıkan Pasif Eşyalar (GDD Durumu)',
      'sys.metaHeading': 'Kalıcı Meta İlerleme (Psyche Essence)',

      'gallery.eyebrow': 'Bölüm 05 · Sergi Levhaları',
      'gallery.title': '3D Modeller, Düşmanlar & Oyun İçi Arayüz',
      'gallery.desc': 'Unreal Engine prototipi için tek kişi tarafından geliştirilen 3D modeller, dokular, arayüz çizimleri ve çevre tasarımları. İncelemek için görsellere tıklayın.',
      'gal.g1Title': 'Prosedürel Arena Genel Görünüm',
      'gal.g1Desc': 'PCG ile oluşturulan arena duvarları, ağaçlar ve tapınak bölgeleri',
      'gal.g2Title': 'Ana Menü Arayüzü',
      'gal.g2Desc': 'Minimalist el çizimi mürekkep ve İyonik yazı estetiği',
      'gal.g3Desc': 'Ana Karakter 3D Modeli',
      'gal.g4Desc': 'Ponos Ailesi · Buz Düşmanı',
      'gal.g5Desc': 'Ponos Ailesi · Nekrotik Düşman',
      'gal.g6Title': 'Psyche (Ψ) Rün Taşı',
      'gal.g6Desc': 'Oyma Mermer Çevre Objesi',

      'devlog.eyebrow': 'Bölüm 06 · Sanat Yönetimi & Alan Notları',
      'devlog.title': 'Sanat, Ses Tasarımı & Son Devlog',
      'devlog.desc': 'Yunan vazo silüetleri, mermer bosslar, uyarlanabilir trajik enstrümantasyon ve Unreal Engine PCG iş akışı.',
      'art.title': 'Görsel & Arayüz Yönetimi',
      'art.l1': '<strong>Stil:</strong> <em>Hades</em> benzeri stilize 3D el çizimi hissi ve Antik Yunan kırmızı-siyah vazo sanatı esintisi.',
      'art.l2': '<strong>Bosslar:</strong> Canlanan mermer “Yaşayan Heykel” estetiği ve ruhani parçacık izleri.',
      'art.l3': '<strong>Arayüz & Erişilebilirlik:</strong> İyonik Yunan yazı tipi, taş oyma silah ikonları, Yunan rakamlı hasar göstergeleri, metin boyutu, ekran sarsıntısı ve flaş azaltma seçenekleri.',
      'audio.title': 'Müzik & Ses Tasarımı',
      'audio.l1': '<strong>Ana & Terapi Temaları:</strong> Savaşta trajik-epik lir ve davullar; Epimetheus\'un terapi odasında sakinleştirici piyano.',
      'audio.l2': '<strong>Boss Enstrümanları:</strong> Thanatos (ağıt korosu), Oizys (boşluk yankıları), Nemesis (savaş davulları), Eris (kaotik orkestra), Final Boss (Yunan trajedi korosu).',
      'audio.l3': '<strong>Ses Efektleri:</strong> Elementlere özgü vuruş sesleri, ruh salınımı, derin boss gongu ve taş mekanizmalı arayüz tıklamaları.',
      'devlog.entryTitle': 'Procedural Content Generation (PCG) ile Çevre Elemanı Tasarımı',
      'devlog.entryDesc': 'Unreal Engine\'in PCG spline grafikleri (<code>PCG_Bridge</code>) kullanılarak prosedürel sütunlu galeriler, yükseltilmiş yürüyüş yolları ve arena çevre yapıları oluşturuldu; böylece el yapımı estetik korunurken çoklu arenalar hızla üretilebiliyor.',
      'devlog.img1': 'Şek. A · PCG Sütunlu Galeri Çıktısı',
      'devlog.img2': 'Şek. B · Yükseltilmiş Kolezyum Yolu',
      'devlog.img3': 'Şek. C · Unreal Engine PCG Grafiği',

      'footer.credit': 'Semih Gül · Dijital Oyun Tasarımı Bireysel Bitirme Projesi · Unreal Engine (C++ & Blueprints)',
      'footer.pdf': 'Tam GDD (PDF)',
      'footer.top': '↑ Yukarı'
    }
  };

  const defaultEn = {};
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    defaultEn[el.dataset.i18n] = el.innerHTML;
  });

  const langBtns = document.querySelectorAll('.lang-btn');

  function applyLang(lang) {
    const dict = lang === 'tr' ? translations.tr : defaultEn;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    try {
      localStorage.setItem('pr_gdd_lang', lang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  try {
    const saved = localStorage.getItem('pr_gdd_lang');
    if (saved === 'tr' || saved === 'en') {
      applyLang(saved);
    }
  } catch (_) {
    // Default EN
  }
})();
