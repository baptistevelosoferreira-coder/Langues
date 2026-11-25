/* =========================================================================
   MOTEUR : niveaux CECRL, test adaptatif (IRT), répétition espacée,
   compétences, correction des réponses, voix, sons.
   ========================================================================= */
(function () {
  "use strict";

  const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LEVEL_B = { A1: -2.5, A2: -1.5, B1: -0.5, B2: 0.5, C1: 1.5, C2: 2.5 };
  const SKILLS = {
    vocab: { label: "Vocabulaire", icon: "🧠" },
    grammar: { label: "Grammaire", icon: "🧩" },
    reading: { label: "Compréhension écrite", icon: "📖" },
    listening: { label: "Compréhension orale", icon: "🎧" },
    writing: { label: "Expression écrite", icon: "✍️" },
    speaking: { label: "Expression orale", icon: "🎙️" }
  };

  const LEVEL_INFO = {
    "Pré-A1": "Tu découvres la langue : quelques mots isolés.",
    A1: "Découverte : tu comprends et utilises des expressions familières très simples.",
    A2: "Survie : tu te débrouilles dans les situations simples et routinières.",
    B1: "Seuil : tu gères la plupart des situations de voyage et tu parles de sujets familiers.",
    B2: "Avancé : tu échanges avec aisance et tu peux argumenter, y compris au travail.",
    C1: "Autonome : tu t'exprimes de façon fluide et nuancée dans un contexte professionnel exigeant.",
    C2: "Maîtrise : tu comprends pratiquement tout et tu nuances finement ta pensée."
  };

  const CANDO = {
    A1: ["Me présenter et présenter quelqu'un", "Commander à boire et à manger", "Demander mon chemin simplement", "Comprendre les nombres, les prix, les horaires", "Remplir un formulaire simple"],
    A2: ["Acheter un billet et réserver un hôtel", "Décrire ma formation et mon job en phrases simples", "Comprendre un e-mail court et simple", "Expliquer un problème de santé simple", "Parler de mes activités passées"],
    B1: ["Participer à une réunion sur un sujet connu", "Écrire un e-mail pro clair et poli", "Raconter une expérience et donner mon avis", "Gérer la plupart des situations en voyage", "Comprendre l'essentiel d'une présentation"],
    B2: ["Présenter des résultats chiffrés et les commenter", "Défendre une recommandation marketing", "Comprendre un podcast ou une vidéo pro", "Négocier des conditions simples", "Rédiger un brief ou un compte-rendu structuré"],
    C1: ["Mener une négociation ou un entretien d'embauche", "Pitcher une stratégie devant un comité", "Comprendre l'humour et les sous-entendus", "Rédiger un contenu de marque convaincant", "Reformuler avec finesse et diplomatie"],
    C2: ["Animer un atelier et improviser", "Adapter mon registre à n'importe quel public", "Comprendre toutes les nuances culturelles", "Écrire un texte de qualité quasi native", "Argumenter sur des sujets complexes sans effort"]
  };

  // Questions d'auto-évaluation (servent de point de départ au test adaptatif)
  const SELF_ASSESS = [
    {
      q: "À l'oral, aujourd'hui, tu arrives à…",
      opts: ["Presque rien, je débute", "Me présenter et dire des choses très simples", "Me débrouiller en voyage (commander, demander mon chemin)", "Tenir une conversation sur des sujets connus", "Débattre et argumenter avec aisance", "Parler comme dans ma langue maternelle"]
    },
    {
      q: "Quand tu lis un article ou un e-mail professionnel…",
      opts: ["Je ne comprends presque rien", "Je repère quelques mots", "Je comprends l'idée générale si c'est simple", "Je comprends l'essentiel, avec quelques mots inconnus", "Je comprends presque tout, même les nuances", "Tout, sans effort"]
    },
    {
      q: "Quand tu écoutes une série / un podcast sans sous-titres…",
      opts: ["Je ne comprends rien", "Je saisis quelques mots", "Je comprends si on parle lentement", "Je suis l'histoire globalement", "Je comprends presque tout", "Tout, même l'argot et l'humour"]
    }
  ];

  /* ---------------------- Utilitaires ---------------------- */
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const todayStr = (d = new Date()) => { const z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const addDays = (str, n) => { const d = new Date(str + "T12:00:00"); d.setDate(d.getDate() + n); return todayStr(d); };
  const daysBetween = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);

  /* ---------------------- Niveaux ---------------------- */
  function thetaToLevel(t) {
    if (t < -3) return { code: "Pré-A1", idx: -1, sub: "", label: "Pré-A1", within: 0 };
    const idx = Math.min(5, Math.floor(t + 3));
    const within = clamp(t + 3 - idx, 0, 0.999);
    const sub = within < 0.5 ? ".1" : ".2";
    return { code: LEVELS[idx], idx, sub, label: LEVELS[idx] + sub, within };
  }
  const thetaToScore = (t) => Math.round(clamp((t + 3) / 6 * 100, 0, 100));
  const levelIdx = (code) => LEVELS.indexOf(code);

  /* ---------------------- IRT / test adaptatif ---------------------- */
  const A_DISC = 1.4;
  function itemB(it) { return LEVEL_B[it.l] + it.jit; }
  function pCorrect(theta, it) {
    const c = it.c;
    return c + (1 - c) / (1 + Math.exp(-A_DISC * (theta - itemB(it))));
  }
  function info(theta, it) {
    const p = pCorrect(theta, it), c = it.c;
    return A_DISC * A_DISC * ((p - c) ** 2 / (1 - c) ** 2) * ((1 - p) / p);
  }
  const GRID = []; for (let t = -4.5; t <= 4.5001; t += 0.05) GRID.push(t);
  function eap(responses, mu, sd) {
    let sumW = 0, sumT = 0, sumT2 = 0;
    for (const t of GRID) {
      let w = Math.exp(-0.5 * ((t - mu) / sd) ** 2);
      for (const r of responses) { const p = pCorrect(t, r.item); w *= r.ok ? p : 1 - p; }
      sumW += w; sumT += w * t; sumT2 += w * t * t;
    }
    const m = sumT / sumW;
    return { theta: m, se: Math.sqrt(Math.max(1e-6, sumT2 / sumW - m * m)) };
  }

  function buildBank(lang) {
    return lang.placement.map((p, i) => ({
      id: lang.code + "-pl-" + i, l: p[0], s: p[1], q: p[2], choices: p[3], extra: p[4] || {},
      jit: ((i % 7) - 3) * 0.07, c: 1 / (p[3].length + 1) // +1 : option « je ne sais pas »
    }));
  }

  class AdaptiveTest {
    constructor(lang, opts) {
      this.bank = buildBank(lang);
      this.mu = opts.prior ?? 0; this.sd = opts.priorSd ?? 1.2;
      this.minItems = opts.minItems ?? 14; this.maxItems = opts.maxItems ?? 26; this.targetSe = opts.targetSe ?? 0.32;
      this.avoid = new Set(opts.avoid || []);
      this.responses = []; this.used = new Set();
      this.est = { theta: this.mu, se: this.sd };
    }
    next() {
      if (this.done()) return null;
      const t = this.est.theta;
      const skillCount = {}; this.responses.forEach(r => skillCount[r.item.s] = (skillCount[r.item.s] || 0) + 1);
      let cands = this.bank.filter(it => !this.used.has(it.id));
      const fresh = cands.filter(it => !this.avoid.has(it.id));
      if (fresh.length >= 4) cands = fresh;
      if (!cands.length) return null;
      cands.forEach(it => it._info = info(t, it));
      cands.sort((a, b) => b._info - a._info);
      const top = cands.slice(0, 4);
      top.sort((a, b) => (skillCount[a.s] || 0) - (skillCount[b.s] || 0) || b._info - a._info);
      const it = top[0]; this.used.add(it.id); return it;
    }
    answer(item, ok, ms) {
      this.responses.push({ item, ok, ms });
      this.est = eap(this.responses, this.mu, this.sd);
      return this.est;
    }
    done() {
      const n = this.responses.length;
      if (n >= this.maxItems) return true;
      if (this.used.size >= this.bank.length) return true;
      return n >= this.minItems && this.est.se <= this.targetSe;
    }
    progress() { // estimation de progression 0..1
      const n = this.responses.length;
      const bySe = clamp((this.sd - this.est.se) / (this.sd - this.targetSe), 0, 1);
      return clamp(Math.max(n / this.maxItems, Math.min(bySe, n / this.minItems)), 0, 1);
    }
    result() {
      const { theta, se } = this.est;
      const skills = {};
      Object.keys(SKILLS).forEach(s => {
        const rs = this.responses.filter(r => r.item.s === s);
        if (rs.length) {
          const e = eap(rs, theta, 0.8);
          skills[s] = { theta: e.theta, n: rs.length, ok: rs.filter(r => r.ok).length };
        }
      });
      const byLevel = {};
      this.responses.forEach(r => { const b = byLevel[r.item.l] || (byLevel[r.item.l] = { n: 0, ok: 0 }); b.n++; if (r.ok) b.ok++; });
      return {
        theta, se, level: thetaToLevel(theta), score: thetaToScore(theta),
        low: thetaToLevel(theta - 1.28 * se), high: thetaToLevel(theta + 1.28 * se),
        n: this.responses.length, ok: this.responses.filter(r => r.ok).length,
        skills, byLevel, items: this.responses.map(r => r.item.id),
        avgMs: Math.round(this.responses.reduce((a, r) => a + (r.ms || 0), 0) / Math.max(1, this.responses.length))
      };
    }
  }

  /* ---------------------- Elo léger pour les compétences ---------------------- */
  const TYPE_DIFF = { intro: -1, mcq_t2f: -0.6, mcq_f2t: -0.3, match: -0.7, listen: -0.1, grammar: 0, build: 0.1, dialogue: 0, type: 0.5, dictation: 0.6, speak: 0.3 };
  function eloUpdate(theta, b, ok, k) {
    const p = 1 / (1 + Math.exp(-A_DISC * (theta - b)));
    return theta + k * ((ok ? 1 : 0) - p);
  }

  /* ---------------------- Répétition espacée (Leitner) ---------------------- */
  const SRS_DAYS = [0, 1, 3, 7, 14, 30, 60];
  function srsUpdate(card, ok) {
    const t = todayStr();
    card = card || { box: 0, ok: 0, ko: 0, seen: t };
    if (ok) { card.box = Math.min(6, card.box + 1); card.ok++; }
    else { card.box = Math.max(1, Math.floor(card.box / 2)); card.ko++; }
    card.due = addDays(t, SRS_DAYS[card.box]);
    card.last = t;
    return card;
  }

  /* ---------------------- Correction des réponses ---------------------- */
  const EN_CONTRACTIONS = { "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "it's": "it is", "that's": "that is", "there's": "there is", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot", "won't": "will not", "isn't": "is not", "aren't": "are not", "i'd": "i would", "i'll": "i will", "we'll": "we will", "i've": "i have", "we've": "we have", "haven't": "have not", "hasn't": "has not", "couldn't": "could not", "wouldn't": "would not", "let's": "let us", "what's": "what is", "how's": "how is" };
  function norm(s, loose) {
    s = (s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?¿¡;:"«»()]/g, " ");
    s = s.split(/\s+/).filter(Boolean).map(w => EN_CONTRACTIONS[w] || w).join(" ");
    if (loose) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/['-]/g, " ").replace(/\s+/g, " ").trim();
    return s.trim();
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function checkTyped(input, answers) {
    const ni = norm(input), li = norm(input, true);
    if (!li) return { ok: false };
    for (const a of answers) if (norm(a) === ni) return { ok: true, exact: true };
    for (const a of answers) if (norm(a, true) === li) return { ok: true, note: "Attention aux accents / à l'apostrophe : " + a };
    for (const a of answers) {
      const la = norm(a, true), tol = Math.max(1, Math.floor(la.length / 12));
      if (lev(la, li) <= tol) return { ok: true, note: "Petite faute de frappe — la forme exacte : " + a };
    }
    return { ok: false };
  }
  function similarity(a, b) {
    const x = norm(a, true), y = norm(b, true);
    if (!x || !y) return 0;
    return 1 - lev(x, y) / Math.max(x.length, y.length);
  }

  /* ---------------------- Parsing du contenu ---------------------- */
  function parseVocab(str) {
    const [t, fr, note] = str.split("|");
    return { alts: t.split(" / ").map(s => s.trim()), fr: fr.trim(), note: note || "" };
  }
  function parsePhrase(str) { const [t, fr] = str.split("|"); return { alts: [t.trim()], fr: fr.trim() }; }
  function parseLine(str) {
    const p = str.split("|");
    return { who: p[0], t: p[1], fr: p[2], wrong: p.slice(3) };
  }

  /* ---------------------- Voix (TTS) ----------------------
     On choisit TOUJOURS une voix native de la langue cible (jamais la voix française par défaut).
     Priorité : voix choisie dans les Réglages > bonne variante (pt-PT…) > voix « naturelles » en ligne > autre variante. */
  let voices = [];
  const vlang = (v) => (v.lang || "").replace("_", "-").toLowerCase();
  function loadVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; } return voices; }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.addEventListener ? speechSynthesis.addEventListener("voiceschanged", () => { loadVoices(); document.dispatchEvent(new Event("voices-ready")); }) : (speechSynthesis.onvoiceschanged = loadVoices); }
  function voicesFor(langTag) {
    const base = langTag.slice(0, 2).toLowerCase();
    if (!voices.length) loadVoices();
    return voices.filter(v => vlang(v).startsWith(base));
  }
  function voiceScore(v, langTag) {
    const n = v.name.toLowerCase(); let s = 0;
    if (vlang(v) === langTag.toLowerCase()) s += 100;
    if (/natural|neural|online|premium|enhanced|siri/.test(n)) s += 30;
    if (/google/.test(n)) s += 20;
    if (/microsoft/.test(n)) s += 10;
    if (/compact|eloquence|espeak/.test(n)) s -= 20;
    return s;
  }
  function pickVoice(langTag, preferred) {
    const list = voicesFor(langTag);
    if (!list.length) return null;
    if (preferred) { const v = list.find(v => v.name === preferred); if (v) return v; }
    return list.slice().sort((a, b) => voiceScore(b, langTag) - voiceScore(a, langTag))[0];
  }
  // Renvoie "ok", "novoice" (aucune voix de cette langue sur l'appareil) ou "unsupported"
  function speak(text, langTag, slow, preferred) {
    if (!window.speechSynthesis) return "unsupported";
    if (!text) return "ok";
    const go = () => {
      const v = pickVoice(langTag, preferred);
      if (!v) return "novoice";
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.voice = v; u.lang = v.lang;
        u.rate = slow ? 0.7 : 0.92;
        speechSynthesis.speak(u);
        return "ok";
      } catch (e) { return "unsupported"; }
    };
    if (!voices.length) loadVoices();
    if (!voices.length) { // Chrome charge les voix en différé : on attend un instant
      let done = false;
      const once = () => { if (done) return; done = true; go(); };
      document.addEventListener("voices-ready", once, { once: true });
      setTimeout(() => { loadVoices(); once(); }, 700);
      return "ok";
    }
    return go();
  }
  const hasTTS = () => !!window.speechSynthesis;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const hasSR = () => !!SR;
  function listen(langTag, onResult, onEnd) {
    if (!SR) return null;
    const r = new SR(); r.lang = langTag; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = (e) => { const alts = []; for (let i = 0; i < e.results[0].length; i++) alts.push(e.results[0][i].transcript); onResult(alts); };
    r.onerror = () => onEnd && onEnd(true);
    r.onend = () => onEnd && onEnd(false);
    try { r.start(); } catch (e) { onEnd && onEnd(true); return null; }
    return r;
  }

  /* ---------------------- Sons (WebAudio) ---------------------- */
  let actx = null;
  function tone(freqs, dur, type) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        const t0 = actx.currentTime + i * dur * 0.6;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
      });
    } catch (e) { /* pas de son, pas grave */ }
  }
  const SFX = {
    ok: () => tone([660, 880], 0.16),
    ko: () => tone([300, 220], 0.2, "triangle"),
    tap: () => tone([520], 0.06),
    win: () => tone([523, 659, 784, 1047], 0.2)
  };

  window.Engine = {
    LEVELS, LEVEL_B, SKILLS, LEVEL_INFO, CANDO, SELF_ASSESS, TYPE_DIFF,
    clamp, rnd, shuffle, sample, todayStr, addDays, daysBetween,
    thetaToLevel, thetaToScore, levelIdx, AdaptiveTest, eloUpdate,
    srsUpdate, SRS_DAYS, checkTyped, similarity, norm,
    parseVocab, parsePhrase, parseLine,
    speak, voicesFor, pickVoice, hasTTS, hasSR, listen, SFX
  };
})();
