/* ==========================================================
   TimorDrive car rental — scripts
   Edit CARS and WHATSAPP_NUMBER to change the fleet and contact.
   ========================================================== */

const WHATSAPP_NUMBER = "67077000000"; // country code + number, no "+" or spaces

// shape: suv | pickup | van | compact (matches the SVG symbols in index.html)
const CARS = [
  { id: "hilux",   name: "Toyota Hilux 4x4",           year: 2023, type: "pickup",  shape: "pickup",  color: "#F3F4F6", stroke: true, seats: 5,  gear: "Manual",    fuel: "Diesel", price: 85,  badge: "Most booked" },
  { id: "prado",   name: "Toyota Land Cruiser Prado",  year: 2022, type: "suv",     shape: "suv",     color: "#111827", seats: 7,  gear: "Automatic", fuel: "Diesel", price: 120, badge: "Premium" },
  { id: "pajero",  name: "Mitsubishi Pajero Sport",    year: 2022, type: "suv",     shape: "suv",     color: "#9CA3AF", seats: 7,  gear: "Automatic", fuel: "Diesel", price: 95 },
  { id: "triton",  name: "Mitsubishi Triton 4x4",      year: 2021, type: "pickup",  shape: "pickup",  color: "#B91C1C", seats: 5,  gear: "Manual",    fuel: "Diesel", price: 80 },
  { id: "crv",     name: "Honda CR-V",                 year: 2022, type: "suv",     shape: "suv",     color: "#0B4FE0", seats: 5,  gear: "Automatic", fuel: "Petrol", price: 75 },
  { id: "avanza",  name: "Toyota Avanza",              year: 2023, type: "van",     shape: "compact", color: "#64748B", seats: 7,  gear: "Automatic", fuel: "Petrol", price: 55 },
  { id: "hiace",   name: "Toyota HiAce",               year: 2021, type: "van",     shape: "van",     color: "#E5E7EB", stroke: true, seats: 14, gear: "Manual",    fuel: "Diesel", price: 110, badge: "Groups" },
  { id: "swift",   name: "Suzuki Swift",               year: 2023, type: "compact", shape: "compact", color: "#DC2626", seats: 5,  gear: "Automatic", fuel: "Petrol", price: 40,  badge: "Lowest price" },
  { id: "yaris",   name: "Toyota Yaris",               year: 2022, type: "compact", shape: "compact", color: "#0F766E", seats: 5,  gear: "Automatic", fuel: "Petrol", price: 45 },
];

/* ---------- Language ---------- */
const LANGS = ["en", "tet", "id"];
const HTML_LANG = { en: "en", tet: "tet", id: "id" };
let lang = (() => {
  const saved = localStorage.getItem("lang");
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("id") || nav.startsWith("in")) return "id";
  if (nav.startsWith("tet")) return "tet";
  return "en";
})();

// t("car.seats", { n: 5 }) -> "5 seats" in the current language (falls back to English)
function t(key, vars = {}) {
  const str = (window.I18N[lang] && window.I18N[lang][key]) ?? window.I18N.en[key] ?? key;
  return str.replace(/\{(\w+)\}/g, (_, v) => (v in vars ? vars[v] : `{${v}}`));
}
const typeLabel = (type) => t(`type.${type}`);

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ---------- Photos: show a photo when it loads, keep the drawing if it does not ---------- */
function initPhotos(root = document) {
  $$("img[data-photo]", root).forEach((img) => {
    const ok = () => img.parentElement && img.parentElement.classList.add("has-photo");
    const fail = () => img.remove();
    if (img.complete) { img.naturalWidth ? ok() : fail(); return; }
    img.addEventListener("load", ok, { once: true });
    img.addEventListener("error", fail, { once: true });
  });
}
initPhotos();

/* ---------- Header: sticky shadow, mobile menu, active link ---------- */
const header = $("#header");
const nav = $("#nav");
const navToggle = $("#navToggle");

const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
  $("use", navToggle).setAttribute("href", open ? "#i-close" : "#i-menu");
}
navToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const navLinks = $$(".nav__link");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) =>
      link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
    );
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["home", "about", "cars", "why", "contact"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

/* ---------- Car collection ---------- */
const grid = $("#carGrid");
const emptyMsg = $("#carsEmpty");
const carSelect = $("#bCar");

function carCard(car) {
  const stroke = car.stroke ? ' style="filter: drop-shadow(0 0 1px #9CA3AF)"' : "";
  return `
    <article class="car" data-type="${car.type}">
      <div class="car__photo">
        ${car.badge ? `<span class="car__badge">${t(`badge.${car.badge}`)}</span>` : ""}
        <svg role="img" aria-label="${car.name}" style="color:${car.color}"><use href="#car-${car.shape}"${stroke}/></svg>
        <img class="photo" src="images/cars/${car.id}.jpg" alt="${car.year} ${car.name}" data-photo>
      </div>
      <div class="car__body">
        <h3 class="car__title">${car.name}</h3>
        <p class="car__sub">${car.year} · ${typeLabel(car.type)}</p>
        <ul class="car__specs">
          <li><svg class="icon" aria-hidden="true"><use href="#i-users"/></svg>${t("car.seats", { n: car.seats })}</li>
          <li><svg class="icon" aria-hidden="true"><use href="#i-gear"/></svg>${t(`gear.${car.gear}`)}</li>
          <li><svg class="icon" aria-hidden="true"><use href="#i-fuel"/></svg>${t(`fuel.${car.fuel}`)}</li>
        </ul>
        <div class="car__foot">
          <p class="car__price">$${car.price} <small>${t("car.perDay")}</small></p>
          <button class="btn btn--primary" data-book="${car.id}">${t("car.book")}</button>
        </div>
      </div>
    </article>`;
}

let currentFilter = "all";
function renderCars(filter = currentFilter) {
  currentFilter = filter;
  const list = filter === "all" ? CARS : CARS.filter((c) => c.type === filter);
  grid.innerHTML = list.map(carCard).join("");
  emptyMsg.hidden = list.length > 0;
  initPhotos(grid);
  $$(".filter").forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

$$(".filter").forEach((btn) => btn.addEventListener("click", () => renderCars(btn.dataset.filter)));
$$("[data-filter-link]").forEach((link) =>
  link.addEventListener("click", () => renderCars(link.dataset.filterLink))
);

function fillCarSelect() {
  const value = carSelect.value;
  carSelect.innerHTML =
    `<option value="">${t("b.notsure")}</option>` +
    CARS.map((c) => `<option value="${c.id}">${c.name} ($${c.price} ${t("car.perDay")})</option>`).join("");
  carSelect.value = value;
}
fillCarSelect();

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-book]");
  if (!btn) return;
  carSelect.value = btn.dataset.book;
  updateEstimate();
  $("#contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => $("#bName").focus({ preventScroll: true }), 600);
});

renderCars();

/* ---------- Dates ---------- */
const toISO = (d) => {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};
const today = new Date();
const tomorrow = new Date(today.getTime() + 86400000);
const dayCount = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

["#sStart", "#sEnd", "#bStart", "#bEnd"].forEach((id) => ($(id).min = toISO(today)));
$("#sStart").value = toISO(today);
$("#sEnd").value = toISO(tomorrow);

function linkDates(startSel, endSel) {
  const start = $(startSel), end = $(endSel);
  start.addEventListener("change", () => {
    end.min = start.value;
    if (end.value && end.value <= start.value) {
      end.value = toISO(new Date(new Date(start.value).getTime() + 86400000));
    }
  });
}
linkDates("#sStart", "#sEnd");
linkDates("#bStart", "#bEnd");

/* ---------- Quick search -> filter + prefill booking ---------- */
$("#searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = $("#sType").value;
  renderCars(type);
  $("#bStart").value = $("#sStart").value;
  $("#bEnd").value = $("#sEnd").value;
  const loc = $("#sLocation").value;
  const msg = $("#bMessage");
  if (!msg.value) msg.value = t("prefill.pickup", { loc: $("#sLocation").selectedOptions[0].textContent });
  updateEstimate();
  $("#cars").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Booking form ---------- */
const form = $("#bookingForm");
const estimate = $("#estimate");
const status = $("#bookingStatus");

function updateEstimate() {
  const car = CARS.find((c) => c.id === carSelect.value);
  const start = $("#bStart").value, end = $("#bEnd").value;
  const days = start && end ? dayCount(start, end) : 0;
  if (!car || days < 1) { estimate.innerHTML = ""; return; }
  estimate.innerHTML =
    `${car.name}, ${days === 1 ? t("est.days1") : t("est.days", { n: days })}: ` +
    `<strong>$${(car.price * days).toLocaleString("en-US")}</strong> ${t("est.note")}`;
}
["#bCar", "#bStart", "#bEnd"].forEach((id) => $(id).addEventListener("change", updateEstimate));

function setError(input, message) {
  const field = input.closest(".field");
  field.classList.toggle("has-error", Boolean(message));
  let note = $(".field__error", field);
  if (message) {
    if (!note) {
      note = document.createElement("span");
      note.className = "field__error";
      field.appendChild(note);
    }
    note.textContent = message;
    input.setAttribute("aria-invalid", "true");
  } else {
    note?.remove();
    input.removeAttribute("aria-invalid");
  }
}

function validate() {
  let ok = true;
  const checks = [
    ["#bName", (v) => v.trim().length >= 2, t("err.name")],
    ["#bPhone", (v) => /^[+\d][\d\s-]{6,}$/.test(v.trim()), t("err.phone")],
    ["#bEmail", (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), t("err.email")],
    ["#bStart", (v) => Boolean(v), t("err.start")],
    ["#bEnd", (v) => Boolean(v) && v > $("#bStart").value, t("err.end")],
  ];
  checks.forEach(([sel, test, msg]) => {
    const input = $(sel);
    const valid = test(input.value);
    setError(input, valid ? "" : msg);
    if (!valid && ok) { input.focus(); ok = false; }
  });
  return ok;
}

$$("input, select", form).forEach((el) =>
  el.addEventListener("input", () => el.closest(".field").classList.contains("has-error") && setError(el, ""))
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.classList.remove("is-error");
  if (!validate()) {
    status.textContent = t("err.fix");
    status.classList.add("is-error");
    return;
  }
  const data = new FormData(form);
  const car = CARS.find((c) => c.id === data.get("car"));
  const lines = [
    "Hello TimorDrive, I would like to book a car.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    data.get("email") ? `Email: ${data.get("email")}` : null,
    `Car: ${car ? car.name : "Not sure yet"}`,
    `Dates: ${data.get("start")} to ${data.get("end")}`,
    data.get("message") ? `Note: ${data.get("message")}` : null,
  ].filter(Boolean);

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  status.textContent = t("ok.sent");
});

/* ---------- Scroll reveal and counters ---------- */
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    obs.unobserve(entry.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

const counterObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / 1200, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US") + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    obs.unobserve(el);
  });
}, { threshold: 0.6 });
$$("[data-count]").forEach((el) => counterObserver.observe(el));

$("#year").textContent = new Date().getFullYear();

/* ---------- Language switcher ---------- */
function applyLang(next) {
  lang = LANGS.includes(next) ? next : "en";
  localStorage.setItem("lang", lang);
  document.documentElement.lang = HTML_LANG[lang];
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  $$(".lang__btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  navToggle.setAttribute("aria-label", t(nav.classList.contains("is-open") ? "menu.close" : "menu.open"));
  renderCars();
  fillCarSelect();
  updateEstimate();
  $$(".field.has-error input, .field.has-error select").forEach((el) => setError(el, ""));
  status.textContent = "";
}
$$(".lang__btn").forEach((btn) => btn.addEventListener("click", () => applyLang(btn.dataset.lang)));
applyLang(lang);
