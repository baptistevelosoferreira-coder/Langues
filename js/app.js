/* =========================================================================
   LINGUA LAVA — interface
   ========================================================================= */
(function () {
  "use strict";
  const E = window.Engine;
  const DATA = window.LANG_DATA;
  /* ---------- Profils : chaque personne a sa propre progression sur le même navigateur ---------- */
  const PKEY = "lingualava.profiles", CURKEY = "lingualava.profile";
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const lsDel = (k) => { try { localStorage.removeItem(k); } catch (e) { } };
  const stateKey = (id) => id === "main" ? "lingualava.v1" : "lingualava.v1." + id;
  const apiKeyKey = (id) => id === "main" ? "lingualava.apikey" : "lingualava.apikey." + id;
  function profiles() {
    try { const p = JSON.parse(lsGet(PKEY)); if (Array.isArray(p) && p.length) return p; } catch (e) { }
    let name = ""; try { name = (JSON.parse(lsGet(stateKey("main"))) || {}).name || ""; } catch (e) { }
    return [{ id: "main", name }];
  }
  let PID = lsGet(CURKEY) || "main";
  if (!profiles().some(p => p.id === PID)) PID = "main";
  // Lien personnel : …/index.html?profil=Etienne ouvre (ou crée) le profil « Etienne »
  (function () {
    let want = null; try { want = new URLSearchParams(location.search).get("profil"); } catch (e) { }
    if (!want || !(want = want.trim().slice(0, 30))) return;
    const list = profiles(), norm = (x) => (x || "").trim().toLowerCase();
    let p = list.find(x => norm(x.name) === norm(want));
    if (!p) {
      p = { id: "p" + Date.now().toString(36), name: want }; list.push(p);
      lsSet(PKEY, JSON.stringify(list)); lsSet(stateKey(p.id), JSON.stringify({ name: want }));
    }
    PID = p.id; lsSet(CURKEY, PID);
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) { }
  })();
  const KEY = stateKey(PID), AKEY = apiKeyKey(PID);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ====================== ÉTAT ====================== */
  const DEFAULT = {
    v: 3, name: "", onboarded: false, current: "pt", theme: "bases",
    settings: { sound: true, slow: false, goal: 50, look: "light", motion: true },
    langs: {}, activity: {}, streak: { count: 0, last: null, best: 0 }, badges: {}
  };
  if (!lsGet(PKEY)) lsSet(PKEY, JSON.stringify(profiles()));
  let S = load();
  if ((S.v || 1) < 2) { S.v = 2; S.theme = "bases"; }
  if (S.v < 3) { S.v = 3; S.settings.look = "light"; }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) return Object.assign(structuredClone(DEFAULT), JSON.parse(raw)); } catch (e) { }
    return structuredClone(DEFAULT);
  }
  const THEMES = [
    { k: "bases", label: "🌱 Les bases", title: "Les bases 🌱", desc: "On part de zéro : saluer, compter, parler de toi, de ta famille, de ta journée, puis raconter au passé. Idéal pour poser des fondations solides." },
    { k: "daily", label: "🏡 Quotidien", title: "Vie quotidienne 🏡", desc: "La vie de tous les jours : courses, maison et colocation, météo et sorties, téléphone, rendez-vous et opinions." },
    { k: "pro", label: "💼 Pro", title: "Pro marketing 💼", desc: "Le vocabulaire et les situations de ton master marketing opérationnel & digital : campagnes, KPI, SEO, e-mails, réunions, pitch, négociation." },
    { k: "life", label: "🧭 Débrouille", title: "Débrouille 🧭", desc: "S'installer et voyager : transports, restos, logement et banque, santé, vie sociale, réclamations." }
  ];
  const THEME_KEYS = THEMES.map(t => t.k);
  const allCheckpoints = () => THEME_KEYS.flatMap(checkpointsOf);
  function save() {
    lsSet(KEY, JSON.stringify(S));
    const list = profiles(), me = list.find(p => p.id === PID);
    if (me && me.name !== S.name) { me.name = S.name; lsSet(PKEY, JSON.stringify(list)); }
  }

  const LD = () => DATA[S.current];
  function L(code = S.current) {
    if (!S.langs[code]) {
      const t0 = -2.5;
      S.langs[code] = {
        variant: DATA[code].defaultVariant, started: E.todayStr(), test: null, history: [],
        skills: Object.fromEntries(Object.keys(E.SKILLS).map(k => [k, { t: t0, n: 0, ok: 0 }])),
        units: {}, srs: {}, cps: {}, cando: {}, snaps: {}, seenItems: [],
        stats: { ex: 0, ok: 0, speakOk: 0, secs: 0, lessons: 0 }
      };
    }
    return S.langs[code];
  }
  const vIdx = () => Object.keys(LD().variants).indexOf(L().variant);
  const ttsTag = () => LD().variants[L().variant].tts;
  const certTheta = (l = L()) => l.test ? l.test.theta : null;
  function dynTheta(l = L()) { const v = Object.values(l.skills); return v.reduce((a, s) => a + s.t, 0) / v.length; }
  const userIdx = () => E.clamp(E.thetaToLevel(dynTheta()).idx, 0, 5);

  /* ====================== CONTENU ====================== */
  const UNIT = {};
  Object.values(DATA).forEach(ld => Object.entries(ld.themes).forEach(([th, units]) => units.forEach((u, i) => {
    u.theme = th; u.order = i; u.lang = ld.code;
    u._v = u.vocab.map(E.parseVocab); u._p = u.phrases.map(E.parsePhrase); u._d = u.dialogue.lines.map(E.parseLine);
    UNIT[u.id] = u;
  })));
  const mainOf = (it) => it.alts[Math.min(vIdx(), it.alts.length - 1)];
  const showOf = (it) => { const m = mainOf(it); const o = it.alts.filter(a => a !== m); return esc(m) + (o.length ? ` <span class="alt">· ${esc(o.join(" · "))}</span>` : ""); };
  const spoken = (s) => s.replace(/\([^)]*\)/g, "").trim();
  function accepts(it) {
    const out = new Set();
    it.alts.forEach(a => {
      out.add(a); const noPar = a.replace(/\s*\([^)]*\)/g, "").trim(); out.add(noPar);
      const par = (a.match(/\(([^)]*)\)/) || [])[1]; if (par) out.add(par);
      if (/^to /.test(noPar)) out.add(noPar.slice(3));
    });
    return [...out].filter(Boolean);
  }
  function getItem(key) {
    const [uid, kind, i] = key.split("|"); const u = UNIT[uid]; if (!u) return null;
    const it = kind === "v" ? u._v[+i] : u._p[+i]; return it ? { u, kind, it, key } : null;
  }
  const langAdj = () => S.current === "pt" ? "portugaise" : "anglaise";
  const prefVoice = () => (S.settings.voices || {})[S.current];
  let lastVoiceWarn = 0;
  function say(text, slow) {
    const r = E.speak(spoken(text), ttsTag(), slow ?? S.settings.slow, prefVoice());
    if (r !== "ok" && Date.now() - lastVoiceWarn > 8000) {
      lastVoiceWarn = Date.now();
      toast(r === "novoice" ? `🔇 Aucune voix ${langAdj()} sur cet appareil — voir <a href="#settings">Réglages → Voix</a>` : "🔇 Synthèse vocale indisponible dans ce navigateur", 5000);
    }
  }
  function voiceHelp() {
    const pt = S.current === "pt";
    return `<details class="glossary"><summary>❓ Comment avoir une meilleure voix ${pt ? "portugaise 🇵🇹" : "anglaise 🇬🇧"} ?</summary>
      <ul class="checks">
        <li><b>Le plus simple : ouvre l'appli avec Microsoft Edge.</b> Il a des voix « Online (Natural) » très réalistes${pt ? " (ex. <i>Raquel</i> ou <i>Duarte</i> – Portuguese (Portugal))" : " (ex. <i>Sonia</i> ou <i>Ryan</i> – English (United Kingdom))"}. Il faut être connectée à Internet.</li>
        <li><b>Windows</b> : Paramètres → Heure et langue → Voix (Speech) → <i>Ajouter des voix</i> → ${pt ? "« Portugais (Portugal) »" : "« Anglais (Royaume-Uni) »"}, puis redémarre le navigateur.</li>
        <li><b>Mac</b> : Réglages Système → Accessibilité → Contenu énoncé → Voix du système → <i>Gérer les voix</i> → ${pt ? "Portugais (Portugal), ex. « Joana »" : "Anglais (Royaume-Uni), ex. « Daniel »"}.</li>
        <li><b>Chrome</b> a des voix Google ${pt ? "pour le portugais du Brésil seulement (pas du Portugal)" : "britanniques et américaines intégrées"}.</li>
      </ul></details>`;
  }
  function voicePanel() {
    if (!E.hasTTS()) return `<p class="muted">❌ Synthèse vocale indisponible dans ce navigateur : utilise Edge ou Chrome.</p>`;
    const list = E.voicesFor(ttsTag()), cur = E.pickVoice(ttsTag(), prefVoice());
    if (!list.length) return `<p class="hint">⚠️ Aucune voix ${langAdj()} n'est installée dans ce navigateur : sans elle, ton ordinateur lirait avec un accent français. Suis l'aide ci-dessous.</p>${voiceHelp().replace("<details", "<details open")}`;
    const wrongVariant = cur && cur.lang.replace("_", "-").toLowerCase() !== ttsTag().toLowerCase();
    return `<div class="voice-row"><select id="voiceSel">${list.map(v => `<option value="${esc(v.name)}" ${cur && v.name === cur.name ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}</select>
      <button class="btn" data-act="voiceTest">🔊 Tester</button></div>
      ${wrongVariant ? `<p class="hint">ℹ️ Pas de voix ${LD().variants[L().variant].label} sur cet appareil : j'utilise ${esc(cur.lang)} en attendant.</p>` : ""}
      ${voiceHelp()}`;
  }

  /* ====================== PROGRESSION / XP ====================== */
  function today() { const d = E.todayStr(); return S.activity[d] || (S.activity[d] = { xp: 0, ex: 0, ok: 0, secs: 0 }); }
  function addXP(n) {
    if (n <= 0) return;
    const t = E.todayStr(), a = today(); a.xp += n;
    const st = S.streak;
    if (st.last !== t) { st.count = st.last && E.daysBetween(st.last, t) === 1 ? st.count + 1 : 1; st.last = t; st.best = Math.max(st.best, st.count); }
    checkBadges();
  }
  function streakAlive() { return S.streak.last && E.daysBetween(S.streak.last, E.todayStr()) <= 1 ? S.streak.count : 0; }
  function unitProg(u) { const p = L().units[u.id]; return p ? p.steps.filter(x => x != null).length : 0; }
  function unitDone(u) { return unitProg(u) >= 3; }
  function srsCounts(l = L()) {
    const t = E.todayStr(); let due = 0, learned = 0, mastered = 0;
    Object.entries(l.srs).forEach(([k, c]) => { if (!UNIT[k.split("|")[0]]) return; if (c.box >= 1) learned++; if (c.box >= 4) mastered++; if (c.due <= t) due++; });
    return { due, learned, mastered };
  }
  function snapshot() { const l = L(); l.snaps[E.todayStr()] = { dyn: +dynTheta(l).toFixed(3) }; }

  const BADGES = {
    first: ["🌱", "Premiers pas", "Terminer une première leçon"],
    test: ["🎯", "Niveau évalué", "Passer le test de niveau"],
    streak3: ["🔥", "Lancée", "3 jours de suite"],
    streak7: ["⚡", "Semaine parfaite", "7 jours de suite"],
    streak30: ["👑", "Inarrêtable", "30 jours de suite"],
    words50: ["📚", "50 mots", "50 mots appris"],
    words150: ["🏛️", "150 mots", "150 mots appris"],
    perfect: ["💎", "Sans faute", "Une leçon à 100 %"],
    checkpoint: ["🏁", "Checkpoint", "Valider un checkpoint"],
    levelup: ["🚀", "Montée de niveau", "Gagner un sous-niveau à un bilan"],
    speaker: ["🎙️", "À voix haute", "Réussir 10 exercices d'oral"],
    polyglot: ["🌍", "Polyglotte", "Pratiquer l'anglais ET le portugais"],
    owl: ["🦉", "Oiseau de nuit", "Une leçon après 22 h"],
    pro: ["💼", "Pro", "Terminer 3 unités du thème Pro"],
    local: ["🧭", "Débrouillarde", "Terminer 3 unités du thème Débrouille"],
    basics: ["🌱", "Bases solides", "Terminer toutes les unités des bases"],
    chat: ["💬", "Bavarde", "Envoyer 20 messages à l'IA de conversation"]
  };
  function award(id) {
    if (S.badges[id]) return;
    S.badges[id] = E.todayStr(); const b = BADGES[id];
    toast(`${b[0]} Badge débloqué : <b>${b[1]}</b>`, 3500); if (S.settings.sound) E.SFX.win();
  }
  function checkBadges() {
    const st = S.streak.count;
    if (st >= 3) award("streak3"); if (st >= 7) award("streak7"); if (st >= 30) award("streak30");
    const words = Object.keys(S.langs).reduce((a, c) => a + srsCounts(S.langs[c]).learned, 0);
    if (words >= 50) award("words50"); if (words >= 150) award("words150");
    if (Object.values(S.langs).filter(l => l.stats.ex > 0).length >= 2) award("polyglot");
    if (Object.values(S.langs).some(l => l.stats.speakOk >= 10)) award("speaker");
    ["pro", "life"].forEach(th => { const n = LD().themes[th].filter(unitDone).length; if (n >= 3) award(th === "pro" ? "pro" : "local"); });
    if (LD().themes.bases.filter(unitDone).length >= 6) award("basics");
  }

  /* ====================== UI : utilitaires ====================== */
  function toast(html, ms = 2400) {
    const t = document.createElement("div"); t.className = "toast"; t.innerHTML = html;
    $("#toasts").appendChild(t); setTimeout(() => t.classList.add("out"), ms); setTimeout(() => t.remove(), ms + 400);
  }
  function confetti(n = 140) {
    if (!S.settings.motion) return;
    const c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
    const ctx = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
    const cols = ["#ff6b4a", "#ffb26b", "#e5487a", "#ff8a5c", "#ffd3b8", "#c93d6e"];
    const P = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cols[E.rnd(cols.length)], a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
    let f = 0; (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      P.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
      if (++f < 150) requestAnimationFrame(tick); else c.remove();
    })();
  }
  function ring(pct, size = 92, stroke = 10, label = "") {
    const r = (size - stroke) / 2, C = 2 * Math.PI * r, off = C * (1 - E.clamp(pct, 0, 1));
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-width="${stroke}" stroke-dasharray="${C}" stroke-dashoffset="${off}" style="--C:${C}"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle">${label}</text></svg>`;
  }
  function applyLook() {
    const look = S.settings.look; const root = document.documentElement;
    if (look === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", look);
    document.body.classList.toggle("no-motion", !S.settings.motion);
  }

  /* ====================== ROUTEUR ====================== */
  const ROUTES = { home: viewHome, learn: viewLearn, review: viewReview, chat: viewChat, culture: viewCulture, progress: viewProgress, test: viewTest, settings: viewSettings };
  function go(r) { location.hash = r; }
  function route() {
    if (!S.onboarded) return viewOnboarding();
    const r = (location.hash || "#home").slice(1).split("/")[0];
    const fn = ROUTES[r] || viewHome;
    $$(".nav a").forEach(a => a.classList.toggle("active", a.dataset.route === (ROUTES[r] ? r : "home")));
    renderTop();
    const main = $("#main"); main.classList.remove("enter"); void main.offsetWidth;
    main.innerHTML = fn(); main.classList.add("enter");
    main.scrollTop = 0; window.scrollTo(0, 0);
    afterRender();
    if (r === "culture") { loadNews(false); renderQuiz(); }
    if (r === "chat" && CH) { chatKeys(); chatRefresh(); }
  }
  window.addEventListener("hashchange", route);

  function renderTop() {
    const l = L(), lv = E.thetaToLevel(dynTheta());
    const me = profiles().find(p => p.id === PID) || { id: PID, name: S.name };
    $("#topstats").innerHTML = `
      <button class="pill prof-pill" data-act="profiles" title="Changer de profil">${avatar({ id: PID, name: S.name || me.name })}<span>${esc(S.name || "Profil")}</span></button>
      <button class="pill lang-pill" data-act="switchLang" title="Changer de langue">${LD().flag} <span>${LD().name}</span> <i>⇄</i></button>
      <span class="pill" title="Série de jours">🔥 <b>${streakAlive()}</b></span>
      <span class="pill" title="XP aujourd'hui">⚡ <b>${today().xp}</b></span>
      <span class="pill lvl-pill" title="Niveau estimé">${l.test ? lv.label : "?"}</span>
      <a class="pill gear" href="#settings" title="Réglages">⚙️</a>`;
  }

  /* ====================== PROFILS ====================== */
  const avColor = (id) => ["#ff6b4a", "#e5487a", "#ff8a5c", "#c93d6e", "#f59e7a", "#b0335c"][[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 6];
  const avatar = (p, big) => `<span class="av ${big ? "big" : ""}" style="background:${avColor(p.id)}">${esc((p.name || "?").trim().charAt(0).toUpperCase() || "?")}</span>`;
  function profilesModal() {
    const list = profiles();
    openModal(`<div class="sheet-head"><div class="unit-ico">👥</div><div><h2>Qui apprend ?</h2><p class="muted">Chaque profil a sa propre progression : niveau, leçons, révisions, série, badges et clé API.</p></div></div>
      <div class="profiles">${list.map(p => `<div class="prof ${p.id === PID ? "me" : ""}">
          <button class="prof-main" data-act="profSwitch" data-v="${p.id}">${avatar(p, true)}<span><b>${esc(p.name || "Nouveau profil")}</b><small class="muted">${p.id === PID ? "Profil actuel" : "Ouvrir ce profil"}</small></span></button>
          ${p.id !== PID && list.length > 1 ? `<button class="btn ghost danger sm" data-act="profDelete" data-v="${p.id}" title="Supprimer ce profil">🗑️</button>` : ""}</div>`).join("")}</div>
      <button class="btn primary xl" data-act="profAdd">➕ Ajouter un profil</button>
      <p class="tiny muted">Les profils restent dans ce navigateur. Pour utiliser un autre ordinateur, passe par Réglages → Exporter / Importer.</p>`);
  }
  function switchProfile(id) { save(); lsSet(CURKEY, id); location.hash = "#home"; location.reload(); }

  /* ====================== ONBOARDING ====================== */
  function viewOnboarding() {
    $("#shell").classList.add("onboarding");
    $("#main").innerHTML = `
    <section class="onb card glass pop">
      <div class="logo-big">🌋</div>
      <h1>Bienvenue sur <span class="grad">Lingua Lava</span></h1>
      <p class="muted">Ton coach perso pour progresser en <b>portugais 🇵🇹</b> et en <b>anglais 🇬🇧</b> — côté <b>pro</b> (marketing digital) et côté <b>débrouille</b> (vivre sur place).</p>
      <label class="field"><span>Comment tu t'appelles ?</span><input id="onbName" maxlength="30" placeholder="Ton prénom" autocomplete="off" value="${esc(S.name)}"></label>
      <div class="field"><span>Par quelle langue on commence ?</span>
        <div class="choice-row">
          <button class="choice big sel" data-act="onbLang" data-v="pt">🇵🇹<b>Portugais</b><small>européen</small></button>
          <button class="choice big" data-act="onbLang" data-v="en">🇬🇧<b>Anglais</b><small>UK / US</small></button>
        </div>
      </div>
      <button class="btn primary xl" data-act="onbGo">C'est parti ✨</button>
      <p class="tiny muted">Tes progrès sont enregistrés dans ce navigateur. Tu pourras les exporter dans Réglages.</p>
      ${profiles().length > 1 ? `<button class="link" data-act="profiles">👥 Revenir à un autre profil</button>` : ""}
    </section>`;
    afterRender();
  }

  /* ====================== ACCUEIL ====================== */
  function nextLesson(theme = S.theme) {
    const units = LD().themes[theme], ui = userIdx();
    let u = units.find(u => !unitDone(u) && E.levelIdx(u.lvl) >= ui - 1) || units.find(u => !unitDone(u));
    if (!u) return null;
    const p = L().units[u.id]; const step = p ? p.steps.findIndex(x => x == null) : 0;
    return { u, step: step < 0 ? 0 : step };
  }
  const STEP_NAMES = ["Vocabulaire", "Phrases & grammaire", "Mise en situation"];
  const STEP_ICONS = ["🧠", "🧩", "🎭"];

  const sec = (t) => `<h2 class="sec">${t}</h2>`;
  function viewHome() {
    const l = L(), lv = E.thetaToLevel(dynTheta()), sc = srsCounts(), a = today(), goal = S.settings.goal;
    const nx = nextLesson(); const exp = dailyExpression();
    const daysSince = l.test ? E.daysBetween(l.test.date, E.todayStr()) : null;
    const hour = new Date().getHours(); const hello = hour < 6 ? "Bonne nuit" : hour < 18 ? "Bonjour" : "Bonsoir";
    const cpNext = nextCheckpoint();
    const units = LD().themes[S.theme], doneSteps = units.reduce((n, u) => n + unitProg(u), 0), TH = THEMES.find(t => t.k === S.theme);
    const noVoice = E.hasTTS() && window.speechSynthesis.getVoices().length && !E.voicesFor(ttsTag()).length;
    const weak = l.test ? Object.entries(l.skills).sort((x, y) => x[1].t - y[1].t)[0] : null;
    const todo = (ico, title, sub, btn, done) => `<div class="todo ${done ? "done" : ""}"><span class="todo-ico">${done ? "✅" : ico}</span><div><b>${title}</b><small class="muted">${sub}</small></div>${btn || ""}</div>`;
    return `
    <section class="hero"><div><h1>${hello} ${esc(S.name)} <span class="wave">👋</span></h1>
      <p class="muted">${l.test ? `Ton niveau en ${LD().name.toLowerCase()} : <b>${lv.label}</b> — ${E.LEVEL_INFO[lv.code]}` : `Commence par évaluer ton niveau : tout le parcours s'adaptera à toi.`}</p></div></section>
    ${!l.test ? `<section class="card glass cta-test pop"><div class="cta-ico">🎯</div>
        <div><h2>Test de niveau adaptatif</h2><p class="muted">10-15 min · 14 à 26 questions qui s'adaptent à tes réponses · grammaire, vocabulaire, lecture, écoute.</p></div>
        <button class="btn primary xl" data-act="go" data-v="test">Évaluer mon niveau</button></section>` : ""}

    ${sec("Continuer")}
    <section class="card glass continue pop">
      <div class="seg" data-seg="theme">${segBtns()}</div>
      ${nx ? `<div class="cont-grid">
          <div class="cont-body"><div class="unit-ico">${nx.u.icon}</div><div><span class="tag">${nx.u.lvl}</span> <span class="tag soft">${STEP_ICONS[nx.step]} Leçon ${nx.step + 1}/3 · ${STEP_NAMES[nx.step]}</span><h2>${esc(nx.u.title)}</h2><p class="muted">${esc(nx.u.desc)}</p></div></div>
          <div class="cont-side"><small class="muted">Parcours ${TH.label} : ${doneSteps}/${units.length * 3} leçons</small><div class="bar"><i style="width:${doneSteps / (units.length * 3) * 100}%"></i></div>
            <button class="btn primary xl shine" data-act="startLesson" data-u="${nx.u.id}" data-s="${nx.step}">▶ Continuer</button></div>
        </div>` : `<p>Bravo, tu as terminé ce parcours ! 🎉 Choisis-en un autre ou passe un bilan.</p>`}
    </section>

    ${sec("Aujourd'hui")}
    <section class="grid-4">
      <div class="card glass stat pop" style="--d:0">${ring(a.xp / goal, 84, 9, `${Math.min(999, a.xp)}<tspan class="ring-small" x="50%" dy="15">/${goal} XP</tspan>`)}<div><h3>Objectif</h3><p class="muted">${a.xp >= goal ? "Atteint 🎉" : `Encore ${goal - a.xp} XP`}</p></div></div>
      <div class="card glass stat pop" style="--d:1"><div class="big-emoji ${streakAlive() ? "flame" : ""}">🔥</div><div><h3>${streakAlive()} jour${streakAlive() > 1 ? "s" : ""}</h3><p class="muted">Record : ${S.streak.best}</p></div></div>
      <div class="card glass stat pop clickable" style="--d:2" data-act="go" data-v="review"><div class="big-emoji">🧠</div><div><h3>${sc.learned} mots</h3><p class="muted">${sc.mastered} maîtrisés</p></div></div>
      <div class="card glass stat pop clickable" style="--d:3" data-act="go" data-v="progress"><div class="lvl-badge">${l.test ? lv.label : "?"}</div><div><h3>${l.test ? E.thetaToScore(dynTheta()) + "/100" : "–"}</h3><p class="muted">${l.test ? levelBarMini(dynTheta()) : "Pas encore évalué"}</p></div></div>
    </section>

    <div class="home-split">
      <div>${sec("À faire")}
        <section class="card glass todo-list pop">
          ${noVoice ? todo("🔇", `Installer une voix ${langAdj()}`, "Sinon les écoutes ont un accent français.", `<button class="btn" data-act="go" data-v="settings">Régler</button>`) : ""}
          ${todo("🔁", sc.due ? `${sc.due} carte${sc.due > 1 ? "s" : ""} à réviser` : "Révisions à jour", sc.due ? "Quelques minutes pour ancrer le vocabulaire." : "Reviens demain pour les prochaines.", sc.due ? `<button class="btn" data-act="go" data-v="review">Réviser</button>` : "", !sc.due)}
          ${todo("⚡", a.xp >= goal ? "Objectif du jour atteint" : `Gagner ${goal - a.xp} XP`, "Une leçon rapporte environ 100 XP.", a.xp >= goal ? "" : (nx ? `<button class="btn" data-act="startLesson" data-u="${nx.u.id}" data-s="${nx.step}">Leçon</button>` : ""), a.xp >= goal)}
          ${weak ? todo(E.SKILLS[weak[0]].icon, `Renforcer : ${E.SKILLS[weak[0]].label}`, `Ta compétence la plus basse (${E.thetaToLevel(weak[1].t).label}).`, `<button class="btn" data-act="practice" data-v="${weak[0]}">S'entraîner</button>`) : ""}
          ${todo("💬", "Pratiquer avec l'IA", "Une conversation libre, corrigée message par message.", `<button class="btn" data-act="go" data-v="chat">Discuter</button>`)}
          ${cpNext ? todo("🏁", cpNext.label, `Encore ${cpNext.left} leçon${cpNext.left > 1 ? "s" : ""} pour le débloquer.<span class="bar sm"><i style="width:${cpNext.pct * 100}%"></i></span>`, "") : todo("🏁", "Checkpoints", "Tous validés pour ce parcours.", "", true)}
          ${l.test ? todo("📅", "Bilan de niveau", daysSince >= 14 ? `Ton dernier bilan date de ${daysSince} jours.` : `Conseillé dans ${14 - daysSince} jour${14 - daysSince > 1 ? "s" : ""}.`, daysSince >= 14 ? `<button class="btn" data-act="go" data-v="test">Bilan</button>` : "") : ""}
        </section></div>
      <div>${sec("Expression du jour")}
        <section class="card glass expr-card pop"><button class="audio-btn lg" data-act="say" data-t="${esc(mainOf(exp))}">🔊</button><div class="expr-word">${showOf(exp)}</div><p class="muted">${esc(exp.fr)}</p></section></div>
    </div>`;
  }
  function segBtns() {
    return THEMES.map(t => `<button class="${S.theme === t.k ? "on" : ""}" data-act="theme" data-v="${t.k}">${t.label}</button>`).join("");
  }
  function levelBarMini(t) { const lv = E.thetaToLevel(t); return lv.idx < 0 ? "Pré-A1" : `${Math.round(lv.within * 100)} % du niveau ${lv.code}`; }
  function dailyExpression() {
    const all = []; Object.values(LD().themes).forEach(us => us.forEach(u => u._v.forEach(v => all.push(v))));
    const d = E.todayStr(); let h = 0; for (const c of d + S.current) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return all[h % all.length];
  }
  function weakSkillCard() {
    const l = L(); if (!l.test) return "";
    const arr = Object.entries(l.skills).sort((a, b) => a[1].t - b[1].t); const [k, s] = arr[0]; const info = E.SKILLS[k];
    return `<section class="card glass weak pop" style="--d:6"><div class="big-emoji">${info.icon}</div><div><h3>Ton point à renforcer : ${info.label}</h3><p class="muted">Estimé à <b>${E.thetaToLevel(s.t).label}</b>, c'est ta compétence la plus basse. Une séance ciblée de 10 exercices ?</p></div><button class="btn" data-act="practice" data-v="${k}">S'entraîner</button></section>`;
  }

  /* ====================== PARCOURS ====================== */
  function checkpointsOf(theme) {
    const units = LD().themes[theme], out = [];
    for (let i = 0; i + 1 < units.length; i += 2) out.push({ key: `${S.current}-${theme}-cp${i / 2}`, units: [units[i], units[i + 1]], label: `Checkpoint ${i / 2 + 1}` });
    return out;
  }
  function cpState(cp) {
    const doneAll = cp.units.every(unitDone);
    const canSkip = cp.units.every(u => E.levelIdx(u.lvl) < userIdx());
    const res = L().cps[cp.key];
    return { open: doneAll || canSkip, passed: res && res.best >= 75, best: res ? res.best : null, skip: !doneAll && canSkip };
  }
  function nextCheckpoint() {
    for (const cp of checkpointsOf(S.theme)) {
      const st = cpState(cp); if (st.passed) continue;
      const done = cp.units.reduce((a, u) => a + unitProg(u), 0);
      return { label: cp.label, left: 6 - done, pct: done / 6 };
    }
    return null;
  }
  function unitOpen(u) {
    const units = LD().themes[u.theme]; if (u.order === 0) return true;
    if (E.levelIdx(u.lvl) <= userIdx()) return true;
    return unitProg(units[u.order - 1]) >= 1;
  }
  function viewLearn() {
    const units = LD().themes[S.theme], cps = checkpointsOf(S.theme), nx = nextLesson();
    const TH = THEMES.find(t => t.k === S.theme);
    let html = `<section class="hero"><div><h1>Parcours ${TH.title}</h1>
      <p class="muted">${TH.desc}</p></div>
      <div class="seg" data-seg="theme">${segBtns()}</div></section>
      ${sec("Ton chemin")}
      <p class="tiny muted center">Les unités de ton niveau ou en dessous sont déjà ouvertes · ✨ = recommandé pour toi · 🏁 = checkpoint tous les 2 unités</p>
      <section class="path">`;
    units.forEach((u, i) => {
      const prog = unitProg(u), open = unitOpen(u), rec = nx && nx.u.id === u.id;
      const off = [0, 1, 0, -1][i % 4];
      html += `<div class="node-wrap" style="--off:${off}"><button class="node ${open ? "" : "locked"} ${prog >= 3 ? "done" : ""} ${rec ? "rec" : ""}" data-act="${open ? "unit" : "locked"}" data-u="${u.id}" style="--i:${i}">
          ${ring(prog / 3, 96, 8, "")}<span class="node-ico">${open ? u.icon : "🔒"}</span>${rec ? `<span class="rec-tag">✨ Pour toi</span>` : ""}</button>
          <div class="node-label"><span class="tag">${u.lvl}</span> ${esc(u.title)}</div></div>`;
      if (i % 2 === 1) {
        const cp = cps[(i - 1) / 2], st = cpState(cp);
        html += `<div class="node-wrap cp"><button class="node cp-node ${st.open ? "" : "locked"} ${st.passed ? "done" : ""}" data-act="${st.open ? "checkpoint" : "locked"}" data-v="${cp.key}">
          <span class="node-ico">${st.passed ? "🏆" : "🏁"}</span></button><div class="node-label">${cp.label}${st.best != null ? ` · meilleur score ${st.best} %` : st.skip ? " · tu peux le passer directement" : ""}</div></div>`;
      }
    });
    html += `</section>`;
    return html;
  }
  function unitSheet(u) {
    const p = L().units[u.id], easy = E.levelIdx(u.lvl) < userIdx();
    const rows = [0, 1, 2].map(s => {
      const best = p && p.steps[s] != null ? p.steps[s] : null;
      const open = s === 0 || easy || (p && p.steps[s - 1] != null);
      return `<button class="step ${best != null ? "done" : ""}" ${open ? `data-act="startLesson" data-u="${u.id}" data-s="${s}"` : "disabled"}>
        <span class="step-ico">${open ? STEP_ICONS[s] : "🔒"}</span><span><b>Leçon ${s + 1} · ${STEP_NAMES[s]}</b><small>${["Mots clés, écoute, association", "Grammaire ciblée, construction de phrases, dictée", "Dialogue interactif, prise de parole, production"][s]}</small></span>
        <span class="step-score">${best != null ? best + " %" : "→"}</span></button>`;
    }).join("");
    const voc = u._v.map((v, i) => `<li><button class="audio-btn sm" data-act="say" data-t="${esc(mainOf(v))}">🔊</button><b>${showOf(v)}</b><span class="muted">${esc(v.fr)}</span>${srsDot(u.id + "|v|" + i)}</li>`).join("");
    const phr = u._p.map((v, i) => `<li><button class="audio-btn sm" data-act="say" data-t="${esc(mainOf(v))}">🔊</button><b>${esc(mainOf(v))}</b><span class="muted">${esc(v.fr)}</span>${srsDot(u.id + "|p|" + i)}</li>`).join("");
    return `<div class="sheet-head"><div class="unit-ico">${u.icon}</div><div><span class="tag">${u.lvl}</span><h2>${esc(u.title)}</h2><p class="muted">${esc(u.desc)}</p></div></div>
      ${easy && !unitDone(u) ? `<p class="hint">💡 Cette unité est sous ton niveau : toutes les leçons sont ouvertes et les exercices seront plus orientés production.</p>` : ""}
      <div class="steps">${rows}</div>
      <details class="glossary"><summary>📒 Fiche de vocabulaire (${u._v.length} mots · ${u._p.length} phrases)</summary><ul>${voc}</ul><h4>Phrases clés</h4><ul>${phr}</ul>
      <h4>🧩 ${esc(u.grammar.title)}</h4><p class="gram-tip">${u.grammar.tip}</p></details>`;
  }
  function srsDot(key) { const c = L().srs[key]; const b = c ? c.box : 0; return `<span class="srs-dot b${Math.min(b, 6)}" title="Mémorisation : ${b}/6"></span>`; }

  function openModal(html) {
    const m = $("#modal"); $("#modalBody").innerHTML = html; m.classList.add("open"); afterRender();
  }
  function closeModal() { $("#modal").classList.remove("open"); }

  /* ====================== RÉVISIONS ====================== */
  function viewReview() {
    const l = L(), sc = srsCounts(), boxes = [0, 0, 0, 0, 0, 0, 0];
    Object.entries(l.srs).forEach(([k, c]) => { if (UNIT[k.split("|")[0]]) boxes[Math.min(6, c.box)]++; });
    const max = Math.max(1, ...boxes);
    const lab = ["Nouveau", "1 j", "3 j", "1 sem", "2 sem", "1 mois", "2 mois"];
    return `<section class="hero"><div><h1>Révisions 🔁</h1><p class="muted">Répétition espacée (méthode Leitner, comme Anki) : chaque mot revient juste avant que tu l'oublies. Plus tu réussis, plus l'intervalle s'allonge.</p></div></section>
    ${sec("Aujourd'hui")}
    <section class="grid-2">
      <div class="card glass pop"><div class="review-cta">${ring(sc.due ? 1 : 0, 120, 12, `${sc.due}`)}<div><h2>${sc.due ? `${sc.due} carte${sc.due > 1 ? "s" : ""} à revoir` : "Rien à réviser 🎉"}</h2><p class="muted">${sc.due ? "Une session = 15 cartes max, ~5 min." : "Reviens demain, ou entraîne-toi librement."}</p>
      <button class="btn primary xl" data-act="review" ${sc.due ? "" : "disabled"}>Lancer la révision</button></div></div></div>
      <div class="card glass pop" style="--d:1"><h3>📦 Tes boîtes de mémorisation</h3><div class="boxes">${boxes.map((n, i) => `<div class="box"><div class="box-bar"><i style="height:${n / max * 100}%"></i></div><b>${n}</b><small>${lab[i]}</small></div>`).join("")}</div>
      <p class="tiny muted">${sc.learned} éléments en cours d'apprentissage · ${sc.mastered} maîtrisés (intervalle ≥ 2 semaines)</p></div>
    </section>
    ${sec("Entraînement ciblé")}
    <section class="card glass pop" style="--d:2"><h3>🎯 Par compétence</h3><p class="muted">Génère 10 exercices sur ce que tu as déjà vu, centrés sur une compétence.</p>
      <div class="skill-btns">${Object.entries(E.SKILLS).map(([k, s]) => `<button class="btn ghost" data-act="practice" data-v="${k}">${s.icon} ${s.label}</button>`).join("")}</div></section>`;
  }

  /* ====================== CULTURE & ACTU ====================== */
  const C = () => window.CULTURE[S.current];
  function viewCulture() {
    const c = C();
    const list = (arr) => arr.map((x, i) => `<div class="tipline pop" style="--d:${i}"><span class="tl-ico">${x[0]}</span><div><b>${esc(x[1])}</b><p class="muted">${esc(x[2])}</p></div></div>`).join("");
    return `<section class="hero"><div><h1>Culture & actu ${c.flag} <span class="grad">${esc(c.country)}</span></h1><p class="muted">${esc(c.intro)}</p></div></section>
    ${sec("Actualités")}
    <section class="card glass pop"><div class="news-head"><h3>📰 Les dernières actus — en ${LD().name.toLowerCase()} dans le texte</h3><button class="btn ghost" data-act="newsRefresh">🔄 Actualiser</button></div>
      <p class="tiny muted">Lecture en VO : lis le titre, écoute-le 🔊, devine le sens, puis ouvre l'article. +3 XP par article ouvert.</p>
      <div id="newsList" class="news"><div class="news-skel"></div><div class="news-skel"></div><div class="news-skel"></div></div></section>
    ${sec("Histoire & anecdotes")}
    <section class="grid-2">
      <div class="card glass pop"><h3>🏛️ Les grandes dates</h3><ol class="timeline">${c.timeline.map((t, i) => `<li style="--d:${i}"><span class="tl-year">${esc(t[0])}</span><div><b>${esc(t[1])}</b><p class="muted">${esc(t[2])}</p></div></li>`).join("")}</ol></div>
      <div class="card glass pop" style="--d:1"><h3>💡 Le savais-tu ?</h3><div class="facts">${c.facts.map((f, i) => `<div class="fact" style="--d:${i}"><span>${f[0]}</span><b>${esc(f[1])}</b><p>${esc(f[2])}</p></div>`).join("")}</div></div>
    </section>
    ${sec("Vivre sur place")}
    <section class="grid-2">
      <div class="card glass pop"><h3>💼 Codes culturels au travail</h3>${list(c.pro)}</div>
      <div class="card glass pop" style="--d:1"><h3>🧭 Se débrouiller sur place</h3>${list(c.life)}</div>
    </section>
    ${sec("Quiz")}
    <section class="card glass pop" id="quizBox"></section>`;
  }
  const NEWS_KEY = "lingualava.news.";
  async function fetchFeed(f) {
    const enc = encodeURIComponent(f.url);
    try {
      const r = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${enc}`);
      const j = await r.json();
      if (j.status === "ok" && j.items && j.items.length) return j.items.map(it => ({ title: it.title, link: it.link, date: it.pubDate, src: f.name }));
    } catch (e) { }
    for (const proxy of [`https://api.allorigins.win/raw?url=${enc}`, `https://corsproxy.io/?url=${enc}`]) {
      try {
        const txt = await (await fetch(proxy)).text();
        const xml = new DOMParser().parseFromString(txt, "text/xml");
        const items = [...xml.querySelectorAll("item")].map(n => ({ title: (n.querySelector("title") || {}).textContent, link: (n.querySelector("link") || {}).textContent, date: (n.querySelector("pubDate") || {}).textContent, src: f.name })).filter(x => x.title && x.link);
        if (items.length) return items;
      } catch (e) { }
    }
    return [];
  }
  async function loadNews(force) {
    const code = S.current, c = C(); let cache = null;
    try { cache = JSON.parse(localStorage.getItem(NEWS_KEY + code)); } catch (e) { }
    if (cache && !force && Date.now() - cache.t < 3 * 3600e3) return renderNews(cache.items, cache.t);
    const all = (await Promise.all(c.feeds.map(fetchFeed))).flat();
    if (code !== S.current) return;
    if (all.length) {
      const items = all.map(x => ({ ...x, title: x.title.trim(), ts: Date.parse((x.date || "").replace(" ", "T")) || Date.parse(x.date) || 0 }));
      // on mélange les sources : les plus récentes de chaque média en alternance
      const by = {}; items.sort((a, b) => b.ts - a.ts).forEach(x => (by[x.src] = by[x.src] || []).push(x));
      const out = []; for (let i = 0; out.length < 12 && i < 20; i++) Object.values(by).forEach(a => { if (a[i] && out.length < 12) out.push(a[i]); });
      try { localStorage.setItem(NEWS_KEY + code, JSON.stringify({ t: Date.now(), items: out })); } catch (e) { }
      renderNews(out, Date.now());
    } else if (cache) renderNews(cache.items, cache.t, true);
    else renderNews([], 0, true);
  }
  function ago(ts) { if (!ts) return ""; const m = Math.round((Date.now() - ts) / 60000); return m < 60 ? `il y a ${Math.max(1, m)} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`; }
  function renderNews(items, t, offline) {
    const box = $("#newsList"); if (!box) return;
    if (!items.length) {
      box.innerHTML = `<p class="muted">Impossible de charger les actus pour l'instant (pas de connexion ou relais indisponible). Va directement à la source :</p><div class="choice-row">${C().feeds.map(f => `<a class="btn" href="${f.site}" target="_blank" rel="noopener">${esc(f.name)} ↗</a>`).join("")}</div>`;
      return;
    }
    const read = L().newsRead || {};
    box.innerHTML = (offline ? `<p class="tiny muted">Hors ligne : dernières actus enregistrées (${new Date(t).toLocaleString("fr-FR")}).</p>` : "") +
      items.map((n, i) => `<div class="news-item ${read[n.link] ? "read" : ""}" style="--d:${i}"><button class="audio-btn sm" data-act="say" data-t="${esc(n.title)}">🔊</button>
        <div><a href="${esc(n.link)}" target="_blank" rel="noopener" data-act="newsOpen" data-v="${esc(n.link)}">${esc(n.title)}</a><small class="muted">${esc(n.src)}${n.ts ? " · " + ago(n.ts) : ""}${read[n.link] ? " · ✓ lu" : ""}</small></div></div>`).join("");
  }
  let CQ = null;
  function renderQuiz() {
    const box = $("#quizBox"); if (!box) return; const qz = C().quiz;
    if (!CQ || CQ.lang !== S.current) CQ = { lang: S.current, i: 0, score: 0, order: E.shuffle(qz.map((_, i) => i)) };
    if (CQ.i >= qz.length) {
      box.innerHTML = `<h3>🧠 Quiz culture</h3><div class="quiz-end"><div class="big-emoji">${CQ.score >= qz.length - 1 ? "🏆" : "🎉"}</div><h2>${CQ.score}/${qz.length}</h2><p class="muted">+${CQ.score * 5} XP</p><button class="btn primary" data-act="quizAgain">Rejouer</button></div>`;
      return;
    }
    const q = qz[CQ.order[CQ.i]]; CQ.cur = { q, choices: E.shuffle(q[1]) };
    box.innerHTML = `<div class="news-head"><h3>🧠 Quiz culture</h3><span class="tag soft">${CQ.i + 1}/${qz.length} · ${CQ.score} ✓</span></div><h2 class="q">${esc(q[0])}</h2>
      <div class="opts">${CQ.cur.choices.map((c, i) => `<button class="opt" data-act="cquiz" data-v="${i}" style="--i:${i}"><span class="k">${i + 1}</span>${esc(c)}</button>`).join("")}</div><div id="quizFb"></div>`;
  }
  function quizAnswer(i) {
    const { q, choices } = CQ.cur, ok = choices[i] === q[1][0];
    $$("#quizBox .opt").forEach((o, k) => { o.disabled = true; if (choices[k] === q[1][0]) o.classList.add("good"); else if (k === i) o.classList.add("bad"); });
    if (ok) { CQ.score++; addXP(5); save(); renderTop(); }
    if (S.settings.sound) (ok ? E.SFX.ok : E.SFX.ko)();
    $("#quizFb").innerHTML = `<div class="quiz-fb ${ok ? "ok" : "ko"}"><b>${ok ? "✅ Exact !" : "❌ Raté"}</b> ${esc(q[2])} <button class="btn primary" data-act="quizNext">Suivant →</button></div>`;
    if (CQ.i + 1 >= C().quiz.length && CQ.score >= C().quiz.length - 1) confetti(80);
  }

  /* ====================== CONVERSATION AVEC L'IA ====================== */
  const AI_MODELS = {
    "claude-opus-5-5": "Claude Opus 5.5 — meilleure qualité de correction (≈ 1 à 2 centimes par message)",
    "claude-haiku-5-5": "Claude Haiku 5.5 — très économique (≈ 0,1 centime par message)"
  };
  const CHAT_LEVELS = {
    debutant: { label: "🌱 Débutant", sub: "A1-A2", theta: -2, guide: "The learner is a BEGINNER (CEFR A1-A2). Use very short, simple sentences (max ~10 words each, 1-2 sentences per turn), mostly present tense, very frequent everyday words. Ask ONE simple question at a time. Be warm and very encouraging. If the learner writes in French or mixes French words, show them how to say it in the target language. Score generously relative to a beginner: a simple but understandable sentence deserves 70+." },
    intermediaire: { label: "🌿 Intermédiaire", sub: "B1-B2", theta: 0, guide: "The learner is INTERMEDIATE (CEFR B1-B2). Use natural everyday language, 2-3 sentences per turn, varied tenses, occasional common idioms (explain them in new_words). Expect full sentences and push them gently to elaborate. Score relative to B1-B2." },
    avance: { label: "🌳 Avancé", sub: "C1", theta: 1.5, guide: "The learner is ADVANCED (CEFR C1). Speak like a native at natural speed: idioms, nuance, and a professional register when the scenario calls for it. Ask challenging follow-up questions. Be demanding about naturalness, register and collocations, not only grammar. Score relative to C1." }
  };
  const SCENARIOS = [
    { k: "libre", ico: "💬", t: "Discussion libre", d: "Parle de toi, de tes études, de tes goûts, de ton week-end.", role: "a friendly, curious new friend chatting with the learner about their life, studies (a master's degree in operational and digital marketing), hobbies and plans" },
    { k: "cafe", ico: "☕", t: "Au café", d: "Commande, pose des questions, paie.", role: "a friendly waiter in a café in {city}; take the learner's order, suggest local specialities, then bring the bill" },
    { k: "voisin", ico: "🏠", t: "Nouveau voisin", d: "Fais connaissance avec ton voisin de palier.", role: "a friendly neighbour who has just met the learner on the stairs of their building in {city}; chat about the neighbourhood, daily life, shops, and maybe invite them for coffee" },
    { k: "medecin", ico: "🩺", t: "Chez le médecin", d: "Explique tes symptômes et comprends les conseils.", role: "a general practitioner in {city}; ask about symptoms, how long they have lasted, give simple advice and possibly a prescription" },
    { k: "entretien", ico: "🎤", t: "Entretien d'embauche", d: "Poste de chargée de marketing digital junior.", role: "a recruiter interviewing the learner for a junior digital marketing position (social media, SEO/SEA, campaigns, KPIs) at a company in {city}; ask classic interview questions one at a time" },
    { k: "campagne", ico: "📣", t: "Présenter une campagne", d: "Ton client te questionne sur ta proposition.", role: "a demanding but fair client asking the learner (a junior marketer at an agency) about their social media campaign proposal: target audience, channels, budget, KPIs, timeline" },
    { k: "negociation", ico: "🤝", t: "Négocier", d: "Négocie le prix d'une campagne d'influence.", role: "a talent agent representing an influencer; negotiate fees, deliverables and deadlines for a sponsored campaign with the learner, who represents the brand" },
    { k: "debat", ico: "🗣️", t: "Débat", d: "Débats d'un sujet d'actualité avec un collègue.", role: "a colleague debating a topical question with the learner (for example remote work, AI in marketing, or teenagers on social media); take the opposite side to theirs and ask them to justify their views" }
  ];
  const CHAT_SCHEMA = {
    type: "object",
    properties: {
      feedback: {
        type: "object",
        properties: {
          score: { type: "integer" },
          corrected: { type: "string" },
          errors: { type: "array", items: { type: "object", properties: { wrong: { type: "string" }, right: { type: "string" }, explanation_fr: { type: "string" } }, required: ["wrong", "right", "explanation_fr"], additionalProperties: false } },
          comment_fr: { type: "string" }
        },
        required: ["score", "corrected", "errors", "comment_fr"], additionalProperties: false
      },
      reply: { type: "string" },
      reply_fr: { type: "string" },
      suggestions: { type: "array", items: { type: "string" } },
      new_words: { type: "array", items: { type: "object", properties: { word: { type: "string" }, fr: { type: "string" } }, required: ["word", "fr"], additionalProperties: false } }
    },
    required: ["feedback", "reply", "reply_fr", "suggestions", "new_words"], additionalProperties: false
  };
  const aiKey = () => lsGet(AKEY) || "";
  const aiModel = () => S.settings.aiModel || "claude-opus-5-5";
  function chatSystem(level, sc) {
    const pt = S.current === "pt", city = pt ? "Lisbon" : "London";
    const lang = pt
      ? "European Portuguese as spoken in Portugal. Always use Portugal vocabulary and grammar (e.g. 'estar a + infinitivo', 'autocarro', 'pequeno-almoço', 'casa de banho', 'telemóvel', enclitic pronouns such as 'diz-me'); 'tu' in informal situations, and in formal ones the polite third person ('o senhor', 'a senhora', or the person's name), as is usual in Portugal. If the learner uses Brazilian forms, accept them as understandable, but give the European Portuguese equivalent in the feedback."
      : "British English (UK spelling and vocabulary). If the learner uses American forms, accept them, and mention the British equivalent in the feedback only when useful.";
    return `You are a conversation partner and language coach for a French native speaker named ${S.name || "the learner"}, who is learning ${lang}

Scenario: you play ${sc.role.replace("{city}", city)}. Stay in character in "reply" for the whole conversation and keep it going naturally.

Level: ${CHAT_LEVELS[level].guide}

On every turn the learner writes a free-form message (sometimes dictated by speech recognition, so ignore missing punctuation and capitalisation). Do two things:
1. "feedback": analyse the learner's message as a kind, precise teacher.
   - "score": 0-100 for accuracy and naturalness relative to the learner's level.
   - "corrected": the whole message rewritten as a native speaker would naturally say it (identical if it was already perfect).
   - "errors": each real mistake (grammar, vocabulary, spelling, word order, register, or something unnatural), with the "wrong" fragment, the "right" fragment and a short explanation in French ("explanation_fr"). Empty array if none. Do not count missing accents or punctuation in dictated messages as errors.
   - "comment_fr": one or two encouraging sentences in French: what was good, and one tip to sound more natural.
   - If the learner wrote in French, or asked how to say something, set score to 0, put the target-language translation in "corrected", and explain in "comment_fr".
2. Continue the conversation: "reply" in the target language only, adapted to the level, ending with a question or a prompt so the learner always has something to answer. "reply_fr" is its French translation. "suggestions": 2 or 3 short, varied answers the learner could give next, at their level, in the target language. "new_words": up to 4 useful or harder words or expressions from your reply, with their French meaning.

If the gender of the learner matters for an agreement and you do not know it, accept both forms.`;
  }
  async function aiCall(system, messages) {
    const model = aiModel(), opus = model.startsWith("claude-opus");
    const headers = { "content-type": "application/json", "x-api-key": aiKey(), "anthropic-version": "2026-10-21", "anthropic-dangerous-direct-browser-access": "true" };
    const body = { model, max_tokens: 16000, system, messages, output_config: { effort: "low", format: { type: "json_schema", schema: CHAT_SCHEMA } } };
    if (opus) { headers["anthropic-beta"] = "server-side-fallback-2026-07-01"; body.fallbacks = "default"; }
    let res;
    try { res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers, body: JSON.stringify(body) }); }
    catch (e) { throw new Error("Pas de connexion à Internet (ou l'API est inaccessible)."); }
    let data = null; try { data = await res.json(); } catch (e) { }
    if (!res.ok) {
      const msg = data && data.error && data.error.message ? data.error.message : "";
      if (res.status === 401) throw new Error("Clé API invalide : vérifie-la dans Réglages → IA de conversation.");
      if (res.status === 403) throw new Error("Accès refusé par l'API : " + msg);
      if (res.status === 429) throw new Error("Trop de messages d'un coup (ou crédit épuisé) : attends un peu. " + msg);
      if (res.status === 400 && /credit|balance/i.test(msg)) throw new Error("Crédit API épuisé : recharge ton compte sur la Console Anthropic.");
      if (res.status >= 500) throw new Error("Le service est surchargé, réessaie dans un instant.");
      throw new Error("Erreur de l'API (" + res.status + ") : " + msg);
    }
    if (data.stop_reason === "refusal") throw new Error("L'IA a refusé de répondre à ce message. Reformule ou change de sujet.");
    if (data.stop_reason === "max_tokens") throw new Error("Réponse trop longue, coupée. Réessaie.");
    const txt = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
    try { return JSON.parse(txt); } catch (e) { throw new Error("Réponse illisible de l'IA, réessaie."); }
  }

  let CH = null; // conversation en cours
  function chatStats() { const l = L(); return l.chat || (l.chat = { sessions: 0, msgs: 0, scoreSum: 0, last: [] }); }
  function aiSettingsHTML(inChat) {
    const has = !!aiKey();
    return `<p class="muted">Ta clé est enregistrée <b>uniquement dans ce navigateur</b> et envoyée seulement à l'API d'Anthropic (api.anthropic.com).</p>
      <label class="field"><span>Clé API Claude ${has ? "✅ enregistrée" : ""}</span><input id="aiKeyIn" type="password" placeholder="${has ? "•••••••••••• (laisse vide pour garder la clé actuelle)" : "sk-ant-…"}" autocomplete="off"></label>
      <label class="field"><span>Modèle</span><select id="aiModelIn" class="select-in">${Object.entries(AI_MODELS).map(([k, v]) => `<option value="${k}" ${aiModel() === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
      <div class="choice-row"><button class="btn primary" data-act="aiSave">💾 Enregistrer${inChat ? " et commencer" : ""}</button>${has ? `<button class="btn ghost danger" data-act="aiForget">Supprimer la clé</button>` : ""}</div>
      <details class="glossary" ${has ? "" : "open"}><summary>❓ Comment obtenir une clé (5 minutes)</summary><ol class="steps-list">
        <li>Va sur <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a> et crée un compte (c'est séparé de l'abonnement claude.ai).</li>
        <li>Dans <b>Billing</b>, ajoute un petit crédit (5 € suffisent pour des centaines de messages avec Haiku, ou quelques centaines avec Opus).</li>
        <li>Dans <b>API Keys</b>, clique sur <b>Create Key</b>, copie la clé (elle commence par <code>sk-ant-</code>) et colle-la ici.</li>
        <li>Garde-la pour toi : quelqu'un qui l'a peut utiliser ton crédit.</li></ol></details>`;
  }
  function viewChat() {
    if (!aiKey()) return `<section class="hero"><div><h1>Conversation 💬</h1><p class="muted">Discute librement avec une IA qui joue un rôle (serveur, recruteur, client, voisin…), corrige chacun de tes messages et s'adapte à ton niveau.</p></div></section>
      <section class="card glass pop"><h3>🔑 Une étape avant de commencer : la clé API</h3>${aiSettingsHTML(true)}</section>`;
    if (CH) return chatRoom();
    const st = chatStats(), ui = userIdx(), def = ui <= 1 ? "debutant" : ui <= 3 ? "intermediaire" : "avance";
    const lvl = S.chatLevel || def;
    return `<section class="hero"><div><h1>Conversation ${LD().flag} 💬</h1><p class="muted">Écris (ou dicte 🎤) tes réponses librement : l'IA analyse chaque message (note, version corrigée, erreurs expliquées) puis te répond en restant dans son rôle.</p></div></section>
      ${sec("Ton bilan")}
      <section class="grid-4">${statTile("💬", st.sessions, "conversations")}${statTile("✉️", st.msgs, "messages envoyés")}${statTile("🎯", st.msgs ? Math.round(st.scoreSum / st.msgs) + "/100" : "–", "note moyenne")}${statTile("🤖", aiModel().includes("haiku") ? "Haiku" : "Opus", "modèle utilisé")}</section>
      ${sec("Nouvelle conversation")}
      <section class="card glass pop"><h3>1. Choisis ton niveau</h3><div class="choice-row">${Object.entries(CHAT_LEVELS).map(([k, v]) => `<button class="choice ${lvl === k ? "sel" : ""}" data-act="chatLevel" data-v="${k}">${v.label} <small class="muted">${v.sub}</small>${k === def ? " ✨" : ""}</button>`).join("")}</div>
        <p class="tiny muted">✨ = conseillé d'après ton niveau actuel (${E.thetaToLevel(dynTheta()).label}).</p>
        <h3>2. Choisis une situation</h3><div class="scen-grid">${SCENARIOS.map((sc, i) => `<button class="scen" data-act="chatStart" data-v="${sc.k}" style="--d:${i}"><span>${sc.ico}</span><b>${sc.t}</b><small>${sc.d}</small></button>`).join("")}</div></section>
      ${st.last.length ? `${sec("À retenir")}<section class="card glass pop"><h3>📒 Tes dernières erreurs</h3><ul class="err-list">${st.last.slice(-8).reverse().map(e => `<li><s>${esc(e.wrong)}</s> → <b>${esc(e.right)}</b> <small class="muted">${esc(e.explanation_fr)}</small></li>`).join("")}</ul></section>` : ""}`;
  }
  function chatRoom() {
    const sc = SCENARIOS.find(x => x.k === CH.sc);
    return `<section class="card glass chat-room pop">
      <div class="chat-head"><div><h2>${sc.ico} ${sc.t}</h2><span class="tag">${CHAT_LEVELS[CH.level].label} · ${CHAT_LEVELS[CH.level].sub}</span> <span class="tag soft">${LD().flag} ${LD().name}</span></div>
        <div class="choice-row"><label class="switch sm"><input type="checkbox" data-act="chatAutoVoice" ${S.settings.chatVoice !== false ? "checked" : ""}><span></span> 🔊 auto</label><button class="btn" data-act="chatEnd">Terminer</button></div></div>
      <div class="chat-log" id="chatLog">${chatLogHTML()}</div>
      <div class="chat-input">
        <div id="chatSugg" class="sugg"></div>
        <textarea id="chatIn" rows="2" placeholder="Écris ta réponse en ${LD().name.toLowerCase()}… (Entrée pour envoyer, Maj+Entrée pour aller à la ligne)" ${CH.busy ? "disabled" : ""}></textarea>
        <div class="chat-btns">${S.current === "pt" ? `<div class="accents">${"á à â ã ç é ê í ó ô õ ú".split(" ").map(a => `<button data-act="chatAccent" data-v="${a}">${a}</button>`).join("")}</div>` : "<span></span>"}
          <div class="choice-row">${E.hasSR() ? `<button class="btn ghost" id="chatMic" data-act="chatMic" title="Dicter">🎤</button>` : ""}<button class="btn ghost" data-act="chatHelp">💡 Aide</button><button class="btn primary" data-act="chatSend" ${CH.busy ? "disabled" : ""}>Envoyer ➤</button></div></div>
      </div></section>`;
  }
  function chatLogHTML() {
    return CH.turns.map((t, i) => {
      if (t.who === "ai") return `<div class="bubble a ai"><button class="audio-btn sm" data-act="say" data-t="${esc(t.reply)}">🔊</button><span data-act="tr">${esc(t.reply)}</span><small class="tr">${esc(t.reply_fr)}</small>
        ${t.new_words && t.new_words.length ? `<div class="nw">${t.new_words.map(w => `<span title="${esc(w.fr)}" data-act="say" data-t="${esc(w.word)}">📌 ${esc(w.word)} <i>${esc(w.fr)}</i></span>`).join("")}</div>` : ""}</div>`;
      if (t.who === "me") return `<div class="bubble b">${t.mic ? "🎤 " : ""}${esc(t.text)}</div>${t.fb ? fbCard(t.fb) : ""}`;
      if (t.who === "err") return `<div class="chat-err">⚠️ ${esc(t.text)} <button class="btn ghost" data-act="chatRetry">Réessayer</button></div>`;
      return "";
    }).join("") + (CH.busy ? `<div class="bubble a typing"><i></i><i></i><i></i></div>` : "");
  }
  function fbCard(f) {
    const sc = Math.max(0, Math.min(100, f.score)), cls = sc >= 80 ? "ok" : sc >= 50 ? "mid" : "ko";
    return `<div class="fb-card ${cls}"><div class="fb-top"><span class="fb-score">${sc}<small>/100</small></span><span>${esc(f.comment_fr)}</span></div>
      ${f.errors.length ? `<ul class="err-list">${f.errors.map(e => `<li><s>${esc(e.wrong)}</s> → <b>${esc(e.right)}</b> <small class="muted">${esc(e.explanation_fr)}</small></li>`).join("")}</ul>` : ""}
      ${f.corrected ? `<div class="fb-corr"><span class="muted">Version naturelle :</span> <b>${esc(f.corrected)}</b> <button class="audio-btn sm" data-act="say" data-t="${esc(f.corrected)}">🔊</button></div>` : ""}</div>`;
  }
  function chatRefresh() {
    const log = $("#chatLog"); if (!log) return;
    log.innerHTML = chatLogHTML(); log.scrollTop = log.scrollHeight;
    const inp = $("#chatIn"), send = $("[data-act=chatSend]");
    if (inp) inp.disabled = !!CH.busy; if (send) send.disabled = !!CH.busy;
    if (inp && !CH.busy) inp.focus();
  }
  async function chatTurn() {
    CH.busy = true; chatRefresh();
    try {
      const r = await aiCall(CH.system, CH.messages);
      CH.messages.push({ role: "assistant", content: r.reply });
      const lastMe = [...CH.turns].reverse().find(t => t.who === "me");
      if (lastMe && !lastMe.fb && CH.messages.length > 2) {
        lastMe.fb = r.feedback;
        const st = chatStats(), sc = Math.max(0, Math.min(100, r.feedback.score));
        st.msgs++; st.scoreSum += sc; CH.scores.push(sc);
        r.feedback.errors.forEach(e => { CH.errors.push(e); st.last.push(e); }); st.last = st.last.slice(-40);
        skillUpdate(lastMe.mic ? "speaking" : "writing", CHAT_LEVELS[CH.level].theta, sc >= 70);
        if (lastMe.mic && sc >= 70) L().stats.speakOk++;
        const xp = 5 + Math.round(sc / 20); CH.xp += xp; addXP(xp); renderTop();
        if (st.msgs >= 20) award("chat");
        if (S.settings.sound) (sc >= 70 ? E.SFX.ok : E.SFX.tap)();
      }
      CH.turns.push({ who: "ai", reply: r.reply, reply_fr: r.reply_fr, new_words: r.new_words });
      CH.sugg = r.suggestions;
      if (S.settings.chatVoice !== false) say(r.reply);
      save();
    } catch (e) {
      CH.turns.push({ who: "err", text: e.message });
    }
    CH.busy = false; chatRefresh(); $("#chatSugg").innerHTML = "";
  }
  function chatStart(k) {
    const level = S.chatLevel || (userIdx() <= 1 ? "debutant" : userIdx() <= 3 ? "intermediaire" : "avance");
    const sc = SCENARIOS.find(x => x.k === k);
    CH = { sc: k, level, system: chatSystem(level, sc), messages: [{ role: "user", content: "(Start the conversation now: greet the learner in character and open the scenario with a first question. There is no learner message yet, so return feedback with score 0, corrected \"\", errors [] and comment_fr \"\".)" }], turns: [], scores: [], errors: [], xp: 0, sugg: [], t0: Date.now() };
    chatStats().sessions++; save();
    $("#main").innerHTML = chatRoom(); afterRender(); chatKeys(); chatTurn();
  }
  function chatSend() {
    const inp = $("#chatIn"); if (!inp || CH.busy) return;
    const text = inp.value.trim(); if (!text) return;
    const last = CH.turns[CH.turns.length - 1]; if (last && last.who === "err") CH.turns.pop();
    CH.turns.push({ who: "me", text, mic: !!CH.micUsed }); CH.micUsed = false;
    CH.messages.push({ role: "user", content: text }); inp.value = "";
    chatTurn();
  }
  function chatKeys() {
    const inp = $("#chatIn"); if (!inp) return;
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); chatSend(); } });
  }
  function chatEnd() {
    if (!CH) return;
    const n = CH.scores.length, avg = n ? Math.round(CH.scores.reduce((a, b) => a + b, 0) / n) : 0;
    const errs = CH.errors.slice(-10); const mins = Math.max(1, Math.round((Date.now() - CH.t0) / 60000));
    L().stats.secs += Math.round((Date.now() - CH.t0) / 1000); snapshot(); save();
    $("#main").innerHTML = `<section class="card glass summary pop"><div class="sum-emoji">${avg >= 80 ? "🏆" : avg >= 60 ? "🎉" : "💪"}</div><h1>Conversation terminée !</h1>
      <div class="sum-grid"><div><b>${n}</b><small>messages</small></div><div><b>${n ? avg + "/100" : "–"}</b><small>note moyenne</small></div><div><b>+${CH.xp}</b><small>XP</small></div><div><b>${mins} min</b><small>de pratique</small></div></div>
      ${errs.length ? `<h3>📒 À retenir</h3><ul class="err-list left">${errs.map(e => `<li><s>${esc(e.wrong)}</s> → <b>${esc(e.right)}</b> <small class="muted">${esc(e.explanation_fr)}</small></li>`).join("")}</ul>` : n ? "<p>Aucune erreur relevée, bravo ! 🎯</p>" : ""}
      <div class="result-actions center"><button class="btn primary xl" data-act="chatNew">Nouvelle conversation</button><button class="btn ghost" data-act="go" data-v="progress">Mes progrès</button></div></section>`;
    if (n && avg >= 70) confetti(80);
    CH = null;
  }

  /* ====================== PROGRÈS ====================== */
  function viewProgress() {
    const l = L(), dyn = dynTheta(), lv = E.thetaToLevel(dyn), sc = srsCounts();
    const acc = l.stats.ex ? Math.round(l.stats.ok / l.stats.ex * 100) : 0;
    const cur = lv.idx < 0 ? "A1" : lv.code, nextCode = E.LEVELS[Math.min(5, E.levelIdx(cur) + 1)];
    const cps = allCheckpoints();
    return `<section class="hero"><div><h1>Mes progrès ${LD().flag}</h1><p class="muted">Suivi détaillé par compétence, aligné sur le Cadre européen (CECRL).</p></div></section>
    ${!l.test ? `<section class="card glass pop"><p>📌 Passe le <a href="#test">test de niveau</a> pour obtenir ton profil complet.</p></section>` : ""}
    ${sec("Niveau")}
    <section class="grid-2">
      <div class="card glass pop"><h3>🎓 Niveau CECRL</h3>${cefrScale(certTheta(), dyn, l.test)}
        <div class="lvl-legend"><span><i class="dot cert"></i>Dernier test/bilan ${l.test ? `: <b>${E.thetaToLevel(l.test.theta).label}</b> (${l.test.date})` : ": –"}</span><span><i class="dot dyn"></i>Estimation en continu : <b>${lv.label}</b> · ${E.thetaToScore(dyn)}/100</span></div>
        <p class="muted">${E.LEVEL_INFO[lv.code]}</p></div>
      <div class="card glass pop" style="--d:1"><h3>🕸️ Profil de compétences</h3>${radar(l.skills)}</div>
    </section>
    ${sec("Compétences")}
    <section class="card glass pop" style="--d:2"><h3>📊 Détail par compétence</h3><div class="skills">${Object.entries(E.SKILLS).map(([k, s]) => {
      const st = l.skills[k], slv = E.thetaToLevel(st.t), pct = E.thetaToScore(st.t);
      return `<div class="skill"><span class="sk-ico">${s.icon}</span><div class="sk-main"><div class="sk-top"><b>${s.label}</b><span class="tag">${slv.label}</span></div><div class="bar lg"><i style="width:${pct}%"></i>${[1, 2, 3, 4, 5].map(i => `<s style="left:${i / 6 * 100}%"></s>`).join("")}</div><small class="muted">${st.n} exercices · ${st.n ? Math.round(st.ok / st.n * 100) : 0} % de réussite</small></div></div>`;
    }).join("")}</div><div class="scale-labels">${E.LEVELS.map(x => `<span>${x}</span>`).join("")}</div></section>
    ${sec("Activité")}
    <section class="grid-4">
      ${statTile("📚", sc.learned, "mots & phrases en cours")}${statTile("🏛️", sc.mastered, "maîtrisés")}${statTile("✅", acc + " %", "réussite globale")}${statTile("⏱️", Math.round(l.stats.secs / 60) + " min", "de pratique")}
    </section>
    <section class="grid-2">
      <div class="card glass pop" style="--d:3"><h3>📈 Évolution du niveau</h3>${historyChart(l)}</div>
      <div class="card glass pop" style="--d:4"><h3>⚡ XP des 14 derniers jours</h3>${xpBars()}</div>
    </section>
    <section class="card glass pop" style="--d:5"><h3>🗓️ Régularité (16 semaines)</h3>${heatmap()}</section>
    ${sec("Objectifs & étapes")}
    <section class="grid-2">
      <div class="card glass pop"><h3>✅ Je sais faire… (${cur} → ${nextCode})</h3><p class="tiny muted">Coche ce que tu te sens capable de faire : c'est ton auto-évaluation, à comparer avec tes scores.</p>
        ${[cur, nextCode].filter((x, i, a) => a.indexOf(x) === i).map(code => `<h4>${code}</h4><ul class="cando">${E.CANDO[code].map((c, i) => { const k = code + i; return `<li><label><input type="checkbox" data-act="cando" data-v="${k}" ${l.cando[k] ? "checked" : ""}><span>${c}</span></label></li>`; }).join("")}</ul>`).join("")}</div>
      <div class="card glass pop" style="--d:1"><h3>🏁 Checkpoints</h3><ul class="cp-list">${cps.map(cp => { const r = l.cps[cp.key]; const th = THEMES.find(t => cp.key.includes("-" + t.k + "-")).label.split(" ")[0]; return `<li><span>${th} ${cp.label} <small class="muted">(${cp.units.map(u => u.title).join(" + ")})</small></span><b class="${r && r.best >= 75 ? "ok" : ""}">${r ? r.best + " %" : "–"}</b></li>`; }).join("")}</ul>
        <h3>🧪 Historique des tests</h3><ul class="cp-list">${l.history.slice().reverse().map(h => `<li><span>${h.src === "test" ? "🎯 Test initial" : "📅 Bilan"} · ${h.date}</span><b>${E.thetaToLevel(h.theta).label} · ${E.thetaToScore(h.theta)}/100</b></li>`).join("") || "<li class='muted'>Aucun test pour l'instant</li>"}</ul></div>
    </section>
    ${sec("Badges")}
    <section class="card glass pop"><div class="badges">${Object.entries(BADGES).map(([k, b]) => `<div class="badge ${S.badges[k] ? "got" : ""}" title="${b[2]}"><span>${b[0]}</span><b>${b[1]}</b><small>${S.badges[k] ? S.badges[k] : b[2]}</small></div>`).join("")}</div></section>`;
  }
  const statTile = (ico, v, lab) => `<div class="card glass stat pop"><div class="big-emoji">${ico}</div><div><h3>${v}</h3><p class="muted">${lab}</p></div></div>`;
  function cefrScale(cert, dyn, test) {
    const pos = (t) => E.clamp((t + 3) / 6 * 100, 0, 100);
    const ci = test ? `<span class="ci" style="left:${pos(test.theta - 1.28 * test.se)}%;width:${pos(test.theta + 1.28 * test.se) - pos(test.theta - 1.28 * test.se)}%"></span>` : "";
    return `<div class="cefr"><div class="cefr-track">${E.LEVELS.map((x, i) => `<span class="seg-l l${i}">${x}</span>`).join("")}${ci}
      ${cert != null ? `<span class="mk cert" style="left:${pos(cert)}%"></span>` : ""}<span class="mk dyn" style="left:${pos(dyn)}%"></span></div></div>`;
  }
  function radar(skills) {
    const keys = Object.keys(E.SKILLS), N = keys.length, R = 110, cx = 160, cy = 140;
    const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    let g = ""; for (let k = 1; k <= 6; k++) g += `<polygon class="r-grid" points="${keys.map((_, i) => pt(i, R * k / 6).join(",")).join(" ")}"/>`;
    const poly = keys.map((k, i) => pt(i, R * E.thetaToScore(skills[k].t) / 100).join(",")).join(" ");
    const labels = keys.map((k, i) => { const [x, y] = pt(i, R + 22); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" class="r-lab">${E.SKILLS[k].icon} ${E.thetaToLevel(skills[k].t).label}</text>`; }).join("");
    return `<svg viewBox="0 0 320 290" class="radar">${g}${keys.map((_, i) => `<line class="r-grid" x1="${cx}" y1="${cy}" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}"/>`).join("")}<polygon class="r-poly" points="${poly}"/>${labels}</svg>
      <div class="radar-legend">${keys.map(k => `<span>${E.SKILLS[k].icon} ${E.SKILLS[k].label}</span>`).join("")}</div>`;
  }
  function historyChart(l) {
    const pts = [];
    l.history.forEach(h => pts.push({ d: h.date, t: h.theta, kind: "test" }));
    Object.entries(l.snaps).forEach(([d, s]) => pts.push({ d, t: s.dyn, kind: "dyn" }));
    if (new Set(pts.map(p => p.d)).size < 2) return `<p class="muted">Le graphique apparaîtra après quelques jours de pratique.</p>`;
    const dates = [...new Set(pts.map(p => p.d))].sort(); const W = 520, H = 220, P = 34;
    const x = (d) => P + (dates.length === 1 ? 0 : dates.indexOf(d) / (dates.length - 1)) * (W - P - 10);
    const y = (t) => H - 20 - (E.clamp(t, -3, 3) + 3) / 6 * (H - 30);
    let bands = E.LEVELS.map((lv, i) => `<rect x="${P}" y="${y(-3 + i + 1)}" width="${W - P - 10}" height="${(H - 30) / 6}" class="band b${i % 2}"/><text x="4" y="${y(-3 + i + 0.5)}" class="axis" dominant-baseline="middle">${lv}</text>`).join("");
    const line = (kind) => { const s = pts.filter(p => p.kind === kind).sort((a, b) => a.d.localeCompare(b.d)); return s.length ? `<polyline class="ln ${kind}" points="${s.map(p => x(p.d) + "," + y(p.t)).join(" ")}"/>${s.map(p => `<circle class="pt ${kind}" cx="${x(p.d)}" cy="${y(p.t)}" r="${kind === "test" ? 5 : 3}"><title>${p.d} : ${E.thetaToLevel(p.t).label}</title></circle>`).join("")}` : ""; };
    return `<svg viewBox="0 0 ${W} ${H}" class="chart">${bands}${line("dyn")}${line("test")}</svg><div class="lvl-legend"><span><i class="dot cert"></i>Tests & bilans</span><span><i class="dot dyn"></i>Estimation quotidienne</span></div>`;
  }
  function xpBars() {
    const days = []; for (let i = 13; i >= 0; i--) days.push(E.addDays(E.todayStr(), -i));
    const max = Math.max(S.settings.goal, ...days.map(d => (S.activity[d] || {}).xp || 0));
    return `<div class="xpbars">${days.map(d => { const v = (S.activity[d] || {}).xp || 0; return `<div class="xpb ${v >= S.settings.goal ? "hit" : ""}" title="${d} : ${v} XP"><i style="height:${Math.round(v / max * 120)}px"></i><small>${d.slice(8)}</small></div>`; }).join("")}<span class="goal-line" style="bottom:${22 + Math.round(S.settings.goal / max * 120)}px"></span></div>`;
  }
  function heatmap() {
    const end = new Date(); const start = new Date(); start.setDate(end.getDate() - 7 * 16 + 1 - ((end.getDay() + 6) % 7));
    let cells = ""; const d = new Date(start);
    while (d <= end) { const k = E.todayStr(d), v = (S.activity[k] || {}).xp || 0; const lvl = v === 0 ? 0 : v < 20 ? 1 : v < S.settings.goal ? 2 : v < S.settings.goal * 2 ? 3 : 4; cells += `<i class="h${lvl}" title="${k} : ${v} XP"></i>`; d.setDate(d.getDate() + 1); }
    return `<div class="heat">${cells}</div><div class="heat-legend tiny muted">Moins <i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i> Plus</div>`;
  }

  /* ====================== TEST DE NIVEAU ====================== */
  let T = null; // état du test en cours
  function viewTest() {
    const l = L(), isRe = !!l.test;
    return `<section class="hero"><div><h1>${isRe ? "Bilan de niveau 📅" : "Test de niveau 🎯"} ${LD().flag}</h1>
      <p class="muted">Un test <b>adaptatif</b> : chaque question est choisie selon tes réponses précédentes (modèle de réponse à l'item, comme Linguaskill ou le test Duolingo). On s'arrête dès que ton niveau est mesuré avec précision.</p></div></section>
    <section class="grid-2">
      <div class="card glass pop"><h3>Comment ça marche</h3><ul class="checks">
        ${isRe ? "" : "<li>3 questions d'auto-évaluation pour calibrer le point de départ</li>"}
        <li>${isRe ? "10 à 18" : "14 à 26"} questions : grammaire, vocabulaire, lecture, <b>écoute</b> (monte le son 🔊)</li>
        <li>Bouton <b>« Je ne sais pas »</b> : utilise-le plutôt que de deviner, le résultat sera plus juste</li>
        <li>Résultat : niveau CECRL avec sous-niveau (ex. B1.2), score /100, intervalle de confiance et profil par compétence</li>
        <li>Ton parcours s'adapte ensuite automatiquement</li></ul>
        <button class="btn primary xl" data-act="testStart">${isRe ? "Lancer le bilan" : "Commencer le test"}</button></div>
      <div class="card glass pop" style="--d:1"><h3>Ta langue</h3><p>${LD().flag} <b>${LD().name}</b> — variante ${LD().variants[l.variant].label}</p>
        <p class="muted tiny">Change de langue avec le bouton en haut (${LD().flag} ⇄).</p>
        ${l.test ? `<h3>Dernier résultat</h3><p><span class="lvl-badge sm">${E.thetaToLevel(l.test.theta).label}</span> ${E.thetaToScore(l.test.theta)}/100 · ${l.test.date}</p>` : ""}</div>
    </section>`;
  }
  function testSelfAssess() {
    T = { self: [], i: 0 };
    renderSelf();
  }
  function renderSelf() {
    const q = E.SELF_ASSESS[T.i];
    $("#main").innerHTML = `<section class="card glass test-card pop"><div class="test-top"><span class="muted">Auto-évaluation ${T.i + 1}/3</span><div class="bar"><i style="width:${(T.i) / 3 * 100}%"></i></div></div>
      <h2>${q.q}</h2><div class="opts col">${q.opts.map((o, i) => `<button class="opt" data-act="selfPick" data-v="${i}" style="--i:${i}"><span class="k">${i + 1}</span>${o}</button>`).join("")}</div></section>`;
    afterRender();
  }
  function startCAT(prior, sd) {
    const l = L(), isRe = !!l.test;
    const opts = isRe ? { prior: l.test.theta, priorSd: 0.9, minItems: 10, maxItems: 18, targetSe: 0.4, avoid: l.test.items } : { prior, priorSd: sd, minItems: 14, maxItems: 26, targetSe: 0.32 };
    T = { cat: new E.AdaptiveTest(LD(), opts), isRe, item: null, t0: 0, n: 0 };
    nextQ();
  }
  function nextQ() {
    const it = T.cat.next();
    if (!it) return testResult();
    T.item = it; T.n++; T.t0 = Date.now();
    const order = E.shuffle(it.choices.map((c, i) => ({ c, ok: i === 0 })));
    T.order = order;
    const skill = E.SKILLS[it.s];
    $("#main").innerHTML = `<section class="card glass test-card pop">
      <div class="test-top"><span class="muted">Question ${T.n} · ${skill.icon} ${skill.label}</span><div class="bar"><i style="width:${T.cat.progress() * 100}%"></i></div><button class="link" data-act="testQuit">Quitter</button></div>
      ${it.extra.tx ? `<blockquote class="reading">${esc(it.extra.tx)}</blockquote>` : ""}
      ${it.extra.au ? `<div class="listen-box"><button class="audio-btn lg pulse" data-act="say" data-t="${esc(it.extra.au)}">🔊</button><button class="audio-btn" data-act="sayslow" data-t="${esc(it.extra.au)}" title="Lentement">🐢</button><span class="muted">Écoute (autant de fois que nécessaire)</span></div>` : ""}
      <h2 class="q">${esc(it.q)}</h2>
      <div class="opts">${order.map((o, i) => `<button class="opt" data-act="testAns" data-v="${i}" style="--i:${i}"><span class="k">${i + 1}</span>${esc(o.c)}</button>`).join("")}</div>
      <button class="btn ghost idk" data-act="testAns" data-v="-1">🤷 Je ne sais pas</button></section>`;
    afterRender();
    if (it.extra.au) setTimeout(() => say(it.extra.au), 350);
  }
  function testAnswer(i) {
    const ok = i >= 0 && T.order[i].ok;
    const btns = $$(".opt"); btns.forEach(b => b.disabled = true);
    if (i >= 0) btns[i].classList.add("picked");
    T.cat.answer(T.item, ok, Date.now() - T.t0);
    setTimeout(nextQ, 280);
  }
  function testResult() {
    const r = T.cat.result(), l = L(), prev = l.test, date = E.todayStr();
    l.test = { theta: r.theta, se: r.se, date, items: r.items, score: r.score };
    l.history.push({ date, theta: r.theta, se: r.se, src: T.isRe ? "bilan" : "test" });
    Object.keys(E.SKILLS).forEach(k => {
      const s = l.skills[k];
      const target = r.skills[k] ? r.skills[k].theta : r.theta;
      s.t = T.isRe || s.n > 0 ? 0.5 * s.t + 0.5 * target : target;
    });
    snapshot(); award("test");
    if (prev) {
      const a = E.thetaToLevel(prev.theta), b = E.thetaToLevel(r.theta);
      if (E.LEVELS.indexOf(b.code) * 2 + (b.sub === ".2") > E.LEVELS.indexOf(a.code) * 2 + (a.sub === ".2")) award("levelup");
    }
    addXP(30); save();
    const lv = r.level, delta = prev ? r.score - prev.score : null;
    const strengths = Object.entries(r.skills).sort((a, b) => b[1].theta - a[1].theta);
    $("#main").innerHTML = `<section class="card glass result pop">
      <p class="muted">${T.isRe ? "Résultat du bilan" : "Résultat du test"} · ${LD().flag} ${LD().name} · ${r.n} questions</p>
      <div class="result-lvl"><div class="lvl-orb">${lv.label}</div>
        <div><h1>Niveau ${lv.code} <small>(${lv.sub === ".1" ? "début" : "fin"} de niveau)</small></h1><p>${E.LEVEL_INFO[lv.code]}</p>
        <p class="muted">Score <b>${r.score}/100</b>${delta != null ? ` · <b class="${delta >= 0 ? "ok" : "ko"}">${delta >= 0 ? "+" : ""}${delta} pts</b> depuis le dernier bilan` : ""} · précision : entre <b>${r.low.label}</b> et <b>${r.high.label}</b> (confiance 80 %)</p></div></div>
      ${cefrScale(r.theta, r.theta, { theta: r.theta, se: r.se })}
      <div class="grid-2">
        <div><h3>Par compétence</h3>${strengths.map(([k, s]) => `<div class="mini-skill"><span>${E.SKILLS[k].icon} ${E.SKILLS[k].label}</span><b>${E.thetaToLevel(s.theta).label}</b><small class="muted">${s.ok}/${s.n}</small></div>`).join("")}
          <p class="tiny muted">Estimations indicatives (peu de questions par compétence). Elles s'affinent ensuite à chaque exercice.</p></div>
        <div><h3>Réussite par niveau de question</h3>${E.LEVELS.filter(x => r.byLevel[x]).map(x => `<div class="mini-skill"><span>${x}</span><div class="bar"><i style="width:${r.byLevel[x].ok / r.byLevel[x].n * 100}%"></i></div><small class="muted">${r.byLevel[x].ok}/${r.byLevel[x].n}</small></div>`).join("")}
          <h3>Ce que tu sais faire</h3><ul class="checks">${(E.CANDO[lv.code] || E.CANDO.A1).slice(0, 3).map(c => `<li>${c}</li>`).join("")}</ul></div>
      </div>
      <div class="result-actions"><button class="btn primary xl" data-act="go" data-v="learn">Voir mon parcours personnalisé</button><button class="btn ghost" data-act="go" data-v="progress">Mes progrès</button></div>
    </section>`;
    renderTop(); afterRender(); confetti(); if (S.settings.sound) E.SFX.win();
    T = null;
  }

  /* ====================== RÉGLAGES ====================== */
  function viewSettings() {
    const l = L(), st = S.settings;
    const opt = (act, v, cur, label) => `<button class="choice ${String(cur) === String(v) ? "sel" : ""}" data-act="${act}" data-v="${v}">${label}</button>`;
    return `<section class="hero"><div><h1>Réglages ⚙️</h1><p class="muted">Langue, voix, rythme, apparence, IA et sauvegarde.</p></div></section>
    ${sec("Profil & langue")}
    <section class="grid-2">
      <div class="card glass pop"><h3>👤 Profil</h3><label class="field"><span>Prénom</span><input id="setName" value="${esc(S.name)}" maxlength="30"></label>
        <button class="btn ghost" data-act="profiles">👥 Changer de profil ou en ajouter un (${profiles().length})</button>
        <h3>🌍 Langue active</h3><div class="choice-row">${Object.values(DATA).map(d => opt("setLang", d.code, S.current, `${d.flag} ${d.name}`)).join("")}</div>
        <h3>🗺️ Variante (${LD().name})</h3><div class="choice-row">${Object.entries(LD().variants).map(([k, v]) => opt("setVariant", k, l.variant, v.label)).join("")}</div>
        <p class="tiny muted">La variante choisit la voix et le mot affiché en premier quand les deux pays diffèrent.</p></div>
      <div class="card glass pop" style="--d:1"><h3>🔊 Voix (${LD().name})</h3>${voicePanel()}</div>
    </section>
    ${sec("Rythme & apparence")}
    <section class="grid-2">
      <div class="card glass pop"><h3>🎯 Objectif quotidien</h3><div class="choice-row">${[[20, "Cool · 20"], [50, "Régulier · 50"], [100, "Sérieux · 100"], [150, "Intense · 150"]].map(([v, t]) => opt("setGoal", v, st.goal, t + " XP")).join("")}</div>
        <h3>🎨 Apparence</h3><div class="choice-row">${opt("setLook", "auto", st.look, "🌓 Auto")}${opt("setLook", "dark", st.look, "🌙 Sombre")}${opt("setLook", "light", st.look, "☀️ Clair")}</div></div>
      <div class="card glass pop" style="--d:1"><h3>🧘 Confort</h3>
        <label class="switch"><input type="checkbox" data-act="toggle" data-v="sound" ${st.sound ? "checked" : ""}><span></span> Effets sonores</label>
        <label class="switch"><input type="checkbox" data-act="toggle" data-v="slow" ${st.slow ? "checked" : ""}><span></span> Audio ralenti par défaut</label>
        <label class="switch"><input type="checkbox" data-act="toggle" data-v="motion" ${st.motion ? "checked" : ""}><span></span> Animations & fond lampe à lave</label>
        <p class="tiny muted">Audio : ${E.hasTTS() ? "✅ synthèse vocale disponible" : "❌ synthèse vocale indisponible"} · Micro : ${E.hasSR() ? "✅ reconnaissance vocale disponible" : "⚠️ reconnaissance vocale indisponible (utilise Chrome ou Edge)"}</p></div>
    </section>
    ${sec("IA & sauvegarde")}
    <section class="grid-2">
      <div class="card glass pop"><h3>🤖 IA de conversation</h3>${aiSettingsHTML(false)}</div>
      <div class="card glass pop" style="--d:1"><h3>💾 Sauvegarde</h3><p class="muted">Tes progrès sont stockés dans ce navigateur. Exporte-les régulièrement (ou pour changer d'ordinateur).</p>
        <div class="choice-row col-btns"><button class="btn" data-act="export">⬇️ Exporter mes progrès</button><label class="btn ghost">⬆️ Importer<input type="file" id="importFile" accept=".json" hidden></label><button class="btn ghost danger" data-act="resetLang">🗑️ Réinitialiser ${LD().name.toLowerCase()}</button></div></div>
    </section>`;
  }

  /* ====================== LEÇONS ====================== */
  let LS = null;
  const POOL = (u) => u._v;
  function pickOthers(arr, not, n) { return E.sample(arr.filter(x => x !== not), n); }
  function allVocab() { const out = []; Object.values(LD().themes).forEach(us => us.forEach(u => u._v.forEach((v, i) => out.push({ u, v, key: `${u.id}|v|${i}` })))); return out; }

  function exVocab(type, u, i) {
    const v = u._v[i], key = `${u.id}|v|${i}`, base = { key, u, item: v, b: E.LEVEL_B[u.lvl] + (E.TYPE_DIFF[type] || 0) };
    if (type === "intro") return { ...base, type, skill: "vocab" };
    if (type === "mcq_t2f") return { ...base, type, skill: "vocab", prompt: `Que signifie <b class="target">${showOf(v)}</b> ?`, audio: mainOf(v), choices: E.shuffle([v.fr, ...pickOthers(POOL(u), v, 3).map(x => x.fr)]), answer: v.fr };
    if (type === "mcq_f2t") return { ...base, type, skill: "vocab", prompt: `Comment dit-on <b>« ${esc(v.fr)} »</b> ?`, choices: E.shuffle([mainOf(v), ...pickOthers(POOL(u), v, 3).map(mainOf)]), answer: mainOf(v), sayAfter: true };
    if (type === "listen") return { ...base, type, skill: "listening", prompt: "Écoute et choisis la traduction", audio: mainOf(v), autoplay: true, hideText: true, choices: E.shuffle([v.fr, ...pickOthers(POOL(u), v, 3).map(x => x.fr)]), answer: v.fr };
    if (type === "type") return { ...base, type, skill: "writing", prompt: `Écris en ${LD().name.toLowerCase()} : <b>« ${esc(v.fr)} »</b>`, accept: accepts(v), answer: mainOf(v) };
    if (type === "dictation") return { ...base, type, skill: "listening", prompt: "Écris ce que tu entends", audio: mainOf(v), autoplay: true, accept: accepts(v), answer: mainOf(v) };
  }
  function exPhrase(type, u, i) {
    const p = u._p[i], key = `${u.id}|p|${i}`, base = { key, u, item: p, b: E.LEVEL_B[u.lvl] + 0.3 + (E.TYPE_DIFF[type] || 0) };
    const others = u._p.filter(x => x !== p);
    if (type === "build") {
      const words = tok(mainOf(p)); const extra = E.sample([...new Set(others.flatMap(o => tok(mainOf(o))))].filter(w => !words.includes(w)), u.lvl === "A1" ? 1 : Math.min(3, 1 + Math.floor(words.length / 4)));
      return { ...base, type, skill: "grammar", prompt: `Traduis : <b>« ${esc(p.fr)} »</b>`, tiles: E.shuffle([...words, ...extra]), answer: mainOf(p), accept: [mainOf(p)] };
    }
    if (type === "listen") return { ...base, type, skill: "listening", prompt: "Écoute : que veut dire cette phrase ?", audio: mainOf(p), autoplay: true, hideText: true, choices: E.shuffle([p.fr, ...E.sample(others, 3).map(x => x.fr)]), answer: p.fr };
    if (type === "read") return { ...base, type: "mcq_t2f", skill: "reading", prompt: `<span class="target">${esc(mainOf(p))}</span>`, audio: mainOf(p), choices: E.shuffle([p.fr, ...E.sample(others, 3).map(x => x.fr)]), answer: p.fr };
    if (type === "type") return { ...base, type, skill: "writing", prompt: `Traduis : <b>« ${esc(p.fr)} »</b>`, accept: [mainOf(p)], answer: mainOf(p) };
    if (type === "dictation") return { ...base, type, skill: "listening", prompt: "Écris la phrase que tu entends", audio: mainOf(p), autoplay: true, accept: [mainOf(p)], answer: mainOf(p) };
    if (type === "speak") return { ...base, type, skill: "speaking", prompt: "Lis cette phrase à voix haute", answer: mainOf(p), fr: p.fr };
  }
  function exGrammar(u, i) {
    const g = u.grammar.items[i];
    return { type: "grammar", skill: "grammar", u, b: E.LEVEL_B[u.lvl] + 0.2, prompt: `<span class="gap-sent">${esc(g[0]).replace("___", '<span class="gap">____</span>')}</span>`, choices: E.shuffle([g[1], g[2], g[3]]), answer: g[1], explain: g[4], full: g[0].replace("___", g[1]) };
  }
  function exMatch(u, idxs) {
    const pairs = idxs.map(i => ({ t: mainOf(u._v[i]), fr: u._v[i].fr, key: `${u.id}|v|${i}` }));
    return { type: "match", skill: "vocab", u, b: E.LEVEL_B[u.lvl] - 0.7, pairs };
  }
  const tok = (s) => s.replace(/[.,!?;:]/g, "").split(/\s+/).filter(Boolean);

  function adapt(type, gap, lvlIdx) { // gap = niveau utilisateur - niveau unité
    if (lvlIdx === 0 && gap <= 0) return { type: "mcq_f2t", dictation: "listen" }[type] || type; // vrai débutant : que de la reconnaissance
    if (gap >= 1) return { mcq_t2f: "type", mcq_f2t: "type", listen: "dictation", build: "type" }[type] || type;
    if (gap <= -2) return { type: "mcq_f2t", dictation: "listen" }[type] || type;
    return type;
  }
  function buildLesson(u, step) {
    const gap = userIdx() - E.levelIdx(u.lvl), l = L(), ex = [];
    const V = u._v.map((_, i) => i), P = u._p.map((_, i) => i);
    const li = E.levelIdx(u.lvl);
    const vi = (t, i) => ex.push(exVocab(adapt(t, gap, li), u, i));
    const pi = (t, i) => ex.push(exPhrase(adapt(t, gap, li), u, i));
    if (step === 0) {
      const unseen = V.filter(i => !l.srs[`${u.id}|v|${i}`]);
      const groups = [V.slice(0, 5), V.slice(5)];
      groups.forEach(g => {
        if (gap < 1) g.filter(i => unseen.includes(i)).forEach(i => vi("intro", i));
        E.shuffle(g).forEach((i, k) => vi(["mcq_t2f", "mcq_f2t", "listen", "mcq_t2f", "mcq_f2t"][k % 5], i));
        ex.push(exMatch(u, g));
      });
      E.sample(V, gap >= 0 ? 3 : 2).forEach(i => vi(gap >= 0 ? "type" : "mcq_f2t", i));
    } else if (step === 1) {
      ex.push({ type: "tip", u });
      u.grammar.items.forEach((_, i) => ex.push(exGrammar(u, i)));
      E.sample(P, 3).forEach(i => pi("build", i));
      E.sample(P, 2).forEach(i => pi("listen", i));
      pi(gap >= 0 || E.levelIdx(u.lvl) >= 2 ? "dictation" : "listen", E.rnd(P.length));
      E.sample(V, 2).forEach(i => vi("type", i));
      reorder(ex, 1);
    } else {
      ex.push({ type: "dialogue", skill: "reading", u, b: E.LEVEL_B[u.lvl] });
      E.sample(P, 2).forEach(i => pi("speak", i));
      E.sample(P, 2).forEach(i => pi(gap >= 1 ? "type" : "build", i));
      pi("read", E.rnd(P.length));
      ex.push(exMatch(u, E.sample(V, 5)));
      E.sample(V, 2).forEach(i => vi("dictation", i));
      reorder(ex, 1);
    }
    return ex.filter(Boolean);
  }
  function reorder(ex, from) { const head = ex.slice(0, from), tail = E.shuffle(ex.slice(from)); ex.length = 0; ex.push(...head, ...tail); }

  function buildCheckpoint(cp) {
    const ex = [];
    cp.units.forEach(u => {
      E.sample(u._v.map((_, i) => i), 2).forEach(i => ex.push(exVocab("type", u, i)));
      ex.push(exGrammar(u, E.rnd(u.grammar.items.length)));
      ex.push(exPhrase("build", u, E.rnd(u._p.length)));
      ex.push(exPhrase("dictation", u, E.rnd(u._p.length)));
      ex.push(exPhrase("listen", u, E.rnd(u._p.length)));
      ex.push(exVocab("mcq_f2t", u, E.rnd(u._v.length)));
    });
    ex.push(exPhrase("speak", cp.units[1], E.rnd(cp.units[1]._p.length)));
    return E.shuffle(ex);
  }
  function buildReview() {
    const t = E.todayStr(), l = L();
    const due = Object.entries(l.srs).filter(([k, c]) => c.due <= t && getItem(k)).sort((a, b) => a[1].box - b[1].box || a[1].due.localeCompare(b[1].due)).slice(0, 15);
    return due.map(([k, c]) => {
      const g = getItem(k), i = +k.split("|")[2];
      if (g.kind === "v") return exVocab(c.box <= 1 ? E.sample(["mcq_t2f", "listen"], 1)[0] : c.box <= 3 ? "mcq_f2t" : E.sample(["type", "dictation"], 1)[0], g.u, i);
      return exPhrase(c.box <= 1 ? "listen" : c.box <= 3 ? "build" : E.sample(["type", "dictation"], 1)[0], g.u, i);
    });
  }
  function buildPractice(skill) {
    const l = L();
    let units = Object.values(UNIT).filter(u => u.lang === S.current && unitProg(u) > 0);
    if (!units.length) units = [nextLesson() ? nextLesson().u : LD().themes[S.theme][0]];
    const ex = [];
    for (let n = 0; n < 10; n++) {
      const u = units[E.rnd(units.length)], vi = E.rnd(u._v.length), pi = E.rnd(u._p.length);
      ex.push({
        vocab: () => exVocab(E.sample(["mcq_t2f", "mcq_f2t", "type"], 1)[0], u, vi),
        grammar: () => n % 2 ? exGrammar(u, E.rnd(u.grammar.items.length)) : exPhrase("build", u, pi),
        reading: () => n % 3 === 0 ? { type: "dialogue", skill: "reading", u, b: E.LEVEL_B[u.lvl] } : exPhrase("read", u, pi),
        listening: () => E.sample([() => exPhrase("listen", u, pi), () => exPhrase("dictation", u, pi), () => exVocab("dictation", u, vi)], 1)[0](),
        writing: () => n % 2 ? exPhrase("type", u, pi) : exVocab("type", u, vi),
        speaking: () => exPhrase("speak", u, pi)
      }[skill]());
    }
    return ex;
  }

  function startSession(mode, ex, meta = {}) {
    if (!ex.length) return toast("Rien à faire ici pour l'instant 🙂");
    LS = { mode, ex, i: 0, ok: 0, total: 0, xp: 0, combo: 0, maxCombo: 0, wrongRow: 0, rightRow: 0, t0: Date.now(), skill0: JSON.parse(JSON.stringify(L().skills)), ...meta };
    closeModal();
    const o = $("#lesson"); o.classList.add("open"); document.body.classList.add("in-lesson");
    renderEx();
  }
  function endSessionEarly() {
    if (!LS) return;
    if (LS.total > 0 && !confirm("Quitter la leçon ? Ta progression dans cette leçon sera perdue (les révisions déjà faites sont gardées).")) return;
    $("#lesson").classList.remove("open"); document.body.classList.remove("in-lesson"); LS = null; save(); route();
  }

  function renderEx() {
    const ex = LS.ex[LS.i]; LS.cur = ex; LS.answered = false; LS.sel = null;
    $("#lsBar").style.width = (LS.i / LS.ex.length * 100) + "%";
    $("#lsCombo").innerHTML = LS.combo >= 3 ? `🔥 x${LS.combo}` : "";
    $("#lsCombo").classList.toggle("hot", LS.combo >= 3);
    const fb = $("#lsFeedback"); fb.className = "ls-feedback"; fb.innerHTML = "";
    const body = $("#lsBody"); body.classList.remove("slide-in"); void body.offsetWidth; body.classList.add("slide-in");
    const check = $("#lsCheck"); check.disabled = true; check.textContent = "Vérifier"; check.dataset.mode = "check"; check.style.display = "";
    $("#lsSkip").style.display = "none";
    const R = { intro: rIntro, tip: rTip, mcq_t2f: rMcq, mcq_f2t: rMcq, listen: rMcq, grammar: rMcq, type: rType, dictation: rType, build: rBuild, match: rMatch, speak: rSpeak, dialogue: rDialogue };
    body.innerHTML = ""; R[ex.type](ex, body);
    if (ex.autoplay && ex.audio) setTimeout(() => say(ex.audio), 300);
  }
  const head = (title, ex) => `<div class="ex-head"><span class="ex-kind">${title}</span>${ex.retry ? `<span class="tag warn">À retenter</span>` : ""}</div>`;

  function rIntro(ex, b) {
    const v = ex.item;
    const phrase = ex.u._p.find(p => norm1(mainOf(p)).includes(norm1(spoken(mainOf(v)).replace(/^to /, ""))));
    b.innerHTML = `${head("✨ Nouveau mot", ex)}<div class="flash pop"><button class="audio-btn lg" data-act="say" data-t="${esc(mainOf(v))}">🔊</button><div class="flash-word">${showOf(v)}</div><div class="flash-fr">${esc(v.fr)}</div>
      ${phrase ? `<div class="flash-ex"><button class="audio-btn sm" data-act="say" data-t="${esc(mainOf(phrase))}">🔊</button><span>${esc(mainOf(phrase))}</span><small>${esc(phrase.fr)}</small></div>` : ""}</div>`;
    setTimeout(() => say(mainOf(v)), 300);
    const c = $("#lsCheck"); c.disabled = false; c.textContent = "Continuer"; c.dataset.mode = "next";
    LS.xp += 2; if (!L().srs[ex.key]) { L().srs[ex.key] = { box: 0, ok: 0, ko: 0, seen: E.todayStr(), due: E.todayStr() }; }
  }
  const norm1 = (s) => E.norm(s, true);
  function rTip(ex, b) {
    const g = ex.u.grammar;
    b.innerHTML = `${head("🧩 Point de grammaire", ex)}<div class="tip-card pop"><h2>${esc(g.title)}</h2><p>${g.tip}</p><div class="tip-ex">${g.items.map(it => `<div><button class="audio-btn sm" data-act="say" data-t="${esc(it[0].replace("___", it[1]))}">🔊</button>${esc(it[0]).replace("___", `<b>${esc(it[1])}</b>`)}</div>`).join("")}</div></div>`;
    const c = $("#lsCheck"); c.disabled = false; c.textContent = "J'ai compris →"; c.dataset.mode = "next";
  }
  function rMcq(ex, b) {
    const titles = { mcq_t2f: "🔤 Choisis la traduction", mcq_f2t: "🔤 Choisis le bon mot", listen: "🎧 Compréhension orale", grammar: "🧩 Complète la phrase" };
    b.innerHTML = `${head(titles[ex.type] || "Choisis", ex)}
      ${ex.audio ? `<div class="listen-box">${ex.hideText ? `<button class="audio-btn xl pulse" data-act="say" data-t="${esc(ex.audio)}">🔊</button><button class="audio-btn" data-act="sayslow" data-t="${esc(ex.audio)}">🐢</button>` : `<button class="audio-btn" data-act="say" data-t="${esc(ex.audio)}">🔊</button>`}</div>` : ""}
      <h2 class="q">${ex.prompt}</h2>
      <div class="opts">${ex.choices.map((c, i) => `<button class="opt" data-act="pick" data-v="${i}" style="--i:${i}"><span class="k">${i + 1}</span>${esc(c)}</button>`).join("")}</div>`;
    LS.check = () => { const c = ex.choices[LS.sel]; return { ok: c === ex.answer, correct: ex.answer }; };
  }
  function rType(ex, b) {
    const pt = S.current === "pt";
    b.innerHTML = `${head(ex.type === "dictation" ? "🎧 Dictée" : "✍️ À toi d'écrire", ex)}
      ${ex.audio ? `<div class="listen-box"><button class="audio-btn xl pulse" data-act="say" data-t="${esc(ex.audio)}">🔊</button><button class="audio-btn" data-act="sayslow" data-t="${esc(ex.audio)}">🐢</button></div>` : ""}
      <h2 class="q">${ex.prompt}</h2>
      <textarea id="typeIn" class="type-in" rows="2" placeholder="Tape ta réponse…" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
      ${pt ? `<div class="accents">${"á à â ã ç é ê í ó ô õ ú".split(" ").map(a => `<button data-act="accent" data-v="${a}">${a}</button>`).join("")}</div>` : ""}`;
    const inp = $("#typeIn"); setTimeout(() => inp.focus(), 50);
    inp.addEventListener("input", () => { $("#lsCheck").disabled = !inp.value.trim(); });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (!$("#lsCheck").disabled) $("#lsCheck").click(); } });
    LS.check = () => { const r = E.checkTyped(inp.value, ex.accept); return { ok: r.ok, correct: ex.answer, note: r.note }; };
  }
  function rBuild(ex, b) {
    b.innerHTML = `${head("🧱 Construis la phrase", ex)}<h2 class="q">${ex.prompt}</h2>
      <div class="build-ans" id="bAns"></div><div class="build-bank" id="bBank">${ex.tiles.map((t, i) => `<button class="tile" data-act="tile" data-v="${i}" style="--i:${i}">${esc(t)}</button>`).join("")}</div>`;
    LS.built = [];
    LS.check = () => { const s = LS.built.map(i => ex.tiles[i]).join(" "); return { ok: E.norm(s, true) === E.norm(ex.answer, true), correct: ex.answer }; };
  }
  function tileClick(i) {
    const ex = LS.cur; if (LS.answered) return;
    const pos = LS.built.indexOf(i);
    if (pos >= 0) LS.built.splice(pos, 1); else LS.built.push(i);
    $("#bAns").innerHTML = LS.built.map(j => `<button class="tile in" data-act="tile" data-v="${j}">${esc(ex.tiles[j])}</button>`).join("");
    $$("#bBank .tile").forEach(t => t.classList.toggle("used", LS.built.includes(+t.dataset.v)));
    $("#lsCheck").disabled = !LS.built.length; if (S.settings.sound) E.SFX.tap();
  }
  function rMatch(ex, b) {
    const left = E.shuffle(ex.pairs.map((p, i) => ({ i, s: p.t }))), right = E.shuffle(ex.pairs.map((p, i) => ({ i, s: p.fr })));
    b.innerHTML = `${head("🔗 Associe les paires", ex)}<div class="match"><div>${left.map(x => `<button class="mt" data-act="mt" data-side="L" data-v="${x.i}" data-say="${esc(x.s)}">${esc(x.s)}</button>`).join("")}</div><div>${right.map(x => `<button class="mt" data-act="mt" data-side="R" data-v="${x.i}">${esc(x.s)}</button>`).join("")}</div></div>`;
    LS.m = { L: null, R: null, done: 0, err: 0 };
    $("#lsCheck").style.display = "none";
  }
  function matchClick(btn) {
    const side = btn.dataset.side, v = +btn.dataset.v, m = LS.m;
    if (btn.classList.contains("ok")) return;
    if (side === "L") say(btn.dataset.say);
    $$(`.mt[data-side="${side}"]`).forEach(x => x.classList.remove("sel")); btn.classList.add("sel"); m[side] = btn;
    if (m.L && m.R) {
      const a = m.L, c = m.R;
      if (+a.dataset.v === +c.dataset.v) { [a, c].forEach(x => { x.classList.remove("sel"); x.classList.add("ok"); }); m.done++; if (S.settings.sound) E.SFX.tap(); const k = LS.cur.pairs[+a.dataset.v].key; srs(k, true); }
      else { [a, c].forEach(x => { x.classList.add("bad"); setTimeout(() => x.classList.remove("bad", "sel"), 450); }); m.err++; if (S.settings.sound) E.SFX.ko(); }
      m.L = m.R = null;
      if (m.done === LS.cur.pairs.length) setTimeout(() => grade(m.err <= 1, { correct: null, note: m.err ? `${m.err} erreur${m.err > 1 ? "s" : ""} d'association` : "Parfait !" }), 300);
    }
  }
  function rSpeak(ex, b) {
    const canMic = E.hasSR();
    b.innerHTML = `${head("🎙️ Prends la parole", ex)}<h2 class="q">${ex.prompt}</h2>
      <div class="speak-card pop"><button class="audio-btn" data-act="say" data-t="${esc(ex.answer)}">🔊</button><div><b class="target">${esc(ex.answer)}</b><small class="muted">${esc(ex.fr)}</small></div></div>
      ${canMic ? `<button class="mic" id="micBtn" data-act="mic"><span>🎤</span></button><p class="muted center" id="micMsg">Appuie sur le micro et lis la phrase</p>`
        : `<p class="muted center">Micro non disponible ici (essaie Chrome/Edge). Écoute le modèle, répète à voix haute 2 fois, puis évalue-toi honnêtement :</p><div class="choice-row center"><button class="btn" data-act="selfSpeak" data-v="1">👍 Je l'ai bien dit</button><button class="btn ghost" data-act="selfSpeak" data-v="0">🔁 À retravailler</button></div>`}`;
    $("#lsCheck").style.display = "none"; const sk = $("#lsSkip"); sk.style.display = "";
  }
  function micStart() {
    const btn = $("#micBtn"), msg = $("#micMsg"); if (!btn || btn.classList.contains("on")) return;
    btn.classList.add("on"); msg.textContent = "Je t'écoute…";
    let got = false;
    E.listen(ttsTag(), (alts) => {
      got = true; const ex = LS.cur;
      const best = Math.max(...alts.map(a => E.similarity(a, ex.answer)));
      const pct = Math.round(best * 100);
      msg.innerHTML = `J'ai entendu : « <i>${esc(alts[0])}</i> » — <b>${pct} %</b>`;
      if (best >= 0.72) { L().stats.speakOk++; grade(true, { correct: ex.answer, note: `Prononciation reconnue à ${pct} % 👏` }); }
      else if ((LS.micTries = (LS.micTries || 0) + 1) >= 2) grade(false, { correct: ex.answer, note: `Reconnu à ${pct} %. Écoute le modèle et répète en articulant.` });
      else msg.innerHTML += " · Réessaie une fois 💪";
    }, (err) => { btn.classList.remove("on"); if (!got) msg.textContent = err ? "Micro indisponible ou refusé : utilise « Passer »." : "Je n'ai rien entendu, réessaie."; });
  }
  function rDialogue(ex, b) {
    const d = ex.u.dialogue, lines = ex.u._d;
    b.innerHTML = `${head("🎭 Mise en situation", ex)}<h2 class="q">${esc(d.title)}</h2><p class="muted tiny">Tu joues le rôle <b>B</b>. Choisis la réplique la plus naturelle. Touche une bulle pour la traduction.</p><div class="chat" id="chat"></div><div class="opts col" id="chatOpts"></div>`;
    LS.dlg = { k: 0, err: 0 }; $("#lsCheck").style.display = "none";
    dialogueStep();
  }
  function dialogueStep() {
    const lines = LS.cur.u._d, st = LS.dlg, chat = $("#chat"), opts = $("#chatOpts");
    if (st.k >= lines.length) { opts.innerHTML = ""; return setTimeout(() => grade(st.err === 0, { correct: null, note: st.err ? `${st.err} réplique${st.err > 1 ? "s" : ""} à revoir — relis le dialogue ci-dessus.` : "Dialogue parfait ! 🗣️" }), 500); }
    const ln = lines[st.k];
    if (ln.who === "A") {
      chat.insertAdjacentHTML("beforeend", `<div class="bubble a"><button class="audio-btn sm" data-act="say" data-t="${esc(ln.t)}">🔊</button><span data-act="tr">${esc(ln.t)}</span><small class="tr">${esc(ln.fr)}</small></div>`);
      say(ln.t); st.k++; chat.scrollTop = chat.scrollHeight; setTimeout(dialogueStep, 650);
    } else {
      const choices = E.shuffle([ln.t, ...ln.wrong]);
      opts.innerHTML = choices.map((c, i) => `<button class="opt" data-act="dlg" data-v="${esc(c)}" style="--i:${i}"><span class="k">${i + 1}</span>${esc(c)}</button>`).join("");
    }
  }
  function dialoguePick(btn) {
    const lines = LS.cur.u._d, st = LS.dlg, ln = lines[st.k];
    if (btn.dataset.v === ln.t) {
      if (S.settings.sound) E.SFX.ok();
      $("#chat").insertAdjacentHTML("beforeend", `<div class="bubble b"><button class="audio-btn sm" data-act="say" data-t="${esc(ln.t)}">🔊</button><span data-act="tr">${esc(ln.t)}</span><small class="tr">${esc(ln.fr)}</small></div>`);
      say(ln.t); st.k++; $("#chatOpts").innerHTML = ""; $("#chat").scrollTop = 1e6; skillUpdate("reading", LS.cur.b, true);
      setTimeout(dialogueStep, 700);
    } else {
      st.err++; btn.classList.add("bad"); btn.disabled = true; if (S.settings.sound) E.SFX.ko(); skillUpdate("reading", LS.cur.b, false);
    }
  }

  function srs(key, ok) { if (!key) return; const l = L(); l.srs[key] = E.srsUpdate(l.srs[key], ok); }
  function skillUpdate(skill, b, ok) {
    const s = L().skills[skill]; s.t = E.eloUpdate(s.t, b, ok, LS && LS.mode === "checkpoint" ? 0.09 : 0.06); s.n++; if (ok) s.ok++;
  }
  function doCheck() {
    const btn = $("#lsCheck");
    if (btn.dataset.mode === "next") return nextEx();
    if (btn.disabled || LS.answered) return;
    const r = LS.check(); grade(r.ok, r);
  }
  function grade(ok, r) {
    if (LS.answered) return; LS.answered = true;
    const ex = LS.cur, l = L(), a = today();
    if (!ex.retry) { LS.total++; if (ok) LS.ok++; l.stats.ex++; a.ex++; if (ok) { l.stats.ok++; a.ok++; } }
    if (ex.skill && ex.type !== "dialogue") skillUpdate(ex.skill, ex.b, ok);
    if (ex.key && ex.type !== "match") srs(ex.key, ok);
    if (ok) { LS.combo++; LS.maxCombo = Math.max(LS.maxCombo, LS.combo); LS.rightRow++; LS.wrongRow = 0; LS.xp += ex.retry ? 3 : 10 + Math.min(10, Math.max(0, LS.combo - 2) * 2); if (S.settings.sound) E.SFX.ok(); }
    else { LS.combo = 0; LS.wrongRow++; LS.rightRow = 0; if (S.settings.sound) E.SFX.ko(); if (!ex.retry && !["dialogue", "match", "speak"].includes(ex.type)) LS.ex.push({ ...ex, retry: true, choices: ex.choices ? E.shuffle(ex.choices) : ex.choices, tiles: ex.tiles ? E.shuffle(ex.tiles) : ex.tiles }); }
    // marquage visuel
    if (LS.sel != null) { const o = $$(".opt")[LS.sel]; o && o.classList.add(ok ? "good" : "bad"); }
    if (!ok && ex.choices) $$(".opt").forEach((o, i) => { if (ex.choices[i] === ex.answer) o.classList.add("good"); });
    $$(".opt").forEach(o => o.disabled = true);
    const fb = $("#lsFeedback");
    const praise = ["Bien joué !", "Excellent !", "Parfait !", "Bravo !", "Top !", "Exactement !"][E.rnd(6)];
    const corr = r && r.correct ? `<div class="fb-corr">${ok ? "" : "Bonne réponse : "}<b>${esc(r.correct)}</b> ${ex.audio || ex.type === "build" || ex.type === "type" || ex.type === "speak" || ex.full ? `<button class="audio-btn sm" data-act="say" data-t="${esc(ex.full || r.correct)}">🔊</button>` : ""}</div>` : "";
    fb.innerHTML = `<div class="fb-in"><div class="fb-title">${ok ? "✅ " + praise : "❌ Pas tout à fait"}</div>${corr}${r && r.note ? `<div class="fb-note">${esc(r.note)}</div>` : ""}${ex.explain ? `<div class="fb-note">💡 ${esc(ex.explain)}</div>` : ""}${ex.item && ex.item.fr && ex.type !== "mcq_t2f" && ex.type !== "listen" ? `<div class="fb-note muted">= ${esc(ex.item.fr)}</div>` : ""}</div>`;
    fb.className = "ls-feedback show " + (ok ? "ok" : "ko");
    if (!ok) $("#lsBody").classList.add("shake"), setTimeout(() => $("#lsBody").classList.remove("shake"), 500);
    if (ok && ex.sayAfter) say(ex.answer); else if (ok && ex.type === "grammar") say(ex.full);
    const btn = $("#lsCheck"); btn.style.display = ""; btn.disabled = false; btn.textContent = "Continuer"; btn.dataset.mode = "next"; $("#lsSkip").style.display = "none";
    $("#lsCombo").innerHTML = LS.combo >= 3 ? `🔥 x${LS.combo}` : ""; $("#lsCombo").classList.toggle("hot", LS.combo >= 3);
    save();
  }
  function nextEx() {
    LS.i++;
    // adaptation en direct
    const nx = LS.ex[LS.i];
    if (nx && nx.key && LS.mode !== "checkpoint") {
      const g = getItem(nx.key);
      if (LS.wrongRow >= 2 && ["type", "dictation"].includes(nx.type) && g && g.kind === "v") { LS.ex[LS.i] = exVocab(nx.type === "type" ? "mcq_f2t" : "listen", g.u, +nx.key.split("|")[2]); toast("🛟 On simplifie un peu pour consolider"); LS.wrongRow = 0; }
      else if (LS.rightRow >= 5 && ["mcq_t2f", "mcq_f2t"].includes(nx.type) && g && g.kind === "v") { LS.ex[LS.i] = exVocab("type", g.u, +nx.key.split("|")[2]); toast("💪 Tu gères : on passe à l'écrit !"); LS.rightRow = 0; }
    }
    if (LS.i >= LS.ex.length) return finish();
    renderEx();
  }
  function finish() {
    const l = L(), secs = Math.round((Date.now() - LS.t0) / 1000), acc = LS.total ? Math.round(LS.ok / LS.total * 100) : 100;
    l.stats.secs += secs; today().secs += secs;
    let title = "Leçon terminée !", extra = "";
    if (LS.mode === "lesson") {
      const p = l.units[LS.unitId] || (l.units[LS.unitId] = { steps: [null, null, null] });
      p.steps[LS.step] = Math.max(p.steps[LS.step] ?? 0, acc); l.stats.lessons++;
      LS.xp += 10; if (acc === 100) { LS.xp += 10; award("perfect"); } award("first");
      if (new Date().getHours() >= 22) award("owl");
    } else if (LS.mode === "checkpoint") {
      const r = l.cps[LS.cpKey] || (l.cps[LS.cpKey] = { best: 0, tries: [] }); r.best = Math.max(r.best, acc); r.tries.push({ d: E.todayStr(), s: acc });
      const passed = acc >= 75; title = passed ? "Checkpoint validé ! 🏆" : "Checkpoint pas encore validé";
      extra = passed ? `<p>Les unités de ce checkpoint sont validées.</p>` : `<p class="muted">Il faut 75 % : revois les fiches de vocabulaire et retente ta chance !</p>`;
      if (passed) {
        LS.xp += 40; award("checkpoint");
        LS.cpUnits.forEach(u => { const p = l.units[u.id] || (l.units[u.id] = { steps: [null, null, null] }); p.steps = p.steps.map(s => s ?? acc); });
      }
    } else if (LS.mode === "review") { title = "Révision terminée !"; LS.xp += 5; }
    else title = "Entraînement terminé !";
    addXP(LS.xp); snapshot(); checkBadges(); save();
    const deltas = Object.keys(E.SKILLS).map(k => ({ k, d: E.thetaToScore(l.skills[k].t) - E.thetaToScore(LS.skill0[k].t) })).filter(x => x.d !== 0);
    $("#lsBar").style.width = "100%";
    $("#lsBody").innerHTML = `<div class="summary pop"><div class="sum-emoji">${acc >= 90 ? "🏆" : acc >= 70 ? "🎉" : "💪"}</div><h1>${title}</h1>${extra}
      <div class="sum-grid"><div><b class="count" data-to="${LS.xp}">0</b><small>XP gagnés</small></div><div><b>${acc} %</b><small>Précision</small></div><div><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b><small>Durée</small></div><div><b>🔥 ${LS.maxCombo}</b><small>Meilleur combo</small></div></div>
      ${deltas.length ? `<div class="deltas">${deltas.map(x => `<span class="${x.d > 0 ? "up" : "down"}">${E.SKILLS[x.k].icon} ${E.SKILLS[x.k].label} ${x.d > 0 ? "▲ +" : "▼ "}${x.d}</span>`).join("")}</div>` : ""}
      <p class="muted">Niveau estimé en continu : <b>${E.thetaToLevel(dynTheta()).label}</b> · Objectif du jour : ${Math.min(today().xp, S.settings.goal)}/${S.settings.goal} XP</p></div>`;
    $("#lsFeedback").className = "ls-feedback"; $("#lsSkip").style.display = "none";
    const btn = $("#lsCheck"); btn.style.display = ""; btn.disabled = false; btn.textContent = "Terminer"; btn.dataset.mode = "close";
    countUp(); if (acc >= 70) { confetti(); if (S.settings.sound) E.SFX.win(); }
  }
  function countUp() { $$(".count").forEach(el => { const to = +el.dataset.to; let v = 0; const st = Math.max(1, Math.ceil(to / 30)); const id = setInterval(() => { v = Math.min(to, v + st); el.textContent = "+" + v; if (v >= to) clearInterval(id); }, 30); }); }

  /* ====================== ACTIONS ====================== */
  const ACT = {
    go: (el) => { closeModal(); go(el.dataset.v); },
    say: (el) => say(el.dataset.t),
    sayslow: (el) => say(el.dataset.t, true),
    voiceTest: () => say(S.current === "pt" ? "Olá! Bem-vinda a Lisboa. Vamos tomar um café?" : "Hello! Welcome to London. Shall we grab a coffee?"),
    switchLang: () => { S.current = S.current === "pt" ? "en" : "pt"; L(); save(); toast(`${LD().flag} Tu travailles maintenant le <b>${LD().name.toLowerCase()}</b>`); route(); },
    theme: (el) => { S.theme = el.dataset.v; save(); route(); },
    unit: (el) => openModal(unitSheet(UNIT[el.dataset.u])),
    locked: () => { toast("🔒 Termine au moins une leçon de l'unité précédente (ou monte de niveau) pour débloquer"); },
    startLesson: (el) => { const u = UNIT[el.dataset.u], s = +el.dataset.s; startSession("lesson", buildLesson(u, s), { unitId: u.id, step: s }); },
    checkpoint: (el) => { const cp = allCheckpoints().find(c => c.key === el.dataset.v); openModal(`<div class="sheet-head"><div class="unit-ico">🏁</div><div><h2>${cp.label}</h2><p class="muted">${cp.units.map(u => u.title).join(" + ")}</p></div></div><p>15 exercices mélangés, orientés <b>production</b> (écrire, dicter, construire, parler). Validé à partir de <b>75 %</b>. Pas d'aide, pas de nouvelle notion : c'est un vrai point d'étape.</p><button class="btn primary xl" data-act="cpGo" data-v="${cp.key}">Lancer le checkpoint</button>`); },
    cpGo: (el) => { const cp = allCheckpoints().find(c => c.key === el.dataset.v); startSession("checkpoint", buildCheckpoint(cp), { cpKey: cp.key, cpUnits: cp.units }); },
    review: () => startSession("review", buildReview()),
    practice: (el) => startSession("practice", buildPractice(el.dataset.v)),
    pick: (el) => { if (LS.answered) return; LS.sel = +el.dataset.v; $$(".opt").forEach(o => o.classList.remove("sel")); el.classList.add("sel"); $("#lsCheck").disabled = false; if (S.settings.sound) E.SFX.tap(); },
    tile: (el) => tileClick(+el.dataset.v),
    mt: (el) => matchClick(el),
    dlg: (el) => dialoguePick(el),
    tr: (el) => el.parentElement.classList.toggle("show-tr"),
    accent: (el) => { const i = $("#typeIn"); const p = i.selectionStart; i.value = i.value.slice(0, p) + el.dataset.v + i.value.slice(i.selectionEnd); i.focus(); i.selectionStart = i.selectionEnd = p + 1; $("#lsCheck").disabled = false; },
    mic: () => micStart(),
    selfSpeak: (el) => { const ok = el.dataset.v === "1"; if (ok) L().stats.speakOk++; grade(ok, { correct: LS.cur.answer, note: "Auto-évaluation" }); },
    skip: () => { LS.answered = true; nextEx(); },
    check: () => { if ($("#lsCheck").dataset.mode === "close") { $("#lesson").classList.remove("open"); document.body.classList.remove("in-lesson"); LS = null; route(); return; } doCheck(); },
    quitLesson: () => endSessionEarly(),
    closeModal: () => closeModal(),
    onbLang: (el) => { $$("[data-act=onbLang]").forEach(b => b.classList.remove("sel")); el.classList.add("sel"); },
    onbGo: () => {
      const name = $("#onbName").value.trim(); if (!name) { $("#onbName").classList.add("shake"); setTimeout(() => $("#onbName").classList.remove("shake"), 500); return $("#onbName").focus(); }
      S.name = name; S.current = $("[data-act=onbLang].sel").dataset.v; S.onboarded = true; L(); save();
      $("#shell").classList.remove("onboarding"); go("test"); route();
    },
    testStart: () => { if (L().test) startCAT(); else testSelfAssess(); },
    selfPick: (el) => {
      T.self.push(+el.dataset.v); T.i++;
      if (T.i < E.SELF_ASSESS.length) return renderSelf();
      const avg = T.self.reduce((a, b) => a + b, 0) / T.self.length; // 0..5
      startCAT(-2.6 + avg * 1.0, 1.1);
    },
    testAns: (el) => testAnswer(+el.dataset.v),
    testQuit: () => { if (confirm("Quitter le test ? Il faudra le recommencer.")) { T = null; route(); } },
    cando: (el) => { L().cando[el.dataset.v] = el.checked; save(); },
    setLang: (el) => { S.current = el.dataset.v; L(); save(); route(); },
    setVariant: (el) => { L().variant = el.dataset.v; save(); route(); },
    setGoal: (el) => { S.settings.goal = +el.dataset.v; save(); route(); },
    setLook: (el) => { S.settings.look = el.dataset.v; applyLook(); save(); route(); },
    toggle: (el) => { S.settings[el.dataset.v] = el.checked; applyLook(); save(); },
    export: () => { const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `lingua-lava-${E.todayStr()}.json`; a.click(); toast("💾 Sauvegarde téléchargée"); },
    chatLevel: (el) => { S.chatLevel = el.dataset.v; save(); route(); },
    chatStart: (el) => chatStart(el.dataset.v),
    chatSend: () => chatSend(),
    chatRetry: () => { if (CH && !CH.busy) { CH.turns.pop(); chatTurn(); } },
    chatHelp: () => { const b = $("#chatSugg"); if (!b) return; b.innerHTML = (CH.sugg || []).length ? CH.sugg.map(x => `<button class="chip" data-act="chatUse" data-v="${esc(x)}">${esc(x)}</button>`).join("") : `<span class="muted tiny">Pas encore de suggestion.</span>`; },
    chatUse: (el) => { const i = $("#chatIn"); i.value = el.dataset.v; i.focus(); },
    chatAccent: (el) => { const i = $("#chatIn"); const p = i.selectionStart; i.value = i.value.slice(0, p) + el.dataset.v + i.value.slice(i.selectionEnd); i.focus(); i.selectionStart = i.selectionEnd = p + 1; },
    chatMic: () => { const b = $("#chatMic"); if (!b || b.classList.contains("on")) return; b.classList.add("on"); E.listen(ttsTag(), (alts) => { const i = $("#chatIn"); i.value = (i.value ? i.value + " " : "") + alts[0]; CH.micUsed = true; }, () => b.classList.remove("on")); },
    chatAutoVoice: (el) => { S.settings.chatVoice = el.checked; save(); },
    chatEnd: () => chatEnd(),
    chatNew: () => route(),
    aiSave: () => {
      const k = $("#aiKeyIn").value.trim(), m = $("#aiModelIn").value;
      if (k && !/^sk-ant-/.test(k)) { toast("⚠️ Une clé API Claude commence par « sk-ant- »"); return; }
      if (k) lsSet(AKEY, k);
      S.settings.aiModel = m; save();
      if (!aiKey()) { toast("Colle d'abord ta clé"); return; }
      toast("✅ Réglages IA enregistrés"); route();
    },
    aiForget: () => { if (confirm("Supprimer la clé API de ce navigateur ?")) { lsDel(AKEY); route(); } },
    profiles: () => profilesModal(),
    profSwitch: (el) => { if (el.dataset.v === PID) return closeModal(); switchProfile(el.dataset.v); },
    profAdd: () => {
      const id = "p" + Date.now().toString(36), list = profiles();
      list.push({ id, name: "" }); lsSet(PKEY, JSON.stringify(list)); switchProfile(id);
    },
    profDelete: (el) => {
      const list = profiles(), p = list.find(x => x.id === el.dataset.v); if (!p || p.id === PID) return;
      if (!confirm(`Supprimer le profil « ${p.name || "Nouveau profil"} » et toute sa progression ? C'est définitif.`)) return;
      lsDel(stateKey(p.id)); lsDel(apiKeyKey(p.id)); lsSet(PKEY, JSON.stringify(list.filter(x => x.id !== p.id))); profilesModal();
    },
    newsRefresh: () => { const b = $("#newsList"); if (b) b.innerHTML = '<div class="news-skel"></div><div class="news-skel"></div>'; loadNews(true); },
    newsOpen: (el, e) => { const l = L(); l.newsRead = l.newsRead || {}; if (!l.newsRead[el.dataset.v]) { l.newsRead[el.dataset.v] = E.todayStr(); addXP(3); save(); renderTop(); } window.open(el.dataset.v, "_blank", "noopener"); },
    cquiz: (el) => quizAnswer(+el.dataset.v),
    quizNext: () => { CQ.i++; renderQuiz(); },
    quizAgain: () => { CQ = null; renderQuiz(); },
    resetLang: () => { if (confirm(`Effacer toute ta progression en ${LD().name.toLowerCase()} ?`)) { delete S.langs[S.current]; L(); save(); route(); toast("Progression réinitialisée"); } }
  };
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const act = el.dataset.act; if (el.tagName === "INPUT" && el.type === "checkbox") return; // géré par change
    if (ACT[act]) { if (el.tagName !== "INPUT") e.preventDefault(); ACT[act](el, e); }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.matches("input[type=checkbox][data-act]")) ACT[el.dataset.act](el);
    if (el.id === "setName") { S.name = el.value.trim() || S.name; save(); }
    if (el.id === "voiceSel") { S.settings.voices = S.settings.voices || {}; S.settings.voices[S.current] = el.value; save(); ACT.voiceTest(); route(); }
    if (el.id === "importFile" && el.files[0]) {
      const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!d.langs) throw 0; S = Object.assign(structuredClone(DEFAULT), d); save(); applyLook(); toast("✅ Progrès importés"); route(); } catch (err) { toast("❌ Fichier invalide"); } }; r.readAsText(el.files[0]);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    const n = parseInt(e.key, 10);
    if (LS && $("#lesson").classList.contains("open")) {
      if (e.key === "Enter") { e.preventDefault(); ACT.check(); return; }
      if (n >= 1 && n <= 6) { const o = $$("#lsBody .opt")[n - 1]; if (o && !o.disabled) o.click(); }
      if (e.key === "Escape") endSessionEarly();
    } else if (T && T.cat) {
      if (n >= 1 && n <= 4) { const o = $$(".opt")[n - 1]; if (o && !o.disabled) o.click(); }
    } else if (T && T.self) { if (n >= 1 && n <= 6) { const o = $$(".opt")[n - 1]; if (o) o.click(); } }
    if (e.key === "Escape") closeModal();
  });
  // effet « ripple » sur tous les boutons
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".btn, .opt, .choice, .node, .tile, .mt"); if (!b || !S.settings.motion) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span"); s.className = "ripple";
    const d = Math.max(r.width, r.height); s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 600);
  });
  function afterRender() {
    // effet de survol 3D sur les cartes cliquables
    $$(".card.clickable, .node").forEach(c => {
      c.onpointermove = (e) => { if (!S.settings.motion) return; const r = c.getBoundingClientRect(); c.style.setProperty("--rx", ((e.clientY - r.top) / r.height - .5) * -8 + "deg"); c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg"); };
      c.onpointerleave = () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); };
    });
  }

  document.addEventListener("voices-ready", () => { if (S.onboarded && !T && (location.hash === "#settings")) route(); });

  /* ====================== DÉMARRAGE ====================== */
  applyLook();
  if (S.onboarded) { L(); snapshot(); save(); }
  route();
  window.LinguaLava = { state: () => S }; // pour le débogage
})();
