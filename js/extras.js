/* ============================================================
   EXTRAS: sound effects, read-aloud, and scenery effects.
   Everything here is made on the device — no sound files,
   no internet — so it all works offline on a long car trip.
   ============================================================ */

/* ---------- SOUND ----------
   Tiny chimes synthesized with the Web Audio API.
   (On iPhone, the silent switch mutes these. That's expected.) */
const Sound = (function () {
  let ctx = null, on = true;

  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { ctx = new C(); } catch (e) { return null; }
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, t0, dur, type, vol) {
    if (!on) return;
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    const t = c.currentTime + t0;
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  const run = (notes, gap, dur, type, vol) => notes.forEach((f, i) => tone(f, i * gap, dur, type, vol));

  // pentatonic notes for the memory games — any order sounds pretty
  const NOTES = [523.25, 659.25, 783.99, 880.0, 1046.5, 587.33];

  return {
    set(v) { on = !!v; },
    wake() { ac(); },
    tap()     { tone(1046, 0, 0.07, "sine", 0.05); },
    choose()  { tone(659, 0, 0.12, "triangle", 0.09); tone(988, 0.06, 0.2, "triangle", 0.07); },
    page()    { tone(784, 0, 0.18, "sine", 0.05); },
    reward()  { run([784, 988, 1175, 1568], 0.08, 0.4, "sine", 0.1); },
    right()   { run([523, 659, 784, 1047], 0.07, 0.35, "triangle", 0.11); },
    wrong()   { tone(392, 0, 0.16, "sine", 0.08); tone(349, 0.12, 0.24, "sine", 0.07); },
    word()    { tone(1318, 0, 0.12, "sine", 0.05); tone(1760, 0.05, 0.16, "sine", 0.04); },
    note(i)   { const f = NOTES[i % NOTES.length]; tone(f, 0, 0.5, "sine", 0.18); tone(f * 2, 0, 0.28, "sine", 0.03); },
    chapter() { run([392, 523, 659, 784, 1047], 0.13, 0.7, "sine", 0.09); },
    fanfare() { run([523, 659, 784, 1047, 784, 1047, 1319], 0.12, 0.6, "triangle", 0.1); }
  };
})();


/* ---------- READ ALOUD ----------
   Uses the phone's built-in voice. Reads the page, highlights
   each paragraph as it goes, then reads the choices. */
const Reader = (function () {
  let queue = [], idx = 0, active = false, lit = null, onStop = null;
  const ok = () => "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function voice() {
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    const nice = /Samantha|Ava|Allison|Susan|Karen|Moira|Tessa|Serena|Kate|Martha|Google US English|Google UK English Female|Aria|Jenny/i;
    return vs.find(v => nice.test(v.name) && v.localService) || vs.find(v => nice.test(v.name))
        || vs.find(v => v.localService) || vs[0] || null;
  }

  function clean(html) {
    return String(html)
      .replace(/<br\s*\/?>/gi, ", ")
      .replace(/<[^>]+>/g, "")
      .replace(/\p{Extended_Pictographic}|️|‍/gu, "")
      .replace(/—/g, ", ")
      .replace(/\s+/g, " ").trim();
  }

  function unlight() { if (lit) lit.classList.remove("reading"); lit = null; }

  function stop() {
    const was = active;
    active = false;
    if (ok()) speechSynthesis.cancel();
    unlight();
    if (was && onStop) onStop();
  }

  function next() {
    if (!active) return;
    unlight();
    if (idx >= queue.length) { active = false; if (onStop) onStop(); return; }
    const it = queue[idx++];
    if (it.el) {
      lit = it.el; lit.classList.add("reading");
      try { lit.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    }
    const text = clean(it.text);
    if (!text) { next(); return; }
    const u = new SpeechSynthesisUtterance(text);
    const v = voice(); if (v) u.voice = v;
    u.lang = (v && v.lang) || "en-US";
    u.rate = 0.9; u.pitch = 1.05;
    u.onend = next; u.onerror = () => { if (active) next(); };
    speechSynthesis.speak(u);
  }

  function read(items, whenDone) {
    if (!ok()) return false;
    active = false; speechSynthesis.cancel(); unlight();
    queue = items; idx = 0; active = true; onStop = whenDone || null;
    // Safari needs a beat after cancel() before it will speak again
    setTimeout(next, 120);
    return true;
  }

  if (ok()) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); } catch (e) {} }
  return { ok, read, stop, clean, get active() { return active; } };
})();


/* ---------- SCENERY ----------
   Each chapter gets its own sky colour and drifting particles:
   dew sparkles, fireflies, lanterns, snow, crystal glints,
   big stars, and petals. */
const Scenery = (function () {
  const LOOK = {
    ch1: { cls: "rise", glyphs: ["✦", "·", "✧"], n: 14, colors: ["#FFE9A8", "#FFC9E4", "#FFFFFF"] },
    ch2: { cls: "drift", glyphs: ["●"], n: 16, colors: ["#FFF07A", "#D9FF8A", "#FFE066"], small: true },
    ch3: { cls: "rise slow", glyphs: ["🏮", "✦", "🏮"], n: 9, colors: ["#FFD27A"] },
    ch4: { cls: "fall", glyphs: ["❄", "•", "❅", "•"], n: 22, colors: ["#FFFFFF", "#E2F4FF"] },
    ch5: { cls: "twinkle", glyphs: ["◆", "✦", "◇"], n: 16, colors: ["#9FF0FF", "#D9C6FF", "#8FFFE0"] },
    ch6: { cls: "twinkle", glyphs: ["✦", "★", "✧", "·"], n: 22, colors: ["#FFFFFF", "#DCE3FF", "#FFF3C9"] },
    ch7: { cls: "fall sway", glyphs: ["🌸", "✿", "✦", "🌼"], n: 14, colors: ["#FFC9E4", "#FFE9A8"] }
  };
  let current = null;

  function set(chId) {
    if (chId === current) return;
    current = chId;
    document.body.dataset.ch = chId || "";
    const fx = document.getElementById("fx");
    if (!fx) return;
    fx.innerHTML = "";
    const L = LOOK[chId];
    if (!L || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < L.n; i++) {
      const s = document.createElement("span");
      s.className = "p " + L.cls;
      s.textContent = L.glyphs[i % L.glyphs.length];
      s.style.left = (Math.random() * 100).toFixed(1) + "%";
      s.style.top = (Math.random() * 100).toFixed(1) + "%";
      s.style.color = L.colors[i % L.colors.length];
      s.style.fontSize = ((L.small ? 5 : 9) + Math.random() * (L.small ? 4 : 10)).toFixed(0) + "px";
      s.style.animationDuration = (6 + Math.random() * 9).toFixed(1) + "s";
      s.style.animationDelay = (-Math.random() * 12).toFixed(1) + "s";
      fx.appendChild(s);
    }
  }

  function confetti(n) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.getElementById("confetti");
    if (!box) return;
    const cols = ["#FFAFD9", "#FFD97A", "#9BE8FF", "#9FF0C4", "#C9A8FF", "#FFFFFF"];
    for (let i = 0; i < (n || 70); i++) {
      const c = document.createElement("i");
      c.style.left = (Math.random() * 100) + "%";
      c.style.background = cols[i % cols.length];
      c.style.animationDuration = (2.2 + Math.random() * 2.2) + "s";
      c.style.animationDelay = (Math.random() * 0.8) + "s";
      c.style.setProperty("--x", ((Math.random() - 0.5) * 160).toFixed(0) + "px");
      c.style.setProperty("--r", ((Math.random() - 0.5) * 1440).toFixed(0) + "deg");
      if (i % 3 === 0) c.style.borderRadius = "50%";
      box.appendChild(c);
      setTimeout(() => c.remove(), 5500);
    }
  }

  return { set, confetti };
})();
