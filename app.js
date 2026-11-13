// ===== פרטי קשר — למלא כאן. שדה ריק = לא יוצג באתר =====
const CONTACT = {
  whatsapp: "",   // מספר בפורמט בינלאומי בלי + ובלי מקפים, למשל 972501234567
  email: "",      // למשל name@example.com
  instagram: "",  // שם משתמש בלי @
};

// ===== התמונות. cat: landscape | aerial | people | product =====
const PHOTOS = [
  { id: 1,  cat: "landscape", cap: "שביל אל הפסגות, דולומיטים" },
  { id: 7,  cat: "aerial",    cap: "חוף טורקיז מלמעלה" },
  { id: 16, cat: "people",    cap: "קשת גותית, רודוס" },
  { id: 3,  cat: "landscape", cap: "לגש מול הדולומיטים" },
  { id: 9,  cat: "aerial",    cap: "סירות עץ, לאגו די בראייס" },
  { id: 13, cat: "people",    cap: "מעיין טורקיז" },
  { id: 6,  cat: "landscape", cap: "רכס קדיני די מיזורינה" },
  { id: 12, cat: "product",   cap: "קוקטייל אדום" },
  { id: 2,  cat: "landscape", cap: "בקתה באחו" },
  { id: 19, cat: "aerial",    cap: "וארנה, אגם קומו" },
  { id: 5,  cat: "people",    cap: "לאגו די סוראפיס" },
  { id: 15, cat: "landscape", cap: "שקיעה" },
  { id: 8,  cat: "aerial",    cap: "שחייה בים פתוח" },
  { id: 20, cat: "people",    cap: "מסדרון פיגומים, מילאנו" },
  { id: 10, cat: "landscape", cap: "אחו מול הסקיליאר" },
  { id: 17, cat: "people",    cap: "דלת 169, רומא" },
  { id: 11, cat: "people",    cap: "שקט ליד המאגר" },
];

const grid = document.getElementById("grid");
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
let visible = [];
let current = 0;

// ----- גלריה -----
PHOTOS.forEach((p) => {
  const b = document.createElement("button");
  b.className = "tile";
  b.dataset.cat = p.cat;
  b.dataset.id = p.id;
  b.setAttribute("aria-label", `הגדלה: ${p.cap}`);
  b.innerHTML = `<img src="img/thumb/p${p.id}.jpg" alt="${p.cap}" loading="lazy"><span class="tile-cap">${p.cap}</span>`;
  b.addEventListener("click", () => open(p.id));
  grid.appendChild(b);
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  });
}, { rootMargin: "0px 0px -8% 0px" });
grid.querySelectorAll(".tile").forEach((t) => io.observe(t));

function refreshVisible() {
  visible = PHOTOS.filter((p) => !grid.querySelector(`[data-id="${p.id}"]`).classList.contains("is-hidden"));
}
refreshVisible();

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("is-active", c === chip);
      c.setAttribute("aria-selected", c === chip);
    });
    const f = chip.dataset.filter;
    grid.querySelectorAll(".tile").forEach((t) => {
      t.classList.toggle("is-hidden", f !== "all" && t.dataset.cat !== f);
    });
    refreshVisible();
  });
});

// ----- לייטבוקס -----
function show(i) {
  current = (i + visible.length) % visible.length;
  const p = visible[current];
  // קודם המוקטנת (כבר בזיכרון), ואז הגדולה כשהיא נטענת
  lbImg.src = `img/thumb/p${p.id}.jpg`;
  const full = new Image();
  full.onload = () => { if (visible[current] === p) lbImg.src = full.src; };
  full.src = `img/full/p${p.id}.jpg`;
  lbImg.alt = p.cap;
  lbCap.textContent = p.cap;
}
function open(id) {
  show(visible.findIndex((p) => p.id === id));
  lb.showModal();
}
lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
document.addEventListener("keydown", (e) => {
  if (!lb.open) return;
  // באתר מימין לשמאל: חץ שמאלה = הבאה
  if (e.key === "ArrowLeft") show(current + 1);
  if (e.key === "ArrowRight") show(current - 1);
});
let touchX = null;
lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(current + (dx > 0 ? 1 : -1));
  touchX = null;
});

// ----- ניווט -----
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ----- פרטי קשר ישירים -----
const direct = document.getElementById("direct");
const links = [];
if (CONTACT.whatsapp) links.push(["וואטסאפ", `https://wa.me/${CONTACT.whatsapp}`, "+" + CONTACT.whatsapp]);
if (CONTACT.email) links.push(["אימייל", `mailto:${CONTACT.email}`, CONTACT.email]);
if (CONTACT.instagram) links.push(["אינסטגרם", `https://instagram.com/${CONTACT.instagram}`, "@" + CONTACT.instagram]);
direct.innerHTML = links.length
  ? links.map(([l, h, s]) => `<a href="${h}" target="_blank" rel="noopener">${l} <small>${s}</small></a>`).join("")
  : `<p class="pending">פרטי הקשר יופיעו כאן בקרוב.</p>`;

// ----- טופס -----
const form = document.getElementById("form");
const status = document.getElementById("status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const via = e.submitter?.dataset.via || "whatsapp";
  let ok = true;
  form.querySelectorAll("[required]").forEach((el) => {
    const bad = !el.value.trim();
    el.classList.toggle("is-invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) { status.textContent = "חסרים שם, דרך לחזור אליכם או תיאור הצילום."; return; }

  const d = Object.fromEntries(new FormData(form));
  const text = [
    `היי גיא, אני ${d.name}.`,
    `סוג צילום: ${d.type}`,
    d.date ? `תאריך משוער: ${d.date}` : "",
    `איך לחזור אליי: ${d.reach}`,
    "",
    d.msg,
  ].filter((l, i) => l !== "" || i === 4).join("\n");

  if (via === "whatsapp" && CONTACT.whatsapp) {
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    status.textContent = "פתחנו לכם וואטסאפ עם ההודעה. נשאר רק ללחוץ שליחה.";
  } else if (via === "email" && CONTACT.email) {
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("הזמנת צילום: " + d.type)}&body=${encodeURIComponent(text)}`;
    status.textContent = "פתחנו לכם מייל עם ההודעה. נשאר רק ללחוץ שליחה.";
  } else {
    status.textContent = "הטופס עוד לא מחובר. פרטי הקשר יתווספו בקרוב.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
