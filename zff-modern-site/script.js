const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const dropdowns = [...document.querySelectorAll(".has-dropdown")];
const dropdownToggles = [...document.querySelectorAll(".nav-dropdown-toggle")];
const progress = document.querySelector("[data-scroll-progress]");
const siteSearch = document.querySelector("[data-site-search]");
const siteSearchInput = document.querySelector("[data-site-search-input]");

document.body.classList.add("can-reveal");

const setHeaderState = () => {
  const isScrolled = window.scrollY > 24;
  header?.classList.toggle("scrolled", isScrolled);
  header?.classList.toggle("menu-active", nav?.classList.contains("open"));
};

const setProgress = () => {
  if (!progress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
};

const updateChrome = () => {
  setHeaderState();
  setProgress();
};

updateChrome();
window.addEventListener("scroll", updateChrome, { passive: true });

const closeDropdowns = () => {
  dropdowns.forEach(dropdown => dropdown.classList.remove("open"));
  dropdownToggles.forEach(toggle => toggle.setAttribute("aria-expanded", "false"));
};

const updateDropdownActiveStates = () => {
  dropdowns.forEach(dropdown => {
    const hasActiveChild = Boolean(dropdown.querySelector('.nav-dropdown a.active'));
    dropdown.classList.toggle("is-active", hasActiveChild);
  });
};

const closeMenu = () => {
  nav?.classList.remove("open");
  navToggle?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  closeDropdowns();
  setHeaderState();
};

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  nav?.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
  if (isOpen) closeDropdowns();
  setHeaderState();
});

dropdownToggles.forEach(toggle => {
  toggle.addEventListener("click", event => {
    event.stopPropagation();
    const dropdown = toggle.closest(".has-dropdown");
    const willOpen = !dropdown?.classList.contains("open");

    closeDropdowns();

    dropdown?.classList.toggle("open", willOpen);
    toggle.setAttribute("aria-expanded", String(willOpen));
  });
});

navLinks.forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {
  if (!event.target.closest(".has-dropdown")) closeDropdowns();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1120) closeMenu();
}, { passive: true });

const moduleIndex = [
  { id: "program", terms: ["program", "themes", "investment", "governance", "digital", "financial", "sponsorship", "development", "intermediaries"] },
  { id: "event", terms: ["objectives", "aims", "conference", "outcomes", "event"] },
  { id: "why-attend", terms: ["why", "attend", "value", "insight"] },
  { id: "meet-connect", terms: ["meet", "connect", "network", "partnership", "collaboration"] },
  { id: "stakeholders", terms: ["stakeholders", "government", "clubs", "players", "coaches", "media", "agents", "supporters"] },
  { id: "speakers", terms: ["speakers", "voices", "joel", "nigel", "barry", "ivy", "christine", "rumbidzai", "tichaona", "enrique", "diego", "rodwell"] },
  { id: "gallery", terms: ["gallery", "photos", "images", "moments"] },
  { id: "zff", terms: ["zff", "about", "mission", "vision", "values"] },
  { id: "team", terms: ["team", "organiser", "organizer", "tinmahn", "terence"] },
  { id: "advisory", terms: ["advisory", "board", "violet", "moleni"] },
  { id: "awards", terms: ["awards", "chairman", "dedication", "lifetime", "women"] },
  { id: "partners", terms: ["partners", "sponsors", "glytime", "gtc", "lumiworld"] },
  { id: "contact", terms: ["contact", "enquire", "whatsapp", "message", "phone"] }
];

siteSearch?.addEventListener("submit", event => {
  event.preventDefault();
  const query = siteSearchInput?.value.trim().toLowerCase() || "";
  const match = moduleIndex.find(item => item.terms.some(term => query.includes(term) || term.includes(query)));
  const target = document.getElementById(match?.id || "program");
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
});

const sections = [...document.querySelectorAll("main section[id], .final-cta[id]")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      const isActive = link.getAttribute("href") === `#${entry.target.id}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    updateDropdownActiveStates();
  });
}, { rootMargin: "-38% 0px -52%", threshold: 0 });

sections.forEach(section => sectionObserver.observe(section));

const revealItems = [...document.querySelectorAll(".reveal")];
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { rootMargin: "0px 0px -8%", threshold: .08 });

revealItems.forEach(item => revealObserver.observe(item));

const dialog = document.querySelector("[data-lightbox-dialog]");
const dialogImage = document.querySelector("[data-lightbox-image]");
const closeLightbox = document.querySelector("[data-lightbox-close]");

const cleanupLightbox = () => {
  dialogImage?.removeAttribute("src");
  if (dialogImage) dialogImage.alt = "Expanded forum gallery view";
};

const openLightbox = item => {
  if (!dialog || !dialogImage) return;
  const sourceImage = item.querySelector("img");
  dialogImage.src = item.dataset.lightbox;
  dialogImage.alt = sourceImage?.alt ? `Expanded view: ${sourceImage.alt}` : "Expanded forum gallery view";

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
};

const closeLightboxDialog = () => {
  if (!dialog) return;
  if (typeof dialog.close === "function" && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
    cleanupLightbox();
  }
};

document.querySelectorAll("[data-lightbox]").forEach(item => {
  item.addEventListener("click", () => openLightbox(item));
});

closeLightbox?.addEventListener("click", closeLightboxDialog);

dialog?.addEventListener("click", event => {
  if (event.target === dialog) closeLightboxDialog();
});

dialog?.addEventListener("close", cleanupLightbox);

document.querySelector("[data-year]").textContent = new Date().getFullYear();
