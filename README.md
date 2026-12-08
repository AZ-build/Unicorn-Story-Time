# Unicorn Story Time 🦄

A choose-your-own-adventure unicorn story, built as an installable web app for a
seven-year-old who reads better than her grade level.

**Play it:** https://az-build.github.io/unicorn-story-time/

## What it does

- Seven chapters (~15,000 words, 123 pages) of branching story at a 3rd–4th grade
  reading level, with a real ending and a "Your Legend" finale page
- Earlier choices echo forward: most treasures from Chapters 1–3 unlock special
  choices or extra paragraphs later on
- Tap **any** glowing word for a kid-friendly definition — 128 words collect themselves as she reads
- 🗣️ **Read to me** — the phone reads each page and the choices aloud, highlighting as it goes
- A hidden Brave / Kind / Clever / Curious trait system that unlocks different paths
- Riddles, number puzzles, a memory-pattern game and a connect-the-stars game — no way to fail any of them
- 87 unicorn looks, 27 treasures, 30 badges
- Chapter title cards, a different sky and drifting scenery for every chapter, little sound effects
- Three save slots, automatic saving, rewind-one-step, text size, and start-fresh
- Works completely offline once installed

## How it's built

Plain HTML, CSS and JavaScript. No frameworks, no build step, no server, no accounts.
Open `index.html` in any browser and it runs.

```
index.html      the screens
styles.css      all the styling
manifest.json   makes it installable
sw.js           makes it work offline
data/story.js   ALL the story content — edit this to write more
data/words.js   the Word Chest glossary
data/rewards.js cosmetics, treasures, badges, milestone unlocks
js/unicorn.js   draws the customizable unicorn as SVG
js/extras.js    sound effects, read-aloud, chapter scenery
js/engine.js    saving, traits, choices, rewards
js/ui.js        screens and rendering
```

Progress is stored in the browser's `localStorage` and never leaves the device.

See `../docs/HOW_TO_ADD_A_CHAPTER.md` to write more of the story.
