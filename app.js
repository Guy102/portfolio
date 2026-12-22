// קישור בלי # תמיד נפתח בראש העמוד (באנימציה), גם אם הדפדפן זוכר מיקום גלילה ישן
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (!location.hash) addEventListener("load", () => scrollTo({ top: 0, behavior: "instant" }));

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
  { id: 37, cat: "product",   cap: "צ'ימיצ'ורי על רוסטביף, Simple" },
  { id: 16, cat: "people",    cap: "קשת גותית, רודוס" },
  { id: 3,  cat: "landscape", cap: "לגש מול הדולומיטים" },
  { id: 52, cat: "aerial",    cap: "אירוע מלמעלה בשקיעה" },
  { id: 9,  cat: "aerial",    cap: "סירות עץ, לאגו די בראייס" },
  { id: 13, cat: "people",    cap: "מעיין טורקיז" },
  { id: 45, cat: "product",   cap: "קוקטייל לבן עם הדר מיובש" },
  { id: 6,  cat: "landscape", cap: "רכס קדיני די מיזורינה" },
  { id: 12, cat: "product",   cap: "קוקטייל אדום" },
  { id: 38, cat: "product",   cap: "רגע של אש, Simple" },
  { id: 2,  cat: "landscape", cap: "בקתה באחו" },
  { id: 19, cat: "aerial",    cap: "וארנה, אגם קומו" },
  { id: 50, cat: "people",    cap: "חיבוק באירוע" },
  { id: 5,  cat: "people",    cap: "לאגו די סוראפיס" },
  { id: 15, cat: "landscape", cap: "שקיעה" },
  { id: 39, cat: "product",   cap: "הכריך המלא, Simple" },
  { id: 8,  cat: "aerial",    cap: "שחייה בים פתוח" },
  { id: 20, cat: "people",    cap: "מסדרון פיגומים, מילאנו" },
  { id: 47, cat: "product",   cap: "מזיגה, בר" },
  { id: 10, cat: "landscape", cap: "אחו מול הסקיליאר" },
  { id: 17, cat: "people",    cap: "דלת 169, רומא" },
  { id: 53, cat: "aerial",    cap: "שמשיות מלמעלה" },
  { id: 11, cat: "people",    cap: "שקט ליד המאגר" },
  { id: 21, cat: "landscape", cap: "השתקפות, לאגו די קרצה" },
  { id: 40, cat: "product",   cap: "מבער מעל הקערה" },
  { id: 28, cat: "street",    cap: "שומר בכניסה, ברצלונה" },
  { id: 33, cat: "people",    cap: "פנים" },
  { id: 46, cat: "people",    cap: "ברמנית בעבודה" },
  { id: 25, cat: "landscape", cap: "פרות היילנד מול הדולומיטים" },
  { id: 26, cat: "street",    cap: "מטרייה מול אורסנמיקלה, פירנצה" },
  { id: 51, cat: "people",    cap: "שולחן ארוך בצל" },
  { id: 34, cat: "people",    cap: "קריצה" },
  { id: 23, cat: "landscape", cap: "פסגה בערפל" },
  { id: 41, cat: "product",   cap: "כריך עוף, Simple" },
  { id: 31, cat: "street",    cap: "קטנוע בתנועה" },
  { id: 27, cat: "people",    cap: "לבן על אבן" },
  { id: 49, cat: "aerial",    cap: "אירוע בין השדות" },
  { id: 35, cat: "street",    cap: "מגדל הקתדרלה, ברצלונה" },
  { id: 22, cat: "landscape", cap: "בקתה בין האורנים" },
  { id: 43, cat: "product",   cap: "כרוב אדום טרי" },
  { id: 30, cat: "people",    cap: "אוזנייה כתומה" },
  { id: 24, cat: "street",    cap: "צהוב, פירנצה" },
  { id: 48, cat: "people",    cap: "הגשה מעל הבר" },
  { id: 32, cat: "people",    cap: "צללית מעל ברצלונה" },
  { id: 29, cat: "street",    cap: "חלון מואר" },
  { id: 42, cat: "product",   cap: "מגש כריכים" },
  { id: 36, cat: "people",    cap: "ידיים פתוחות" },
  { id: 54, cat: "people",    cap: "שמלה לבנה על השטיחים" },
  { id: 44, cat: "product",   cap: "בצל כבוש וירוקים" },
];

// ===== סרטונים. wide = סרטון לרוחב =====
const VIDEOS = [
  { id: 14, cap: "NIKO, סנדוויץ' שופ" },
  { id: 15, cap: "NIKO, הכריכים" },
  { id: 12, cap: "Simple, כריך מההתחלה" },
  { id: 1,  cap: "2025 במבט אחד", wide: true },
  { id: 11, cap: "אירוע בין הכרמים" },
  { id: 4,  cap: "אילן ספורט" },
  { id: 13, cap: "Simple, אש ובשר" },
  { id: 7,  cap: "דולומיטים", wide: true },
  { id: 5,  cap: "בר, קוקטיילים" },
  { id: 10, cap: "מספרה" },
  { id: 9,  cap: "פודולסקי, שולחן של דגים" },
  { id: 2,  cap: "איה נאפה", wide: true },
  { id: 6,  cap: "פורטונה, בצק טרי" },
  { id: 8,  cap: "דוד, הופעה חיה" },
  { id: 3,  cap: "חמישה נופים, מסך אחד" },
];

const grid = document.getElementById("grid");
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
let visible = [];
let current = 0;

// ----- קיר התמונות בפתיח: עמודות נעות על משטח מוטה, נותן תחושת עומק -----
(() => {
  const wall = document.getElementById("wall");
  if (!wall) return;
  const ids = PHOTOS.map((p) => p.id);
  const COLS = 12, PER = 14, GAP = 16;
  const picks = [];
  for (let c = 0; c < COLS; c++) {
    const col = document.createElement("div");
    col.className = "wall-col";
    col.style.setProperty("--d", `${60 + (c * 13) % 40}s`);
    const pick = [];
    for (let i = 0; i < PER; i++) pick.push(ids[(c * 7 + i * 3) % ids.length]);
    picks.push(pick);
    wall.appendChild(col);
  }
  // הלולאה זזה בדיוק חצי עמודה ואז מתחילה מחדש, אז שני החצאים חייבים להיות זהים
  // וכל חצי ארוך מהמשטח; אחרת בסוף הסיבוב רואים חור וקפיצה (קרה בטלפון, שם התמונות קטנות)
  let reps = 0, lastW = 0;
  function fill() {
    const gap = parseFloat(getComputedStyle(wall).columnGap) || GAP;
    const colW = (wall.offsetWidth - gap * (COLS - 1)) / COLS;
    const setH = PER * (colW * 0.75 + gap);
    const need = Math.max(1, Math.ceil((wall.offsetHeight * 1.25) / setH));
    if (need === reps) return;
    reps = need;
    [...wall.children].forEach((col, c) => {
      const half = Array.from({ length: reps }, () => picks[c]).flat();
      col.replaceChildren(...[...half, ...half].map((id) => {
        const im = new Image();
        im.src = `img/wall/p${id}.jpg`; im.alt = ""; im.decoding = "async";
        return im;
      }));
    });
  }
  fill();
  // ספלאש: יורד כשכל תמונות הקיר (כל אחת פעם אחת) נטענו, ולכל היותר אחרי 1.8 שניות
  const done = () => document.documentElement.classList.add("loaded");
  const seen = new Set(), waits = [];
  wall.querySelectorAll("img").forEach((im) => {
    if (seen.has(im.src)) return; seen.add(im.src);
    waits.push(im.decode ? im.decode().catch(() => {}) : Promise.resolve());
  });
  Promise.race([Promise.all(waits), new Promise((r) => setTimeout(r, 1800))]).then(done);
  // רק כשהרוחב באמת משתנה (בטלפון שורת הכתובת משנה רק את הגובה בזמן גלילה)
addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; fill(); } });
  // הטיה קלה אחרי העכבר
  const hero = document.querySelector(".hero");
  if (matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      wall.style.setProperty("--ry", `${x * 10}deg`);
      wall.style.setProperty("--rx", `${26 - y * 8}deg`);
    });
    hero.addEventListener("pointerleave", () => { wall.style.removeProperty("--ry"); wall.style.removeProperty("--rx"); });
  }
})();

// ----- גלריה -----
PHOTOS.forEach((p) => {
  const b = document.createElement("button");
  b.className = "tile";
  b.dataset.cat = p.cat;
  b.dataset.id = p.id;
  b.setAttribute("aria-label", `הגדלה: ${p.cap}`);
  b.innerHTML = `<img src="img/thumb/p${p.id}.jpg" alt="${p.cap}" loading="lazy">`;
  b.addEventListener("click", () => open(p.id));
  grid.appendChild(b);
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  });
}, { rootMargin: "0px 0px -10% 0px" });
// השהיה מדורגת לפי עמודה, כדי שהתמונות באותה שורה יופיעו אחת אחרי השנייה
grid.querySelectorAll(".tile").forEach((t, i) => { t.style.transitionDelay = `${(i % 3) * 100}ms`; });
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
    collapse(false);
  });
});

// ----- קיפול: מציגים רק כמה תמונות, והשאר נפתח בכפתור -----
const moreBtn = document.getElementById("more");
const fold = () => (matchMedia("(max-width: 820px)").matches ? 6 : 9);
let expanded = false;
function applyFold() {
  const shown = [...grid.querySelectorAll(".tile:not(.is-hidden)")];
  shown.forEach((t, i) => t.classList.toggle("is-extra", !expanded && i >= fold()));
  grid.querySelectorAll(".tile.is-hidden").forEach((t) => t.classList.remove("is-extra"));
  moreBtn.hidden = shown.length <= fold();
  moreBtn.textContent = expanded ? "פחות" : `לכל העבודות (${shown.length})`;
  moreBtn.setAttribute("aria-expanded", expanded);
}
function collapse(scroll) {
  expanded = false;
  applyFold();
  if (scroll) smoothTo(document.getElementById("work"));
}
moreBtn.addEventListener("click", () => {
  if (expanded) return collapse(true);
  expanded = true;
  applyFold();
});
matchMedia("(max-width: 820px)").addEventListener("change", applyFold);
applyFold();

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
  lbCap.textContent = "";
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
// ברצועה מנגנים תצוגה מקדימה קלה (v*-p.mp4: 8 שניות, 540p, בלי קול); המלא נטען רק בלחיצה
// כל סרטון נכנס פעמיים: העותק השני ממשיך את הלולאה כך שאין רגע ריק
[...VIDEOS, ...VIDEOS].forEach((v, i) => {
  const copy = i >= VIDEOS.length;
  const b = document.createElement("button");
  b.className = "reel" + (v.wide ? " is-wide" : "");
  b.setAttribute("aria-label", `צפייה: ${v.cap}`);
  if (copy) { b.setAttribute("aria-hidden", "true"); b.tabIndex = -1; }
  // התמונה יושבת מתחת לסרטון: באייפון הפוסטר נעלם ברגע שמתחילים לנגן, והסרטון נחשף רק כשהוא באמת מתנגן
  b.innerHTML = `<img class="reel-poster" src="video/v${v.id}.jpg" alt="" decoding="async">
    <video src="video/v${v.id}-p.mp4" muted loop playsinline preload="none"></video>
    <span class="reel-play" aria-hidden="true">▶</span>`;
  b.addEventListener("click", () => {
    vbVideo.src = `video/v${v.id}.mp4`;
    vbVideo.poster = `video/v${v.id}.jpg`;
    vbox.showModal();
    vbVideo.play().catch(() => {});
  });
  const vid = b.querySelector("video");
  vid.addEventListener("playing", () => b.classList.add("is-playing"));
  strip.appendChild(b);
});
// מהירות קבועה של כ-50 פיקסלים בשנייה, בלי קשר לגודל המסך
// בטלפון, גלילה מסתירה ומחזירה את שורת הכתובת וזה נחשב "שינוי גודל"; שינוי משך באמצע ריצה מקפיץ את הפס,
// לכן שומרים את הנקודה היחסית שבה הפס נמצא ומחזירים אותו אליה אחרי העדכון
let loopDur = 0;
const setLoopSpeed = () => {
  const dur = Math.round((strip.scrollWidth / 2 / 80) * 1000);
  if (!dur || Math.abs(dur - loopDur) < 50) return;
  const anim = strip.getAnimations()[0];
  const frac = anim && loopDur ? (anim.currentTime % loopDur) / loopDur : 0;
  loopDur = dur;
  strip.style.setProperty("--loop-dur", `${dur}ms`);
  const next = strip.getAnimations()[0];
  if (next && frac) next.currentTime = frac * dur;
};
addEventListener("load", setLoopSpeed);
addEventListener("resize", setLoopSpeed);
setLoopSpeed();
// מנגנים בשקט רק את מה שעל המסך, כדי לא לטעון את כל הסרטונים בבת אחת
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vio = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const vid = e.target.querySelector("video");
    if (e.isIntersecting && !reduceMotion) vid.play().catch(() => {});
    else vid.pause();
  });
}, { threshold: 0, rootMargin: "0px 60% 0px 60%" }); // מתחילים לטעון קצת לפני שהסרטון נכנס למסך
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
// אייקונים כ-SVG בתוך הקוד: בלי ספרייה חיצונית, והצבע נלקח מ-currentColor
const ICONS = {
  whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.09.81.83-3.01-.2-.31a8.2 8.2 0 1 1 6.94 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.07a6.7 6.7 0 0 1-3.37-2.95c-.25-.44.25-.41.72-1.36.08-.16.04-.3-.02-.42l-.75-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2.02 4.7 4.7 0 0 0 .99 2.5 10.8 10.8 0 0 0 4.14 3.65c1.54.67 2.15.72 2.92.6.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.11-.22-.17-.47-.3Z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>`,
};
const links = [];
if (CONTACT.whatsapp) links.push(["whatsapp", "וואטסאפ", `https://wa.me/${CONTACT.whatsapp}`, "+" + CONTACT.whatsapp]);
if (CONTACT.email) links.push(["email", "אימייל", `mailto:${CONTACT.email}`, CONTACT.email]);
if (CONTACT.instagram) links.push(["instagram", "אינסטגרם", `https://instagram.com/${CONTACT.instagram}`, "@" + CONTACT.instagram]);
direct.innerHTML = links.length
  ? links.map(([k, l, h, s]) => `<a href="${h}" target="_blank" rel="noopener"><span class="d-label"><span class="d-icon">${ICONS[k]}</span>${l}</span><small>${s}</small></a>`).join("")
  : `<p class="pending">פרטי הקשר יופיעו כאן בקרוב.</p>`;

document.getElementById("year").textContent = new Date().getFullYear();

// ===== פייד-אין בגלילה לכל חלקי העמוד =====
const REVEAL = ".section-head, .reel-strip, .about-img, .about-text, .steps li, .statement > *, .contact-intro, .footer";
const rio = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); rio.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(REVEAL).forEach((el, i) => {
  el.classList.add("reveal");
  if (el.matches(".steps li")) el.style.transitionDelay = `${[...el.parentNode.children].indexOf(el) * 90}ms`;
  rio.observe(el);
});

// ===== כפתור וואטסאפ צף במובייל: מופיע אחרי התמונה העליונה, נעלם ליד אזור יצירת הקשר =====
const wa = document.getElementById("wa-float");
if (wa && CONTACT.whatsapp) {
  wa.href = `https://wa.me/${CONTACT.whatsapp}`;
  wa.innerHTML = ICONS.whatsapp;
  const heroEl = document.querySelector(".hero"), contactEl = document.getElementById("contact");
  const toggleWa = () => {
    const pastHero = heroEl.getBoundingClientRect().bottom < 0;
    const nearContact = contactEl.getBoundingClientRect().top < innerHeight * 0.8;
    wa.classList.toggle("is-on", pastHero && !nearContact);
  };
  addEventListener("scroll", toggleWa, { passive: true });
  toggleWa();
} else if (wa) wa.remove();

// ----- גלילה חלקה לקישורי עוגן: בקרה מלאה על המהירות, זהה בכל דפדפן -----
// easeInOutCubic על זמן מעוות: התחלה רכה, רוב הדרך מוקדם, וזנב האטה ארוך עד עצירה רכה
const cubic = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const easeInOut = (t) => cubic(1 - (1 - t) * (1 - t));
let scrollAnim = 0;
function smoothTo(el) {
  const navH = document.querySelector(".nav")?.offsetHeight || 0;
  const start = scrollY;
  const maxY = document.documentElement.scrollHeight - innerHeight;
  const end = Math.min(maxY, Math.max(0, el.getBoundingClientRect().top + scrollY - navH));
  const dist = end - start;
  if (reduceMotion || Math.abs(dist) < 2) return window.scrollTo(0, end);
  const dur = Math.min(1700, 600 + Math.abs(dist) * 0.25);
  const t0 = performance.now();
  const html = document.documentElement;
  html.style.scrollBehavior = "auto";
  cancelAnimationFrame(scrollAnim);
  const step = (now) => {
    const t = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, start + dist * easeInOut(t));
    if (t < 1) scrollAnim = requestAnimationFrame(step);
    else html.style.scrollBehavior = "";
  };
  scrollAnim = requestAnimationFrame(step);
}
// עוצרים את האנימציה אם המשתמש גולל בעצמו
["wheel", "touchstart", "keydown"].forEach((ev) =>
  addEventListener(ev, () => cancelAnimationFrame(scrollAnim), { passive: true })
);
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const el = document.querySelector(a.getAttribute("href"));
    if (!el) return;
    e.preventDefault();
    smoothTo(el);
    history.pushState(null, "", a.getAttribute("href"));
  });
});
