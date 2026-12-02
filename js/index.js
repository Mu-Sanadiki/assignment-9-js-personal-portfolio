/* =========================================================
   🎯 1) Dark / Light Theme Switch
========================================================= */
const htmlEl = document.documentElement;
const themeBtn = document.getElementById("theme-toggle-button");

function setTheme(isDark) {
  htmlEl.classList.toggle("dark", isDark);
  themeBtn.setAttribute("aria-pressed", String(isDark));
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
}
themeBtn.addEventListener("click", () => {
  setTheme(!htmlEl.classList.contains("dark"));
});

/* =========================================================
   📱 Mobile Menu
========================================================= */
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("md:flex");
  navLinks.classList.toggle("flex");
  navLinks.classList.toggle("hidden");
  navLinks.classList.toggle("absolute");
  navLinks.classList.toggle("top-full");
  navLinks.classList.toggle("left-0");
  navLinks.classList.toggle("right-0");
  navLinks.classList.toggle("bg-white");
  navLinks.classList.toggle("dark:bg-slate-950");
  navLinks.classList.toggle("flex-col");
  navLinks.classList.toggle("p-6");
  navLinks.classList.toggle("gap-4");
  navLinks.classList.toggle("shadow-lg");
});

/* =========================================================
   🧭 2) Scroll Spy — تغيير الـ Active Link مع الـ Scroll
========================================================= */
const navAnchors = document.querySelectorAll(".nav-link");
const spySections = [...navAnchors]
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

function updateScrollSpy() {
  const pos = window.scrollY + 120;
  let current = spySections[0];
  spySections.forEach((sec) => {
    if (sec.offsetTop <= pos) current = sec;
  });
  navAnchors.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current.id),
  );
}

/* =========================================================
   ⬆️ 6) Scroll To Top Button + Header Shadow
========================================================= */
const scrollTopBtn = document.getElementById("scroll-to-top");
const header = document.getElementById("header");

function onScroll() {
  // Scroll Spy
  updateScrollSpy();
  // Scroll To Top
  if (window.scrollY > 500) {
    scrollTopBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollTopBtn.classList.add("opacity-0", "invisible");
  }
  // Header Shadow
  header.classList.toggle("scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", () => requestAnimationFrame(onScroll));
window.addEventListener("load", onScroll);

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================================
   🗂️ 3) Portfolio Tabs & Filters (بدون Bootstrap)
========================================================= */
const filterBtns = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // 1) تفعيل الزر المضغوط
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    // 2) فلترة الكروت
    const filter = btn.dataset.filter;
    portfolioItems.forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("is-hidden", !show);
      if (show) {
        // إعادة تشغيل الأنيميشن
        item.style.animation = "none";
        item.offsetHeight; // reflow
        item.style.animation = "";
      }
    });
  });
});

/* =========================================================
   💬 4) Testimonials Carousel (Responsive + RTL)
========================================================= */
const track = document.getElementById("testimonials-carousel");
const cards = track.querySelectorAll(".testimonial-card");
const indicatorsBox = document.getElementById("carousel-indicators");
let currentIndex = 0;
let autoplayTimer = null;

function getPerView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}
function getMaxIndex() {
  return cards.length - getPerView();
}

function buildIndicators() {
  indicatorsBox.innerHTML = "";
  for (let i = 0; i <= getMaxIndex(); i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "carousel-indicator" + (i === currentIndex ? " active" : "");
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `التوصية ${i + 1}`);
    b.addEventListener("click", () => goTo(i));
    indicatorsBox.appendChild(b);
  }
}

function updateCarousel() {
  const perView = getPerView();
  // ⚠️ الصفحة RTL: الحركة تكون بمقدار +X عشان الكروت الجديدة على الشمال
  track.style.transform = `translateX(${currentIndex * (100 / perView)}%)`;
  [...indicatorsBox.children].forEach((ind, i) =>
    ind.classList.toggle("active", i === currentIndex),
  );
}

function goTo(i) {
  currentIndex = Math.max(0, Math.min(i, getMaxIndex()));
  updateCarousel();
  resetAutoplay();
}
function next() {
  goTo(currentIndex >= getMaxIndex() ? 0 : currentIndex + 1);
}
function prev() {
  goTo(currentIndex <= 0 ? getMaxIndex() : currentIndex - 1);
}

document.getElementById("next-testimonial").addEventListener("click", next);
document.getElementById("prev-testimonial").addEventListener("click", prev);

function resetAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(next, 5000);
}

// إيقاف مؤقت عند الـ Hover
track.addEventListener("mouseenter", () => clearInterval(autoplayTimer));
track.addEventListener("mouseleave", resetAutoplay);

// Swipe على الموبايل
let touchX = 0;
track.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), {
  passive: true,
});
track.addEventListener(
  "touchend",
  (e) => {
    const diff = e.changedTouches[0].clientX - touchX;
    if (diff < -50) next();
    else if (diff > 50) prev();
  },
  { passive: true },
);

// إعادة الحساب عند تغيير حجم الشاشة
window.addEventListener("resize", () => {
  if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
  buildIndicators();
  updateCarousel();
});

buildIndicators();
updateCarousel();
resetAutoplay();

/* =========================================================
   ⚙️ 5) Settings Sidebar — تغيير الألوان والخطوط
========================================================= */
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");

function toggleSettings(open) {
  settingsSidebar.classList.toggle("open", open);
  settingsSidebar.setAttribute("aria-hidden", String(!open));
  settingsToggle.setAttribute("aria-expanded", String(open));
}
settingsToggle.addEventListener("click", () =>
  toggleSettings(!settingsSidebar.classList.contains("open")),
);
closeSettings.addEventListener("click", () => toggleSettings(false));

/* --- الخطوط --- */
const fontOptions = document.querySelectorAll(".font-option");
const bodyEl = document.body;
const FONT_MAP = {
  alexandria: "font-alexandria",
  tajawal: "font-tajawal",
  cairo: "font-cairo",
};

function applyFont(font) {
  Object.values(FONT_MAP).forEach((c) => bodyEl.classList.remove(c));
  bodyEl.classList.add(FONT_MAP[font]);
  fontOptions.forEach((o) => {
    const isActive = o.dataset.font === font;
    o.classList.toggle("active", isActive);
    o.setAttribute("aria-checked", String(isActive));
  });
  localStorage.setItem("portfolio-font", font);
}
fontOptions.forEach((o) =>
  o.addEventListener("click", () => applyFont(o.dataset.font)),
);

/* --- الألوان (Palettes) --- */
const PALETTES = [
  { name: "Indigo", p: "99 102 241", s: "168 85 247", a: "236 72 153" },
  { name: "Violet", p: "139 92 246", s: "217 70 239", a: "124 58 237" },
  { name: "Emerald", p: "16 185 129", s: "20 184 166", a: "132 204 22" },
  { name: "Rose", p: "244 63 94", s: "236 72 153", a: "249 115 22" },
  { name: "Amber", p: "245 158 11", s: "249 115 22", a: "234 88 12" },
  { name: "Cyan", p: "6 182 212", s: "59 130 246", a: "14 165 233" },
  { name: "Sky", p: "14 165 233", s: "99 102 241", a: "6 182 212" },
  { name: "Orange", p: "249 115 22", s: "239 68 68", a: "245 158 11" },
];

const colorsGrid = document.getElementById("theme-colors-grid");

function applyColors(pal, save = true) {
  const s = htmlEl.style;
  s.setProperty("--color-primary", pal.p);
  s.setProperty("--color-secondary", pal.s);
  s.setProperty("--color-accent", pal.a);
  if (save)
    localStorage.setItem(
      "portfolio-colors",
      JSON.stringify({ p: pal.p, s: pal.s, a: pal.a }),
    );
  [...colorsGrid.children].forEach((sw, i) =>
    sw.classList.toggle("active", PALETTES[i].p === pal.p),
  );
}

PALETTES.forEach((pal) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "color-swatch";
  b.title = pal.name;
  b.setAttribute("aria-label", `لون ${pal.name}`);
  b.style.background = `linear-gradient(135deg, rgb(${pal.p}), rgb(${pal.s}), rgb(${pal.a}))`;
  b.addEventListener("click", () => applyColors(pal));
  colorsGrid.appendChild(b);
});

/* --- إعادة الضبط --- */
document.getElementById("reset-settings").addEventListener("click", () => {
  localStorage.removeItem("portfolio-colors");
  localStorage.removeItem("portfolio-font");
  applyColors(PALETTES[0]);
  applyFont("tajawal");
  showToast("تمت إعادة الضبط بنجاح ✅");
});

/* --- استرجاع المحفوظ --- */
const savedFont = localStorage.getItem("portfolio-font");
if (savedFont && FONT_MAP[savedFont]) applyFont(savedFont);
const savedColors = localStorage.getItem("portfolio-colors");
if (savedColors) {
  const c = JSON.parse(savedColors);
  applyColors({ p: c.p, s: c.s, a: c.a }, false);
} else {
  applyColors(PALETTES[0], false);
}

/* =========================================================
   📊 Skill Bars Animation (لما توصلها في الـ Scroll)
========================================================= */
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.value + "%";
        skillObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.4 },
);
document
  .querySelectorAll(".skill-progress")
  .forEach((bar) => skillObserver.observe(bar));

/* =========================================================
   🔢 Counter Animation (قسم الإحصائيات)
========================================================= */
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const tick = () => {
        cur += step;
        if (cur >= target) {
          el.textContent = "+" + target;
          return;
        }
        el.textContent = "+" + cur;
        requestAnimationFrame(tick);
      };
      tick();
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 },
);
document
  .querySelectorAll(".counter")
  .forEach((c) => counterObserver.observe(c));

/* =========================================================
   🔽 Custom Selects (نوع المشروع + الميزانية)
========================================================= */
document.querySelectorAll(".custom-select").forEach((sel) => {
  const optionsBox = sel.nextElementSibling;
  const selectedText = sel.querySelector(".selected-text");

  sel.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !optionsBox.classList.contains("hidden");
    closeAllSelects();
    if (!isOpen) {
      optionsBox.classList.remove("hidden");
      sel.classList.add("open");
      sel.setAttribute("aria-expanded", "true");
    }
  });

  sel.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") sel.click();
  });

  optionsBox.querySelectorAll(".custom-option").forEach((opt) => {
    opt.addEventListener("click", (e) => {
      e.stopPropagation();
      selectedText.textContent = opt.dataset.value;
      selectedText.classList.remove("placeholder");
      closeAllSelects();
    });
  });
});

function closeAllSelects() {
  document
    .querySelectorAll(".custom-options")
    .forEach((o) => o.classList.add("hidden"));
  document.querySelectorAll(".custom-select").forEach((s) => {
    s.classList.remove("open");
    s.setAttribute("aria-expanded", "false");
  });
}
document.addEventListener("click", closeAllSelects);

/* =========================================================
   📨 Contact Form + Toast
========================================================= */
function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = document.getElementById("submit-btn");
  btn.innerHTML = '<i class="fa-solid fa-check ms-2"></i> تم الإرسال!';
  showToast("شكراً! رسالتك وصلت 🎉");
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-paper-plane ms-2"></i> ابعت الرسالة';
    e.target.reset();
    document.querySelectorAll(".selected-text").forEach((t) => {
      t.textContent = t.dataset.default || t.textContent;
    });
  }, 3000);
});
