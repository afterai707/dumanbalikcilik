"use strict";

/**
 * Seasonal seafood guide data used by the interactive season selector.
 */
const SEASON_DATA = {
  sonbahar: {
    title: "Sonbahar: Palamut ve Lüferin Altın Çağı",
    summary:
      "Deniz sularının serinlemesiyle balıklar yağlanmaya başlar. Tezgahların en bereketli ve lezzetli dönemi sonbahardır.",
    tip: "Usta Notu: Palamutu halka takoz kesim fırında sebzeyle, lüferi ise çizik attırıp ızgarada pişirmenizi öneririz.",
    fish: [
      { name: "Palamut", detail: "Dolgun ve yağlı; takoz tava veya fırın için ideal." },
      { name: "Lüfer & Sarıkanat", detail: "Boğaz geçişinin en lezzetli dönemi, ızgaralık." },
      { name: "Tekir & Barbun", detail: "Taze tava severler için çıtır sonbahar lezzeti." },
      { name: "İstavrit", detail: "Kılçıksız tava ve hafif akşam sofraları için." }
    ]
  },
  kis: {
    title: "Kış: Hamsi, Çinekop ve Kalkan Mevsimi",
    summary:
      "Soğuk sular balığın etini sıkılaştırır ve aromasını artırır. Kış ayları Karadeniz hamsisi ve çinekopun tam zamanıdır.",
    tip: "Usta Notu: Kılçığı alınmış hamsiyi mısır unuyla tavada ya da soğanlı-limonlu buğulama olarak deneyebilirsiniz.",
    fish: [
      { name: "Karadeniz Hamsisi", detail: "Yağlı ve gümüş gibi parlak; tava ve buğulama." },
      { name: "Çinekop", detail: "Tava ve ızgarada çıtır çıtır, tam mevsiminde." },
      { name: "Mezgit", detail: "Yumuşak ve kılçıksız fileto için en taze dönem." },
      { name: "Kalkan & Tekir", detail: "Özel sofralar için kalın etli kış balıkları." }
    ]
  },
  ilkbahar: {
    title: "İlkbahar: Deniz Levreği, Mezgit ve Mercan",
    summary:
      "Bahar aylarında daha hafif, beyaz etli ve sindirimi kolay deniz balıkları sofraların yıldızı olur.",
    tip: "Usta Notu: Deniz levreğini fileto açtırıp zeytinyağı, defne yaprağı ve limonla fırın kağıdında pişirebilirsiniz.",
    fish: [
      { name: "Deniz Levreği", detail: "Tuzda, fırında ya da ızgara fileto için ideal." },
      { name: "Mercan & Çipura", detail: "Ege'nin taze ve aromatik fırın balıkları." },
      { name: "Kaya Barbunu", detail: "Bahar tavalıklarının en aranan lezzeti." },
      { name: "Mezgit & Dil Balığı", detail: "Hafif ve kılçıksız akşam yemekleri için." }
    ]
  },
  yaz: {
    title: "Yaz: Sardalya, Çipura ve Deniz Ürünleri",
    summary:
      "Yaz akşamlarında mangal ve hafif ızgaralar öne çıkar. Asma yaprağında sardalya ve taze çipura yazın vazgeçilmezidir.",
    tip: "Usta Notu: Temmuz ve Ağustos'ta sardalyayı ayıklatıp asma yaprağına sararak ızgarada pişirmek harika sonuç verir.",
    fish: [
      { name: "Sardalya", detail: "Yaz aylarının en yağlı ve ekonomik ızgara balığı." },
      { name: "Taze Çipura", detail: "Izgara ve fırında limon-kekik eşliğinde." },
      { name: "Deniz Levreği", detail: "Hafif yaz sofraları için fileto veya bütün." },
      { name: "Karides & Kalamar", detail: "Akşam sofraları ve meze tabakları için taze." }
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
  const header = document.getElementById("header");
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

  // Header scroll state & active nav link
  const sections = document.querySelectorAll("main section[id]");
  function handleScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 140;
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

  // Fish Showcase Category Filter
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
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

  // General Contact Message Form (Informational only — NOT order creation)
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const contact = document.getElementById("contactPhone").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !contact || !message) {
        formFeedback.textContent = "Lütfen adınızı, iletişim bilginizi ve mesajınızı doldurun.";
        formFeedback.className = "form-feedback is-error";
        return;
      }

      formFeedback.textContent =
        "Teşekkür ederiz! Mesajınız alındı. En kısa sürede size dönüş yapılacaktır. Acil eve teslimat için lütfen bizi doğrudan arayın.";
      formFeedback.className = "form-feedback is-success";
      contactForm.reset();
      showToast("Mesajınız başarıyla iletildi.");
    });
  }

  // Gallery Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const galleryCards = document.querySelectorAll(".gallery-card");

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  galleryCards.forEach((card) => {
    const img = card.querySelector("img");
    const trigger = () => {
      openLightbox(
        card.dataset.src || (img ? img.src : ""),
        img ? img.alt : "",
        card.dataset.caption || ""
      );
    };
    card.addEventListener("click", trigger);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // İnce Kar Yağışı Efekti
  const snowCanvas = document.getElementById("snowCanvas");
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (snowCanvas && !prefersReducedMotion) {
    const ctx = snowCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let flakes = [];

    function createFlake(startRandomY) {
      return {
        x: Math.random() * width,
        y: startRandomY ? Math.random() * height : -10,
        radius: 1.1 + Math.random() * 2.1,
        speedY: 0.45 + Math.random() * 0.9,
        swayAmp: 0.25 + Math.random() * 0.45,
        swayOffset: Math.random() * Math.PI * 2,
        opacity: 0.45 + Math.random() * 0.45
      };
    }

    function resizeSnow() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      snowCanvas.width = Math.floor(width * dpr);
      snowCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 34 : 58;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function tickSnow(time) {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0012;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += Math.sin(t + f.swayOffset) * f.swayAmp;

        if (f.y > height + 8) {
          flakes[i] = createFlake(false);
        } else if (f.x > width + 8) {
          f.x = -8;
        } else if (f.x < -8) {
          f.x = width + 8;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.shadowColor = "rgba(13, 46, 89, 0.22)";
        ctx.shadowBlur = 3;
        ctx.fill();
      }

      requestAnimationFrame(tickSnow);
    }

    resizeSnow();
    window.addEventListener("resize", resizeSnow, { passive: true });
    requestAnimationFrame(tickSnow);
  }
});
