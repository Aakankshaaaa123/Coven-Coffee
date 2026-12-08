/* =========================================================
   Coven – site behaviour and effects
   All café details come from data.js
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TEMP_LABEL = { hot: "Hot", iced: "Iced", both: "Hot / Iced", food: "Bake" };
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;

const fmt12 = t => { let [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return `${h}:${String(m).padStart(2, "0")} ${ap}`; };
const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const waLink = text => `https://wa.me/${CAFE.whatsapp}?text=${encodeURIComponent(text)}`;
const mapsLink = CAFE.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CAFE.mapsQuery)}`;
const minPrice = p => parseInt(String(p).split("/")[0], 10);
const tagHTML = i => `<span class="tag ${i.temp}">${TEMP_LABEL[i.temp]}</span>`;

/* ---------- Small illustrations (inline SVG) ---------- */
const SVG = {
  mug: (c1 = "#fffcf6", c2 = "#ec4a2c") => `<svg viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="96" cy="170" rx="78" ry="14" fill="rgba(30,26,38,.12)"/>
    <path d="M150 85c30 0 32 48 0 50" fill="none" stroke="${c1}" stroke-width="14" stroke-linecap="round"/>
    <path d="M36 70h120v58c0 26-22 40-60 40s-60-14-60-40z" fill="${c1}"/>
    <ellipse cx="96" cy="70" rx="60" ry="14" fill="${c1}"/><ellipse cx="96" cy="71" rx="50" ry="10" fill="#7a4b30"/>
    <path d="M88 66c4-6 12-5 12 1 0-6 9-7 12-1 2 5-6 10-12 13-6-3-14-8-12-13z" fill="#f3dfc6"/>
    <circle cx="66" cy="104" r="6" fill="${c2}"/><circle cx="96" cy="118" r="6" fill="${c2}"/><circle cx="126" cy="104" r="6" fill="${c2}"/><circle cx="80" cy="138" r="5" fill="${c2}"/><circle cx="112" cy="138" r="5" fill="${c2}"/>
  </svg>`,
  glass: (liquid = "#8b5a3c", top = "#f3e7d6") => `<svg viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="182" rx="54" ry="9" fill="rgba(30,26,38,.12)"/>
    <path d="M52 28h96l-12 148H64z" fill="rgba(255,255,255,.55)"/>
    <path d="M58 70h84l-9 106H67z" fill="${liquid}"/><path d="M58 70h84l-2 22H60z" fill="${top}"/>
    <rect x="70" y="96" width="24" height="24" rx="5" fill="rgba(255,255,255,.55)" transform="rotate(-12 82 108)"/>
    <rect x="102" y="108" width="22" height="22" rx="5" fill="rgba(255,255,255,.45)" transform="rotate(14 113 119)"/>
    <path d="M118 6l-10 150" stroke="#ec4a2c" stroke-width="7" stroke-linecap="round"/>
    <path d="M52 28h96" stroke="rgba(255,255,255,.9)" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  cookie: () => `<svg viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="176" rx="70" ry="10" fill="rgba(30,26,38,.12)"/>
    <circle cx="100" cy="100" r="70" fill="#d9a35f"/><circle cx="100" cy="100" r="70" fill="url(#ck)" opacity=".5"/>
    <defs><radialGradient id="ck"><stop offset=".6" stop-color="#fff0" /><stop offset="1" stop-color="#8a5a2b"/></radialGradient></defs>
    <circle cx="74" cy="78" r="9" fill="#3d2414"/><circle cx="120" cy="70" r="7" fill="#3d2414"/><circle cx="130" cy="112" r="10" fill="#3d2414"/>
    <circle cx="88" cy="124" r="8" fill="#3d2414"/><circle cx="104" cy="96" r="5" fill="#3d2414"/><circle cx="64" cy="108" r="5" fill="#3d2414"/>
  </svg>`,
};
const GRADS = [
  ["radial-gradient(circle at 50% 30%,rgba(181,166,246,.35),transparent 60%),linear-gradient(170deg,#241b33,#120d18)", "rgba(181,166,246,.45)"],
  ["radial-gradient(circle at 50% 30%,rgba(200,206,222,.38),transparent 60%),linear-gradient(170deg,#2e2016,#140d09)", "rgba(200,206,222,.45)"],
  ["radial-gradient(circle at 50% 30%,rgba(236,74,44,.32),transparent 60%),linear-gradient(170deg,#2e1611,#140a08)", "rgba(236,74,44,.4)"],
  ["radial-gradient(circle at 50% 30%,rgba(143,191,106,.3),transparent 60%),linear-gradient(170deg,#1a2416,#0d120b)", "rgba(143,191,106,.4)"],
  ["radial-gradient(circle at 50% 30%,rgba(127,196,255,.28),transparent 60%),linear-gradient(170deg,#16202c,#0b1016)", "rgba(127,196,255,.38)"],
  ["radial-gradient(circle at 50% 30%,rgba(243,166,200,.3),transparent 60%),linear-gradient(170deg,#2a1622,#140a10)", "rgba(243,166,200,.4)"],
];
const ROMAN = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
const glyphFor = (i, k) => {
  if (i.temp === "food") return SVG.cookie();
  const matcha = /matcha/i.test(i.name), choc = /chocolate|mocha/i.test(i.name), fruity = i.taste === "fruity";
  const liquid = matcha ? "#8fbf6a" : fruity ? "#f06d5a" : choc ? "#5a3423" : "#9b6845";
  if (i.temp === "iced") return SVG.glass(liquid, matcha ? "#e8f3dd" : fruity ? "#ffd6c9" : "#f3e7d6");
  return SVG.mug("#f2e4cf", k % 2 ? "#b5a6f6" : "#c5cad6");
};

/* ---------- Loader ---------- */
(() => {
  const l = $(".loader");
  if (!l) return;
  let seen = false; try { seen = sessionStorage.getItem("coven-intro"); } catch {}
  if (seen || REDUCED) { l.remove(); document.body.classList.remove("loading"); return; }
  document.body.classList.add("loading");
  addEventListener("load", () => setTimeout(() => {
    l.classList.add("done"); document.body.classList.remove("loading");
    try { sessionStorage.setItem("coven-intro", "1"); } catch {}
    setTimeout(() => l.remove(), 1300);
    document.dispatchEvent(new Event("intro-done"));
  }, 1500));
})();

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Café details ---------- */
  $$("[data-cafe]").forEach(el => { el.textContent = CAFE[el.dataset.cafe]; });
  const links = { call: `tel:${CAFE.phone.replace(/\s/g, "")}`, wa: waLink(`Hi ${CAFE.name}! I have a question.`),
    maps: mapsLink, zomato: CAFE.zomato, insta: `https://instagram.com/${CAFE.instagram}`, email: `mailto:${CAFE.email}` };
  $$("[data-link]").forEach(a => { a.href = links[a.dataset.link]; if (/^https?:/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; } });
  $$("[data-insta-handle]").forEach(el => el.textContent = "@" + CAFE.instagram);
  $$("[data-menu-count]").forEach(el => el.dataset.count = el.textContent = MENU.length);
  const map = $("#map-frame");
  if (map) map.src = `https://www.google.com/maps?q=${encodeURIComponent(CAFE.mapsQuery)}&output=embed`;

  /* Open / closed */
  $$(".open-status").forEach(status => {
    const now = new Date(), d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    const today = CAFE.hours[d];
    const open = !!today && mins >= toMin(today[0]) && mins < toMin(today[1]);
    let next = "";
    if (!open) {
      if (today && mins < toMin(today[0])) next = `opens ${fmt12(today[0])}`;
      else for (let k = 1; k <= 7; k++) { const h = CAFE.hours[(d + k) % 7]; if (h) { next = `opens ${k === 1 ? "tomorrow" : DAYS[(d + k) % 7]} ${fmt12(h[0])}`; break; } }
    }
    status.classList.add(open ? "is-open" : "is-closed");
    status.innerHTML = open ? `<span class="dot"></span> Open now <small>· till ${fmt12(today[1])}</small>` : `<span class="dot"></span> Closed <small>· ${next}</small>`;
  });
  const rating = $("#rating-badge");
  if (rating) { if (CAFE.rating) rating.innerHTML = `★ ${CAFE.rating} <small>on ${CAFE.ratingSource}</small>`; else rating.remove(); }

  /* Hours */
  $$(".hours-table").forEach(ht => {
    const today = new Date().getDay();
    ht.innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => `<tr class="${i === today ? "today" : ""}"><td>${DAYS[i]}${i === today ? " · today" : ""}</td><td>${CAFE.hours[i] ? `${fmt12(CAFE.hours[i][0])} – ${fmt12(CAFE.hours[i][1])}` : "Closed"}</td></tr>`).join("");
  });

  const copyBtn = $("#copy-address");
  if (copyBtn) copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(`${CAFE.name}, ${CAFE.address}`); copyBtn.textContent = "Copied ✓"; } catch { copyBtn.textContent = "Couldn't copy"; }
    setTimeout(() => copyBtn.textContent = "Copy address", 2000);
  });

  /* ---------- Navigation ---------- */
  const toggle = $(".nav-toggle"), nav = $(".nav-links");
  if (toggle) toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; });
  const page = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach(a => { if (a.getAttribute("href") === page) a.classList.add("active"); });
  const header = $(".site-header"), bar = $(".action-bar");
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    header.classList.toggle("scrolled", y > 30);
    header.classList.toggle("hide", y > lastY && y > 500 && !nav.classList.contains("open"));
    if (bar) bar.classList.toggle("show", y > innerHeight * .6);
    lastY = y;
  }, { passive: true });

  /* ---------- Home: signatures (horizontal scroll) ---------- */
  const track = $("#signatures");
  if (track) {
    track.innerHTML = MENU.filter(i => i.sig).map((i, k) => { const [bg, glow] = GRADS[k % GRADS.length]; return `
      <article class="sig" style="--card-bg:${bg};--card-glow:${glow}">
        <span class="corner c1">✦</span><span class="corner c2">☾</span><span class="corner c3">☾</span><span class="corner c4">✦</span>
        <div class="inner">
          <span class="num">${ROMAN[k]}</span>
          <div class="orb">${i.photo ? `<img class="orb-photo" src="${i.photo}" alt="${i.name}" loading="lazy">` : `<div class="sig-glyph">${glyphFor(i, k)}</div>`}</div>
          <h3>${i.name}</h3><p class="note">${i.note || CATEGORIES[i.cat]}</p>
          <div class="foot">${tagHTML(i)}<span class="price">₹${i.price}</span></div>
        </div>
      </article>`; }).join("");
    const sec = $(".hscroll"), sticky = $(".hscroll-sticky"), prog = $(".progress i");
    const size = () => { const dist = track.scrollWidth - innerWidth + 80; sec.style.height = `${innerHeight + Math.max(dist, 0)}px`; return dist; };
    let dist = size(); addEventListener("resize", () => dist = size());
    const onScroll = () => {
      const r = sec.getBoundingClientRect();
      const p = Math.min(Math.max(-r.top / (sec.offsetHeight - innerHeight), 0), 1);
      track.style.transform = `translateX(${-p * dist}px)`;
      if (prog) prog.style.width = `${p * 100}%`;
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---------- Home: bento categories ---------- */
  const bento = $("#categories");
  if (bento) {
    const look = {
      creations: ["big", "radial-gradient(circle at 80% 10%,rgba(236,74,44,.45),transparent 55%),linear-gradient(160deg,#2e1611,#150a08)", "rgba(236,74,44,.35)", "mug"],
      classics:  ["", "radial-gradient(circle at 80% 0%,rgba(200,206,222,.3),transparent 60%),linear-gradient(160deg,#2a1d17,#150e0b)", "rgba(200,206,222,.3)", "mug"],
      slowbar:   ["", "linear-gradient(180deg,rgba(12,16,21,.35),rgba(12,16,21,.92)),url(images/bar-espresso.jpg) center/cover", "rgba(127,196,255,.3)", "none"],
      matcha:    ["", "radial-gradient(circle at 90% 0%,rgba(143,191,106,.35),transparent 60%),linear-gradient(160deg,#1c2617,#0d120b)", "rgba(143,191,106,.35)", "glass"],
      hojicha:   ["", "radial-gradient(circle at 80% 0%,rgba(213,167,124,.35),transparent 60%),linear-gradient(160deg,#2c2018,#150f0b)", "rgba(213,167,124,.3)", "mug"],
      chocolate: ["", "radial-gradient(circle at 80% 0%,rgba(160,96,60,.45),transparent 60%),linear-gradient(160deg,#2b1810,#140b07)", "rgba(160,96,60,.4)", "mug"],
      refreshers:["", "radial-gradient(circle at 80% 0%,rgba(181,166,246,.35),transparent 60%),linear-gradient(160deg,#231b33,#110d18)", "rgba(181,166,246,.35)", "glass"],
      bakes:     ["wide", "linear-gradient(90deg,rgba(22,17,10,.95),rgba(22,17,10,.35)),url(images/bakes-1.jpg) center/cover", "rgba(205,212,228,.3)", "none"] };
    bento.innerHTML = Object.entries(CATEGORIES).map(([k, label], n) => {
      const items = MENU.filter(i => i.cat === k), [cls, bg, glow, art] = look[k];
      return `<a class="reveal ${cls}" style="--bg:${bg};--glowc:${glow};--d:${n * 60}ms" href="menu.html#${k}">
        ${art === "none" ? "" : `<div class="bg-glyph">${art === "cookie" ? SVG.cookie() : art === "glass" ? SVG.glass(k === "matcha" ? "#8fbf6a" : k === "refreshers" ? "#f06d5a" : "#9b6845") : SVG.mug("#f2e4cf", "#c5cad6")}</div>`}
        <div><h3>${label}</h3><ul class="peek">${items.slice(0, cls === "big" ? 5 : 2).map(i => `<li>${i.name}</li>`).join("")}</ul></div>
        <div class="meta"><span>${items.length} items · from ₹${Math.min(...items.map(i => minPrice(i.price)))}</span><span class="go">↗</span></div></a>`;
    }).join("");
  }

  /* ---------- Home: drink finder ---------- */
  const finder = $("#finder");
  if (finder) {
    const FAMILY = { coffee: ["creations", "classics", "slowbar"], tea: ["matcha", "hojicha"], other: ["chocolate", "refreshers"] };
    const pick = { family: "coffee", temp: "iced", taste: "sweet" };
    const run = () => {
      let pool = MENU.filter(i => FAMILY[pick.family].includes(i.cat) && (i.temp === pick.temp || i.temp === "both"));
      if (!pool.length) pool = MENU.filter(i => FAMILY[pick.family].includes(i.cat));
      const ranked = pool.map(i => ({ i, s: (i.taste === pick.taste ? 10 : 0) + (i.sig ? 3 : 0) + Math.random() * 2.5 })).sort((a, b) => b.s - a.s).map(x => x.i);
      const [top, ...rest] = ranked;
      $("#result").innerHTML = `<div class="r-in">
        ${top.photo ? `<img class="result-photo" src="${top.photo}" alt="${top.name}">` : `<div class="result-cup">${glyphFor(top, 1)}</div>`}
        <span class="pick-label">☾ The cards have chosen ☾</span>
        <h3>${top.name}</h3>
        <div class="meta">${tagHTML(top)}<span class="tag">${CATEGORIES[top.cat]}</span>${top.sig ? '<span class="tag">✦ Signature</span>' : ""}</div>
        ${top.note ? `<p style="margin-top:.8rem;color:var(--ink-2)">${top.note}</p>` : ""}
        <div class="p">₹${top.price}</div>
        <div class="hero-actions">
          <a class="btn btn-red btn-sm" href="menu.html#${top.cat}">See it on the menu</a>
          <button class="btn btn-sm" id="reroll">Draw again ✦</button>
        </div>
        ${rest.length ? `<div class="also">Also try <b>${rest.slice(0, 2).map(a => a.name).join("</b> or <b>")}</b></div>` : ""}
        <p class="natasha">Still not sure? Ask Natasha at the counter.</p></div>`;
      $("#reroll").addEventListener("click", run);
    };
    $$(".chips", finder).forEach(group => $$(".chip", group).forEach(chip => chip.addEventListener("click", () => {
      $$(".chip", group).forEach(c => c.classList.remove("on")); chip.classList.add("on"); pick[group.dataset.q] = chip.dataset.v; run();
    })));
    run();
  }

  /* ---------- Gallery ---------- */
  const gal = $("#gallery");
  if (gal) {
    const ars = ["4/5", "1/1", "3/4", "4/3", "4/5", "1/1"];
    const draw = cat => {
      gal.innerHTML = GALLERY.filter(g => cat === "all" || g.cat === cat).map((g, k) => {
        const art = g.cat === "bakes" ? SVG.cookie() : g.cat === "drinks" ? (k % 2 ? SVG.glass() : SVG.mug()) : SVG.mug("#f2e4cf", "#b5a6f6");
        return `<figure class="g-item" style="animation-delay:${k * 70}ms"><div class="g-img" style="--ar:${ars[k % ars.length]};--grad:${GRADS[k % GRADS.length][0]}">
          <img src="${g.src}" alt="${g.caption}" loading="lazy" onerror="this.parentElement.classList.add('ph');this.insertAdjacentHTML('afterend','<div class=ph-art>'+this.dataset.art+'</div>');this.remove()" data-art='${art.replace(/'/g, "&#39;")}'>
          </div><figcaption>${g.caption}</figcaption></figure>`;
      }).join("");
    };
    draw("all"); tabs("#gallery-tabs", draw);
  }

  /* ---------- Reviews ---------- */
  const rv = $("#reviews");
  if (rv) {
    if (REVIEWS.length) rv.innerHTML = REVIEWS.map(r => `<div class="card review reveal"><div class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p>“${r.text}”</p><p class="who">${r.name} · ${r.source}</p></div>`).join("");
    else $("#reviews-section").classList.add("no-reviews");
  }

  /* ---------- Full menu page ---------- */
  const body = $("#menu-body");
  if (body) {
    const state = { cat: "all", temp: "all", sig: false, q: "" };
    $("#menu-tabs").innerHTML = `<button class="active" data-cat="all">All</button>` + Object.entries(CATEGORIES).map(([k, l]) => `<button data-cat="${k}">${l}</button>`).join("");
    const draw = () => {
      const match = i => (state.cat === "all" || i.cat === state.cat) && (state.temp === "all" || i.temp === state.temp || i.temp === "both") &&
        (!state.sig || i.sig) && (i.name + " " + (i.note || "") + " " + CATEGORIES[i.cat]).toLowerCase().includes(state.q);
      let total = 0;
      const html = Object.entries(CATEGORIES).map(([k, label]) => {
        const items = MENU.filter(i => i.cat === k && match(i));
        total += items.length;
        if (!items.length) return "";
        return `<div class="menu-group" id="${k}"><div class="menu-group-head"><h2>${label}</h2><span class="count">${items.length}</span><span class="line"></span></div>
          <div class="items">${items.map((i, n) => `<div class="item" style="--i:${n}"><h4>${i.name.trim()}${i.sig ? '<span class="star">✦</span>' : ""}</h4>
            <span class="amt">₹${i.price}</span>${i.note ? `<p>${i.note}</p>` : ""}<div class="tags">${tagHTML(i)}</div></div>`).join("")}</div></div>`;
      }).join("");
      body.innerHTML = html || `<p class="empty">Nothing matches “${state.q}”. Try another word, or ask Natasha!</p>`;
      $("#menu-count").textContent = `${total} of ${MENU.length} items`;
    };
    const toTop = () => { const t = $(".menu-body").offsetTop - 150; if (scrollY > t) scrollTo({ top: t, behavior: "smooth" }); };
    tabs("#menu-tabs", c => { state.cat = c; draw(); toTop(); });
    $$("#temp-seg button").forEach(b => b.addEventListener("click", () => { $$("#temp-seg button").forEach(x => x.classList.remove("on")); b.classList.add("on"); state.temp = b.dataset.t; draw(); }));
    $("#sig-toggle").addEventListener("click", e => { state.sig = !state.sig; e.currentTarget.classList.toggle("on", state.sig); draw(); });
    $("#menu-search").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); draw(); });
    const hash = location.hash.slice(1);
    if (CATEGORIES[hash]) { state.cat = hash; $$("#menu-tabs button").forEach(b => b.classList.toggle("active", b.dataset.cat === hash)); }
    draw();
  }

  /* ---------- Reservation → WhatsApp ---------- */
  const res = $("#reserve-form");
  if (res) {
    const time = $("#res-time");
    const openDay = Object.values(CAFE.hours).find(Boolean);
    for (let m = toMin(openDay[0]); m <= toMin(openDay[1]) - 60; m += 30) {
      const t = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
      time.insertAdjacentHTML("beforeend", `<option>${fmt12(t)}</option>`);
    }
    const date = $("#res-date"); const t0 = new Date(); date.min = `${t0.getFullYear()}-${String(t0.getMonth() + 1).padStart(2, "0")}-${String(t0.getDate()).padStart(2, "0")}`;
    res.addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#res-name").value.trim(), err = $("#res-err");
      if (name.length < 2 || !date.value) { err.textContent = "Please add your name and pick a date."; return; }
      const [yy, mm, dd] = date.value.split("-").map(Number);
      if (!CAFE.hours[new Date(yy, mm - 1, dd).getDay()]) { err.textContent = "We're closed that day. Please pick another date."; return; }
      err.textContent = "";
      const d = new Date(yy, mm - 1, dd).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }), note = $("#res-note").value.trim();
      openLink(waLink(`Hi Coven! I'd like to reserve a table.\nName: ${name}\nGuests: ${$("#res-guests").value}\nDate: ${d}\nTime: ${time.value}${note ? `\nNote: ${note}` : ""}`), "_blank");
    });
  }

  /* ---------- Contact form ---------- */
  const form = $("#contact-form");
  if (form) {
    const setErr = (id, m) => { $(`#${id}-err`).textContent = m; };
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.name.value.trim(), email = form.email.value.trim(), phone = form.phone.value.trim(), msg = form.message.value.trim();
      let ok = true; ["name", "email", "phone", "message"].forEach(k => setErr(k, ""));
      if (name.length < 2) { setErr("name", "Please enter your name."); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr("email", "Please enter a valid email."); ok = false; }
      if (phone && !/^[0-9+\s-]{10,15}$/.test(phone)) { setErr("phone", "Please enter a valid phone number."); ok = false; }
      if (msg.length < 10) { setErr("message", "Tell us a little more (at least 10 characters)."); ok = false; }
      if (!ok) return;
      const box = $("#form-success");
      box.innerHTML = `Thanks, ${name.split(" ")[0]}! Tap below to send your enquiry straight to Coven on WhatsApp.<br>
        <a class="btn btn-red btn-sm" style="margin-top:.9rem" target="_blank" rel="noopener" href="${waLink(`Hi Coven! ${form.type.value}\nName: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ""}\n\n${msg}`)}">Send on WhatsApp</a>`;
      box.classList.add("show");
    });
  }

  /* =========================================================
     EFFECTS
     ========================================================= */
  /* Split headings into words that slide up */
  $$(".split").forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const w = document.createElement("span"); w.className = "w";
          const s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== "BR") {
        if (n.classList.contains("script")) { const w = document.createElement("span"); w.className = "w"; const s = document.createElement("span"); s.style.setProperty("--i", i++);
          n.replaceWith(w); s.append(n); w.append(s); } else walk(n);
      }
    });
    walk(el);
  });

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible", "in"); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  const startReveal = () => $$(".reveal, .split").forEach(el => io.observe(el));
  if ($(".loader") && !REDUCED) document.addEventListener("intro-done", () => setTimeout(startReveal, 250), { once: true }); else startReveal();

  /* Statement: each word lights up as you scroll past */
  const st = $(".statement");
  if (st) {
    st.innerHTML = st.innerHTML.replace(/<em>(.*?)<\/em>|([^\s<]+)/g, (m, hl, w) => hl ? hl.split(" ").map(x => `<span class="sw hl">${x}</span>`).join(" ") : `<span class="sw">${w}</span>`);
    const words = $$(".sw", st);
    const light = () => { const r = st.getBoundingClientRect(); const p = Math.min(Math.max((innerHeight * .85 - r.top) / (r.height + innerHeight * .35), 0), 1);
      const n = Math.floor(p * words.length * 1.05); words.forEach((w, k) => w.classList.toggle("lit", k < n)); };
    addEventListener("scroll", light, { passive: true }); light();
  }

  /* Count-up numbers */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const end = +e.target.dataset.count, t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$("[data-count]").forEach(el => cio.observe(el));

  if (FINE && !REDUCED) {
    /* Custom cursor */
    const c = $(".cursor"), d = $(".cursor-dot");
    if (c) {
      let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
      addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; });
      const loop = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; c.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); }; loop();
      document.addEventListener("mouseover", e => c.classList.toggle("hover", !!e.target.closest("a, button, .chip, input, select, textarea")));
    }
    /* Magnetic buttons */
    $$(".btn, .go").forEach(b => {
      b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener("mouseleave", () => b.style.transform = "");
    });
    /* 3D tilt on cards */
    $$(".tilt").forEach(t => {
      t.addEventListener("mousemove", e => { const r = t.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        t.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`; });
      t.addEventListener("mouseleave", () => t.style.transform = "");
    });
    /* Hero parallax with the mouse */
    const hero = $(".hero");
    if (hero) hero.addEventListener("mousemove", e => {
      const px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
      $$("[data-depth]", hero).forEach(el => { const dp = +el.dataset.depth; el.style.translate = `${px * dp}px ${py * dp}px`; });
    });
  }

  /* Starfield: twinkling stars in hero areas */
  $$(".stars").forEach(cv => {
    const ctx = cv.getContext("2d"); let W, H, stars = [];
    const size = () => { const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round(W * H / 5200) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .2, p: Math.random() * 6.28, s: .5 + Math.random() * 1.5 })); };
    const starRO = new ResizeObserver(size); starRO.observe(cv); size();
    const draw = t => { ctx.clearRect(0, 0, W, H);
      for (const s of stars) { const a = .25 + .75 * Math.abs(Math.sin(s.p + t / 1000 * s.s)); ctx.globalAlpha = a; ctx.fillStyle = s.r > 1.1 ? "#eef1f7" : "#f2e4cf"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill(); }
      if (!REDUCED) requestAnimationFrame(draw); };
    requestAnimationFrame(draw);
  });

  /* Candle light that follows the cursor */
  const candle = $(".candle");
  if (candle && FINE && !REDUCED) addEventListener("mousemove", e => { candle.style.setProperty("--mx", e.clientX + "px"); candle.style.setProperty("--my", e.clientY + "px"); });

  /* Library shelf: tap a book to pull it out */
  $$(".book").forEach(b => b.addEventListener("click", () => { const on = b.classList.contains("out"); $$(".book").forEach(x => x.classList.remove("out")); if (!on) b.classList.add("out"); }));

  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
});

function openLink(url) { const w = window.open(url, "_blank"); if (!w) location.href = url; }
function tabs(sel, onPick) {
  $$(`${sel} button`).forEach(b => b.addEventListener("click", () => { $$(`${sel} button`).forEach(x => x.classList.remove("active")); b.classList.add("active"); onPick(b.dataset.cat); }));
}
