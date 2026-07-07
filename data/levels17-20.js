/* Levels 17-20: Backtesting, Trading Plan, Common Mistakes, Becoming Consistent */
window.COURSE = window.COURSE || { levels: [] };

/* ================= LEVEL 17 ================= */
COURSE.levels.push({
  id: 17, title: "Backtesting", icon: "🧪",
  lessons: [
    {
      id: "17-1", title: "Manual backtesting: proving your strategy exists", topics: ["Backtesting method"],
      blocks: [
        { t: 'md', md: `### Why backtest at all
Level 16 produced a hypothesis. Untested, it's a guess wearing a suit. Backtesting replays history against your written rules to answer: does this edge exist, how big is it, and — critically — **what will it feel like to trade** (streaks, drawdowns, dry spells)?

### The manual method (bar-replay) — better for learning than any code
1. Open a charting tool with **bar replay** (TradingView has it free), pick a symbol your strategy covers, jump to a random PAST date — then reveal one candle at a time. No peeking: hindsight is the enemy being controlled.
2. Apply your written rules mechanically. Setup forms per the document? Log the trade: date, entry, stop, target, size per the 1% formula.
3. Advance until stop/target/time-stop resolves it. Record the result **in R** (Level 10), plus screenshots.
4. Repeat for **at least 50 trades** across DIFFERENT symbols and — non-negotiable — different regimes: a bull year, a bear year (2022), a chop year. A strategy tested only in 2023-24's rally has learned nothing about its OFF switch.

### The numbers to extract
- **Win rate** and **average win/loss in R** → **expectancy** (EV per trade in R). Positive after 50+ trades across regimes = a real candidate.
- **Max drawdown** (in R) and **longest losing streak** → what Level 10-11 discipline must survive. If the backtest shows 9 straight losses, live trading WILL show you 9 straight losses — decide NOW if you can sit through it.
- **Profit factor** (gross wins ÷ gross losses; >1.5 decent, >2 strong).
- **Trade frequency** → is this even worth your time?

### Honest-backtest hygiene
- Include realistic costs: spread + slippage on every entry AND exit (a tick or two each side minimum).
- Count gaps against you honestly (stopped at the OPEN price through a gap, not your stop price — Level 3).
- Log the trades you'd have skipped for the regime filter, too — proving the filter earns its place.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Backtesting method",
          q: "Why must the backtest include a bear-market year even if you only trade long setups?",
          opts: [
            { text: "It doesn't — long strategies only need bull data", why: "Then the first real bear market will run the test FOR you, with money. You need to know: does the regime filter actually turn the system off? How bad are the whipsaws at regime edges?" },
            { text: "To verify the regime filter genuinely protects you, and to measure how the strategy behaves at regime transitions — where most real-world damage happens", why: "" },
            { text: "Bear markets are more common", why: "They're less common — but they're where untested long systems die." },
            { text: "To practice shorting", why: "The strategy doesn't short; the point is proving it correctly does NOTHING." }
          ],
          correct: 1,
          why: "A bull-only backtest tests the engine but never the brakes. 2022-style data answers the question that matters most: what happens to my equity when the environment turns hostile — and does my OFF switch really work?",
        },
        {
          t: 'mc', topic: "Backtesting method",
          q: "Your 60-trade backtest shows: 42% win rate, avg win +2.3R, avg loss −1R, longest streak 7 losses. Expectancy per trade?",
          opts: [
            { text: "Negative — 42% is a losing win rate", why: "Level 10 again: win rate means nothing alone. Run the EV equation." },
            { text: "≈ +0.39R per trade — a solid, real edge (0.42×2.3 − 0.58×1)", why: "" },
            { text: "+2.3R per trade", why: "That's the average WIN, not the expectancy across all trades." },
            { text: "Can't compute without dollar amounts", why: "R-units are exactly what make it computable account-free — that's why we log in R." }
          ],
          correct: 1,
          why: "0.42 × 2.3R − 0.58 × 1R = 0.966 − 0.58 = +0.386R per trade. Forty trades a year ≈ +15R annually — at 1% risk that's ~15% before compounding. And the 7-loss streak (−7R) is the psychological entry fee. Both numbers matter equally.",
          retry: { q: "A system: 55% wins, avg win +1R, avg loss −1R. Expectancy?", opts: ["+0.10R", "+0.55R", "0R", "−0.10R"], correct: 0, why: "0.55×1 − 0.45×1 = +0.10R. Thin but positive — costs and slippage could eat it, which is why they go IN the test." }
        },
        {
          t: 'fill', topic: "Backtesting method",
          q: "Gross wins divided by gross losses is called the profit ____ (>1.5 is decent, >2 strong).",
          a: ["factor"],
          why: "Profit factor is a quick robustness gauge alongside expectancy — how many dollars won per dollar lost."
        }
      ]
    },
    {
      id: "17-2", title: "Curve fitting: the siren song", topics: ["Curve fitting & forward testing"],
      blocks: [
        { t: 'md', md: `### The most seductive mistake in quantitative trading
Your backtest shows +0.2R expectancy. You notice Tuesday entries did badly, so you exclude Tuesdays: +0.31R! Filter out RSI>68: +0.44R! Five tweaks later: +0.9R and a beautiful equity curve.

You have almost certainly just destroyed the strategy. Each tweak fit the RULES to the NOISE of your specific sample. History contains real patterns AND random static; enough parameters will fit the static perfectly — and static never repeats. This is **curve fitting (over-optimization)**, and it's why gorgeous backtests routinely faceplant live.

### Defenses (each one is standard practice at real quant firms)
- **Every rule needs a REASON that existed before the data** (Level 16's mechanism test). 'Tuesdays were bad' is not a mechanism. 'Skip entries 10 days pre-earnings because binary gaps invalidate technical stops' — mechanism.
- **Out-of-sample testing**: build rules on one data chunk (say 2018-2021), then test UNTOUCHED data (2022-2024). Degrades a little = normal. Collapses = you fit noise.
- **Parameter sensitivity**: if a 20-period MA works but 18 and 23 don't, you didn't find an edge — you found a coincidence. Real edges are plateaus, not pinnacles.
- **Count your parameters**: every threshold is a knob. More than ~5 knobs on 50 trades = you're sculpting noise. Fewer rules, more trades.

### Forward testing: the final gate
After backtest survival: **paper trade the strategy live for 20+ trades** (Level 1's paper account, at last with a real job to do). Forward testing catches what history can't: fills you wouldn't get, spreads at the open, YOUR hesitation at the trigger, alerts missed at work. Only after the forward test roughly matches the backtest does real money enter — at HALF size for the first 20 live trades. Ramp trust slowly; the market will still be there.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Curve fitting & forward testing",
          q: "After six data-mined tweaks, a backtest's expectancy 'improved' from +0.2R to +0.9R. The most likely truth is…",
          opts: [
            { text: "The strategy genuinely got 4.5× better", why: "Six no-mechanism tweaks fitting one historical sample is the textbook recipe for fitting noise. The 'improvement' lives only in the past." },
            { text: "The rules now memorize this sample's random static; live performance will likely revert toward — or below — the original +0.2R", why: "" },
            { text: "More tweaks would make it even better", why: "Each additional knob fits more noise — the backtest rises as the future falls." },
            { text: "Backtesting is useless", why: "Backtesting is essential — DISCIPLINED backtesting. The tool isn't broken; the six tweaks broke the experiment." }
          ],
          correct: 1,
          why: "The tell: improvements came from the DATA, not from mechanisms. History = signal + noise; unlimited knobs fit both; only signal repeats. Prefer the ugly-but-explainable +0.2R over the beautiful memorized +0.9R.",
        },
        {
          t: 'mc', topic: "Curve fitting & forward testing",
          q: "Your strategy works with a 20-day MA but fails with 18 or 23. What does this parameter fragility tell you?",
          opts: [
            { text: "20 is the magic number — protect it", why: "Markets don't know your parameter. A real phenomenon (trends exist; pullbacks to rough averages get bought) is insensitive to 18-vs-20-vs-23." },
            { text: "There's likely no edge — just a coincidence at one setting. Real edges are plateaus (broad ranges of settings work); coincidences are pinnacles", why: "" },
            { text: "Test 19 and 21 next", why: "Refining the pinnacle IS the curve-fitting act. The insight is the fragility itself." },
            { text: "Use all three MAs at once", why: "Averaging noise still yields noise — with more knobs." }
          ],
          correct: 1,
          why: "Robustness check: wiggle every parameter ±20%. Performance should degrade gracefully, not cliff-dive. Anything that only works at exactly one setting was discovered, not built.",
        },
        {
          t: 'mc', topic: "Curve fitting & forward testing",
          q: "What does forward testing (live paper trading) catch that backtesting structurally cannot?",
          opts: [
            { text: "Nothing — they're redundant", why: "Backtests replay clean history; forward tests run YOU, live: fills, spreads, hesitation, missed alerts, real-time ambiguity." },
            { text: "Execution reality and pilot error: actual fills/slippage, setups that looked cleaner in hindsight, and your own hesitation at the trigger", why: "" },
            { text: "Better win rates", why: "Forward tests usually run slightly WORSE — that degradation is the honest data you came for." },
            { text: "Which stocks to buy forever", why: "It validates a process, not a shopping list." }
          ],
          correct: 1,
          why: "The backtest tests the strategy; the forward test tests the SYSTEM — strategy + platform + your fingers + your nerve. Most gaps between backtest and live P/L are pilot error, which only the forward test reveals while it's still free.",
        }
      ]
    }
  ],
  summary: `- Backtest 50+ trades, across regimes (including a bear year), in R-units, with costs, gaps, and the regime filter all honestly counted.
- Extract expectancy, profit factor, max drawdown, longest streak — the last two are the psychological entry fee you must pre-accept.
- Curve fitting = fitting rules to noise: every rule needs a pre-data mechanism; test out-of-sample; demand parameter plateaus, not pinnacles.
- Then forward test 20+ paper trades to catch execution reality and pilot error, and go live at half size. Trust is ramped, never assumed.`,
  cheatsheet: `- Expectancy = win% × avgWin(R) − loss% × avgLoss(R)
- Pipeline: written strategy → 50+ trade backtest (multi-regime) → 20+ trade forward test → half-size live → full size
- Curve-fit smell tests: no mechanism? out-of-sample collapse? parameter pinnacle? >5 knobs?
- Log skipped-by-filter trades too — the OFF switch needs evidence.`,
  mistakes: [
    "Testing only in the recent bull market",
    "Ignoring spread, slippage and gap-through-stop costs",
    "Excluding 'bad Tuesdays' and other mechanism-free tweaks",
    "Skipping the forward test and discovering pilot error with real money",
    "Going live at full size on backtest confidence alone"
  ],
  flashcards: [
    { f: "Backtesting", b: "Replaying history against written rules to measure the edge and its pain profile" },
    { f: "Bar replay", b: "Revealing one candle at a time — hindsight control for manual backtests" },
    { f: "Expectancy", b: "Average R per trade: win%×avgWin − loss%×avgLoss" },
    { f: "Profit factor", b: "Gross wins ÷ gross losses; >1.5 decent, >2 strong" },
    { f: "Curve fitting", b: "Tuning rules to a sample's noise — beautiful backtests that die live" },
    { f: "Out-of-sample test", b: "Validating rules on data they were never built on" },
    { f: "Parameter plateau", b: "Real edges tolerate setting wiggles; coincidences need one exact value" },
    { f: "Forward testing", b: "Live paper trading the finished strategy — tests you, not just the rules" }
  ],
  challenge: `**Assignment:** Run 20 bar-replay trades of your Level-16 strategy (TradingView replay, or scroll a chart with the future covered by a sheet of paper — genuinely works). Log each in R with screenshots. Compute expectancy and your longest streak. Then answer in writing: which rule did you WANT to bend mid-test, and what does that tell you about your live-trading risk?`
});

/* ================= LEVEL 18 ================= */
COURSE.levels.push({
  id: 18, title: "Creating Your Trading Plan", icon: "📜",
  lessons: [
    {
      id: "18-1", title: "The complete trading plan", topics: ["Trading plan"],
      blocks: [
        { t: 'md', md: `### Strategy ≠ plan
Level 16's strategy document says how to trade a SETUP. The **trading plan** governs the whole operation — the business charter of You, Inc. It answers everything money-related BEFORE emotions get a vote. Write every section; a plan in your head is a mood.

### The complete template
**1. Purpose & honest goals.** Why you trade; realistic targets in R/quarter and skills/quarter, not '$500/day' fantasies. First-year honest goal: *survive, follow the process, finish with clean data about yourself.*
**2. Capital & untouchables.** Trading capital (money whose total loss changes nothing about your life) · emergency fund and long-term investments explicitly OFF the table · max % ever moved into trading from elsewhere.
**3. The strategies.** Your Level-16/17 documents attached; which regimes each runs in; the 'no strategy applies → flat' default made explicit.
**4. Risk constitution (Level 10, now law).** Per-trade 1% · correlated bucket ~3% · total open ~5% · daily −2-3% halt · drawdown protocol (−5% half size, −10% pause+review) · leverage and shorting rules · earnings/binary-event rules.
**5. Routines.** The weekly review (below), pre-session prep, journaling requirements per trade, and WHEN you trade vs when you must not (tired, angry, sick, life chaos — Level 11).
**6. Tilt protocol.** Your Level-11 triggers and mechanical responses, attached.
**7. Review & amendment rules.** The plan changes only OUTSIDE market hours, in writing, with a dated reason — never mid-trade, never mid-drawdown (that's precisely when tilted-you will try to rewrite the risk section).

### The weekly review (30-45 min, the highest-ROI block of your week)
- Every trade vs its strategy doc: A-F grade on PROCESS (Level 11's outcome-blind grading).
- Rule violations — any? Which emotion drove each?
- Metrics rolling: expectancy, win rate, avg R, drawdown vs backtest expectations.
- One pattern to fix next week (ONE — not five).
- Skipped-setup log review: is patience or fear doing the skipping?` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Trading plan",
          q: "Why does the plan forbid amending itself during market hours or drawdowns?",
          opts: [
            { text: "Markets punish paperwork", why: "It's about WHO is editing: mid-trade and mid-drawdown, the editor is tilted-you, and every edit will mysteriously loosen the risk rules." },
            { text: "Because the moments you most want to change the rules are exactly the moments your judgment is most compromised — plans are written by calm-you to govern tilted-you", why: "" },
            { text: "Plans should never change at all", why: "Plans should evolve — deliberately, dated, in writing, on weekends. Frozen plans die too; the rule governs WHEN and HOW, not WHETHER." },
            { text: "Brokers must approve plan changes", why: "Nobody sees your plan but you — which is why its authority must be self-enforced structurally." }
          ],
          correct: 1,
          why: "The entire course's psychological architecture in one rule: pre-commitment beats in-the-moment willpower (Levels 10, 11, 12, 16...). The plan is a constitution precisely so that it can't be rewritten by whoever happens to be angriest.",
        },
        {
          t: 'mc', topic: "Trading plan",
          q: "Which first-year goal belongs in an honest trading plan?",
          opts: [
            { text: "'$500/day by June'", why: "A daily P/L target forces trades on days with no setups — manufacturing negative-EV activity to feed a quota. Income targets are for jobs; traders get distributions." },
            { text: "'Survive, execute the process at A-grade, finish the year with 100+ journaled trades of clean data about my system and myself'", why: "" },
            { text: "'Double the account'", why: "Returns are the OUTPUT of process + time + variance. Targeting the output directly, early, buys oversizing and blowups." },
            { text: "'Quit my job by Q3'", why: "Income pressure is edge poison: it forces trades, magnifies tilt, and turns drawdowns existential. Trade beside the paycheck until the data says otherwise — years, not quarters." }
          ],
          correct: 1,
          why: "Year one's real product is DATA and HABITS: does your edge survive contact with you? Traders who chase money targets in year one usually fund the ones who chased process. The money arrives as a byproduct or not at all.",
        },
        {
          t: 'match', topic: "Trading plan",
          q: "Match the plan section to what it protects against:",
          pairs: [
            ["Capital rules", "Trading with money you can't afford to lose"],
            ["Risk constitution", "One bad day/week ending the account"],
            ["Tilt protocol", "Emotional cascades after losses"],
            ["Amendment rules", "Tilted-you rewriting the laws mid-crisis"]
          ],
          why: "Every section is a named failure mode with a pre-built wall in front of it."
        }
      ]
    }
  ],
  summary: `- The trading plan is You, Inc.'s constitution: purpose, capital walls, strategies, the risk constitution, routines, tilt protocol, and amendment rules.
- Its power source is pre-commitment: written by calm-you, binding on tilted-you, amendable only offline with dated reasons.
- Year-one goals are process goals: survive, execute at A-grade, collect clean data. Money targets in year one manufacture bad trades.
- The weekly review — process grades, violation audit, rolling metrics, ONE fix — is the engine of improvement.`,
  cheatsheet: `- Plan sections: purpose · capital · strategies · risk law · routines · tilt protocol · amendment rules
- Risk law recap: 1% trade · 3% theme · 5% open · −2-3% day halt · −5%/−10% drawdown protocol
- Amendments: offline only, written, dated, reasoned.
- Weekly review: grade process A-F, audit violations, track expectancy, fix ONE thing.`,
  mistakes: [
    "Trading real money with the plan still 'in your head'",
    "Setting daily dollar targets that force negative-EV activity",
    "Rewriting risk rules mid-drawdown",
    "Reviewing trades by P/L instead of process grade",
    "Trying to fix five leaks at once and fixing none"
  ],
  flashcards: [
    { f: "Trading plan", b: "The written constitution governing capital, risk, routines and conduct — beyond any one strategy" },
    { f: "Risk constitution", b: "The plan's hard limits: 1%/3%/5%, daily halt, drawdown protocol" },
    { f: "Amendment rule", b: "Plans change only offline, in writing, dated — never mid-trade or mid-drawdown" },
    { f: "Weekly review", b: "Process grades, violation audit, rolling metrics, one fix per week" },
    { f: "Process goal", b: "A goal about execution quality and data, not money — year one's real product" }
  ],
  challenge: `**Assignment:** Write the full plan. Use every artifact this course had you build: the drawdown protocol (L10), tilt protocol (L11), strategy doc (L16), backtest stats (L17). One document, every section, signed and dated. Then schedule the weekly review as an actual recurring calendar event. This document + the next level's habits = your graduation.`
});

/* ================= LEVEL 19 ================= */
COURSE.levels.push({
  id: 19, title: "Common Mistakes", icon: "🚫",
  lessons: [
    {
      id: "19-1", title: "The catastrophic five (case studies)", topics: ["Catastrophic mistakes"],
      blocks: [
        { t: 'md', md: `### Mistakes come in two sizes: leaks and bombs. These are the bombs.
**1. Averaging down into a falling position.** 'It was a buy at $50, so it's a steal at $40.' Nick Leeson doubled losing futures bets until he vaporized Barings Bank (1995, $1.4B, a 233-year-old institution). The retail version happens daily, differing only in zeros. The tell: adding to losers to 'fix' the entry price instead of admitting the idea failed. Rule: adding to losers requires it to be IN the written plan pre-trade (scaling into a zone, total risk still 1%) — otherwise it's Leeson-lite.

**2. Removing the stop ('it always comes back').** Works repeatedly — until the one time it doesn't, which pays for all the times it did, plus your account. Every veteran knows someone whose 'it always bounces' stock was Enron, Lehman, or a -80% biotech. The habit is lethal BECAUSE it usually works: each survival deepens the addiction (Level 11's outcome bias, weaponized).

**3. Oversizing the 'sure thing.'** LTCM's Nobel-laureate models were 'right' — the fund still died (1998, $4.6B) because size + leverage couldn't survive being early. Bill Hwang's Archegos repeated it in 2021 ($20B in days). If geniuses with supercomputers can't survive oversizing, your 'can't-lose' earnings play can't either. Conviction is an argument for taking the trade — never for breaking the size law.

**4. Revenge doubling after losses.** Level 11's horseman, fully grown: the −3% morning that becomes the −40% afternoon. Every prop firm's risk desk exists mostly to stop this one behavior. Yours is your daily halt — IF you obey it.

**5. Trading without an edge, busily.** Death by a thousand spreads: no written strategy, no stats, just activity — donating the spread + slippage on every spin like a slot-machine patron who calls it a profession. The fix is everything from Levels 16-18; the tell is being unable to state your expectancy.` },
        { t: 'story', md: `Notice what's NOT on this list: bad chart reading, wrong indicator settings, missing a breakout. Analysis errors cost you trades; the five bombs cost you the account. You can be a mediocre analyst with iron risk habits and survive for decades. The reverse lasts one bad month. This asymmetry is the course's deepest lesson, and the reason Level 10 outranks every pattern you've learned.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Catastrophic mistakes",
          q: "What do Nick Leeson (Barings), LTCM, and Archegos have in common with a retail trader averaging down on margin?",
          opts: [
            { text: "Bad luck", why: "Three different decades, instruments and intellects — identical mechanism. That's structure, not luck." },
            { text: "The same mechanism at different scales: adding size to a losing conviction until the position, not the analysis, becomes fatal", why: "" },
            { text: "Insufficient intelligence", why: "LTCM had Nobel laureates. Intelligence raises conviction, which raises size, which — unsized — raises the blast radius." },
            { text: "Nothing — professionals are different", why: "The lesson IS the sameness: sizing law violations kill portfolios of every size, credential and era." }
          ],
          correct: 1,
          why: "In every case the analysis eventually even proved partly RIGHT — after the size had already killed them. Markets don't pay for being right eventually; they pay for staying solvent while becoming right. Size discipline is what buys that time.",
        },
        {
          t: 'mc', topic: "Catastrophic mistakes",
          q: "Why is 'removing the stop and holding' MORE dangerous for the fact that it usually works?",
          opts: [
            { text: "It isn't dangerous if it usually works", why: "A strategy that wins 95% of the time and loses everything the other 5% is Level 10's negative-EV System B in its purest form." },
            { text: "Each survival reinforces the habit (outcome bias) while the eventual tail event — the Enron, the -80% gap — is sized to erase all prior wins plus the account", why: "" },
            { text: "Stops are legally required", why: "No law — just the asymmetry: capped small losses vs uncapped rare disasters." },
            { text: "Because brokers profit from stops", why: "Irrelevant conspiracy; the danger is the reinforcement loop + tail risk." }
          ],
          correct: 1,
          why: "The market pays you small rewards for building the exact habit that will destroy you — the cruelest training loop in trading. Recognizing 'this behavior is being rewarded BECAUSE it's rare-catastrophic' is graduate-level risk literacy. You now have it.",
        },
        {
          t: 'mc', topic: "Catastrophic mistakes",
          q: "Which trader survives a decade: (A) brilliant analyst, no risk rules, or (B) average analyst, iron risk discipline?",
          opts: [
            { text: "A — analysis is the game", why: "A's first sustained losing streak (statistically guaranteed) meets no sizing law, no halt, no protocol. Brilliance sets the fuse length, not whether there's a bomb." },
            { text: "B — because survival is multiplicative: one uncapped loss zeroes any number of brilliant calls, while capped losses let a modest edge compound indefinitely", why: "" },
            { text: "Both equally", why: "The asymmetry is the whole point: risk failures are terminal; analysis failures are tuition." },
            { text: "Neither — trading is unsurvivable", why: "B's profile — modest edge, strict risk — describes essentially every trader who HAS lasted decades." }
          ],
          correct: 1,
          why: "Returns compound multiplicatively: a single ×0 anywhere in the chain zeroes the product. B structurally cannot print a ×0; A eventually must. This is why every level of this course routed back to risk.",
        }
      ]
    },
    {
      id: "19-2", title: "The slow leaks (and the fixes)", topics: ["Common leaks"],
      blocks: [
        { t: 'md', md: `### The non-fatal mistakes that quietly eat accounts
- **Overtrading.** More trades ≠ more edge; each marginal trade is lower quality + full costs. *Fix:* trade caps (L12), setup checklists (L11) — boredom is a cost of doing business, not a signal.
- **Cutting winners early, letting losers breathe.** Loss aversion's signature (L11); inverts your EV even with good entries. *Fix:* mechanical partials + trail rules (L10); grade exits in the journal separately from entries.
- **Style drift.** A swing trade becomes a 'long-term hold' (L1); a scalp becomes a swing because it went against you. *Fix:* the trade's timeframe is written at entry; crossing it = exit.
- **Chart clutter & signal shopping.** Twelve indicators = permission to see whatever you want (L6's echoes + L11's confirmation bias). *Fix:* the ≤4-tool stack; every tool must answer a DIFFERENT question.
- **Social-feed trading.** Entering others' trades without their thesis, size or exit = all of the risk, none of the plan. By the time it's on your feed, you're the exit liquidity (L4's distribution phase). *Fix:* ideas may come from anywhere; ENTRIES come only from your own written setup criteria.
- **Neglecting the journal.** Untracked trading = the same year of mistakes repeated five times and called experience. *Fix:* no journal entry, no next trade — as binding as the stop.
- **Grinding through life chaos.** Trading tired, sick, angry, or mid-crisis converts a statistical edge into a donation. *Fix:* the plan's 'do not trade when' list (L18), honored like the daily halt.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Common leaks",
          q: "A trader wins 58% with solid entries but somehow loses money: average winner +0.6R, average loser −1.4R. The leak?",
          opts: [
            { text: "Bad entries", why: "58% wins says entries are fine. The wound is in the EXITS: winners strangled at +0.6R, losers nursed to −1.4R." },
            { text: "Loss-aversion exits: cutting winners early and letting losers breathe — EV = 0.58×0.6 − 0.42×1.4 = −0.24R per trade despite the good win rate", why: "" },
            { text: "Not enough trades", why: "More volume on a −0.24R expectancy just loses faster." },
            { text: "Wrong indicators", why: "No indicator fixes an exit-discipline problem — the asymmetry is behavioral (Level 11), repaired mechanically (Level 10's partial/trail rules)." }
          ],
          correct: 1,
          why: "The most common profitable-looking-but-losing profile in retail trading. The fix is never analytical — it's mechanical exit rules that overrule the flinch. Run the EV math on YOUR journal monthly; this leak hides from everything except arithmetic.",
        },
        {
          t: 'mc', topic: "Common leaks",
          q: "Why is a ticker trending on social media usually a POOR entry signal by the time you see it?",
          opts: [
            { text: "Social media is always wrong", why: "Often early feeds are right — the ISSUE is where in the move mass visibility places you." },
            { text: "Mass attention marks the late, euphoric phase: the visible crowd's buying is what early money sells INTO (Dow's distribution, Level 4) — and you inherit a position with no thesis, no level, no stop", why: "" },
            { text: "It's illegal to trade discussed stocks", why: "Perfectly legal — just structurally late." },
            { text: "Feeds are too slow technically", why: "Speed isn't the problem; SEQUENCE is: quiet accumulation → markup → YOUR FEED → distribution." }
          ],
          correct: 1,
          why: "Attention follows price; you want to follow what attention will follow. Feed-sourced IDEAS are fine — feed-triggered ENTRIES mean someone else chose your entry (late), and nobody chose your stop. Your setup criteria remain the only door into a trade.",
        }
      ]
    }
  ],
  summary: `- Bombs (account-enders): averaging down unplanned, stop removal, oversizing conviction, revenge doubling, edgeless activity. Every famous blowup — Barings, LTCM, Archegos — is one of these at scale.
- The cruelest trap: the deadly habits usually WORK, training you via outcome bias until the tail event collects everything.
- Leaks (slow bleeds): overtrading, loss-averse exits, style drift, clutter, feed-following, journal neglect, life-chaos trading — each with a mechanical fix already in your plan.
- Survival is multiplicative: one ×0 erases everything. Average analysis + iron risk beats brilliance + none, every decade.`,
  cheatsheet: `- Before adding to ANY loser: was scaling written in the plan pre-trade? No → it's averaging down → stop.
- Monthly journal math: avg winner R vs avg loser R — the loss-aversion leak hides from everything but arithmetic.
- Trade timeframe is written at entry; crossing it = exit, not 'flexibility.'
- Ideas from anywhere; entries only from YOUR criteria.`,
  mistakes: [
    "Treating this level as stories about other people",
    "Believing intelligence exempts you from sizing law (LTCM's exact belief)",
    "Letting 'it worked last time' validate stop removal",
    "Repeating one untracked year five times and calling it experience"
  ],
  flashcards: [
    { f: "Averaging down", b: "Adding to losers to fix the entry price — Leeson's path, unplanned = forbidden" },
    { f: "The stop-removal trap", b: "Usually works, reinforcing the habit until one tail event takes everything" },
    { f: "Oversizing conviction", b: "LTCM/Archegos error: being 'right' doesn't survive being early at size" },
    { f: "Style drift", b: "A trade morphing timeframes to avoid admitting failure" },
    { f: "Exit-leak arithmetic", b: "Avg winner R < avg loser R sinks even 58% win rates" },
    { f: "Feed trading", b: "Mass attention = late phase; you become exit liquidity" },
    { f: "Multiplicative survival", b: "Returns compound by multiplication — one ×0 zeroes the product" }
  ],
  challenge: `**Assignment:** Audit yourself against all twelve mistakes in this level (five bombs, seven leaks) using your simulator history in this app and any real/paper trades. For each: 'never done it / done it / actively doing it.' For every 'actively doing it,' write the mechanical rule from your plan that addresses it — or add one. This audit repeats quarterly, forever. That's not a punishment; it's what the survivors do.`
});

/* ================= LEVEL 20 ================= */
COURSE.levels.push({
  id: 20, title: "Becoming a Consistent Trader", icon: "🏆",
  lessons: [
    {
      id: "20-1", title: "The consistency system", topics: ["Consistency"],
      blocks: [
        { t: 'md', md: `### Consistency is a system property, not a personality trait
By now you know: edge (L16) × risk law (L10) × psychology engineering (L11) × review loops (L18). Consistency is what emerges when the system runs long enough for the math to speak. What remains is the operating rhythm:

**Daily**: prep → execute the plan → journal. Nothing else. A perfect trading day is 100% plan-adherence — including the days that lose money and the days with zero trades.
**Weekly**: the L18 review. One fix per week compounds into a different trader by year's end.
**Monthly**: metrics deep-dive — expectancy, profit factor, drawdown vs backtest; the L19 leak arithmetic; equity curve vs plan expectations.
**Quarterly**: the full L19 mistake audit; strategy regime check (is the environment my system needs still present?); plan amendments (offline, dated).

### Scaling up (the part everyone rushes)
Increase size only when: 3+ months of plan-adherent trading · expectancy positive over 50+ live trades · current size feels emotionally routine. Then increase risk-per-trade or capital by ~25-50%, never doubling. If quality degrades — the new size is talking — step back down without shame. Size should always lag competence by one step.

### Realistic expectations (the graduation lecture)
- Good retail trading might compound 15-30%/year with real drawdowns — life-changing over a decade via compounding, not by next quarter.
- Months will be negative. Quarters can be negative. The system's job is to make years positive and ruin impossible.
- Your income will be lumpy forever. That's the deal. The market pays for edge + patience + survival, on ITS schedule.
- Keep learning: markets evolve, regimes shift, edges decay. The review loops are how you evolve with them. Books worth your next year: *Market Wizards* (Schwager), *Trading in the Zone* (Douglas), *Reminiscences of a Stock Operator* (Lefèvre). Everything else you need, your own journal will teach you.` },
        { t: 'story', md: `You finished a 20-level course, which puts your knowledge ahead of the vast majority of people who ever fund a brokerage account. Knowledge was the entry fee, not the edge. The edge is that you will place the stop, size at 1%, journal the trade, review the week, and do it again — on the days it's boring, on the days it hurts, and on the days it works. The market transfers money from the impulsive to the systematic. You now know exactly how to be on the receiving side. Go slowly. Stay small. Stay in the game.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Consistency",
          q: "What defines a 'perfect trading day'?",
          opts: [
            { text: "A big green P/L", why: "A rule-breaking green day is a BAD day that paid (L11's outcome bias) — it trains the habits that eventually collect everything back." },
            { text: "100% plan adherence — even if the day lost money or placed zero trades", why: "" },
            { text: "Catching the day's biggest mover", why: "Not your setup = not your trade = irrelevant, however far it ran." },
            { text: "Maximum trades taken", why: "Activity is a cost center; adherence is the product." }
          ],
          correct: 1,
          why: "You control adherence; the market controls daily P/L. Grade yourself on what you control, and the P/L distribution takes care of itself over hundreds of trades — that's the entire consistency contract.",
        },
        {
          t: 'mc', topic: "Consistency",
          q: "After a great 2 months, you double your risk per trade — and immediately start hesitating on entries and moving stops. What's happening and what's the response?",
          opts: [
            { text: "Coincidence — push through", why: "It's the most predictable phenomenon in scaling: new size exceeded emotional capacity, and the pressure is corrupting execution." },
            { text: "The new size exceeded your emotional routine; execution quality is the canary. Step back down — size must lag competence, and doubling violated the 25-50% ramp", why: "" },
            { text: "You need more conviction", why: "'More conviction' at excessive size is the L19 oversizing bomb being armed." },
            { text: "Quit — you can't handle size", why: "Everyone has a current size ceiling; it RISES with routine exposure. Step down, stabilize, ramp properly." }
          ],
          correct: 1,
          why: "Size and skill are separate curves: skill rises with practice, size-tolerance rises with gradual exposure. Jump size and the tolerance gap presents as hesitation, moved stops, panic exits. Execution degradation IS the signal — heed the canary, step down.",
        },
        {
          t: 'mc', topic: "Consistency",
          q: "Which expectation belongs to a trader positioned to actually last?",
          opts: [
            { text: "Consistent weekly income by year one", why: "Trading pays in lumpy distributions on the market's schedule. Weekly-income pressure manufactures forced, negative-EV trades (L18)." },
            { text: "Negative months are normal; the system's job is positive years and impossible ruin; wealth arrives through decade-scale compounding of a modest edge", why: "" },
            { text: "Doubling the account yearly", why: "Consistent 100% annual returns describe roughly nobody across market history at scale. Chasing them guarantees the oversizing bomb." },
            { text: "No more losing streaks after enough skill", why: "Streaks are arithmetic certainty at ANY skill level (L10) — skill changes the response, never the occurrence." }
          ],
          correct: 1,
          why: "15-30%/year with drawdowns, compounded for a decade, is a fortune — and is what 'great' honestly looks like. Every blowup in Level 19 began as a refusal to accept this arithmetic. Accept it, and you're dangerous in the good way.",
        }
      ]
    }
  ],
  summary: `- Consistency = the whole system (edge × risk law × psychology × review loops) run on rhythm: daily prep-execute-journal, weekly review, monthly metrics, quarterly audit.
- A perfect day is 100% adherence — P/L is the market's business. Scale by 25-50% only after months of routine execution; execution degradation is the step-back signal.
- Expect lumpy income, negative months, eternal streaks — and decade-scale compounding as the actual prize.
- Knowledge was the entry fee. The edge is doing the boring right things, repeatedly, forever. Stay small, stay systematic, stay in the game.`,
  cheatsheet: `- Rhythm: daily journal · weekly review+1 fix · monthly metrics · quarterly audit
- Scale gate: 3 months adherent + 50 live trades +EV + current size feels boring → +25-50%
- Execution degrading after scaling = step down, no shame.
- The only daily grade: % plan adherence.`,
  mistakes: [
    "Grading days by P/L instead of adherence",
    "Doubling size after a hot streak",
    "Expecting salary-like income from a distribution-paying game",
    "Stopping the review loops once 'consistent' — edges decay, loops catch it"
  ],
  flashcards: [
    { f: "Consistency", b: "An emergent property of edge × risk × psychology × review, run long enough" },
    { f: "Perfect trading day", b: "100% plan adherence, regardless of P/L or trade count" },
    { f: "Scaling gate", b: "3 adherent months + 50 live +EV trades + emotional routine → +25-50%, never doubling" },
    { f: "Execution canary", b: "Hesitation/moved stops after sizing up = size exceeded tolerance, step down" },
    { f: "Realistic returns", b: "15-30%/yr with drawdowns; wealth via decade compounding, not quarters" }
  ],
  challenge: `**Final assignment:** Assemble your complete trader's binder: trading plan (L18) + strategy doc (L16) + backtest results (L17) + tilt protocol (L11) + drawdown protocol (L10) + the quarterly audit schedule (L19). Then trade PAPER ONLY for 60 more days under the full system, run every review on schedule, and let the data — not the feeling — tell you when real money starts. Congratulations on finishing the course. Now begin.`
});
