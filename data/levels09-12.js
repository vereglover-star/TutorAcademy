/* Levels 9-12: Volume Analysis, Risk Management, Psychology, Day Trading */
window.COURSE = window.COURSE || { levels: [] };

/* ================= LEVEL 9 ================= */
COURSE.levels.push({
  id: 9, title: "Volume Analysis", icon: "📶",
  lessons: [
    {
      id: "9-1", title: "Volume Profile & the auction", topics: ["Volume profile"],
      blocks: [
        { t: 'md', md: `### From volume-over-time to volume-at-price
Regular volume bars show WHEN trading happened. **Volume Profile** rotates the question: at which PRICES did the most volume trade? It draws a sideways histogram along the price axis.

Key structures:
- **High Volume Node (HVN)** — a price shelf where huge volume traded. The market spent time and money agreeing there = "fair value." Price is attracted to and slowed by HVNs — they act like gravity and congestion.
- **Low Volume Node (LVN)** — prices where almost nothing traded. The market rejected these prices quickly. Price tends to slice THROUGH LVNs fast — no orders live there to slow it.
- **Point of Control (POC)** — the single highest-volume price of the range. The fairest price of all; a powerful magnet and reference.

### Why this matters for your levels (Level 8 upgrade)
Support/resistance zones that align with HVNs are backed by demonstrated, massive order flow — the strongest confluence there is. And when price escapes a value area and enters an LVN "air pocket," expect fast travel to the next HVN. This explains those eerie moves where price falls 5% "with no support in sight" — it was crossing a volume desert.` },
        { t: 'ascii', text: `  PRICE      VOLUME-AT-PRICE (sideways histogram)
   110  ▏▎          ← LVN: air pocket, price moves FAST here
   108  ▊▊▊▊
   106  ▊▊▊▊▊▊▊▊▊▊  ← HVN + POC: fair value, magnet, congestion
   104  ▊▊▊▊▊▊▊
   102  ▊▊▊
   100  ▏           ← LVN: rejected price, slippery
    98  ▊▊▊▊▊       ← HVN: next shelf below`, cap: "Volume profile: shelves (HVN) slow price; deserts (LVN) accelerate it." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Volume profile",
          q: "Price breaks below a huge High Volume Node into a region where almost no volume has ever traded (LVN). What's the likely behavior?",
          opts: [
            { text: "Price stalls — low volume means support", why: "Backwards: support comes FROM traded volume (resting interest). No history = no orders = nothing to stop it." },
            { text: "Fast movement through the LVN toward the next HVN below", why: "" },
            { text: "Immediate reversal", why: "Possible but not the base case — LVNs are slip zones, not bounce zones." },
            { text: "Volume history is irrelevant to future movement", why: "Volume-at-price maps where real orders and trapped positions live — among the most structural information charts offer." }
          ],
          correct: 1,
          why: "LVNs are air pockets: no prior acceptance, no dense orders, nothing to slow price. Moves between HVNs are fast; arrivals AT HVNs get sticky. Plan targets at nodes, expect speed in deserts.",
        },
        {
          t: 'mc', topic: "Volume profile",
          q: "The Point of Control (POC) is best described as…",
          opts: [
            { text: "The highest price ever reached", why: "That's just the high. POC is about volume concentration, not extremes." },
            { text: "The price where the most volume traded — the market's 'fairest price' and a magnet", why: "" },
            { text: "A moving average", why: "POC comes from volume-at-price, not from averaging closes." },
            { text: "The price where you take profit", why: "It CAN inform targets, but it's a structural reference, not a rule." }
          ],
          correct: 1,
          why: "POC = maximum agreement. Price ventures away and often returns to heavily traded value. Ranges rotate around POCs; breakout traders want price to LEAVE value decisively, on volume.",
        }
      ]
    },
    {
      id: "9-2", title: "Wyckoff: the accumulation playbook", topics: ["Wyckoff"],
      blocks: [
        { t: 'md', md: `### The hundred-year-old idea that still runs markets
Richard Wyckoff observed that large operators must accumulate (buy) and distribute (sell) huge positions *without moving price against themselves* (Level 2's constraint). This forces recognizable campaign patterns:

**Accumulation schematic (bottom-building):**
1. **Selling climax (SC)** — panic dump on enormous volume (Level 3's capitulation). Big money absorbs the panic.
2. **Trading range** — price chops sideways for weeks/months. Boredom by design: big players quietly fill orders while the public loses interest.
3. **Spring** — a final dip BELOW the range's support that quickly reverses back inside. This shakes out the last weak holders and triggers stops — supplying the operator its final shares. The fakeout IS the point.
4. **Sign of strength (SOS)** — a powerful volume rally through the range top. The markup begins.

Distribution is the mirror image at tops (with the fake breakout above the range called an **upthrust**).

### The generalizable lesson: liquidity raids
Stops cluster at obvious places (below support, above resistance). Large players benefit from price VISITING those pools — every triggered stop is a counterparty for their orders. This is why "obvious" levels so often get pierced by a wick before the real move: not conspiracy, just big-order mechanics. Modern terms like **liquidity grabs, stop hunts, order blocks, fair value gaps** — the "smart money concepts" vocabulary — are largely Wyckoff's mechanics rediscovered with new branding. The practical takeaways:
- Expect obvious levels to get wicked. Place stops beyond the OBVIOUS pools, not at them.
- A failed breakdown (spring) is one of the most bullish events in charting; a failed breakout is one of the most bearish.` },
        { t: 'chart', data: [[60,61,55,55.5,3000],[55.5,56,50,50.5,5000],[50.5,53,49.5,52.5,4200],[52.5,54,51.5,52,1500],[52,53.5,51,53,1200],[53,54,51.5,52.2,1000],[52.2,52.5,48.5,51.8,2600],[51.8,54,51.5,53.7,1800],[53.7,56.5,53.3,56.2,3500],[56.2,58,55.5,57.6,3000]],
          opts: { volume: true, lines: [{ y: 51, label: "range support", color: "#58a6ff" }], annotations: [{ index: 1, text: "selling climax", above: false }, { index: 6, text: "spring (fake break)", above: false }, { index: 8, text: "SOS", above: true }] },
          cap: "Wyckoff accumulation: climax → dull range → spring below support (stop raid) → sign of strength." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Wyckoff",
          q: "Price breaks below a months-long range support, triggers a cascade of stops… then within two days powerfully reclaims the range on strong volume. Wyckoff's name and read for this?",
          opts: [
            { text: "Breakdown — the downtrend has begun", why: "A real breakdown ACCEPTS below the level (closes, builds value there). This one instantly rejected — the opposite signature." },
            { text: "A spring — weak hands shaken out, their stops bought by big players; one of the most bullish single events in charting", why: "" },
            { text: "A dead cat bounce", why: "Dead-cat bounces are feeble rallies in established downtrends — not violent reclaims of a long accumulation range." },
            { text: "Random noise", why: "Fake-break-and-reclaim at a watched level is a signature with a century of documentation behind it." }
          ],
          correct: 1,
          why: "The spring: the 'breakdown' existed to harvest liquidity (stops + panic sellers), supplying the final shares to accumulators. Failed moves are among the most information-rich events: everyone leaning the wrong way becomes fuel for the true direction.",
          retry: { q: "The bearish mirror — a fake breakout ABOVE a distribution range that reverses — is called a(n)…", opts: ["Golden cross", "Upthrust", "Flag", "Gap fill"], correct: 1, why: "Upthrust: breakout buyers get trapped above the range and become the sellers who fuel the markdown." }
        },
        {
          t: 'mc', topic: "Wyckoff",
          q: "Why do stops clustered just below obvious support so often get hit by a wick before price reverses upward?",
          opts: [
            { text: "Brokers hunt your individual stop", why: "Your 100-share stop is invisible and irrelevant. The AGGREGATE pool of thousands of stops is what attracts large-order flow." },
            { text: "Stop clusters are liquidity pools — large buyers benefit from price visiting them, since every triggered sell-stop is a share they can buy", why: "" },
            { text: "Pure bad luck, every time", why: "It's structural, not luck: predictable orders at predictable places create predictable raids." },
            { text: "Support levels don't exist", why: "They exist — AND their obvious stop-pools get raided. Both are true; pros use both facts." }
          ],
          correct: 1,
          why: "A resting sell-stop is a market sell order waiting to happen — exactly what a big buyer needs. Practical defense: stops beyond the obvious pool (plus ATR padding, Level 6), or enter ON the raid's reversal rather than before it.",
        }
      ]
    }
  ],
  summary: `- Volume Profile maps volume-at-price: HVNs (fair-value shelves) slow price; LVNs (air pockets) accelerate it; the POC is the magnet.
- Wyckoff: big money's size forces campaigns — climax, dull range, spring/upthrust (the liquidity raid), then markup/markdown.
- Failed breakdowns are wildly bullish; failed breakouts wildly bearish. Obvious stop-pools get raided — place stops beyond them, and treat raids-that-reverse as signals.`,
  cheatsheet: `- Target at HVNs, expect speed through LVNs.
- Spring = fake breakdown + fast reclaim = bullish signature.
- Upthrust = fake breakout + fast rejection = bearish signature.
- Your stop: beyond the obvious cluster + ATR padding — or enter on the failed raid itself.`,
  mistakes: [
    "Shorting every support break without waiting to see acceptance vs reclaim",
    "Placing stops exactly where every other trader's stops sit",
    "Ignoring the boredom phase — accumulation is designed to be dull",
    "Treating 'smart money concepts' as new magic instead of Wyckoff mechanics"
  ],
  flashcards: [
    { f: "Volume profile", b: "Histogram of volume at each PRICE (not time)" },
    { f: "HVN (high volume node)", b: "Heavy-volume price shelf — fair value, congestion, magnet" },
    { f: "LVN (low volume node)", b: "Volume desert — price slices through fast" },
    { f: "POC (point of control)", b: "The single highest-volume price of a range" },
    { f: "Selling climax", b: "Panic volume spike where big money absorbs capitulation" },
    { f: "Spring", b: "Fake break below range support that reverses — stop raid before markup" },
    { f: "Upthrust", b: "Fake break above range resistance that reverses — trap before markdown" },
    { f: "Liquidity pool", b: "Cluster of resting stops at obvious levels — fuel for large orders" },
    { f: "Accumulation range", b: "Sideways 'boring' zone where institutions quietly build positions" }
  ],
  challenge: `**Assignment:** Find a chart with a long sideways range that eventually broke out upward. Look for: a high-volume flush INTO the range's start, at least one fake breakdown that reclaimed, and volume expanding on the eventual breakout. Label the Wyckoff phases. Then answer: where would the crowd's stops have been, and what happened at exactly those prices?`
});

/* ================= LEVEL 10 ================= */
COURSE.levels.push({
  id: 10, title: "Risk Management", icon: "🛡️",
  lessons: [
    {
      id: "10-1", title: "The math that decides who survives", topics: ["Risk math"],
      blocks: [
        { t: 'md', md: `### This is the most important level in the course. Not close.
Strategy picks your trades; risk management decides whether you're still here in five years.

### The asymmetry of loss (burn this in)
Losses hurt more than gains help — mathematically:` },
        { t: 'table', head: ["You lose…", "You need to gain back…"], rows: [
          ["10%", "11%"], ["20%", "25%"], ["30%", "43%"], ["50%", "100%"], ["70%", "233%"], ["90%", "900%"]
        ]},
        { t: 'md', md: `A 50% drawdown requires a DOUBLE just to break even. Deep holes are nearly inescapable — so the entire game is **never digging one**.

### Expected value: the only score that matters
Every strategy reduces to one number:
**EV = (win rate × average win) − (loss rate × average loss)**

- System A: wins 40% of the time, avg win $300, avg loss $100 → EV = 0.4×300 − 0.6×100 = **+$60/trade**. A money machine that loses 6 trades out of 10.
- System B: wins 90% of the time, avg win $50, avg loss $500 → EV = 0.9×50 − 0.1×500 = **−$5/trade**. A slow bleed that FEELS amazing.

Beginners chase System B (constant little wins, rare huge disasters — this is also exactly what selling naked options or averaging down feels like). Professionals build System A and endure the losing streaks, because EV pays, feelings don't.

### Risk/reward before entry, always
A trade risking $1 to make $2 (1:2 R/R) only needs a **34% win rate** to profit. Risking $2 to make $1 needs 67%+. Before every trade: entry, stop, target → compute R/R → if under ~1:1.5, the trade doesn't exist.` },
        { t: 'story', md: `Casino thinking: a roulette house edge is ~5%, yet casinos NEVER worry about a gambler's hot night. They enforce table limits (position sizing!) so no single bet threatens them, then let the edge grind over thousands of spins. You are the casino; your strategy's EV is the house edge; each trade is one spin. Any bet big enough to threaten you breaks the entire model — no matter how good it looks.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Risk math",
          q: "System X wins 35% of trades: average win $400, average loss $100. System Y wins 85%: average win $40, average loss $350. Which makes money?",
          opts: [
            { text: "Y — an 85% win rate can't lose", why: "EV(Y) = 0.85×40 − 0.15×350 = 34 − 52.5 = −$18.5/trade. High win rate, guaranteed long-term bleed." },
            { text: "X — its EV is +$75/trade despite losing 65% of the time", why: "" },
            { text: "Both", why: "Y's EV is negative: 0.85×40 − 0.15×350 = −$18.5." },
            { text: "Neither", why: "X's EV is strongly positive: 0.35×400 − 0.65×100 = 140 − 65 = +$75." }
          ],
          correct: 1,
          why: "EV(X) = 0.35×400 − 0.65×100 = +$75. EV(Y) = −$18.50. Win rate without payoff size is meaningless. Feel the discomfort of 'the losing-most-of-the-time system is the good one' — internalizing that is a rite of passage.",
          retry: { q: "A system risks $100 to make $300 (1:3) and wins 30% of the time. Its EV per trade is…", opts: ["−$10 (loser)", "+$20 (winner)", "$0 (breakeven)", "Can't compute"], correct: 1, why: "0.3×300 − 0.7×100 = 90 − 70 = +$20. Even at 30% wins, fat payoffs print money." }
        },
        {
          t: 'mc', topic: "Risk math",
          q: "Your account falls 50%. What gain do you now need just to get back to even?",
          opts: [
            { text: "50%", why: "50% up from the halved balance only recovers half the loss. $100→$50→+50%→$75." },
            { text: "100% — a full double", why: "" },
            { text: "25%", why: "Far short: $50 × 1.25 = $62.50." },
            { text: "75%", why: "$50 × 1.75 = $87.50 — still under water." }
          ],
          correct: 1,
          why: "$100 → $50 needs $50 of gains on a $50 base = +100%. Losses compound against you asymmetrically. This single table is why max-drawdown control outranks every entry technique ever invented.",
        },
        {
          t: 'fill', topic: "Risk math",
          q: "Win rate × average win − loss rate × average loss = ____ value (the one number that defines a strategy).",
          a: ["expected"],
          why: "Positive EV + enough trades + sizing that survives the streaks = the entire business of trading."
        }
      ]
    },
    {
      id: "10-2", title: "Position sizing: the 1% rule", topics: ["Position sizing"],
      blocks: [
        { t: 'md', md: `### The rule that keeps you alive
**Risk a fixed small fraction of your account per trade — 1% (2% max, 0.5% while learning).**
"Risk" = what you lose IF YOUR STOP HITS, not the position's total value.

### The formula (memorize; it runs every trade)
**Shares = (Account × Risk%) ÷ (Entry − Stop)**

Example: $10,000 account, 1% rule → $100 max loss. Entry $50, stop $48 → risk/share = $2.
**Shares = 100 ÷ 2 = 50 shares** ($2,500 position).

Notice what just happened: the STOP DISTANCE determined the position size. Wide stop → fewer shares. Tight stop → more shares. Same $100 at risk either way. You never again ask "how many shares should I buy?" — the formula answers.

### Why 1% specifically? Risk of ruin.
Losing streaks are NORMAL, not evidence of failure. A 50%-win system has a 10-loss streak eventually (given enough trades):
- Risking 10%/trade → 10 straight losses ≈ **−65%** → needs +186% → effectively ruined.
- Risking 1%/trade → 10 straight losses ≈ **−9.6%** → annoying Tuesday. Fully recoverable.

The Kelly Criterion (optimal-growth math) typically suggests bets that feel shockingly small — and pros bet HALF Kelly or less, because overbetting an edge doesn't just add variance, it eventually destroys compounding entirely. Practical translation: ~1% is the right neighborhood for a developing trader with an uncertain edge.

### Portfolio-level rules (the full shield)
- **Correlated positions share a bucket**: 5 tech longs = ~one big bet, not five small ones. Cap total correlated risk (~3%).
- **Max open risk** across everything: ~5%.
- **Daily loss limit** (day traders): hit −2 to −3%, stop trading. The worst losses in trading history happened AFTER the daily limit should have ended the day.
- **Scaling**: entering in parts (scale in) and taking partial profits (scale out) smooths psychology; just compute TOTAL risk across all pieces — it must still fit the 1%.` },
        { t: 'warn', md: `Re-read this until it's reflex: **stop distance is where the stop makes SENSE structurally (beyond the level, ATR-padded — Levels 6/8/9); position size is what makes that stop cost 1%.** Beginners invert it — they pick a size, then place the stop where the size can afford it. That stop is a donation to the liquidity pool.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Position sizing",
          q: "$20,000 account, 1% risk rule. Entry $80, structural stop at $76. How many shares?",
          opts: [
            { text: "250 shares", why: "That's $20,000 ÷ $80 = whole account in the position, with $1,000 (5%) at risk — five times your rule." },
            { text: "50 shares", why: "" },
            { text: "100 shares", why: "100 × $4 = $400 at risk = 2%. Double the rule." },
            { text: "25 shares", why: "25 × $4 = $100 = 0.5% — valid if you CHOSE 0.5%, but the stated rule was 1% ($200)." }
          ],
          correct: 1,
          why: "Max loss = $20,000 × 1% = $200. Risk/share = $80 − $76 = $4. Shares = 200 ÷ 4 = 50. Position value $4,000 — but the number that matters is the $200 at risk.",
          retry: { q: "Same account, but a wider stop: entry $80, stop $72 ($8 risk/share). Now how many shares?", opts: ["50", "25", "100", "200"], correct: 1, why: "200 ÷ 8 = 25 shares. Wider stop → smaller size → same $200 risk. The formula self-adjusts." }
        },
        {
          t: 'mc', topic: "Position sizing",
          q: "A trader risking 10% per trade hits a perfectly normal 7-loss streak. Roughly where's the account, and what's the psychological state?",
          opts: [
            { text: "Down ~7%, mildly annoyed", why: "That's the 1%-risk trader's outcome. At 10% compounding: 0.9^7 ≈ 52% remaining." },
            { text: "Down ~48%, needing +92% to recover, and almost certainly now making desperate oversized 'revenge' bets", why: "" },
            { text: "Down 70%", why: "Compounding: 0.9^7 ≈ 0.478 → about −48% (bad enough)." },
            { text: "Fine — streaks like that are impossible", why: "A 50% system has a >99% chance of a 7-loss streak somewhere in 400 trades. Streaks are a certainty to plan for, not a tail risk." }
          ],
          correct: 1,
          why: "The formula 0.9^7 ≈ 52% remaining. And the financial hole is the SMALLER problem — desperation sizing is how a 48% drawdown becomes 90%. The 1% rule isn't about one trade; it's about surviving the guaranteed streaks with your judgment intact.",
        },
        {
          t: 'mc', topic: "Position sizing",
          q: "You hold 4 semiconductor stocks, each 'risked at 1%.' The sector gaps down 8% on export-ban news. What did your risk system miss?",
          opts: [
            { text: "Nothing — 4 separate 1% risks", why: "They weren't separate. One headline moved all four together — that's ONE ~4% bet wearing four costumes." },
            { text: "Correlation — four positions moved by the same force are one big bet; correlated risk must be bucketed and capped", why: "" },
            { text: "The stops were too tight", why: "Gaps blow through any stop (Level 3); the failure was aggregate exposure to one theme, not stop placement." },
            { text: "Semiconductors are uninvestable", why: "Any sector concentration does this — the lesson is bucketing, not avoiding chips." }
          ],
          correct: 1,
          why: "Correlation is the silent killer of 'diversified' accounts (remember 2008: everything fell together). Count risk by THEME: same sector/story = same bucket, capped at ~3% total.",
        }
      ]
    },
    {
      id: "10-3", title: "Stops, targets & trade management", topics: ["Stops & targets"],
      blocks: [
        { t: 'md', md: `### Where stops go (synthesis of Levels 6-9)
A stop belongs where your trade idea is OBJECTIVELY WRONG — not at a pain threshold:
1. Find the structure your trade leans on (the zone, the higher low, the flip level).
2. Place the stop BEYOND it, past the obvious liquidity pool (Level 9), padded by ~0.5-1 ATR (Level 6).
3. THEN size the position so that distance costs ≤1% (Lesson 10-2).
If the structural stop makes the position laughably small — the setup is too wide for your account. Skip it. That's the system working.

### Managing the trade
- **Never widen a stop.** Moving a stop away from price converts a planned 1% loss into an unplanned disaster. This is the cardinal sin of trade management.
- **Breakeven move**: after price travels ~1R in your favor (1R = your initial risk), moving the stop to entry creates a free trade. Do it too early and normal wiggle stops you out — give it 1R, not 0.3R.
- **Partial profits**: selling 1/2 at 1.5-2R and trailing the rest balances the two regrets (sold too early / gave it all back) and steadies your psychology.
- **Trailing stops**: under each new higher low (structure trail) or 2-3 ATR behind price (volatility trail). Trend trades die when structure breaks — let that be the exit.

### Drawdown protocol (write this into your plan NOW)
- At −5% from equity peak: halve position sizes.
- At −10%: trading pause, full journal review (Level 17-18), paper trade until the process checks out.
Losing streaks are when accounts — and judgment — die. A pre-written protocol makes the decision before emotions vote.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Stops & targets",
          q: "Your stop is about to be hit. You're SURE the stock will bounce. Moving the stop lower 'just this once' is…",
          opts: [
            { text: "Flexible, experienced trading", why: "It feels experienced; it's the single most reliable account-destroyer in retail trading. 'Just this once' is never once." },
            { text: "The cardinal sin: converting a planned 1% loss into an unplanned, unbounded one — usually at the exact moment your judgment is most compromised", why: "" },
            { text: "Fine if the company is good", why: "Company quality was already in your analysis at entry. The market is telling you the TRADE is wrong; fundamentals don't un-break structure." },
            { text: "Required by brokers", why: "No broker requires it; your P&L will beg you not to." }
          ],
          correct: 1,
          why: "The stop was placed by calm-you at the point where the idea is objectively wrong. Under-pressure-you has worse information quality, not better. Honor calm-you's decision — every professional framework agrees on this one.",
        },
        {
          t: 'mc', topic: "Stops & targets",
          q: "Entry $100, stop $95 (1R = $5). Price reaches $102 and you rush your stop to breakeven. Price wiggles to $99.80, stops you out, then runs to $115. What went wrong?",
          opts: [
            { text: "Nothing — breakeven stops are always right", why: "A tool misapplied: at +0.4R the trade hadn't earned protection yet, and $100 sat inside the market's normal wiggle." },
            { text: "The breakeven move came too early — before ~1R of progress, a breakeven stop sits inside ordinary noise and converts winners into scratches", why: "" },
            { text: "The stop should never move at all", why: "Moving stops IN YOUR FAVOR is good practice — at the right time (≈1R+), not instantly." },
            { text: "The target was wrong", why: "The exit killed this trade before targets ever mattered." }
          ],
          correct: 1,
          why: "Breakeven at +0.4R = paying for insurance with your winners. Let the trade prove itself (~1R), then protect. The line between protecting profits and strangling trades is measured in R.",
        },
        {
          t: 'mc', topic: "Stops & targets",
          q: "Your drawdown protocol says: at −10% pause and review. You're at −11% and furious, and you spot a 'can't-miss' setup. The protocol exists precisely because…",
          opts: [
            { text: "Setups during drawdowns are always fake", why: "The setup may be genuine — the compromised variable is YOU, not the chart." },
            { text: "Judgment degrades exactly when losses mount; pre-made rules substitute calm-you for tilted-you at the moment it matters most", why: "" },
            { text: "Regulators require it", why: "No regulator watches your drawdown — this is self-governance." },
            { text: "Markets close during drawdowns", why: "Markets stay open; discipline is what closes." }
          ],
          correct: 1,
          why: "Every blowup story features a drawdown, rage, and 'one big trade to get it back.' The protocol is a contract with your future tilted self, signed while sane. Honor it mechanically — it will feel wrong in the moment, which is exactly the point.",
        }
      ]
    }
  ],
  summary: `- Loss asymmetry (−50% needs +100%) makes drawdown control the master rule; EV — not win rate — is the only score.
- The 1% rule + the sizing formula (Shares = Account×1% ÷ stop distance) makes every losing streak survivable. Structure picks the stop; the formula picks the size — never the reverse.
- Correlated positions share one risk bucket. Daily loss limits and a written drawdown protocol guard the most fragile component: your judgment.
- Never widen stops. Breakeven at ~1R. Partials + structure-trailing balance the regrets.`,
  cheatsheet: `- Shares = (Account × 1%) ÷ (Entry − Stop)
- Recover-from table: −10%→+11% · −20%→+25% · −50%→+100%
- Min R/R ≈ 1:1.5; at 1:2 you profit from a 34% win rate
- Buckets: 1% per trade · ~3% per correlated theme · ~5% total open · −2-3% daily halt
- Drawdown: −5% half size · −10% pause + review`,
  mistakes: [
    "Choosing size first and fitting a (meaningless) stop to it",
    "Widening stops under pressure",
    "Counting five same-sector trades as five independent risks",
    "Judging systems by win rate instead of EV",
    "Breaking the daily loss limit 'to get it back' — the classic account-ender"
  ],
  flashcards: [
    { f: "1% rule", b: "Risk at most 1% of the account per trade (stop-hit loss, not position size)" },
    { f: "Position sizing formula", b: "Shares = (Account × Risk%) ÷ (Entry − Stop)" },
    { f: "Expected value (EV)", b: "Win% × avg win − Loss% × avg loss — the strategy's true score" },
    { f: "R (risk unit)", b: "Your initial risk on a trade; profits measured as multiples (2R, 3R)" },
    { f: "Risk/reward ratio", b: "Potential loss vs potential gain; 1:2 profits at just a 34% win rate" },
    { f: "Risk of ruin", b: "Probability that losing streaks destroy the account — driven by bet size" },
    { f: "Kelly Criterion", b: "Optimal-growth bet sizing; pros use half-Kelly or less — overbetting kills compounding" },
    { f: "Drawdown", b: "Decline from the account's peak; −50% needs +100% to recover" },
    { f: "Correlated risk", b: "Same-theme positions = one big bet; bucket and cap them" },
    { f: "Daily loss limit", b: "Pre-set max daily loss (−2-3%) that ends the trading day, no exceptions" },
    { f: "Scaling in/out", b: "Entering/exiting in parts; total risk across parts must still fit the 1%" }
  ],
  challenge: `**Assignment:** Compute by hand (calculator fine, spreadsheet better): (1) shares for a $15,000 account, 1% risk, entry $42.50, stop $40.90; (2) EV of a system winning 45% with avg win $210 / avg loss $90; (3) account remaining after 8 straight 1% losses vs 8 straight 8% losses. Then write your own drawdown protocol — actual numbers, actual actions — and save it. It goes into your trading plan in Level 18.`
});

/* ================= LEVEL 11 ================= */
COURSE.levels.push({
  id: 11, title: "Trading Psychology", icon: "🧠",
  lessons: [
    {
      id: "11-1", title: "The four horsemen: FOMO, greed, fear, revenge", topics: ["Emotional traps"],
      blocks: [
        { t: 'md', md: `### Why psychology is half the game
You can hand a profitable system to 100 people and most will lose with it. The system wasn't the problem. Under money-stress, the brain reliably produces specific, predictable failure patterns. Know them like a pilot knows stall behavior:

**FOMO (fear of missing out).** A stock is up 30% and climbing; staying out physically hurts. So you buy — late, high, with no stop that makes sense. FOMO entries are structurally the worst-priced entries in trading, made at maximum emotional certainty and minimum edge. *Antidote:* there are thousands of tickers and endless setups. Missing one costs nothing; chasing one costs real money. Log every skipped rocket and check it a week later — most round-trip.

**Greed.** Your target hits… and you don't sell, because "it's obviously going higher." Then it reverses and you ride a winner into a loser — one of the most demoralizing experiences in trading, and completely self-inflicted. *Antidote:* pre-planned partials (Level 10). Half off at target satisfies both voices.

**Fear.** Two forms: cutting winners instantly (so losses run bigger than gains — inverted EV), and freezing at your stop ("it'll bounce"). Both are the brain's loss-aversion wiring (losses feel ~2× as big as gains) overriding math. *Antidote:* smaller size. Fear scales with size; at true 1% risk, trades stop feeling like threats and start feeling like samples.

**Revenge trading.** After a painful loss, the urgent need to "make it back FROM THIS SAME MARKET, NOW." Size doubles, criteria vanish, and the day's small loss becomes the month's disaster. This one emotion has ended more trading careers than every crash combined. *Antidote:* a hard rule — after any 2R+ loss or 3 straight losses: walk away for a fixed time. Non-negotiable, written down, automatic.` },
        { t: 'story', md: `Name your enemy precisely. "I traded badly today" teaches nothing. "I revenge-traded after the 9:45 stop-out, doubled size, and broke my own daily limit" — that's a diagnosis. The simulator in this app flags these patterns in your decisions; your job in real trading is to build the same detector inside your own head, running in real time.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Emotional traps",
          q: "A stock you almost bought yesterday is up 25% today and all over social media. Your hands are literally itching. The single most useful fact to remember is:",
          opts: [
            { text: "It might keep going — buy a starter", why: "'Starter' is the FOMO negotiating with you. There is no setup here: no level, no structural stop, no R/R — just velocity and envy." },
            { text: "The pain of missing out costs $0; a late chase with no stop structure costs real money — and there will be another setup tomorrow", why: "" },
            { text: "Social media consensus confirms the move", why: "Peak social buzz correlates with LATE stage moves — the crowd is loudest at tops (Dow's euphoria phase, Level 4)." },
            { text: "You must never trade momentum", why: "Momentum trading is a legitimate style — WITH structure, stops and sizing. This describes chasing, which is momentum trading minus everything that makes it work." }
          ],
          correct: 1,
          why: "FOMO's lie is scarcity: 'this is THE one.' The market's truth is abundance: thousands of tickers, five setups a week, forever. Internalize abundance and FOMO starves.",
        },
        {
          t: 'mc', topic: "Emotional traps",
          q: "You take a nasty 2R loss at 10am and feel a hot urge to jump straight into a new trade at double size. What's actually happening, and what's the correct move?",
          opts: [
            { text: "Intuition says the next trade is a winner — take it", why: "That heat isn't intuition, it's your ego demanding the market give back what it took. The market doesn't owe, doesn't know you, doesn't care." },
            { text: "Revenge trading is loading — the correct move is your pre-written rule: walk away for the fixed cooldown period", why: "" },
            { text: "Double size is fine if the setup is A+", why: "Your setup-grading machinery is EXACTLY what tilt corrupts. You cannot trust your own 'A+' certification right now — that's what the rule is for." },
            { text: "Quit trading forever", why: "One loss means nothing. The response to tilt is a cooldown protocol, not a career decision." }
          ],
          correct: 1,
          why: "Tilt cannot be out-thought in the moment — the thinking apparatus is what's compromised. It can only be out-RULED by decisions made in advance. This is Level 10's drawdown-protocol logic applied at day-scale.",
        },
        {
          t: 'match', topic: "Emotional traps",
          q: "Match the emotion to its signature behavior:",
          pairs: [
            ["FOMO", "Buying late into a vertical move with no stop structure"],
            ["Greed", "Blowing through your own target, then riding the winner back down"],
            ["Fear", "Cutting winners instantly while freezing at stops"],
            ["Revenge", "Doubling size immediately after a painful loss"]
          ],
          why: "Recognition is 80% of the defense — these patterns announce themselves if you know their names."
        }
      ]
    },
    {
      id: "11-2", title: "Cognitive biases & building discipline", topics: ["Biases & discipline"],
      blocks: [
        { t: 'md', md: `### The biases that bend your analysis (before emotions even arrive)
- **Confirmation bias** — once positioned, you hunt for agreeing evidence and dismiss the rest. *Defense:* before every trade, write one sentence: "This idea is WRONG if ___." (You've been doing this since Level 4 — where am I wrong? — on purpose.)
- **Loss aversion** — losses feel ~2× gains, warping every hold/fold decision toward holding losers and cutting winners. *Defense:* think in R and in 100-trade samples, not dollars and single outcomes.
- **Recency bias** — three wins = invincible (size creeps up); three losses = system broken (abandon it mid-drawdown). Both are noise. *Defense:* judge systems on 50+ trades; judge single trades on process only.
- **Sunk cost** — "I'm down $2,000, I can't sell NOW." The market doesn't know your entry. The only question ever: knowing what you know now, would you OPEN this position? No → close it.
- **Outcome bias** — a reckless trade that won was still reckless; a disciplined trade that lost was still right. Grade the decision, not the result — or the market will train you into a gambler via random rewards.

### Discipline is an engineering problem, not a virtue
Willpower loses to stress reliably. Winners build systems so discipline isn't needed in the moment:
- **Checklists** — a physical pre-trade checklist (setup criteria, R/R ≥1.5, size computed, stop placed, bias check). No checklist, no trade. Pilots aren't insulted by checklists.
- **Hard rules over judgment calls** — daily loss limit, cooldown rule, max trades/day. Automate what can be automated (actual stop orders, not "mental stops" — a mental stop is a wish).
- **The journal** — every trade: setup, reasoning, emotion (1-10 scale!), screenshots, outcome in R, and one lesson. Your journal is where your real edge gets discovered (Level 17-18 build on it).
- **Environment design** — no position-checking every 30 seconds; alerts at levels instead of staring; phone away during analysis. Attention is a risk parameter.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Biases & discipline",
          q: "You're long, down 4%, at your stop. You reread the bull thesis five times, skip the bear case, and find a tweet agreeing with you. Which bias combo is running you?",
          opts: [
            { text: "Recency + outcome bias", why: "Those distort how you read STREAKS and RESULTS. This is about protecting an open position's story." },
            { text: "Confirmation bias (curating agreeable evidence) + loss aversion (anything to avoid realizing the loss)", why: "" },
            { text: "No bias — more research is always good", why: "Research SEEKING a predetermined conclusion isn't research, it's advocacy. The tell: you skipped the bear case." },
            { text: "FOMO", why: "FOMO is about entering missed moves, not defending held losers." }
          ],
          correct: 1,
          why: "The classic doom-loop: loss aversion supplies the motive (don't realize the loss), confirmation bias supplies the propaganda (here's why holding is smart). The stop order you placed at entry exists precisely to overrule this committee.",
        },
        {
          t: 'mc', topic: "Biases & discipline",
          q: "Trade A: broke every rule, no stop, won $800. Trade B: followed every rule perfectly, lost $150. Which was the BETTER trade, and why does the answer matter so much?",
          opts: [
            { text: "A — money is the scoreboard", why: "Outcome bias. Reward the process behind A and you're training yourself, via random reinforcement, to trade without rules — the literal mechanism that builds gamblers." },
            { text: "B — process is what repeats; A's win was rented luck that teaches catastrophic habits", why: "" },
            { text: "Both equally good", why: "One followed a repeatable edge; one got lucky violating it. They could not be less equal." },
            { text: "Neither matters, single trades are noise", why: "Single OUTCOMES are noise — single process-grades are exactly the signal you should extract." }
          ],
          correct: 1,
          why: "You will take thousands of trades. Process compounds; luck mean-reverts. Grade yourself on rule-adherence and the money follows; grade on money and the market will slot-machine you into ruin. (This is why the simulator here scores process separately from P/L.)",
        },
        {
          t: 'fill', topic: "Biases & discipline",
          q: "A stop-loss that exists only in your head, not as a real order, is called a ____ stop — and under pressure it usually fails.",
          a: ["mental"],
          why: "The mental stop asks tilted-you to execute calm-you's plan manually, mid-adrenaline. Place real orders."
        }
      ]
    }
  ],
  summary: `- The four horsemen — FOMO, greed, fear, revenge — are predictable failure modes with known antidotes (abundance mindset, pre-planned partials, smaller size, hard cooldown rules).
- Biases (confirmation, loss aversion, recency, sunk cost, outcome) corrupt analysis silently. Defenses: "wrong if ___", thinking in R over 100-trade samples, grading process not outcomes.
- Discipline is engineered: checklists, automated stops, loss limits, a journal with an emotion column, and environment design. Willpower is not a plan.`,
  cheatsheet: `- FOMO test: is there a level, a stop, an R/R? No = it's a chase, not a trade.
- After a 2R loss or 3 straight: mandatory cooldown. Written. Automatic.
- Sunk-cost killer question: "Would I OPEN this position right now?"
- Grade every trade A-F on PROCESS, ignoring P/L.
- Mental stop = wish. Real orders only.`,
  mistakes: [
    "Chasing vertical moves at maximum social-media volume",
    "Letting winners become losers because 'it's obviously going higher'",
    "Researching your way into keeping losers (confirmation loops)",
    "Rewarding lucky rule-breaking trades — training your inner gambler",
    "Relying on willpower where a rule or an order would do"
  ],
  flashcards: [
    { f: "FOMO", b: "Fear of missing out — late, structureless chase entries at peak hype" },
    { f: "Revenge trading", b: "Oversized impulsive trades after a loss to 'get it back' — the career-ender" },
    { f: "Loss aversion", b: "Losses feel ~2× gains — drives holding losers and cutting winners" },
    { f: "Confirmation bias", b: "Seeking agreeing evidence, dismissing the rest, once positioned" },
    { f: "Recency bias", b: "Overweighting the last few results — size creep after wins, system-abandonment after losses" },
    { f: "Sunk cost fallacy", b: "Letting your entry price (which the market doesn't know) drive decisions" },
    { f: "Outcome bias", b: "Judging decisions by results instead of process — the gambler-builder" },
    { f: "Tilt", b: "Emotionally compromised state where trading rules must replace trading judgment" },
    { f: "Trading journal", b: "Per-trade log: setup, reasoning, emotion score, R outcome, lesson" },
    { f: "Cooldown rule", b: "Pre-written mandatory break after defined losses — out-rules the tilt you can't out-think" }
  ],
  challenge: `**Assignment:** Write your personal Tilt Protocol: (1) your three most likely emotional failure modes (be honest — FOMO? revenge? freezing?), (2) the observable trigger for each ("after 2 losses…", "when a stock is up 20% on my feed…"), (3) the mechanical rule that fires ("close platform 2 hours", "log it in the skipped-trades list"). Then run at least 2 simulator scenarios in this app and compare its flags against your self-assessment.`
});

/* ================= LEVEL 12 ================= */
COURSE.levels.push({
  id: 12, title: "Day Trading", icon: "⚡",
  lessons: [
    {
      id: "12-1", title: "The day trading game: sessions, setups, reality", topics: ["Day trading basics"],
      blocks: [
        { t: 'md', md: `### What day trading actually is
All positions opened and closed within the day — zero overnight gap risk (Level 3), in exchange for the hardest version of the game: fastest decisions, most noise, most commissions/slippage, and maximum psychological pressure. Studies across brokers consistently find **the large majority of day traders lose money**. The survivors share three traits: small risk, few setups mastered deeply, and iron routines. That's the bar.

### The session's personality (US markets)
- **9:30–10:30 ET — the open.** Highest volume and volatility. Overnight orders collide; trends and traps form. Most day-trading opportunity lives here — and most beginner blowups.
- **11:30–14:00 — lunch chop.** Volume dries, ranges shrink, signals rot. Pros famously sit out; overtraders donate here.
- **15:00–16:00 — the close.** Institutions rebalance; volume and trends return.

### Three foundational setups (learn ONE deeply)
**1. Opening Range Breakout (ORB).** Mark the first 15/30 min high-low. Break above (with volume + above VWAP) = long trigger, stop inside the range. The open's auction picked a direction.
**2. VWAP pullback.** A strong stock's first orderly pullback to VWAP (Level 6) in the direction of the day's trend. Entry on rejection candle at VWAP, stop past it.
**3. Gap & go.** Stock gaps up on real news, holds above open/VWAP through the first minutes, breaks premarket high = momentum continuation. (Gap DOWN that reclaims VWAP = the long version of a failed move — Level 9's spring, intraday.)

Notice: all three are Levels 3-9 concepts (ranges, VWAP, volume, failed moves) sped up. There are no new ideas in day trading — only less time.` },
        { t: 'warn', md: `Day trading rules that are not optional: hard daily loss limit (−2%, then platform CLOSED); max 3-5 trades/day (quality filter); no lunch-chop trading; position sized so the stop is ~0.25-0.5% of account while learning. And honor the PDT constraint (Level 1) if under $25k.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Day trading basics",
          q: "Why do experienced day traders often refuse to trade 11:30-14:00 ET?",
          opts: [
            { text: "Exchanges charge more at lunch", why: "Fees don't change intraday." },
            { text: "Volume dries up: ranges compress, signals misfire, and the only reliable product is overtrading losses", why: "" },
            { text: "It's illegal", why: "Perfectly legal — just statistically poor." },
            { text: "They're eating lunch", why: "The market's lunch matters, not theirs: participation (volume) is the fuel every intraday signal runs on." }
          ],
          correct: 1,
          why: "Every technical signal you've learned assumes participation. Low-volume chop generates pattern-shaped noise — hammers that mean nothing, breakouts with no fuel. Session selection is environment selection (Level 6's master rule) at hour-scale.",
        },
        {
          t: 'mc', topic: "Day trading basics",
          q: "A stock gaps up 6% on earnings, opens at $53, and spends the first 20 minutes above VWAP building a tight range under the premarket high. The ORB/gap-and-go long triggers when…",
          opts: [
            { text: "Immediately at 9:30 — gaps must be bought instantly", why: "Instant entries into opening chaos are guesses. The first minutes exist to SHOW you who's in control." },
            { text: "Price breaks the range/premarket high on expanding volume while holding above VWAP — stop inside the range", why: "" },
            { text: "Only if it first fills the gap", why: "Demanding a gap fill on a strong news gap means skipping every best-in-class momentum day (Level 3's NVDA lesson)." },
            { text: "At lunch when it's quieter", why: "You'd be entering a momentum setup precisely when momentum fuel (volume) is scheduled to vanish." }
          ],
          correct: 1,
          why: "The checklist stacks: real catalyst + holding above VWAP (buyers control) + tight range (absorption) + volume breakout (confirmation) + defined stop (the range). Every element is a course concept at high speed.",
        },
        {
          t: 'mc', topic: "Day trading basics",
          q: "It's 10:15am. You've taken 2 losses (−1.5% total) and feel 'due' for a winner. Your rules say −2% daily limit, max 4 trades. Honest best move?",
          opts: [
            { text: "Keep trading — you're 'due'", why: "'Due' is the gambler's fallacy plus early-stage revenge tilt (Level 11). The market has no memory of your morning." },
            { text: "One more max-size trade to get green", why: "Oversizing at −1.5% is exactly how a red morning becomes a catastrophic day — the most repeated story in day trading." },
            { text: "If anything, one more A+ setup at REDUCED size — or simply stop; you're one normal loss from the limit", why: "" },
            { text: "Remove the daily limit — it's restricting profits", why: "The limit is the only thing standing between normal variance and the blowup tail. It restricts disasters, which only look like profits in hindsight." }
          ],
          correct: 2,
          why: "Near the limit, the correct risk posture shrinks. The pros' framing: your job on red days is to lose the PLANNED amount, not to get back to green. Green days pay the bills; controlled red days keep you employed.",
        }
      ]
    },
    {
      id: "12-2", title: "A day trader's routine & the short side", topics: ["Routine & shorting"],
      blocks: [
        { t: 'md', md: `### The routine IS the edge
**Pre-market (30-60 min):** market context (ES/SPY futures, VIX — Level 2), scan gappers with real catalysts, build a 2-3 name watchlist with levels pre-marked (premarket high/low, yesterday's high/low, daily S/R), write the if-then plan per name: "IF holds VWAP and breaks X on volume THEN long, stop Y, target Z, size N." Decisions made calm, before the open's adrenaline.
**During:** trade the plan. No new tickers mid-day (that's FOMO's entry route). Log every trade as it happens.
**Post-market (15 min):** journal — screenshots, emotion scores, rule adherence grade. Weekly: review the log for patterns (your best setup, your worst hour, your tilt triggers). This loop, run for months, is how day traders actually get good.

### Shorting: the asymmetric game
Shorting = borrow shares, sell, hope to rebuy cheaper. Understand the asymmetry before ever trying it:
- Long risk is capped (price → 0). **Short risk is uncapped** (price → anything).
- Shorts pay borrow fees; hard-to-borrow stocks cost serious interest.
- **Short squeezes**: when heavily-shorted stocks rise, shorts MUST buy to stop losses — their buying fuels more rise, forcing more buying. GameStop (Jan 2021) ran from ~$20 to $483 in days on this loop; short sellers lost billions. Rule: check short interest before shorting anything, never short a squeezing stock 'because it's too high' ('too high' is not a level, and squeezes define 'higher'), and if you must short, defined-risk options (Level 14-15) cap the uncapped.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Routine & shorting",
          q: "Why does the if-then plan get written BEFORE the open rather than decided live?",
          opts: [
            { text: "Because plans guarantee profits", why: "Plans guarantee nothing — they guarantee your decisions were made by the best available version of you." },
            { text: "Because calm pre-market you makes systematically better decisions than adrenaline-flooded 9:31 you — the plan ports good judgment into the fast moments", why: "" },
            { text: "It's a legal requirement", why: "No law — just the difference between professionals and donors." },
            { text: "To have something to blame", why: "The plan is a decision-quality tool, not a scapegoat." }
          ],
          correct: 1,
          why: "Levels 10-11's core insight at day-scale: pre-commitment beats in-the-moment willpower. The open is a casino floor for the unprepared and an execution checklist for the prepared.",
        },
        {
          t: 'mc', topic: "Routine & shorting",
          q: "A stock is up 80% in two days, short interest is 40% of the float, borrow fees are spiking, and it 'obviously can't go higher.' Shorting it here is…",
          opts: [
            { text: "Free money — gravity always wins", why: "Eventually, maybe. But 'eventually' can arrive after +400% more. GameStop shorts were 'obviously right' at $76 — it printed $483 first." },
            { text: "Stepping in front of a potential squeeze: crowded shorts are FUEL for further rises, and short losses are uncapped", why: "" },
            { text: "Safe if you use full size", why: "Full size + uncapped risk + squeeze mechanics = the literal recipe for the biggest retail and hedge-fund losses on record." },
            { text: "Smart because everyone else is short", why: "Crowded short IS the danger: every short is a guaranteed future buyer, and squeezes force them all to buy at once." }
          ],
          correct: 1,
          why: "40% short interest = a mountain of forced future buying waiting for a spark. 'Too high' is an opinion; margin calls are mechanical. If you ever fade parabolic moves, it's tiny, defined-risk (puts), and after structure actually breaks — never 'because it can't go higher.'",
        }
      ]
    }
  ],
  summary: `- Day trading = the course's concepts at maximum speed and pressure. Most who try, lose; survivors trade small, master few setups, and run iron routines.
- The session has structure: trade the open and close, sit out lunch. ORB, VWAP pullback and gap-and-go are the foundational plays — all built from Levels 3-9.
- Pre-market if-then plans port calm judgment into fast moments. Daily limits and trade caps are non-negotiable.
- Shorting carries uncapped risk and squeeze mechanics — crowded shorts fuel rises. 'Too high' is not a setup.`,
  cheatsheet: `- Session map: 9:30-10:30 opportunity · 11:30-14:00 sit out · 15:00-16:00 second wind
- Every intraday long wants: above VWAP + volume confirmation + defined range stop
- Daily rules: −2% = done · 3-5 trades max · no new tickers mid-day
- Squeeze check before any short: short interest %, borrow fee, days-to-cover`,
  mistakes: [
    "Trading the first 5 minutes without a pre-market plan",
    "Overtrading lunch chop out of boredom",
    "Adding tickers mid-day from social media feeds",
    "Shorting parabolic movers because they're 'too high'",
    "Breaking the daily limit — turning a red morning into a career event"
  ],
  flashcards: [
    { f: "Day trading", b: "All positions closed intraday — no overnight gap risk, maximum speed and pressure" },
    { f: "Opening range breakout (ORB)", b: "Break of the first 15-30 min range, with volume and VWAP alignment" },
    { f: "Gap & go", b: "News gap that holds above VWAP and breaks premarket high — momentum continuation" },
    { f: "VWAP pullback", b: "First orderly pullback to VWAP in the day-trend's direction" },
    { f: "Lunch chop", b: "11:30-14:00 low-volume zone where signals rot — pros sit out" },
    { f: "Short selling", b: "Borrow-sell-rebuy; profit from declines; risk is UNCAPPED" },
    { f: "Short squeeze", b: "Rising price forces shorts to buy, fueling more rise (GME: $20→$483)" },
    { f: "Short interest", b: "% of float sold short — high = squeeze fuel; check before shorting" },
    { f: "If-then plan", b: "Pre-market conditional orders/rules per watchlist name — calm decisions ported into fast moments" }
  ],
  challenge: `**Assignment (no money involved):** For 3 consecutive market days, run the full routine on paper: pre-market watchlist of 2 names with if-then plans, then at day's end grade what actually happened — would your plan have triggered? Where would the stop and exit have been? Log honest R results. Most people discover their plans trigger far less often than expected — and that the waiting is the hard part. That discovery is the point.`
});
