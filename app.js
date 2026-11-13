// ===== פרטי קשר — למלא כאן. שדה ריק = לא יוצג באתר =====
const CONTACT = {
  whatsapp: "972543977665", // מספר בפורמט בינלאומי בלי + ובלי מקפים, למשל 972501234567
  email: "guy952006@gmail.com", // למשל name@example.com
  instagram: "guy_ohayonf", // שם משתמש בלי @
};

// ===== התמונות. cat: landscape | aerial | people | street | product =====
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
  { id: 21, cat: "landscape", cap: "השתקפות, לאגו די קרצה" },
  { id: 28, cat: "street",    cap: "שומר בכניסה, ברצלונה" },
  { id: 33, cat: "people",    cap: "פנים" },
  { id: 25, cat: "landscape", cap: "פרות היילנד מול הדולומיטים" },
  { id: 26, cat: "street",    cap: "מטרייה מול אורסנמיקלה, פירנצה" },
  { id: 34, cat: "people",    cap: "קריצה" },
  { id: 23, cat: "landscape", cap: "פסגה בערפל" },
  { id: 31, cat: "street",    cap: "קטנוע בתנועה" },
  { id: 27, cat: "people",    cap: "לבן על אבן" },
  { id: 35, cat: "street",    cap: "מגדל הקתדרלה, ברצלונה" },
  { id: 22, cat: "landscape", cap: "בקתה בין האורנים" },
  { id: 30, cat: "people",    cap: "אוזנייה כתומה" },
  { id: 24, cat: "street",    cap: "צהוב, פירנצה" },
  { id: 32, cat: "people",    cap: "צללית מעל ברצלונה" },
  { id: 29, cat: "street",    cap: "חלון מואר" },
  { id: 36, cat: "people",    cap: "ידיים פתוחות" },
];

// ===== סרטונים. wide = סרטון לרוחב =====
const VIDEOS = [
  { id: 9,  cap: "פודולסקי, שולחן של דגים" },
  { id: 1,  cap: "2025 במבט אחד", wide: true },
  { id: 5,  cap: "בר, קוקטיילים" },
  { id: 4,  cap: "אילן ספורט" },
  { id: 7,  cap: "דולומיטים", wide: true },
  { id: 10, cap: "מספרה" },
  { id: 6,  cap: "פורטונה, בצק טרי" },
  { id: 2,  cap: "איה נאפה", wide: true },
  { id: 8,  cap: "דוד, הופעה חיה" },
  { id: 3,  cap: "חמישה נופים, מסך אחד" },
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

// ----- סרטונים -----
const strip = document.getElementById("reel-strip");
const vbox = document.getElementById("vbox");
const vbVideo = document.getElementById("vb-video");
VIDEOS.forEach((v) => {
  const b = document.createElement("button");
  b.className = "reel" + (v.wide ? " is-wide" : "");
  b.setAttribute("aria-label", `צפייה: ${v.cap}`);
  b.innerHTML = `<video src="video/v${v.id}.mp4" poster="video/v${v.id}.jpg" muted loop playsinline preload="none"></video>
    <span class="reel-play" aria-hidden="true">▶</span><span class="reel-cap">${v.cap}</span>`;
  b.addEventListener("click", () => {
    vbVideo.src = `video/v${v.id}.mp4`;
    vbVideo.poster = `video/v${v.id}.jpg`;
    vbox.showModal();
    vbVideo.play().catch(() => {});
  });
  strip.appendChild(b);
});
// מנגנים בשקט רק את מה שעל המסך, כדי לא לטעון את כל הסרטונים בבת אחת
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vio = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const vid = e.target.querySelector("video");
    if (e.isIntersecting && !reduceMotion) vid.play().catch(() => {});
    else vid.pause();
  });
}, { threshold: 0.6 });
strip.querySelectorAll(".reel").forEach((r) => vio.observe(r));
const closeV = () => vbox.close();
vbox.querySelector(".lb-close").addEventListener("click", closeV);
vbox.addEventListener("click", (e) => { if (e.target === vbox) closeV(); });
vbox.addEventListener("close", () => { vbVideo.pause(); vbVideo.removeAttribute("src"); vbVideo.load(); });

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
