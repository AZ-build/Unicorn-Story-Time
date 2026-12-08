/* ============================================================
   THE INTERFACE
   ============================================================ */

const UI = (function () {

  let newLook = { coat: "coat_snow", mane: "mane_sunrise" };
  let stableSlot = "coat";
  let bagTab = "treasures";
  let hintUsed = false;
  let readMode = false;           // "read to me" stays on from page to page
  let puzzleTimers = [];
  const $ = id => document.getElementById(id);
  const NUM = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  const SIZES = [
    { label: "Small", v: "1.14rem" },
    { label: "Medium", v: "1.28rem" },
    { label: "Big", v: "1.46rem" }
  ];

  /* ---------- screens ---------- */
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    $(id).classList.add("active");
    const sa = $(id).querySelector(".scroll-area");
    if (sa) sa.scrollTop = 0;
    if (id !== "scr-story") stopReading();
  }

  function go(where) {
    if (where === "story")  { renderStory(); showScreen("scr-story"); }
    if (where === "map")    { renderMap();   showScreen("scr-map"); }
    if (where === "stable") { renderStable();showScreen("scr-stable"); }
    if (where === "bag")    { renderBag();   showScreen("scr-bag"); }
    closePop("menu-pop");
  }

  /* ---------- title / slots ---------- */
  function renderSlots() {
    const wrap = $("slot-list");
    wrap.innerHTML = "";
    Scenery.set(null);
    // the title moon shows the unicorn she played most recently
    const recent = Game.slots().filter(Boolean).sort((a, b) => b.updated - a.updated)[0];
    $("title-art").innerHTML = Unicorn.render(recent ? recent.equipped : Unicorn.defaultEquipped());
    Game.slots().forEach((s, i) => {
      if (!s) {
        const b = document.createElement("button");
        b.className = "slot empty";
        b.innerHTML = `<span class="plus">✦</span> Start a new adventure`;
        b.onclick = () => { Sound.wake(); Sound.tap(); startNew(i); };
        wrap.appendChild(b);
      } else {
        const row = document.createElement("div");
        row.className = "slot";
        const chDone = s.chaptersDone.length;
        const finished = s.chaptersDone.includes(STORY.chapters[STORY.chapters.length - 1].id);
        const here = STORY.chapters.findIndex(c => c.nodes[s.node]);
        const moons = STORY.chapters.map((c, k) =>
          `<i class="${s.chaptersDone.includes(c.id) ? "full" : (k === here ? "now" : "")}"></i>`).join("");
        row.innerHTML =
          `<div class="slot-uni">${Unicorn.render(s.equipped, { animate: false })}</div>
           <div class="slot-info">
             <div class="slot-name">${escapeHtml(s.name)}${finished ? " 👑" : ""}</div>
             <div class="slot-meta">${finished ? "Finished the whole story" : chDone + " of " + STORY.chapters.length + " chapters read"}</div>
             <div class="moons" aria-hidden="true">${moons}</div>
           </div>
           <button class="slot-erase" title="Erase" aria-label="Erase ${escapeHtml(s.name)}">🗑️</button>`;
        row.onclick = (e) => {
          if (e.target.classList.contains("slot-erase")) {
            confirmBox("Erase " + s.name + "?", "This deletes that saved adventure for good. The other saves are not touched.",
              () => { Game.eraseSlot(i); renderSlots(); });
            return;
          }
          Sound.wake(); Sound.tap();
          Game.resume(i); go("story");
          const ch = Game.chapterOf();
          if (ch && Game.slot().node === ch.startNode) showChapterCard(ch);
          delete Game.slot().migrated;
        };
        wrap.appendChild(row);
      }
    });
  }

  function startNew(i) {
    window._newSlot = i;
    newLook = { coat: "coat_snow", mane: "mane_sunrise" };
    $("uname").value = "";
    renderNewPickers();
    showScreen("scr-new");
  }

  function renderNewPickers() {
    $("new-unicorn").innerHTML = Unicorn.render(
      Object.assign(Unicorn.defaultEquipped(), { coat: newLook.coat, mane: newLook.mane })
    );
    const build = (slot, key, el) => {
      el.innerHTML = "";
      COSMETICS[slot].items.filter(x => x.free).forEach(item => {
        const b = document.createElement("button");
        b.className = "chip" + (newLook[key] === item.id ? " on" : "");
        b.innerHTML = `<span>${item.emoji}</span> ${item.name}`;
        b.onclick = () => { Sound.tap(); newLook[key] = item.id; renderNewPickers(); };
        el.appendChild(b);
      });
    };
    build("coat", "coat", $("new-coats"));
    build("mane", "mane", $("new-manes"));
  }

  function beginStory() {
    Sound.wake();
    const name = ($("uname").value || "").trim() || "Sparkle";
    const s = Game.newGame(window._newSlot, name);
    s.equipped.coat = newLook.coat;
    s.equipped.mane = newLook.mane;
    Game.goto(STORY.chapters[0].startNode, { noHistory: true });
    go("story");
    afterMove();
  }

  /* ---------- story rendering ---------- */
  function linkify(html) {
    return html.replace(/(<[^>]+>)|([A-Za-z][A-Za-z']*)/g, (m, tag, word, off, whole) => {
      if (tag) return tag;
      // a capital letter in the middle of a sentence is a name, not a fancy word
      if (/^[A-Z]/.test(word)) {
        const before = whole.slice(0, off).replace(/(<[^>]*>|\s)+$/, "");
        if (before && !/[.!?:"'—“]$/.test(before)) return word;
      }
      const key = wordKey(word);
      if (key) return `<button class="w" data-w="${key}">${word}</button>`;
      return word;
    });
  }

  function wireWords(el) {
    el.querySelectorAll("button.w").forEach(b => { b.onclick = () => showWord(b.dataset.w); });
  }

  function renderStory() {
    const s = Game.slot();
    if (!s) { showScreen("scr-title"); return; }
    clearPuzzleTimers();
    const n = Game.node();
    const ch = Game.chapterOf();

    Scenery.set(ch ? ch.id : null);
    $("chapter-name").textContent = ch ? ch.title : "";
    $("chapter-sub").textContent = ch ? ch.subtitle : "";
    $("btn-back").disabled = !Game.canGoBack();

    const art = $("story-art");
    art.textContent = n.art || "✨";
    art.style.animation = "none"; void art.offsetWidth; art.style.animation = "";

    const st = $("story-text");
    st.innerHTML = Game.paragraphs(n).map(p => "<p>" + linkify(p) + "</p>").join("")
      + (n.legend ? legendHtml() : "")
      + (n.letter ? letterHtml(n.letter) : "");
    st.style.animation = "none"; void st.offsetWidth; st.style.animation = "";
    wireWords(st);
    if (n.letter) wireLetter();

    const cbox = $("choices"), pbox = $("puzzle");
    cbox.innerHTML = ""; pbox.innerHTML = "";

    if (n.puzzle) {
      cbox.hidden = true; pbox.hidden = false;
      if (n.puzzle.kind === "sequence") renderSequence(n.puzzle);
      else if (n.puzzle.kind === "stars") renderStars(n.puzzle);
      else renderPuzzle(n.puzzle);
    } else {
      pbox.hidden = true; cbox.hidden = false;
      const shown = (n.choices || []).filter(c => !c.req || Game.meets(c.req) || c.showLocked);
      shown.forEach(c => {
        const locked = c.req && !Game.meets(c.req);
        const b = document.createElement("button");
        b.className = "choice" + (locked ? " locked" : "") + ((shown.length === 1) ? " continue" : "")
          + (c.req && c.req.treasure && !locked ? " special" : "");
        const m = c.t.match(/^((?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s*/u);
        const ico = m ? m[1] : (shown.length === 1 ? "" : "✦");
        const words = m ? c.t.slice(m[0].length) : c.t;
        b.innerHTML = (ico ? `<span class="ch-ico" aria-hidden="true">${ico}</span>` : "")
          + `<span class="ch-txt">${escapeHtml(words)}`
          + (locked && c.lockedNote ? `<span class="lock-note">🔒 ${escapeHtml(c.lockedNote)}</span>` : "")
          + (c.req && c.req.treasure && !locked && TREASURES[c.req.treasure]
              ? `<span class="item-note">${TREASURES[c.req.treasure].emoji} because you have the ${escapeHtml(TREASURES[c.req.treasure].name)}</span>` : "")
          + `</span>`;
        if (!locked) {
          b.onclick = () => {
            Sound.wake();
            if (c.goStable) { go("stable"); return; }
            if (c.goMap)    { go("map"); return; }
            Sound.choose();
            Game.choose(c);
            afterMove();
          };
        }
        cbox.appendChild(b);
      });
    }
    $("story-scroll").scrollTop = 0;
    markTab("scr-story", "story");
    updateReadBtn();
    if (readMode) setTimeout(readPage, 350);
  }

  /* everything that should happen after she moves forward to a new page */
  function afterMove() {
    renderStory();
    $("story-scroll").scrollTop = 0;
    const n = Game.node(), ch = Game.chapterOf();
    if (ch && Game.slot().node === ch.startNode) showChapterCard(ch);
    if (n.endsChapter || n.legend) {
      setTimeout(() => { Scenery.confetti(n.legend ? 120 : 70); Sound.fanfare(); }, 250);
    }
    flushRewards();
  }

  /* ---------- chapter title card ---------- */
  function showChapterCard(ch) {
    const i = Game.chapterIndex(ch.id);
    const last = i === STORY.chapters.length - 1;
    $("cc-num").textContent = last ? "The final chapter" : "Chapter " + (NUM[i] || i + 1).toLowerCase();
    $("cc-emoji").textContent = ch.emoji;
    $("cc-title").textContent = ch.title;
    $("cc-sub").textContent = ch.subtitle;
    $("cc-uni").innerHTML = Unicorn.render(Game.slot().equipped);
    $("chapter-card").dataset.ch = ch.id;
    openPop("chapter-card");
    Sound.chapter();
    if (readMode) Reader.read([{ text: $("cc-num").textContent + ". " + ch.title + "." }]);
  }

  /* ---------- multiple-choice riddles & sums ---------- */
  function renderPuzzle(p) {
    hintUsed = false;
    const box = $("puzzle");
    box.innerHTML = `<div class="puzzle-q">${p.q}</div><div class="puzzle-opts" id="popts"></div>
      <button class="hint-btn" id="hintb">💡 I'd like a hint</button>
      <div class="hint-text" id="hintt" hidden></div>
      <div class="puzzle-feedback" id="pfb" hidden></div>`;
    const opts = $("popts");
    p.options.forEach((o, i) => {
      const b = document.createElement("button");
      b.className = "popt";
      b.textContent = o;
      b.onclick = () => {
        Sound.wake();
        if (i === p.answer) {
          b.classList.add("right");
          opts.querySelectorAll(".popt").forEach(x => x.disabled = true);
          if (p.math) Game.grantBadge("b_math");
          else if (!hintUsed) Game.grantBadge("b_riddle");
          solved(p);
        } else {
          b.classList.add("wrong");
          Sound.wrong();
          setTimeout(() => b.classList.remove("wrong"), 500);
          feedback(p.wrong);
          if (navigator.vibrate) navigator.vibrate(40);
        }
      };
      opts.appendChild(b);
    });
    wireHint(p);
  }

  function wireHint(p) {
    $("hintb").onclick = () => {
      hintUsed = true;
      $("hintb").hidden = true;
      const h = $("hintt"); h.hidden = false; h.textContent = p.hint;
      if (readMode) Reader.read([{ el: h, text: p.hint }]);
    };
  }

  function feedback(html) {
    const fb = $("pfb"); fb.hidden = false; fb.innerHTML = linkify(html); wireWords(fb);
    if (readMode) Reader.read([{ el: fb, text: html }]);
  }

  /* shared "you got it!" ending for every kind of puzzle */
  function solved(p) {
    clearPuzzleTimers();
    Sound.right();
    const hb = $("hintb"); if (hb) hb.hidden = true;
    Game.slot().stats.puzzles++;
    feedback(p.right);
    Game.save();
    const cont = document.createElement("button");
    cont.className = "btn primary full";
    cont.textContent = "Continue ✨";
    cont.onclick = () => { Sound.choose(); Game.goto(p.to); afterMove(); };
    $("puzzle").appendChild(cont);
    Scenery.confetti(30);
    // let her enjoy what she just did before any badge popup covers it
    setTimeout(flushRewards, 1400);
  }

  function clearPuzzleTimers() { puzzleTimers.forEach(clearTimeout); puzzleTimers = []; }
  const later = (fn, ms) => { puzzleTimers.push(setTimeout(fn, ms)); };

  /* ---------- memory game: watch the pattern, then tap it back ---------- */
  function renderSequence(p) {
    hintUsed = false;
    const box = $("puzzle");
    const full = p.seq.length;
    let len = Math.min(p.start || 3, full), pos = 0, busy = true;

    box.innerHTML = `<div class="puzzle-q">${p.q}</div>
      <div class="seq-dots" id="sdots"></div>
      <div class="seq-grid" id="sgrid"></div>
      <div class="seq-status" id="sstat">Watch closely…</div>
      <button class="hint-btn" id="replay">👀 Show me again</button>
      <button class="hint-btn" id="hintb">💡 I'd like a hint</button>
      <div class="hint-text" id="hintt" hidden></div>
      <div class="puzzle-feedback" id="pfb" hidden></div>`;
    const grid = $("sgrid");
    const tiles = p.tiles.map((e, i) => {
      const b = document.createElement("button");
      b.className = "seq-tile";
      b.textContent = e;
      b.onclick = () => tap(i);
      grid.appendChild(b);
      return b;
    });

    function dots() {
      let h = "";
      for (let i = 0; i < full; i++) {
        const cls = i < pos ? "done" : (i < len ? "todo" : "later");
        h += `<i class="${cls}"></i>`;
      }
      $("sdots").innerHTML = h;
    }
    function flash(i, ms) {
      tiles[i].classList.add("lit");
      Sound.note(i);
      later(() => tiles[i].classList.remove("lit"), ms || 420);
    }
    function play() {
      clearPuzzleTimers();
      busy = true; pos = 0; dots();
      grid.classList.add("watching");
      $("sstat").textContent = "Watch closely…";
      for (let k = 0; k < len; k++) later(() => flash(p.seq[k], 460), 700 + k * 720);
      later(() => {
        busy = false; grid.classList.remove("watching");
        $("sstat").textContent = "Your turn! Tap them in the same order.";
      }, 700 + len * 720);
    }
    function tap(i) {
      if (busy) return;
      Sound.wake();
      flash(i, 260);
      if (i === p.seq[pos]) {
        pos++; dots();
        if (pos === len) {
          busy = true;
          if (len === full) {
            grid.classList.add("won");
            Game.grantBadge("b_memory");
            $("sstat").textContent = "You did it! 🎉";
            $("replay").hidden = true;
            later(() => solved(p), 500);
          } else {
            $("sstat").textContent = "Yes! Now one more…";
            len++;
            later(play, 1100);
          }
        }
      } else {
        busy = true;
        Sound.wrong();
        tiles[i].classList.add("oops");
        later(() => tiles[i].classList.remove("oops"), 450);
        $("sstat").textContent = "Oops — no harm done. Watch again!";
        feedback(p.wrong);
        if (navigator.vibrate) navigator.vibrate(40);
        later(play, 1600);
      }
    }
    $("replay").onclick = () => { Sound.wake(); play(); };
    wireHint(p);
    dots();
    later(play, 600);
  }

  /* ---------- constellation: tap the stars in order ---------- */
  function renderStars(p) {
    const box = $("puzzle");
    const pts = p.points;
    let k = 0;
    const NS = "http://www.w3.org/2000/svg";
    box.innerHTML = `<div class="puzzle-q">${p.q}</div>
      <svg class="sky" id="sky" viewBox="0 0 100 92" xmlns="${NS}">
        <g id="sky-dust"></g><g id="sky-lines"></g><g id="sky-extra"></g><g id="sky-stars"></g>
      </svg>
      <div class="seq-status" id="sstat">Tap star number 1 to begin.</div>
      <button class="hint-btn" id="hintb">💡 I'd like a hint</button>
      <div class="hint-text" id="hintt" hidden></div>
      <div class="puzzle-feedback" id="pfb" hidden></div>`;
    const dust = $("sky-dust");
    for (let i = 0; i < 40; i++) {
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", (Math.random() * 100).toFixed(1));
      c.setAttribute("cy", (Math.random() * 92).toFixed(1));
      c.setAttribute("r", (0.2 + Math.random() * 0.4).toFixed(2));
      c.setAttribute("fill", "#fff");
      c.setAttribute("opacity", (0.2 + Math.random() * 0.4).toFixed(2));
      dust.appendChild(c);
    }
    const starsG = $("sky-stars"), lines = $("sky-lines");
    const els = pts.map((pt, i) => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "star" + (i === 0 ? " next" : ""));
      g.innerHTML = `<circle class="hit" cx="${pt[0]}" cy="${pt[1]}" r="6.5" fill="transparent"/>
        <circle class="glow" cx="${pt[0]}" cy="${pt[1]}" r="3.4"/>
        <circle class="dot" cx="${pt[0]}" cy="${pt[1]}" r="1.7"/>
        <text x="${pt[0] + 2.6}" y="${pt[1] - 2.4}">${i + 1}</text>`;
      g.addEventListener("click", () => tap(i));
      starsG.appendChild(g);
      return g;
    });
    function line(a, b, cls) {
      const l = document.createElementNS(NS, "line");
      l.setAttribute("x1", a[0]); l.setAttribute("y1", a[1]);
      l.setAttribute("x2", b[0]); l.setAttribute("y2", b[1]);
      l.setAttribute("class", cls || "");
      return l;
    }
    function nudge() {
      clearPuzzleTimers();
      later(() => { if (els[k]) els[k].classList.add("pulse"); }, 3500);
    }
    function tap(i) {
      Sound.wake();
      if (k >= pts.length) return;
      if (i !== k) {
        if (i < k) return; // tapping an old star does nothing
        els[i].classList.add("oops");
        later(() => els[i].classList.remove("oops"), 450);
        Sound.wrong();
        $("sstat").textContent = "Not that one — look for number " + (k + 1) + ".";
        return;
      }
      els[i].classList.remove("next", "pulse");
      els[i].classList.add("lit");
      Sound.note(i);
      if (k > 0) lines.appendChild(line(pts[k - 1], pts[k]));
      k++;
      if (k < pts.length) {
        els[k].classList.add("next");
        $("sstat").textContent = "Now star number " + (k + 1) + ".";
        nudge();
      } else {
        if (p.close) lines.appendChild(line(pts[pts.length - 1], pts[0]));
        const ex = $("sky-extra");
        (p.extra || []).forEach((seg, j) => {
          const l = line(seg[0], seg[1], "extra");
          l.style.animationDelay = (0.15 * j) + "s";
          ex.appendChild(l);
        });
        if (p.eye) {
          const e = document.createElementNS(NS, "circle");
          e.setAttribute("cx", p.eye[0]); e.setAttribute("cy", p.eye[1]); e.setAttribute("r", "1.6");
          e.setAttribute("class", "eye");
          ex.appendChild(e);
        }
        $("sky").classList.add("won");
        $("sstat").textContent = "✨ Look what you found! ✨";
        Game.grantBadge("b_stars");
        later(() => solved(p), 2200);
      }
    }
    wireHint(p);
    nudge();
  }

  /* ---------- the finale: Your Legend ---------- */
  const TITLES = {
    kind:    { t: "the Kind-Hearted", e: "💗", d: "You chose kindness more than anything else. That's the rarest magic there is." },
    brave:   { t: "the Lionhearted", e: "🦁", d: "You were scared and went anyway, again and again. That's what courage means." },
    clever:  { t: "the Clever",      e: "🧠", d: "You stopped and thought when everyone else panicked. Puzzles never stood a chance." },
    curious: { t: "the Wonder-Seeker", e: "👀", d: "You looked, asked, and wondered your way through the whole story." }
  };

  function legendHtml() {
    const s = Game.slot();
    const top = Game.topTrait();
    const T = TITLES[top];
    const t = Game.totals();
    const maxT = Math.max(1, ...Object.values(s.traits));
    const bar = (k, e, label) => `<div class="lg-trait${k === top ? " top" : ""}">
        <span>${e} ${label}</span><b>${s.traits[k] || 0}</b>
        <div class="unlock-bar"><i style="width:${Math.round(((s.traits[k] || 0) / maxT) * 100)}%"></i></div></div>`;
    const pages = Game.totalPages(), seen = s.seen.length;
    const friends = [
      ["🦔", "Pipkin"], ["📜", "Bramblewick"], ["🪙", "Grunda"], ["🐦‍⬛", "Vex"],
      ["🐢", "The Turtle"], ["🐋", "Bartholomew"], ["🐇", "Granny & Juniper"], ["🫧", "Ollo"], ["🌑", "Gloam"]
    ];
    return `<div class="legend">
      <div class="legend-uni moon-window">${Unicorn.render(s.equipped)}</div>
      <div class="legend-kicker">The Legend of</div>
      <div class="legend-name">${escapeHtml(s.name)}</div>
      <div class="legend-title">${T.e} ${T.t}</div>
      <div class="legend-sub">👑 Keeper of the Moonwell</div>
      <p class="legend-desc">${T.d}</p>
      <div class="lg-box">
        ${bar("kind", "💗", "Kind")}${bar("brave", "🦁", "Brave")}${bar("clever", "🧠", "Clever")}${bar("curious", "👀", "Curious")}
      </div>
      <div class="lg-stats">
        <div><b>${s.treasures.length}<small>/${t.treasures}</small></b><span>💎 treasures</span></div>
        <div><b>${s.words.length}<small>/${t.words}</small></b><span>📚 words</span></div>
        <div><b>${s.badges.length}<small>/${t.badges}</small></b><span>🏅 badges</span></div>
        <div><b>${s.owned.length}<small>/${t.cosmetics}</small></b><span>🎠 looks</span></div>
      </div>
      <div class="lg-h">Friends you made</div>
      <div class="lg-friends">${friends.map(f => `<span>${f[0]} ${f[1]}</span>`).join("")}</div>
      <p class="legend-desc">You've read <b>${seen}</b> of the <b>${pages}</b> pages in this story.
        ${seen < pages ? `There are <b>${pages - seen}</b> pages you haven't found yet — different choices lead to different places. Try the Map!` : "You've found every single page. Incredible."}</p>
    </div>`;
  }

  /* ---------- Dad's letter ---------- */
  function letterHtml(L) {
    const s = Game.slot();
    const open = !!s.flags.letterOpened;
    return `<div class="letter ${open ? "open" : "closed"}" id="letter">
      <button class="envelope" id="envelope" aria-label="Open the letter">
        <span class="env-flap"></span><span class="env-seal">♥</span>
        <span class="env-to">For ${escapeHtml(s.name)}</span>
      </button>
      ${open ? "" : `<span class="env-tap" id="env-tap">Tap the envelope to open it</span>`}
      <div class="letter-paper">
        ${L.lines.map(l => `<p>${escapeHtml(l)}</p>`).join("")}
        <p class="sign">${escapeHtml(L.sign)}</p>
      </div>
    </div>`;
  }
  function wireLetter() {
    const env = $("envelope");
    if (!env) return;
    env.onclick = () => {
      const s = Game.slot();
      if (s.flags.letterOpened) return;
      s.flags.letterOpened = true; Game.save();
      Sound.wake(); Sound.fanfare();
      const box = $("letter");
      box.classList.remove("closed"); box.classList.add("open");
      const tap = $("env-tap"); if (tap) tap.remove();
      setTimeout(() => Scenery.confetti(140), 700);
      setTimeout(() => { const p = box.querySelector(".letter-paper"); if (p) p.scrollIntoView({ block: "center", behavior: "smooth" }); }, 900);
      if (readMode) {
        const L = Game.node().letter;
        setTimeout(() => Reader.read([{ text: L.lines.join(" ") + " " + L.sign }], updateReadBtn), 1200);
      }
    };
  }

  /* ---------- read to me ---------- */
  function readPage() {
    if (!readMode || !$("scr-story").classList.contains("active")) return;
    if (!$("chapter-card").hidden || !$("reward-pop").hidden) return; // wait for popups
    const items = [];
    $("story-text").querySelectorAll(":scope > p").forEach(p => items.push({ el: p, text: p.innerHTML }));
    const n = Game.node();
    if (n.puzzle) {
      const q = $("puzzle").querySelector(".puzzle-q");
      if (q) items.push({ el: q, text: q.innerHTML });
      if (!n.puzzle.kind) n.puzzle.options.forEach((o, i) => items.push({ text: (i + 1) + ". " + o + "." }));
    } else {
      const ch = [...$("choices").querySelectorAll(".choice:not(.locked)")];
      if (ch.length > 1) items.push({ text: "What will you do?" });
      ch.forEach(b => {
        const tx = b.querySelector(".ch-txt");
        const t = tx && tx.childNodes[0] ? tx.childNodes[0].textContent : b.textContent;
        items.push({ el: b, text: t });
      });
    }
    Reader.read(items, updateReadBtn);
    updateReadBtn();
  }
  function stopReading() { Reader.stop(); updateReadBtn(); }
  function updateReadBtn() {
    const b = $("btn-read");
    if (!b) return;
    b.hidden = !Reader.ok();
    b.classList.toggle("on", readMode);
    b.textContent = readMode ? "🔊" : "🗣️";
    b.title = readMode ? "Stop reading to me" : "Read to me";
  }

  /* ---------- word popup ---------- */
  function showWord(key) {
    const s = Game.slot();
    const isNew = !s.words.includes(key);
    if (isNew) { s.words.push(key); Game.checkBadges(); Game.save(); }
    Sound.word();
    $("word-title").textContent = key.charAt(0).toUpperCase() + key.slice(1);
    $("word-def").textContent = WORDS[key];
    $("word-tag").textContent = s.words.length + " of " + Object.keys(WORDS).length + " words in your Word Chest";
    $("word-hear").hidden = !Reader.ok();
    $("word-hear").onclick = () => Reader.read([{ text: key + ". " + WORDS[key] }], updateReadBtn);
    openPop("word-pop");
    if (readMode) Reader.read([{ text: key + ". " + WORDS[key] }], updateReadBtn);
    flushRewards();
  }

  /* ---------- reward popups ---------- */
  let rewardQueue = [];
  function flushRewards() {
    rewardQueue = rewardQueue.concat(Game.takePending());
    if (!$("reward-pop").hidden || !$("chapter-card").hidden) return;
    nextReward();
  }
  function nextReward() {
    if (!rewardQueue.length) {
      closePop("reward-pop");
      if (readMode && !Reader.active && $("chapter-card").hidden) readPage();
      return;
    }
    const r = rewardQueue.shift();
    const kind = r.kind === "treasure" ? "You found a treasure"
              : r.kind === "cosmetic" ? "You unlocked a new look"
              : "You earned a badge";
    $("reward-kind").textContent = kind;
    $("reward-emoji").textContent = r.emoji || "✨";
    $("reward-name").textContent = r.name;
    $("reward-desc").textContent = r.desc || (r.why ? "Unlocked " + r.why + "." : "Try it on in the Stable!");
    $("reward-try").hidden = r.kind !== "cosmetic";
    $("reward-try").onclick = () => {
      closePop("reward-pop");
      Game.equip(r.id);
      stableSlot = Unicorn.slotOf(r.id) || stableSlot;
      rewardQueue = []; go("stable"); flushRewards();
    };
    openPop("reward-pop");
    Sound.reward();
    if (navigator.vibrate) navigator.vibrate([18, 40, 18]);
  }

  /* ---------- map ---------- */
  function renderMap() {
    const list = $("map-list");
    list.innerHTML = "";
    const trail = document.createElement("div");
    trail.className = "map-trail";
    list.appendChild(trail);
    Game.chapterProgress().forEach((ch, i) => {
      const b = document.createElement("button");
      b.className = "map-card" + (ch.unlocked ? "" : " locked") + (ch.current ? " is-here" : "");
      let tag = "";
      if (ch.current) tag = `<span class="map-badge here">You are here</span>`;
      else if (ch.done) tag = `<span class="map-badge done">✓ Finished — replay it</span>`;
      else if (ch.unlocked) tag = `<span class="map-badge new">Ready</span>`;
      const pct = Math.round((ch.seen / ch.pages) * 100);
      b.innerHTML = `<div class="map-emoji">${ch.unlocked ? ch.emoji : "🔒"}</div>
        <div class="map-body"><div class="map-num">Chapter ${(NUM[i] || i + 1).toString().toLowerCase()}</div>
        <div class="map-title">${ch.unlocked ? escapeHtml(ch.title) : "???"}</div>
        <div class="map-sub">${ch.unlocked ? escapeHtml(ch.subtitle) : "Keep reading to unlock"}</div>${tag}
        ${ch.unlocked ? `<div class="map-explored">Explored ${ch.seen} of ${ch.pages} pages</div><div class="unlock-bar"><i style="width:${pct}%"></i></div>` : ""}</div>`;
      if (ch.unlocked && !ch.current) {
        b.onclick = () => confirmBox("Jump to " + ch.title + "?",
          "You can always go back with the ⏪ button. Everything you've collected stays with you.",
          () => { Game.jumpToChapter(ch.id); go("story"); afterMove(); });
      } else if (ch.current) {
        b.onclick = () => go("story");
      }
      trail.appendChild(b);
    });
    const s = Game.slot();
    const t = Game.totals();
    const stats = document.createElement("div");
    stats.className = "unlock-list";
    stats.style.marginTop = "18px";
    stats.innerHTML = `
      <div class="unlock"><span class="ue" style="filter:none;opacity:1">💎</span><div style="flex:1"><div class="unlock-name">${s.treasures.length} / ${t.treasures} treasures</div></div></div>
      <div class="unlock"><span class="ue" style="filter:none;opacity:1">📚</span><div style="flex:1"><div class="unlock-name">${s.words.length} / ${t.words} fancy words</div></div></div>
      <div class="unlock"><span class="ue" style="filter:none;opacity:1">🏅</span><div style="flex:1"><div class="unlock-name">${s.badges.length} / ${t.badges} badges</div></div></div>
      <div class="unlock"><span class="ue" style="filter:none;opacity:1">🎠</span><div style="flex:1"><div class="unlock-name">${s.owned.length} / ${t.cosmetics} looks unlocked</div></div></div>
      <div class="unlock"><span class="ue" style="filter:none;opacity:1">📖</span><div style="flex:1"><div class="unlock-name">${s.seen.length} / ${Game.totalPages()} story pages found</div></div></div>`;
    list.appendChild(stats);
    markTab("scr-map", "map");
  }

  /* ---------- stable ---------- */
  function renderStable() {
    const s = Game.slot();
    $("stable-title").textContent = s.name + "'s Stable";
    $("stable-count").textContent = s.owned.length + " of " + Game.totals().cosmetics + " looks unlocked";
    $("stable-unicorn").innerHTML = Unicorn.render(s.equipped);

    const tabs = $("slot-tabs"); tabs.innerHTML = "";
    Object.keys(COSMETICS).forEach(slot => {
      const owned = COSMETICS[slot].items.filter(i => s.owned.includes(i.id)).length;
      const b = document.createElement("button");
      b.className = "slot-tab" + (stableSlot === slot ? " on" : "");
      b.innerHTML = COSMETICS[slot].emoji + " " + COSMETICS[slot].label + " <span style='opacity:.6'>" + owned + "</span>";
      b.onclick = () => { Sound.tap(); stableSlot = slot; renderStable(); };
      tabs.appendChild(b);
    });

    const grid = $("cosmetic-grid"); grid.innerHTML = "";
    COSMETICS[stableSlot].items.forEach(item => {
      const owned = s.owned.includes(item.id);
      const b = document.createElement("button");
      b.className = "cos" + (s.equipped[stableSlot] === item.id ? " on" : "") + (owned ? "" : " locked");
      b.innerHTML = `<span class="ce">${owned ? item.emoji : "🔒"}</span><span class="cn">${owned ? escapeHtml(item.name) : "Locked"}</span>`;
      if (owned) b.onclick = () => { Sound.choose(); Game.equip(item.id); renderStable(); flushRewards(); };
      grid.appendChild(b);
    });

    const ul = $("unlock-list"); ul.innerHTML = "";
    Game.unlockProgress()
      .filter(u => !u.got)
      .sort((a, b) => (b.have / b.need) - (a.have / a.need))
      .slice(0, 8)
      .forEach(u => {
        const item = Unicorn.itemById(u.item);
        const pct = Math.min(100, Math.round((u.have / u.need) * 100));
        const d = document.createElement("div");
        d.className = "unlock";
        d.innerHTML = `<span class="ue">${item.emoji}</span>
          <div style="flex:1">
            <div class="unlock-name">${escapeHtml(item.name)}</div>
            <div class="unlock-need">Earned for ${escapeHtml(u.label)} — you have ${u.have}</div>
            <div class="unlock-bar"><i style="width:${pct}%"></i></div>
          </div>`;
        ul.appendChild(d);
      });
    if (!ul.children.length) ul.innerHTML = `<div class="unlock"><span class="ue" style="filter:none">🎉</span><div class="unlock-name">You've unlocked everything. Wow.</div></div>`;
    markTab("scr-stable", "stable");
  }

  /* ---------- bag ---------- */
  function renderBag() {
    const s = Game.slot();
    const body = $("bag-body");
    document.querySelectorAll("#bag-seg .seg-btn").forEach(b =>
      b.classList.toggle("active", b.dataset.bag === bagTab));
    body.innerHTML = "";

    if (bagTab === "treasures") {
      const ids = Object.keys(TREASURES);
      body.innerHTML = `<div class="count-line">${s.treasures.length} of ${ids.length} treasures found</div>`;
      ids.forEach(id => {
        const t = TREASURES[id], has = s.treasures.includes(id);
        body.innerHTML += `<div class="treasure${has ? "" : " miss"}">
          <div class="te">${has ? t.emoji : "❔"}</div>
          <div><div class="tn">${has ? escapeHtml(t.name) : "Not found yet"}</div>
          <div class="td">${has ? escapeHtml(t.desc) : "Somewhere out there…"}</div>
          <div class="tc">Chapter ${t.ch}</div></div></div>`;
      });
    }

    if (bagTab === "words") {
      const total = Object.keys(WORDS).length;
      body.innerHTML = `<div class="count-line">${s.words.length} of ${total} fancy words collected</div>`;
      const sorted = s.words.slice().sort();
      if (!sorted.length) body.innerHTML += `<div class="count-line">Read the story and words will collect themselves. Tap any glowing word to see what it means.</div>`;
      sorted.forEach(w => {
        body.innerHTML += `<div class="wordrow"><b>${escapeHtml(w)}</b><span>${escapeHtml(WORDS[w])}</span></div>`;
      });
    }

    if (bagTab === "badges") {
      const ids = Object.keys(BADGES);
      body.innerHTML = `<div class="count-line">${s.badges.length} of ${ids.length} badges earned</div><div class="badge-grid" id="bgrid"></div>`;
      const g = body.querySelector("#bgrid");
      ids.forEach(id => {
        const b = BADGES[id], has = s.badges.includes(id);
        g.innerHTML += `<div class="badge${has ? "" : " miss"}"><div class="be">${has ? b.emoji : "🔒"}</div>
          <div class="bn">${escapeHtml(b.name)}</div><div class="bd">${escapeHtml(b.desc)}</div></div>`;
      });
    }
    markTab("scr-bag", "bag");
  }

  /* ---------- popups ---------- */
  function openPop(id) { $(id).hidden = false; }
  function closePop(id) { $(id).hidden = true; }

  function confirmBox(title, text, onYes) {
    $("confirm-title").textContent = title;
    $("confirm-text").textContent = text;
    $("confirm-yes").onclick = () => { closePop("confirm-pop"); onYes(); };
    openPop("confirm-pop");
  }

  /* ---------- settings ---------- */
  function applySettings() {
    const st = Game.settings();
    Sound.set(st.sound);
    const size = SIZES[st.size] || SIZES[1];
    document.documentElement.style.setProperty("--story", size.v);
    $("menu-sound").textContent = st.sound ? "🔔 Sounds: on" : "🔕 Sounds: off";
    $("menu-size").textContent = "🔠 Text size: " + size.label;
  }

  /* ---------- helpers ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function markTab(screenId, name) {
    document.querySelectorAll("#" + screenId + " .tab").forEach(t =>
      t.classList.toggle("active", t.dataset.go === name));
  }

  /* ---------- boot ---------- */
  function init() {
    Game.load();
    applySettings();
    renderSlots();
    showScreen("scr-title");

    $("begin-btn").onclick = beginStory;
    $("uname").addEventListener("keydown", e => { if (e.key === "Enter") { e.target.blur(); beginStory(); } });

    $("btn-back").onclick = () => { Sound.tap(); Game.back(); renderStory(); flushRewards(); };
    $("btn-menu").onclick = () => { Sound.tap(); openPop("menu-pop"); };
    $("btn-read").onclick = () => {
      Sound.wake();
      readMode = !readMode;
      if (readMode) readPage(); else stopReading();
      updateReadBtn();
    };
    $("reward-ok").onclick = () => { closePop("reward-pop"); setTimeout(nextReward, 120); };
    $("cc-go").onclick = () => {
      Sound.wake(); Sound.choose();
      Reader.stop();
      closePop("chapter-card");
      setTimeout(() => { nextReward(); }, 150);
    };

    document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { Sound.tap(); go(b.dataset.go); });
    document.querySelectorAll("#bag-seg .seg-btn").forEach(b =>
      b.onclick = () => { Sound.tap(); bagTab = b.dataset.bag; renderBag(); });

    $("menu-back").onclick = () => { closePop("menu-pop"); Game.back(); renderStory(); };
    $("menu-restart").onclick = () => {
      closePop("menu-pop");
      confirmBox("Start this story fresh?",
        "You'll go back to the very first page. Your treasures, words, badges and looks will all be cleared for this save. Your other saves are safe.",
        () => { Game.restart(); Game.goto(STORY.chapters[0].startNode, { noHistory: true }); go("story"); afterMove(); });
    };
    $("menu-switch").onclick = () => { closePop("menu-pop"); renderSlots(); showScreen("scr-title"); };
    $("menu-sound").onclick = () => {
      Game.setSetting("sound", !Game.settings().sound); applySettings(); Sound.wake(); Sound.choose();
    };
    $("menu-size").onclick = () => {
      Game.setSetting("size", (Game.settings().size + 1) % SIZES.length); applySettings(); Sound.tap();
    };

    document.querySelectorAll(".pop").forEach(p => {
      p.addEventListener("click", e => {
        if (e.target === p && p.id !== "reward-pop" && p.id !== "chapter-card") p.hidden = true;
      });
    });
    $("word-ok").onclick = () => { closePop("word-pop"); if (readMode) readPage(); };
  }

  return { init, showScreen, go, closePop, openPop, renderStory };
})();

document.addEventListener("DOMContentLoaded", UI.init);
