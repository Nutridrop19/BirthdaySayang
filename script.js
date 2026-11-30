/* ================= EDIT HERE ================= */
const CONFIG = {
  fallbackName: "Sayang",                 // used if no name is typed
  age: 20,
  photo: "assets/birthday-photo.jpg",     // replace this file to change the photo
  music: { enabled: true, src: "assets/birthday-music.mp3" },
  colors: { babyPink: "#ffe9f0", pastelPink: "#ffd0df", blushPink: "#ffb3cb", softRose: "#f27a9f", deepRose: "#d94f7e", cream: "#fff8ef" },
  intro: { small: "a little surprise for someone special", title: "I have something special for you...", button: "Open My Surprise ♡" },
  chat: {
    askName: "Before we start, what's your name, pretty girl? 💗", namePlaceholder: "Type your name here...",
    hello: "Yeeay, hello {name}! ♡",
    askAge: "How old are you today, birthday girl? 🎂", agePlaceholder: "Tell me your age...",
    ageReply: "TWENTY?! My pretty girl is growing up 🥹💕",
    last: "One last question...", love: "Do you love me? 🥺",
    yes: "YES, I LOVE YOU ♡", no: "NO 🙄"
  },
  noMessages: ["Eits, salah tombol 😝", "Nope! Try again hehe", "You can't escape this one ♡", "Nice try, sayang!", "Wrong answer, baby 😂"],
  kicker: "for {name} ♡",
  birthdayTitle: "Happy 20th Birthday, Sayangkuu! 🎂💕",
  birthdayMessage: [
    "Finally, you're twenty. Another year older, a little more beautiful, and somehow still the prettiest person in my eyes.",
    "Thank you for being here, for staying, for growing, and for making my days a little more meaningful just by being you.",
    "I hope this new chapter brings you so much happiness, beautiful things, and all the love you deserve.",
    "I love you, always. ♡"
  ],
  moreButton: "One more thing... 💌",
  letter: {
    teaser: "A little letter for you...", openButton: "Open Letter 💌",
    paragraphs: [
      "Happy birthday, my love jara.",
      "Thank you for still being here, even through days that weren't always easy. I know there have been moments when things felt heavy, when we had to deal with things we never expected, but I'm grateful that we kept going.",
      "I'm proud of you for making it this far. For every little thing you do, for the strength you don't always show, and for the person you're slowly becoming.",
      "At twenty, I hope you give yourself more room to grow, to rest, to dream, and to be happy. You don't have to be perfect. You don't have to have everything figured out. I just hope you never forget how precious you are.",
      "Thank you for being my favorite person, my home in the middle of a messy world, and someone I want to keep making memories with.",
      "Happy 20th birthday, sayangkuu. I love you more than these words can ever explain. ♡"
    ],
    signature: "Forever yours ♡", extra: "Epun tekipun kipun"
  }
};
/* ============== END OF EDIT AREA ============== */

const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const state = { name: CONFIG.fallbackName, age: CONFIG.age };
const fmt = t => t.replace("{name}", state.name).replace("{age}", state.age);
const C = CONFIG.chat;

// theme
const k = CONFIG.colors, rs = document.documentElement.style;
rs.setProperty("--baby", k.babyPink); rs.setProperty("--pastel", k.pastelPink); rs.setProperty("--blush", k.blushPink);
rs.setProperty("--rose", k.softRose); rs.setProperty("--deep", k.deepRose); rs.setProperty("--cream", k.cream);

// static text
$("#introSmall").textContent = CONFIG.intro.small; $("#introTitle").textContent = CONFIG.intro.title; $("#openBtn").textContent = CONFIG.intro.button;
$("#yesBtn").textContent = C.yes; $("#noBtn").textContent = C.no; $("#input").placeholder = C.namePlaceholder;
$("#bTitle").textContent = CONFIG.birthdayTitle; $("#moreBtn").textContent = CONFIG.moreButton;
$("#tease").textContent = CONFIG.letter.teaser; $("#openLetter").textContent = CONFIG.letter.openButton;

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
}

// ---------- floating hearts, sparkles, petals ----------
function floaters(n) {
  const bg = $("#bg"), chars = ["♡", "♥", "✦", "✧", "❀", "✿"];
  if (reduced) n = Math.min(n, 6);
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "fl"; s.textContent = chars[i % chars.length];
    s.style.cssText = `left:${rnd(0, 100)}%;font-size:${rnd(12, 30)}px;animation-duration:${rnd(9, 18)}s;animation-delay:${rnd(0, 10)}s;--dx:${rnd(-60, 60)}px;--rot:${rnd(-90, 90)}deg`;
    bg.appendChild(s);
  }
}
floaters(16);
function balloons() {
  const box = $("#balloons"), cols = [k.softRose, k.blushPink, k.pastelPink, k.deepRose, k.cream];
  if (box.children.length) return;
  for (let i = 0; i < 7; i++) {
    const b = document.createElement("span");
    b.className = "balloon";
    b.style.cssText = `left:${rnd(2, 92)}%;background:${cols[i % 5]};animation-duration:${rnd(12, 20)}s;animation-delay:${rnd(0, 8)}s;--dx:${rnd(-40, 40)}px;--rot:${rnd(-15, 15)}deg`;
    box.appendChild(b);
  }
}

// ---------- confetti / heart burst (canvas) ----------
const cv = $("#fx"), cx = cv.getContext("2d");
let parts = [], raf = 0;
function fit() { cv.width = innerWidth; cv.height = innerHeight; }
fit(); addEventListener("resize", fit);
function burst(n, kind, x = innerWidth / 2, y = innerHeight / 2) {
  if (reduced) n = Math.round(n / 4);
  const cols = [k.softRose, k.blushPink, k.deepRose, "#fff", "#ffd966", k.pastelPink];
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.28), s = rnd(3, 11);
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: rnd(7, 15), rot: rnd(0, 6), vr: rnd(-.3, .3), life: 1, c: cols[i % cols.length], kind });
  }
  if (!raf) raf = requestAnimationFrame(loop);
}
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.life > 0 && p.y < cv.height + 40);
  for (const p of parts) {
    p.vy += .2; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.rot += p.vr; p.life -= .008;
    cx.save(); cx.globalAlpha = Math.max(p.life, 0); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c;
    if (p.kind === "heart") { cx.font = p.r * 2 + "px serif"; cx.fillText("♥", -p.r, p.r / 2); }
    else cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
    cx.restore();
  }
  raf = parts.length ? requestAnimationFrame(loop) : 0;
}

// ---------- music (optional, safe if file missing) ----------
let audio = null;
function setupMusic() {
  if (!CONFIG.music.enabled || audio) return;
  audio = new Audio(CONFIG.music.src); audio.loop = true; audio.volume = .5;
  const btn = $("#music");
  audio.addEventListener("canplay", () => { btn.hidden = false; }, { once: true });
  audio.addEventListener("error", () => { btn.hidden = true; audio = null; });
  btn.onclick = () => { if (!audio) return; audio.paused ? audio.play().catch(() => {}) : audio.pause(); btn.classList.toggle("off", audio.paused); };
  audio.play().catch(() => {});
}

// ---------- intro ----------
$("#openBtn").addEventListener("click", async () => {
  $("#openBtn").disabled = true;
  $("#gift").classList.add("open");
  setupMusic();
  burst(40, "heart", innerWidth / 2, innerHeight / 2);
  await sleep(1100);
  show("chat"); runChat();
});

// ---------- chat ----------
const log = $("#log"), bar = $("#bar"), input = $("#input");
const toBottom = () => { log.scrollTop = log.scrollHeight; };
function bubble(text, me) {
  const b = document.createElement("div");
  b.className = "b" + (me ? " me" : ""); b.textContent = text;
  log.appendChild(b); toBottom(); return b;
}
async function say(text) {
  const t = document.createElement("div");
  t.className = "b dots"; t.innerHTML = "<i></i><i></i><i></i>";
  log.appendChild(t); toBottom();
  await sleep(700 + Math.min(text.length * 15, 800));
  t.remove(); bubble(text); await sleep(250);
}
function ask(placeholder) {
  return new Promise(resolve => {
    input.value = ""; input.placeholder = placeholder; bar.hidden = false; input.focus({ preventScroll: true });
    const submit = () => {
      const v = input.value.trim();
      if (!v) { bar.classList.add("shake"); setTimeout(() => bar.classList.remove("shake"), 400); return; }
      bar.hidden = true; bubble(v, true); resolve(v);
    };
    $("#send").onclick = submit;
    input.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); submit(); } };
  });
}
async function runChat() {
  await say(C.askName);
  state.name = await ask(C.namePlaceholder);
  await say(fmt(C.hello));
  await say(C.askAge);
  state.age = await ask(C.agePlaceholder);
  await say(fmt(C.ageReply));
  await say(C.last);
  await say(C.love);
  $("#choices").hidden = false; toBottom();
}

// ---------- runaway NO button ----------
const no = $("#noBtn"), yes = $("#yesBtn"), slot = $("#noSlot");
let escapes = 0, placed = false, lastMove = 0;
const hit = (x, y, w, h, r, pad) => x < r.right + pad && x + w > r.left - pad && y < r.bottom + pad && y + h > r.top - pad;
function runaway(e) {
  if (e && e.cancelable) e.preventDefault();
  if (e) e.stopPropagation();
  const now = Date.now(); if (now - lastMove < 250) return; lastMove = now;
  if (!placed) {
    const r = no.getBoundingClientRect();
    slot.style.width = r.width + "px"; slot.style.height = r.height + "px";
    no.style.left = r.left + "px"; no.style.top = r.top + "px"; no.classList.add("run"); placed = true;
    no.getBoundingClientRect();
  }
  escapes++;
  const w = no.offsetWidth, h = no.offsetHeight, m = 10, yr = yes.getBoundingClientRect(), cur = no.getBoundingClientRect();
  const far = Math.min(innerWidth, innerHeight) * Math.min(.2 + escapes * .02, .45);
  let x, y, i = 0;
  do {
    x = rnd(m, innerWidth - w - m); y = rnd(m, innerHeight - h - m); i++;
  } while (i < 80 && (hit(x, y, w, h, yr, 28) || Math.hypot(x - cur.left, y - cur.top) < far));
  if (hit(x, y, w, h, yr, 28)) { x = rnd(m, innerWidth - w - m); y = yr.top > innerHeight / 2 ? m : innerHeight - h - m; }
  const sc = Math.max(.8, 1 - escapes * .02) * rnd(.95, 1.05);
  no.style.left = x + "px"; no.style.top = y + "px"; no.style.transform = `rotate(${rnd(-14, 14)}deg) scale(${Math.min(sc, 1)})`;
  if (Math.random() < .65) toast(x, y, w);
}
function toast(x, y, w) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = CONFIG.noMessages[Math.floor(Math.random() * CONFIG.noMessages.length)];
  document.body.appendChild(t);
  const tw = t.offsetWidth;
  t.style.left = Math.max(8, Math.min(x + w / 2 - tw / 2, innerWidth - tw - 8)) + "px";
  t.style.top = Math.max(8, y - 36) + "px";
  setTimeout(() => t.remove(), 1500);
}
["pointerenter", "pointerdown", "mousedown", "click", "focus"].forEach(ev => no.addEventListener(ev, runaway));
no.addEventListener("touchstart", runaway, { passive: false });
no.addEventListener("touchend", e => e.preventDefault(), { passive: false });
no.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); runaway(e); } });
document.addEventListener("pointermove", e => {
  if (!placed || $("#choices").hidden) return;
  const r = no.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
  if (d < Math.min(70 + escapes * 6, 150)) runaway();
});
addEventListener("resize", () => { // keep it inside the viewport
  if (!placed) return;
  const r = no.getBoundingClientRect();
  no.style.left = Math.max(10, Math.min(r.left, innerWidth - r.width - 10)) + "px";
  no.style.top = Math.max(10, Math.min(r.top, innerHeight - r.height - 10)) + "px";
});

// ---------- YES -> reveal ----------
yes.addEventListener("click", async () => {
  yes.disabled = true; no.style.display = "none";
  burst(90, "heart"); burst(150, "confetti"); floaters(20);
  $("#flash").classList.add("on");
  await sleep(1000);
  show("reveal"); $("#flash").classList.remove("on");
  burst(120, "confetti", innerWidth / 2, innerHeight * .3);
  runReveal();
});
function runReveal() {
  balloons();
  const img = $("#photo");
  img.onerror = () => {
    if (!img.dataset.retry && window.PHOTO_FALLBACK) { img.dataset.retry = 1; img.src = window.PHOTO_FALLBACK; return; }
    img.onerror = null;
    img.src = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='400' height='500' fill='#ffd0df'/><text x='200' y='260' font-size='90' text-anchor='middle'>♡</text></svg>");
  };
  img.src = CONFIG.photo;
  $("#kicker").textContent = fmt(CONFIG.kicker);
  const box = $("#bMsg"); box.innerHTML = "";
  CONFIG.birthdayMessage.forEach((t, i) => {
    const p = document.createElement("p"); p.textContent = t; p.style.animationDelay = (2 + i * 1.4) + "s"; box.appendChild(p);
  });
  $("#moreBtn").style.animationDelay = (2 + CONFIG.birthdayMessage.length * 1.4) + "s";
}

// ---------- love letter ----------
const modal = $("#modal"), env = $("#env"), stage = $("#stage"), paper = $("#paper");
$("#moreBtn").addEventListener("click", () => {
  const L = CONFIG.letter;
  $("#letterBody").innerHTML = ""; L.paragraphs.forEach(t => { const p = document.createElement("p"); p.textContent = t; $("#letterBody").appendChild(p); });
  $("#sign").textContent = L.signature; $("#extra").textContent = L.extra || "";
  env.classList.remove("open"); stage.classList.remove("gone"); paper.hidden = true;
  modal.classList.add("show");
});
$("#openLetter").addEventListener("click", async () => {
  env.classList.add("open"); burst(25, "heart", innerWidth / 2, innerHeight / 2);
  await sleep(900);
  stage.classList.add("gone"); paper.hidden = false; paper.scrollTop = 0;
});
$("#closeLetter").addEventListener("click", () => modal.classList.remove("show"));
addEventListener("keydown", e => { if (e.key === "Escape") modal.classList.remove("show"); });
