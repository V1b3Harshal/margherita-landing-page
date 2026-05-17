document.body.classList.add("js-enabled");

const OPENING_HOURS = {
  monday: null,
  tuesday: { open: "18:00", close: "22:30" },
  wednesday: { open: "18:00", close: "22:30" },
  thursday: { open: "18:00", close: "22:30" },
  friday: { open: "18:00", close: "22:30" },
  saturday: { open: "18:00", close: "22:30" },
  sunday: { open: "18:00", close: "22:30" }
};

const DAY_ORDER = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const DAY_LABELS = {
  monday: "lunedi",
  tuesday: "martedi",
  wednesday: "mercoledi",
  thursday: "giovedi",
  friday: "venerdi",
  saturday: "sabato",
  sunday: "domenica"
};

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function getRomeTimeParts(now = new Date()) {
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Europe/Rome"
  }).format(now).toLowerCase();

  const timeParts = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Europe/Rome"
  }).formatToParts(now);

  const hour = Number(timeParts.find((part) => part.type === "hour")?.value || 0);
  const minute = Number(timeParts.find((part) => part.type === "minute")?.value || 0);

  return {
    dayKey: weekday,
    minutes: hour * 60 + minute
  };
}

function getNextOpening(dayKey, currentMinutes) {
  const todayIndex = DAY_ORDER.indexOf(dayKey);
  const todayHours = OPENING_HOURS[dayKey];

  if (todayHours && currentMinutes < timeToMinutes(todayHours.open)) {
    return `apre oggi alle ${todayHours.open}`;
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const candidate = DAY_ORDER[(todayIndex + offset) % DAY_ORDER.length];
    const hours = OPENING_HOURS[candidate];
    if (hours) {
      const prefix = offset === 1 ? "riapre domani" : `riapre ${DAY_LABELS[candidate]}`;
      return `${prefix} alle ${hours.open}`;
    }
  }

  return "orari in aggiornamento";
}

function isOpen(now = new Date()) {
  const { dayKey, minutes } = getRomeTimeParts(now);
  const hours = OPENING_HOURS[dayKey];

  if (!hours) {
    return {
      open: false,
      label: `Chiusa ora, ${getNextOpening(dayKey, minutes)}`
    };
  }

  const openMinutes = timeToMinutes(hours.open);
  const closeMinutes = timeToMinutes(hours.close);
  const open = minutes >= openMinutes && minutes < closeMinutes;

  return {
    open,
    label: open ? `Aperta ora fino alle ${hours.close}` : `Chiusa ora, ${getNextOpening(dayKey, minutes)}`
  };
}

function updateOpenStatus() {
  const statusNode = document.querySelector("[data-open-status]");
  if (!statusNode) return;

  const status = isOpen();
  statusNode.textContent = status.label;
  statusNode.classList.toggle("is-open", status.open);
  statusNode.classList.toggle("is-closed", !status.open);
}

function initNavigation() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-primary-navigation]");
  const header = document.querySelector("[data-site-header]");
  if (!toggle || !navigation) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Apri menu");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Chiudi menu");
    navigation.classList.add("is-open");
    document.body.classList.add("menu-open");
  };

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    expanded ? closeMenu() : openMenu();
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function initMotion() {
  const revealItems = document.querySelectorAll(".motion-reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item) => observer.observe(item));
}

function initLightParallax() {
  const heroImage = document.querySelector(".hero-art img");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileViewport = window.matchMedia("(max-width: 900px)").matches;
  if (!heroImage || reducedMotion || mobileViewport) return;

  let ticking = false;

  const update = () => {
    const shift = Math.min(28, window.scrollY * 0.035);
    heroImage.style.setProperty("--hero-shift", `${shift}px`);
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initMotion();
  initLightParallax();
  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60 * 1000);
});
