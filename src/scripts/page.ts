// Інтерактив головної: меню, вкладки віку, вибір міста, нижня панель, активний пункт меню.
// Без JS усе видно: три списки курсів поспіль, усі міста з адресами, панель внизу на місці.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobile = window.matchMedia("(max-width: 767px)");

/* ---------- menu (details) ---------- */
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((a) =>
    a.addEventListener("click", () => menu.removeAttribute("open")),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.removeAttribute("open");
      menu.querySelector<HTMLElement>("summary")?.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.removeAttribute("open");
  });
}

/* ---------- age tabs (kursy) ---------- */
const tablist = document.querySelector<HTMLElement>("[data-tabs]");
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-tabs] [role='tab']"));
const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
const kursyWall = document.querySelector<HTMLElement>(".wall--kursy");

function selectGroup(id: string, focus = false): void {
  tabs.forEach((t) => {
    const on = t.dataset.group === id;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  panels.forEach((p) => {
    const on = p.dataset.panel === id;
    p.hidden = !on;
    if (on && !reduceMotion.matches) {
      p.classList.remove("is-entering");
      void p.offsetWidth; // restart the row animation
      p.classList.add("is-entering");
    }
  });
  if (kursyWall) kursyWall.dataset.active = id;
}

if (tablist && tabs.length) {
  tablist.hidden = false;
  panels.forEach((p) => p.setAttribute("tabindex", "0"));
  const initial = panels.find((p) => p.hasAttribute("data-default"))?.dataset.panel ?? tabs[0].dataset.group ?? "";
  selectGroup(initial);
  panels.forEach((p) => p.classList.remove("is-entering"));

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectGroup(t.dataset.group ?? ""));
    t.addEventListener("keydown", (e) => {
      let next = -1;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next >= 0) {
        e.preventDefault();
        selectGroup(tabs[next].dataset.group ?? "", true);
      }
    });
  });

  // hero ruler: a segment opens its tab and scrolls to the catalogue
  document.querySelectorAll<HTMLAnchorElement>("[data-pick-group]").forEach((a) =>
    a.addEventListener("click", () => selectGroup(a.dataset.pickGroup ?? "")),
  );
}

/* ---------- city picker (zapys) ---------- */
const chips = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-city]"));
const cityPanels = Array.from(document.querySelectorAll<HTMLElement>("[data-city-panel]"));
const cityHint = document.querySelector<HTMLElement>("[data-city-hint]");
const citiesBox = document.querySelector<HTMLElement>("[data-cities]");
const barPhone = document.querySelector<HTMLAnchorElement>("[data-mbar-phone]");

function selectCity(id: string | null, focusPanel = false): void {
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.city === id)));
  cityPanels.forEach((p) => {
    const on = p.dataset.cityPanel === id;
    p.classList.toggle("is-active", on);
    p.setAttribute("aria-hidden", String(!on));
    if (on) {
      p.classList.remove("is-entering");
      void p.offsetWidth;
      if (!reduceMotion.matches) p.classList.add("is-entering");
      if (focusPanel && mobile.matches) p.scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
  });
  if (cityHint) cityHint.hidden = id !== null;
  citiesBox?.classList.toggle("has-choice", id !== null);
  const chip = chips.find((c) => c.dataset.city === id);
  const panel = cityPanels.find((p) => p.dataset.cityPanel === id);
  if (barPhone) {
    barPhone.href = `tel:${chip?.dataset.phone ?? "+380444909080"}`;
    // the city has no number of its own: say so instead of passing the network number off as the city's
    barPhone.textContent = panel?.hasAttribute("data-general") ? "Загальний номер" : "Подзвонити";
  }
}

if (chips.length && cityPanels.length) {
  chips.forEach((c) => {
    c.setAttribute("role", "button");
    c.addEventListener("click", (e) => {
      e.preventDefault();
      selectCity(c.dataset.city ?? null, true);
    });
    c.addEventListener("keydown", (e) => {
      if (e.key === " ") {
        e.preventDefault();
        selectCity(c.dataset.city ?? null, true);
      }
    });
  });
  selectCity(null);
}

/* ---------- bottom bar (mobile): after the first screen, hidden while the city chips or the footer are on screen ---------- */
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const hero = document.getElementById("hero");
const zapys = document.querySelector<HTMLElement>(".zapys__pick");
const footer = document.getElementById("footer");
if (bar && hero && "IntersectionObserver" in window) {
  const state = { heroVisible: true, zapys: false, footer: false };
  const update = () => bar.classList.toggle("is-shown", !state.heroVisible && !state.zapys && !state.footer);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target === hero) state.heroVisible = e.isIntersecting;
      if (e.target === zapys) state.zapys = e.isIntersecting;
      if (e.target === footer) state.footer = e.isIntersecting;
    }
    update();
  }, { threshold: 0 });
  [hero, zapys, footer].forEach((el) => el && io.observe(el));
} else if (bar) {
  bar.classList.add("is-shown");
}

/* ---------- current section in the desktop menu ---------- */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
if (navLinks.length && "IntersectionObserver" in window) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute("href")?.slice(1) ?? "", a]));
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = byId.get(e.target.id);
      if (!link) continue;
      if (e.isIntersecting) {
        navLinks.forEach((l) => { l.classList.remove("is-current"); l.removeAttribute("aria-current"); });
        link.classList.add("is-current");
        link.setAttribute("aria-current", "true");
      }
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

/* ---------- hero assembly runs once: afterwards animations are removed (no replay on resize or capture) ---------- */
const heroEl = document.getElementById("hero");
if (heroEl) window.setTimeout(() => heroEl.classList.add("is-built"), 1100);
