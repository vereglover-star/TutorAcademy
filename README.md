# 📈 Trading Academy — Interactive Offline Trading Course

A complete beginner-to-advanced trading course that runs **100% locally in your browser**. No internet, no accounts, no installs, no AI needed.

## How to run it

Two ways:

### ⭐ Recommended: install it as a real app (one-time, ~2 minutes)

1. Double-click **`Start Trading Academy.bat`** in this folder. A small window opens and your browser loads the app at `http://localhost:8123`.
2. Click the **📲 Install as an app** button on the dashboard (or the ⊕ install icon in Chrome/Edge's address bar).
3. Done. Trading Academy now has its own icon in your Start menu, opens in its own window, and **works fully offline** — you don't need to run the .bat again (only re-run it if you edit the course files and want the installed app to pick up changes).

> Why the .bat? Browsers only allow app installs from pages served over http — not from a double-clicked file. The .bat runs a tiny local server (Node.js if you have it, otherwise plain PowerShell — nothing to install either way). Keep its window open during install; after that it's optional.

### Quick way: just open it

**Double-click `index.html`.** It opens as a browser tab and works fully offline — everything except the "install as app" option works this way.

(Optional) Create a shortcut: right-click `index.html` → *Send to* → *Desktop*.

### 📱 On your phone or tablet (same Wi-Fi)

1. Double-click **`Start Trading Academy (phone access).bat`** on the PC. It prints a phone URL like `http://10.0.0.160:8123`.
2. On your phone (connected to the same Wi-Fi), open that URL in the browser.
3. Optional: use the browser menu → **"Add to Home screen"** for an app-style icon.
4. If the phone can't connect, click **Allow** on the Windows Firewall popup on the PC (or re-run the .bat and watch for it).

Notes: the PC must be on with that window open while you use it this way, and phone progress is separate from PC progress — move it anytime with **Progress ▸ Export / Import**.

### 🌍 Anywhere access (free hosting — the full mobile experience)

Upload this folder to any free static host and the app becomes a real installable, offline-capable app on your phone (HTTPS unlocks full PWA install):

- **GitHub Pages**: create a repo, upload the folder contents, Settings ▸ Pages ▸ deploy from branch. Your app lives at `https://yourname.github.io/repo`.
- **Netlify Drop** (easiest): go to `app.netlify.com/drop` and drag the folder in — you get a link instantly.

Then on your phone open the link → "Add to Home screen" → it installs like a real app and works offline afterwards.

## What's inside

- **20 progressive levels** — from "what is a stock" to options spreads, backtesting, and building your own trading plan. Each level unlocks the next.
- **Checkpoint quizzes** after every lesson (multiple choice, fill-in-the-blank, matching, scenarios). Score 70%+ to advance. Wrong answers get full explanations of *why* each option is wrong, a re-teach, and a second-chance similar question.
- **🎮 Paper trading simulator** — realistic multi-step scenarios that grade your *process* (not just P/L) and flag emotional patterns: FOMO, revenge trading, oversizing, no-stop trading, panic exits.
- **🃏 Flashcards** — every key term in the course, with spaced repetition (Anki-style: Again / Hard / Good / Easy).
- **🔁 Review queue** — questions you miss come back on a 1 → 3 → 7 → 14 day schedule until mastered.
- **🏅 Full progression system** — XP, 10 ranks (Rookie → Market Wizard), 25+ achievements, daily streaks, per-level Bronze/Silver/Gold mastery, milestones timeline, and **printable certificates** for each curriculum tier plus a graduation diploma.
- **🧑‍🏫 Adaptive coach** — notices topics you keep getting wrong, lessons you're stuck on, and questions you repeatedly miss, then builds you a concrete study plan on the dashboard and offers extra help inside struggling lessons.
- **🏦 Brokers guide** — a dedicated page for the Fidelity (live) + Webull (paper options) setup: what to configure, platform-specific pitfalls, and a practice ladder mapped to the course levels.
- **📐 Chart Trainer** — infinite practice on procedurally generated charts: call the trend, **click the chart** to mark support, place full trades (entry/stop/target, graded on structure and R:R), and predict continuations with a reveal. Every drill is a fresh market.
- **📓 Trading Journal** — professional trade log (R-multiples, emotion & confidence scores, mistake tags, paper/live), analytics that diagnose your patterns (exit leaks, tilt correlation, expectancy), and CSV export.
- **🔍 Trade Review Assistant** — describe a trade idea and get a process grade against the course's risk/psychology rules — fully offline. Optionally deepened by the AI mentor.
- **⚡ Daily challenges** — three tasks a day (quiz, trainer drill, review), +50 XP to claim, streak-friendly.
- **🗓️ Weekly challenges** — bigger Mon–Sun quests (pass 3 lessons, two 90%+ quizzes, 3 drills, 5 reviews) worth +150 XP.
- **⏯️ Market Replay** — candles play forward one bar at a time; trade it live with automatic stops and a session P/L in R. In the 📐 Trainer tab.
- **🎓 First-run tour** — a 3-step onboarding walks new users through the app (and asks your name for certificates).
- **⌨️ Command palette** — press **Ctrl+K** anywhere to jump to any lesson or page instantly (locked lessons show as 🔒).
- **🟩 Study heatmap** — GitHub-style activity graph of your last 18 weeks (Progress tab).
- **🔔 Sound effects** — subtle synthesized chimes for correct answers, XP, rank-ups, achievements (toggle in Progress ▸ App settings). Confetti on big wins, unless your OS asks for reduced motion.
- **🎨 Unlockable accent themes** — Emerald, Sunset, Royal Purple and Gold Elite unlock as you rank up.
- **🕐 Market session clock** — live NYSE open/close status on the dashboard, computed locally (works offline).
- **🔊 Listen mode** — every lesson has a "🔊 Listen" button using your browser's free text-to-speech.
- **🌓 Light/dark mode** — toggle in the sidebar.
- **🛡️ Double-saved progress** — everything is mirrored into IndexedDB; if browser storage gets cleared, the app offers to restore your progress on next launch.
- **🤖 Optional AI mentor, local-first** — three options: **Ollama** (free local AI, zero API costs, works offline), **Gemini** (Google's genuinely free cloud tier — key from aistudio.google.com, no credit card), or a Claude API key (paid). The mentor knows your progress — weak topics, repeat misses, journal patterns — and tailors its teaching. Configured in Progress ▸ Settings; without any, everything still works — AI is garnish, never load-bearing.
- **📊 Progress reports** — weak topics, strong topics, most-missed questions, simulator emotional patterns, and what to study next.
- Each level ends with a **summary, cheat sheet, common mistakes, vocabulary, and a practice challenge**.
- **Installable app (PWA)** — double-click `Start Trading Academy.bat` once and click Install: own icon, own window, Start-menu entry, full offline caching. Opening `index.html` directly works offline regardless.

## Your progress

Progress saves automatically in your browser (localStorage) — close the tab anytime and pick up where you left off.

- **Backup:** Progress tab → *Export progress* (saves a `.json` file).
- **Restore / move to another computer:** Progress tab → *Import progress*.
- **Note:** clearing browser data erases progress (export first!). Progress is per-browser — Chrome and Edge each keep their own.

## Files

```
trading-academy/
├── index.html          ← open this
├── js/                 ← app engine, chart renderer, simulator
└── data/               ← all 20 levels of course content + simulator scenarios
```

Want to tweak content or add your own lessons/scenarios? Everything is plain JavaScript in `data/` — open any file and follow the existing structure.

---
*Educational content only — nothing here is financial advice. Paper trade for months before risking real money.*
