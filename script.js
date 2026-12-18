"use strict";

/**
 * Karadeniz Mevsim Balıkları Rehberi
 */
const SEASON_DATA = {
  sonbahar: {
    title: "Sonbahar: Karadeniz Palamutu ve Lüfer Zamanı",
    summary:
      "Eylül ile birlikte Batı Karadeniz suları serinler; palamut, çinekop ve istavrit yağlanarak en lezzetli haline ulaşır.",
    tip: "Usta Notu: Karadeniz palamutunu halka takoz dilimletip fırında soğan-defne yaprağıyla ya da mısır unlu tavada pişirmenizi öneririz.",
    fish: [
      { name: "Karadeniz Palamutu", detail: "Dolgun ve yağlı; halka takoz tava veya fırınlık." },
      { name: "Çinekop & Lüfer", detail: "Karadeniz göçünün en lezzetli, ızgaralık dönemi." },
      { name: "Karadeniz Barbunu", detail: "Amasra ve Bartın kıyılarının aromatik tava balığı." },
      { name: "Karadeniz İstavriti", detail: "Çıtır mısır unlu tava için tam kıvamında." }
    ]
  },
  kis: {
    title: "Kış: Karadeniz Hamsisi, Mezgit ve Kalkan",
    summary:
      "Kış soğuğu Karadeniz hamsisinin kulağına kar suyu kaçırır; eti yağlanır ve lezzeti zirveye çıkar.",
    tip: "Usta Notu: Kılçığı alınmış Karadeniz hamsisini mısır unuyla tavada halka dizerek ya da buğulama olarak mutlaka deneyin.",
    fish: [
      { name: "Karadeniz Hamsisi", detail: "Gümüş gibi parlak ve yağlı; çıtır tava ve buğulama." },
      { name: "Karadeniz Mezgiti", detail: "Bembeyaz, pamuk gibi kılçıksız fileto tava." },
      { name: "Çinekop & Sarıkanat", detail: "Izgara ve tavada kış sofralarının gözdesi." },
      { name: "Karadeniz Kalkanı", detail: "Özel kış sofraları için dolgun etli Karadeniz klasiği." }
    ]
  },
  ilkbahar: {
    title: "İlkbahar: Mezgit, Kalkan, İstavrit ve Zargana",
    summary:
      "Bahar aylarında Karadeniz kıyılarında beyaz etli, hafif ve sindirimi kolay balıklar tezgahımızı süsler.",
    tip: "Usta Notu: Bahar mezgitini ve Karadeniz levreğini yaprak fileto açtırıp hafif zeytinyağı ve limonla pişirebilirsiniz.",
    fish: [
      { name: "Karadeniz Mezgiti", detail: "Çocuklu aileler için kılçıksız taze bahar filetosu." },
      { name: "Kaya Barbunu & Tekir", detail: "Kıyı sularının pembe pullu, lezzetli tavalıkları." },
      { name: "Karadeniz Levreği", detail: "Izgara, fırın ve buğulama için ideal." },
      { name: "İstavrit & Zargana", detail: "Fosfor deposu, çıtır tava çeşitleri." }
    ]
  },
  yaz: {
    title: "Yaz: Karadeniz Somonu, İstavrit, Barbun ve Mezgit",
    summary:
      "Yaz akşamlarında sıcak ızgaralar, balık ekmek ve hafif Karadeniz tava çeşitleri sofraların baş tacı olur.",
    tip: "Usta Notu: Yaz akşamlarında evde kızartma kokusuyla uğraşmadan Alo Paket ile sıcak tava veya ızgara balık söyleyebilirsiniz.",
    fish: [
      { name: "Karadeniz Somonu", detail: "Izgara ve fırında lokum gibi, yüksek Omega-3." },
      { name: "Karadeniz İstavriti", detail: "Yaz akşamlarının vazgeçilmez çıtır tavası." },
      { name: "Barbun & Tekir", detail: "Taze kıyı avı, mısır unlu sıcak tava." },
      { name: "Karadeniz Levreği", detail: "Dükkanımızda ızgara veya temizlenmiş çiğ servis." }
    ]
  }
};

function getCurrentSeasonKey() {
  const month = new Date().getMonth(); // 0-11
  if (month >= 8 && month <= 10) return "sonbahar";
  if (month === 11 || month <= 1) return "kis";
  if (month >= 2 && month <= 4) return "ilkbahar";
  return "yaz";
}

document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  const metaThemeColor = document.getElementById("metaThemeColor");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navLinks = document.querySelectorAll(".nav__link");
  const mobileLinks = document.querySelectorAll(".mobile-nav__link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const fishCards = document.querySelectorAll(".fish-card");
  const seasonTabs = document.querySelectorAll(".season-tab");
  const seasonPanel = document.getElementById("seasonPanel");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const toast = document.getElementById("toast");
  const currentYearEl = document.getElementById("currentYear");

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  // Koyu Mod / Açık Mod Yönetimi
  function applyTheme(theme, notify) {
    const next = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", next);
    if (themeToggleLabel) {
      themeToggleLabel.textContent = next === "dark" ? "Gündüz" : "Gece";
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        next === "dark" ? "Açık (gündüz) temaya geç" : "Koyu (gece) temaya geç"
      );
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", next === "dark" ? "#071527" : "#0d2e59");
    }
    try {
      localStorage.setItem("duman-theme", next);
    } catch {}
    if (notify) {
      showToast(next === "dark" ? "Koyu tema (Gece Modu) açıldı" : "Açık tema (Gündüz Modu) açıldı");
    }
  }

  applyTheme(htmlEl.getAttribute("data-theme") || "light", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark", true);
    });
  }

  // Header scroll state, scroll progress bar, back-to-top & active nav link
  const sections = document.querySelectorAll("main section[id]");
  function handleScroll() {
    const y = window.scrollY;

    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    }

    if (backToTop) {
      backToTop.hidden = y < 520;
    }

    const scrollPos = y + 150;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Mobile Menu
  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isExpanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
      }
    });
  }

  // Fish Showcase Category Filter (Saf CSS Grid)
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      fishCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const shouldShow = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Seasonal Guide Renderer
  function renderSeason(seasonKey) {
    const data = SEASON_DATA[seasonKey];
    if (!data || !seasonPanel) return;

    seasonTabs.forEach((tab) => {
      const active = tab.dataset.season === seasonKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const fishListHtml = data.fish
      .map(
        (item) => `
          <div class="season-fish-item">
            <strong>${item.name}</strong>
            <span>${item.detail}</span>
          </div>
        `
      )
      .join("");

    seasonPanel.innerHTML = `
      <div>
        <h3 class="season-panel__title">${data.title}</h3>
        <p class="season-panel__summary">${data.summary}</p>
        <div class="season-panel__tip">${data.tip}</div>
      </div>
      <div class="season-fish-list">
        ${fishListHtml}
      </div>
    `;
  }

  seasonTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      renderSeason(tab.dataset.season);
    });
  });

  renderSeason(getCurrentSeasonKey());

  // Copy to Clipboard Buttons
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || "";
      const label = btn.dataset.label || "Bilgi";
      try {
        await navigator.clipboard.writeText(text);
        showToast(`${label} kopyalandı: ${text}`);
      } catch {
        showToast(`${label}: ${text}`);
      }
    });
  });

  // Genel İletişim Formu — mesajı WhatsApp sohbetine aktarır
  const WHATSAPP_NUMBER = "905446156146";
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const contact = document.getElementById("contactPhone").value.trim();
      const message = document.getElementById("contactMessage").value.trim();
      const digitCount = contact.replace(/\D/g, "").length;

      if (!name || !contact || !message) {
        formFeedback.textContent = "Lütfen adınızı, telefon numaranızı ve mesajınızı doldurun.";
        formFeedback.className = "form-feedback is-error";
        return;
      }

      if (digitCount < 10) {
        formFeedback.textContent = "Lütfen geçerli bir telefon numarası yazın (en az 10 hane).";
        formFeedback.className = "form-feedback is-error";
        return;
      }

      const waText = [
        "Merhaba, Duman Balıkçılık (Kozcağız/Bartın) web sitesinden yazıyorum.",
        `Ad Soyad: ${name}`,
        `Telefon: ${contact}`,
        `Mesaj: ${message}`
      ].join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

      formFeedback.textContent = "WhatsApp açılıyor; mesajı göndermeniz için onaylamanız yeterli.";
      formFeedback.className = "form-feedback is-success";
      showToast("WhatsApp'a yönlendiriliyorsunuz...");
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Gallery & Fish Card Image Lightbox (ileri / geri gezinme destekli)
  const lightbox = document.getElementById("lightbox");
  const lightboxContent = document.getElementById("lightboxContent");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const galleryCards = document.querySelectorAll(".gallery-card");
  const fishCardMedias = document.querySelectorAll(".fish-card__media[data-lightbox-src]");

  let lastFocusedElement = null;
  let lightboxItems = [];
  let lightboxIndex = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  function toLightboxItem(el, srcAttr, captionAttr) {
    const img = el.querySelector("img");
    return {
      src: el.getAttribute(srcAttr) || (img ? img.getAttribute("src") : ""),
      alt: img ? img.alt : "",
      caption: el.getAttribute(captionAttr) || ""
    };
  }

  const galleryLightboxItems = Array.from(galleryCards).map((card) =>
    toLightboxItem(card, "data-src", "data-caption")
  );
  const fishLightboxItems = Array.from(fishCardMedias).map((media) =>
    toLightboxItem(media, "data-lightbox-src", "data-lightbox-caption")
  );

  function renderLightboxItem() {
    const item = lightboxItems[lightboxIndex];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || item.caption || "";
    lightboxCaption.textContent = item.caption || "";
    const hasMultiple = lightboxItems.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !hasMultiple;
    if (lightboxNext) lightboxNext.hidden = !hasMultiple;
    if (lightboxCounter) {
      lightboxCounter.textContent = hasMultiple
        ? `${lightboxIndex + 1} / ${lightboxItems.length}`
        : "";
    }
  }

  function showLightboxStep(step) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + step + lightboxItems.length) % lightboxItems.length;
    renderLightboxItem();
  }

  function openLightbox(items, startIndex) {
    if (!lightbox || !lightboxImg) return;
    lightboxItems = Array.isArray(items) ? items : [];
    lightboxIndex = Math.max(0, Math.min(startIndex || 0, lightboxItems.length - 1));
    lastFocusedElement = document.activeElement;
    renderLightboxItem();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  galleryCards.forEach((card, index) => {
    const trigger = () => openLightbox(galleryLightboxItems, index);
    card.addEventListener("click", trigger);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger();
      }
    });
  });

  fishCardMedias.forEach((media, index) => {
    const trigger = () => openLightbox(fishLightboxItems, index);
    media.addEventListener("click", trigger);
    media.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger();
      }
    });
  });

  if (lightboxPrev) lightboxPrev.addEventListener("click", () => showLightboxStep(-1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => showLightboxStep(1));
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  // Mobilde parmakla kaydırarak önceki / sonraki fotoğrafa geçiş
  if (lightboxContent) {
    lightboxContent.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      },
      { passive: true }
    );
    lightboxContent.addEventListener(
      "touchend",
      (event) => {
        if (!event.changedTouches || event.changedTouches.length !== 1) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          showLightboxStep(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showLightboxStep(-1);
    } else if (event.key === "ArrowRight") {
      showLightboxStep(1);
    } else if (event.key === "Tab") {
      const focusable = [lightboxClose, lightboxPrev, lightboxNext].filter(
        (btn) => btn && !btn.hidden
      );
      if (focusable.length === 0) return;
      event.preventDefault();
      const currentIndex = focusable.indexOf(document.activeElement);
      const nextIndex = event.shiftKey
        ? (currentIndex - 1 + focusable.length) % focusable.length
        : (currentIndex + 1) % focusable.length;
      focusable[nextIndex].focus();
    }
  });

  // Scroll Reveal Observer (kademeli animasyon)
  const revealElements = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${Math.min(idx * 55, 240)}ms`;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // 3D Hafif Kart Eğim Efekti (yalnızca fare kullanılan cihazlarda)
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!prefersReducedMotion && hasFinePointer) {
    const tiltCards = document.querySelectorAll("[data-tilt]");
    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        const rotX = (-relY * 5).toFixed(2);
        const rotY = (relX * 5).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ========================================================================
  // Birleşik Atmosfer Efekti: Biraz Daha Yoğun Zarif Kar + Kayan Kuyruklu Yıldızlar
  // ========================================================================
  const skyCanvas = document.getElementById("skyCanvas");
  if (skyCanvas && !prefersReducedMotion) {
    const ctx = skyCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];
    let shootingStars = [];
    let nextStarAt = performance.now() + 1400;

    function createFlake(startRandomY) {
      // 3 derinlik katmanı: öndekiler biraz daha büyük ve hızlı, arkadakiler ince ve sakin
      const layer = Math.random();
      const radius = layer > 0.82 ? 2.4 + Math.random() * 1.3 : 1.0 + Math.random() * 1.5;
      const speedY = layer > 0.82 ? 0.95 + Math.random() * 0.75 : 0.45 + Math.random() * 0.65;
      return {
        x: Math.random() * width,
        y: startRandomY ? Math.random() * height : -12,
        radius,
        speedY,
        driftX: (Math.random() - 0.35) * 0.28,
        swayAmp: 0.28 + Math.random() * 0.52,
        swayOffset: Math.random() * Math.PI * 2,
        opacity: layer > 0.82 ? 0.62 + Math.random() * 0.32 : 0.42 + Math.random() * 0.42
      };
    }

    function spawnShootingStar() {
      // Ekranın üst yarısından sağ-alt veya sol-alt çaprazına kayan parlak kuyruklu yıldız
      const goRight = Math.random() > 0.25;
      const startX = goRight
        ? Math.random() * width * 0.72
        : width * (0.28 + Math.random() * 0.72);
      const startY = Math.random() * height * 0.38;
      const angle = goRight
        ? (22 + Math.random() * 16) * (Math.PI / 180)
        : (142 + Math.random() * 16) * (Math.PI / 180);
      const speed = 11 + Math.random() * 7;

      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 110 + Math.random() * 85,
        life: 0,
        maxLife: 42 + Math.random() * 24,
        thickness: 1.8 + Math.random() * 1.1
      });
    }

    function resizeSky() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      skyCanvas.width = Math.floor(width * dpr);
      skyCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Öncekine göre hafifçe daha yoğun, göz yormayan kar adedi
      const targetCount = width < 640 ? 52 : 95;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function tickSky(now) {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.0011;
      const isDark = htmlEl.getAttribute("data-theme") === "dark";

      // 1) Kar taneleri
      ctx.save();
      ctx.shadowColor = isDark ? "rgba(126, 192, 255, 0.34)" : "rgba(13, 46, 89, 0.25)";
      ctx.shadowBlur = 3.5;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.driftX + Math.sin(t + f.swayOffset) * f.swayAmp;

        if (f.y > height + 10) {
          flakes[i] = createFlake(false);
        } else if (f.x > width + 10) {
          f.x = -10;
        } else if (f.x < -10) {
          f.x = width + 10;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(225, 242, 255, ${f.opacity})`
          : `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();
      }
      ctx.restore();

      // 2) Kayan Kuyruklu Yıldızlar (her ~2.8 – 5.8 saniyede bir zarifçe kayar)
      if (now >= nextStarAt && shootingStars.length < 2) {
        spawnShootingStar();
        nextStarAt = now + 2600 + Math.random() * 3400;
      }

      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        const progress = s.life / s.maxLife;
        const alpha = progress < 0.2
          ? progress / 0.2
          : Math.max(0, 1 - (progress - 0.2) / 0.8);

        const speedNorm = Math.hypot(s.vx, s.vy) || 1;
        const tailX = s.x - (s.vx / speedNorm) * s.length;
        const tailY = s.y - (s.vy / speedNorm) * s.length;

        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        if (isDark) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * alpha).toFixed(3)})`);
          grad.addColorStop(0.28, `rgba(146, 212, 255, ${(0.7 * alpha).toFixed(3)})`);
          grad.addColorStop(1, "rgba(146, 212, 255, 0)");
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * alpha).toFixed(3)})`);
          grad.addColorStop(0.25, `rgba(52, 138, 232, ${(0.72 * alpha).toFixed(3)})`);
          grad.addColorStop(1, "rgba(52, 138, 232, 0)");
        }

        ctx.save();
        ctx.lineCap = "round";
        ctx.lineWidth = s.thickness;
        ctx.strokeStyle = grad;
        ctx.shadowColor = isDark ? "rgba(150, 215, 255, 0.85)" : "rgba(19, 92, 179, 0.48)";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Parlayan yıldız çekirdeği
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.thickness * 1.25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.98 * alpha).toFixed(3)})`;
        ctx.fill();
        ctx.restore();

        if (s.life >= s.maxLife || s.x > width + 160 || s.x < -160 || s.y > height + 160) {
          shootingStars.splice(i, 1);
        }
      }

      requestAnimationFrame(tickSky);
    }

    resizeSky();
    window.addEventListener("resize", resizeSky, { passive: true });
    requestAnimationFrame(tickSky);
  }
});
