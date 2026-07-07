/* Levels 5-8: Candlestick Patterns, Indicators, Trend Analysis, Support & Resistance */
window.COURSE = window.COURSE || { levels: [] };

/* ================= LEVEL 5 ================= */
COURSE.levels.push({
  id: 5, title: "Candlestick Patterns", icon: "🕯️",
  lessons: [
    {
      id: "5-1", title: "Single-candle signals", topics: ["Single candle patterns"],
      blocks: [
        { t: 'md', md: `### Remember the rule from Level 3: the pattern is the battle, the location is the meaning.
**Hammer** — small body at top, long lower wick (2x+ the body). After a DOWNTREND: sellers pushed hard, buyers reversed everything. Bullish reversal candidate.
**Shooting star** — the mirror: small body at bottom, long upper wick, after an UPTREND. Buyers charged, got crushed. Bearish reversal candidate.
**Marubozu** — all body, no wicks. Total domination by one side. In a trend = strength; as a huge climax candle after a long run = possible exhaustion.
**Doji** — open ≈ close. Indecision. After a strong trend: the engine stalling. In chop: nothing.` },
        { t: 'ascii', text: `  HAMMER            SHOOTING STAR        MARUBOZU        DOJI
  (after decline)   (after rally)        (conviction)    (indecision)

     ┌─┐                 │                   ┌─┐            │
     │█│  ← small        │ ← long            │█│           ─┼─
     └┬┘    body         │   upper           │█│            │
      │                 ┌┴┐  wick            │█│
      │  ← long         │█│                  │█│
      │    lower        └─┘                  └─┘
      ┴    wick`, cap: "Shapes are easy. Discipline is asking: after WHAT, and at WHAT level?" },
        { t: 'md', md: `### Confirmation: the pro habit
A hammer *suggests*; it doesn't command. Professionals typically wait for **confirmation** — e.g., the next candle closing above the hammer's high — before acting. You'll miss the first dollar of the move and skip a hundred fake signals. Great trade-off.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Single candle patterns",
          q: "A textbook hammer forms — but it appears mid-way through a sideways choppy range, not after a decline. What's it worth?",
          opts: [
            { text: "Full bullish signal — a hammer is a hammer", why: "A hammer's meaning IS its context: sellers failing after they'd been winning. With no preceding decline, there were no winning sellers to fail." },
            { text: "Very little — without a preceding downtrend, there's no rejection story", why: "" },
            { text: "It becomes a bearish signal", why: "It doesn't invert; it just decays into noise." },
            { text: "It predicts a range breakout", why: "Nothing about one mid-range candle forecasts breakout direction." }
          ],
          correct: 1,
          why: "Patterns are sentences, not words. 'Sellers failed' only matters after sellers had been succeeding. Location first, pattern second — always.",
        },
        {
          t: 'mc', topic: "Single candle patterns",
          q: "After a 3-week rally, a stock prints a shooting star at all-time highs on the biggest volume in months. The professional play is usually to…",
          opts: [
            { text: "Short immediately with full size", why: "One candle against a strong trend is a caution flag, not a full reversal signal. Aggressive counter-trend entries need confirmation." },
            { text: "Ignore it — trends never end", why: "Trends DO end, and high-volume rejection at extremes is exactly the kind of early evidence worth respecting." },
            { text: "Tighten stops / take partial profits if long, and wait for confirmation before any short", why: "" },
            { text: "Buy more — high volume is always bullish", why: "High volume on a REJECTION candle means heavy selling met the buying. Volume amplifies the candle's message, which here is bearish." }
          ],
          correct: 2,
          why: "Warning signs adjust risk, confirmation triggers trades. Reduce exposure on the warning; act bigger only when the market proves the turn (e.g., next candle breaks the star's low).",
          retry: { q: "Confirmation for a hammer after a downtrend would be:", opts: ["The next candle closing above the hammer's high", "Another red candle", "A gap down", "Lower volume"], correct: 0, why: "Follow-through in the signal's direction is what turns a suggestion into a signal." }
        }
      ]
    },
    {
      id: "5-2", title: "Multi-candle patterns", topics: ["Multi-candle patterns"],
      blocks: [
        { t: 'md', md: `### Two-candle patterns
**Bullish engulfing** — after a decline, a green candle's body completely swallows the prior red body. The sellers' last candle got fully erased. Strong when at support with volume.
**Bearish engulfing** — mirror image at highs.
**Harami** — a big candle followed by a tiny candle *inside* its body. Momentum abruptly stalling — a pause that often precedes reversal or at least consolidation.
**Tweezer top/bottom** — two candles rejecting the exact same extreme. The same wall got hit twice.

### Three-candle patterns
**Morning star** — down candle → small indecision candle (the "star") → strong up candle closing into the first candle's body. A complete story: selling → stall → buyers seize control. Bottom-reversal classic.
**Evening star** — the mirror at tops.
**Three white soldiers / three black crows** — three consecutive strong bodies. Persistent one-sided pressure.` },
        { t: 'chart', data: [[60,61,58.5,59],[59,59.5,56.5,57],[57,57.5,54,54.5],[54.5,55,52,52.5],[52.5,53,51.5,52.2],[52.2,56,52,55.8],[55.8,57.5,55,57.2],[57.2,58.5,56.8,58.1]],
          opts: { annotations: [{ index: 4, text: "star", above: false }, { index: 5, text: "strong reversal", above: true }] },
          cap: "Morning star: decline → tiny stall candle → powerful green candle reclaiming lost ground." },
        { t: 'example', md: `**SPY, December 24-26, 2018.** After a brutal December decline (~-19% from highs), Christmas Eve printed yet another heavy red candle amid full-blown panic. Dec 26 then delivered a monster bullish engulfing day (+5%, one of the biggest single days of the decade) on huge volume — engulfing several prior days of selling. That candle marked THE bottom; the market rallied for months. The pattern didn't cause it — it *displayed* the moment massive buyers overwhelmed exhausted sellers, which is all a candlestick pattern ever does.` }
      ],
      quiz: [
        {
          t: 'match', topic: "Multi-candle patterns",
          q: "Match the pattern to its story:",
          pairs: [
            ["Bullish engulfing", "Green body fully erases the prior red body after a decline"],
            ["Harami", "Tiny candle inside a big one — momentum stalls"],
            ["Morning star", "Decline → indecision → strong recovery (3 candles)"],
            ["Tweezer top", "Two candles rejected at the identical high"]
          ],
          why: "Learn the stories, not just the names — the story tells you WHY it might work."
        },
        {
          t: 'mc', topic: "Multi-candle patterns",
          q: "Which bullish engulfing pattern deserves the most respect?",
          opts: [
            { text: "One in the middle of a random sideways day", why: "No preceding decline = no trapped sellers = weak story." },
            { text: "One at a major support level, after a sustained decline, on 3× average volume", why: "" },
            { text: "One on a 1-minute chart at lunchtime", why: "Ultra-short timeframes in dead hours are noise factories." },
            { text: "All engulfings are equal", why: "Context (location, trend, volume) multiplies or erases a pattern's value — this is the recurring law of TA." }
          ],
          correct: 1,
          why: "Stack the evidence: level + trend context + pattern + volume. One signal is a coin flip; confluence is a trade. This 'stacking' principle is how professionals actually use candlesticks.",
        },
        {
          t: 'fill', topic: "Multi-candle patterns",
          q: "The bottom-reversal three-candle pattern (down candle, small star, strong up candle) is called a ____ star.",
          a: ["morning"],
          why: "Morning star = dawn after the dark. Its mirror at tops is the evening star."
        }
      ]
    },
    {
      id: "5-3", title: "Chart patterns: the classics", topics: ["Chart patterns"],
      blocks: [
        { t: 'md', md: `### From candles to formations
Zoom out and multi-week structures appear. The classics:

**Double top ("M")** — price hits a high, pulls back, rallies to the same high, fails. Confirmed when the middle low breaks. Measured move: pattern height projected downward.
**Double bottom ("W")** — the bullish mirror.
**Head & shoulders** — high (shoulder), higher high (head), lower high (shoulder): a failed final rally. The line connecting the two pullback lows = the **neckline**. Break of neckline confirms. One of the most reliable reversal structures — because it IS a break of structure (Level 4) with extra context.
**Triangles** — contracting ranges (you met one in Level 4). Ascending (flat top + rising lows = pressure building upward), descending (mirror), symmetrical (neutral until it breaks).
**Bull/bear flags** — a sharp move (the pole), then a small, tight counter-drift (the flag), then continuation. The market catching its breath mid-sprint.
**Cup & handle** — a long rounded base, a small dip (handle), then breakout. Accumulation made visible.` },
        { t: 'ascii', text: `HEAD & SHOULDERS                       BULL FLAG

        head                                    /  ← breakout
   LS   /\\    RS                          ▁▁▁▁ /
   /\\  /  \\  /\\                          \\ \\ \\   ← tight downward
  /  \\/    \\/  \\                          \\ \\ \\    drift = flag
 /   neckline───\\──── break =            /
/     confirms   \\    signal            /   ← sharp rally = pole
                  ↓                    /`, cap: "H&S: the trend's last rally fails. Flag: a rest stop inside a strong move." },
        { t: 'warn', md: `**Patterns are only confirmed on the BREAK.** A double top isn't a double top until the middle low snaps; an H&S isn't valid until the neckline goes. Traders who anticipate patterns before confirmation are just guessing with extra vocabulary. And re-apply Level 3: breaks need VOLUME.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Chart patterns",
          q: "Price rallies from $80 to $100, then drifts down in a tight channel to $96 over five quiet days. What pattern, and what's the classic expectation?",
          opts: [
            { text: "Double top — expect collapse", why: "A double top needs two failed attempts at the same high. There's only one high here, followed by a gentle drift." },
            { text: "Bull flag — a rest after the pole; breakout above the flag often continues the rally", why: "" },
            { text: "Head & shoulders — reversal", why: "H&S needs three peaks with a lower final high. Not present." },
            { text: "No pattern exists", why: "Sharp pole + tight, low-volume counter-drift is the textbook bull flag." }
          ],
          correct: 1,
          why: "Flags = trend continuation patterns. The shallow, low-energy pullback says sellers can barely push it down — holders aren't selling. A volume break above the flag's upper edge is the classic entry.",
        },
        {
          t: 'mc', topic: "Chart patterns",
          q: "Why is the head & shoulders considered structurally meaningful rather than just a shape?",
          opts: [
            { text: "It looks like a person", why: "The nickname is a memory aid, not the mechanism." },
            { text: "The right shoulder is a LOWER HIGH — the uptrend's defining pattern has already failed, and the neckline break adds a lower low", why: "" },
            { text: "It only appears on daily charts", why: "It appears on all timeframes." },
            { text: "It guarantees a 50% decline", why: "Nothing guarantees anything. The measured move (pattern height) is a guideline, not a promise." }
          ],
          correct: 1,
          why: "Strip the nickname: higher high (head), then lower high (right shoulder), then lower low (neckline break) = the complete mechanical definition of a trend reversal from Level 4. The best patterns are just structure changes wearing costumes.",
        },
        {
          t: 'mc', topic: "Chart patterns",
          q: "A double top's second peak forms... but price hasn't broken the middle low yet. What do you actually have?",
          opts: [
            { text: "A confirmed double top — short it", why: "Until the middle low breaks, this is just a range between two prices. Many 'double tops' resolve UPWARD." },
            { text: "Nothing confirmed yet — just a possible pattern that needs the middle-low break to trigger", why: "" },
            { text: "A buy signal", why: "It's not a buy signal either — it's simply incomplete information." },
            { text: "A head & shoulders", why: "Different structure — H&S has three peaks." }
          ],
          correct: 1,
          why: "Anticipating unconfirmed patterns is one of the most common intermediate-trader mistakes. The confirmation IS the pattern. Until then you have a hypothesis, and hypotheses don't get your money.",
        }
      ]
    }
  ],
  summary: `- Candle patterns are battle stories: hammer/star (rejection), engulfing (erasure), morning/evening star (full reversal arc), harami (stall).
- Their value = pattern × location × volume. Any factor at zero makes the whole signal zero.
- Chart patterns (double tops, H&S, flags, triangles, cup & handle) are crowd psychology at weekly scale — and the reversal ones are really just Level-4 structure breaks in costume.
- **No confirmation, no trade.** Breaks confirm patterns; volume confirms breaks.`,
  cheatsheet: `- Hammer after decline + confirmation candle = long candidate
- Shooting star at extension + volume = tighten/partial
- Flags continue trends; the tighter and quieter the flag, the better
- H&S = HH → LH → LL: a structure break with a nickname
- Pattern height = measured-move target (guideline, not promise)`,
  mistakes: [
    "Trading pattern names without the location/volume context",
    "Entering before confirmation (anticipating necklines and breakouts)",
    "Seeing patterns everywhere — if you have to squint, it isn't there",
    "Counter-trend full-size entries off a single candle"
  ],
  flashcards: [
    { f: "Hammer", b: "Small body, long lower wick after a decline — failed selloff, bullish candidate" },
    { f: "Shooting star", b: "Small body, long upper wick after a rally — failed rally, bearish candidate" },
    { f: "Bullish engulfing", b: "Green body fully swallows prior red body after a decline" },
    { f: "Harami", b: "Tiny candle inside the prior big body — momentum stalls" },
    { f: "Morning star", b: "3-candle bottom: decline → indecision → strong recovery" },
    { f: "Confirmation", b: "Follow-through (e.g., close beyond the signal candle) that validates a pattern" },
    { f: "Double top", b: "M-shape: two failed highs; confirmed on middle-low break" },
    { f: "Head & shoulders", b: "Peak, higher peak, lower peak; neckline break confirms reversal" },
    { f: "Bull flag", b: "Sharp pole + tight quiet pullback → continuation pattern" },
    { f: "Measured move", b: "Pattern height projected from the breakout — a target guideline" },
    { f: "Neckline", b: "Support line under an H&S pattern; its break confirms the reversal" }
  ],
  challenge: `**Assignment:** On real charts, find one confirmed example each: a bull flag that continued, and a double top or H&S that reversed. Then — harder and more valuable — find one FAILED pattern (e.g., a 'double top' that broke upward). Write down what the failure would have cost a trader who anticipated instead of waiting for confirmation.`
});

/* ================= LEVEL 6 ================= */
COURSE.levels.push({
  id: 6, title: "Indicators", icon: "🔬",
  lessons: [
    {
      id: "6-1", title: "Moving averages: the trend's skeleton", topics: ["Moving averages"],
      blocks: [
        { t: 'md', md: `### What they are
A **moving average (MA)** plots the average close of the last N candles, updated each bar — smoothing noise into a visible trend line.
- **SMA** (simple): plain average. Smoother, slower.
- **EMA** (exponential): weights recent prices more. Faster, twitchier.

### The famous ones (widely watched = self-fulfilling relevance)
- **9/10 EMA** — short-term momentum rider. Strong stocks "surf" it.
- **20/21 EMA** — the swing trader's pullback line.
- **50 SMA** — the institutional medium-term line; classic dip-buy zone in bull trends.
- **200 SMA** — THE long-term line. Above = bull regime, below = bear regime, for millions of eyes.

### The three professional uses
1. **Trend filter** — price above a rising 200 SMA? Favor longs. Below a falling one? Favor shorts or stand aside. This one filter would have kept generations of traders out of catastrophe.
2. **Dynamic support/resistance** — trending stocks repeatedly bounce off their 20/50 MA. Entries with defined risk.
3. **Crossovers** — e.g., 50 crossing above 200 ("golden cross") / below ("death cross"). Slow, whipsaw-prone in ranges, but decent regime markers.

### The failure mode (know it cold)
MAs **lag** — they're averages of the past. In sideways chop they whipsaw: price crosses back and forth, generating losing signal after losing signal. **MAs are trend tools. In ranges, they are actively harmful.**` },
        { t: 'chart', data: [[100,103,99,102],[102,105,101,104],[104,106,103,105],[105,106,102,103],[103,107,102.5,106],[106,109,105,108],[108,110,107,109],[109,110,106,107],[107,111,106.5,110],[110,113,109,112],[112,114,111,113],[113,114,110,111],[111,115,110.5,114]],
          opts: { trend: [{ x1Index: 0, y1: 100, x2Index: 12, y2: 111.5, color: '#d29922', label: '20 EMA (idea)' }] },
          cap: "In a trend, pullbacks to a rising MA offer defined-risk entries: stop below the MA and the recent swing low." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Moving averages",
          q: "In which environment do moving-average signals perform WORST?",
          opts: [
            { text: "Strong uptrends", why: "MAs shine in trends — that's their home turf." },
            { text: "Sideways, choppy ranges", why: "" },
            { text: "Strong downtrends", why: "Also fine for MAs (as resistance / short filters)." },
            { text: "They work equally everywhere", why: "No indicator works everywhere. Knowing WHERE a tool fails matters more than knowing where it works." }
          ],
          correct: 1,
          why: "In chop, price crosses the MA constantly — each cross a false signal, each false signal a small loss, death by a thousand whipsaws. First diagnose the environment (trend vs range), then choose tools.",
        },
        {
          t: 'mc', topic: "Moving averages",
          q: "Why does the 200-day SMA 'work' as support so often?",
          opts: [
            { text: "It's mathematically special", why: "Nothing magical about 200 vs 187 or 213 — mathematically they're near-identical." },
            { text: "Millions of traders and institutions watch it and place orders around it — self-fulfilling", why: "" },
            { text: "Exchanges enforce it", why: "Exchanges enforce nothing about prices." },
            { text: "It doesn't work and never has", why: "It works often enough to matter — for behavioral, not mathematical, reasons." }
          ],
          correct: 1,
          why: "Level 4's self-fulfilling principle in action. The 200 SMA is a Schelling point: everyone knows everyone's watching, so real orders cluster there. The lesson generalizes — prefer FAMOUS levels/indicators over obscure 'better' ones.",
        },
        {
          t: 'fill', topic: "Moving averages",
          q: "The MA type that weights recent prices more heavily, reacting faster, is the ____ (abbreviation).",
          a: ["EMA", "exponential moving average"],
          why: "EMA = exponential. Faster reaction, more false twitches. SMA = simple, slower, smoother. Neither is 'better' — they trade speed for stability."
        }
      ]
    },
    {
      id: "6-2", title: "Oscillators: RSI, MACD & friends", topics: ["Oscillators"],
      blocks: [
        { t: 'md', md: `### RSI (Relative Strength Index)
Measures recent up-move strength vs down-move strength on a 0–100 scale.
- Classic reading: **>70 overbought, <30 oversold** — but *overbought is not a sell signal*. Strong trends stay overbought for weeks. In an uptrend, RSI 70+ mostly means "the trend is strong."
- The pro uses: **range trading** (buy near 30, sell near 70 *inside sideways ranges* — where oscillators actually shine) and **divergence** (below).

### Divergence: the oscillator's best trick
Price makes a new high, but RSI makes a LOWER high → **bearish divergence**: the move is stretching on weakening internal momentum. Mirror for bullish divergence at lows. Divergences are early-warning lights, not entry signals — they can persist through several more highs before mattering. Combine with structure breaks.

### MACD
Two EMAs (12, 26) turned into a momentum gauge, plus a 9-period signal line and a histogram of their gap.
- MACD line crossing signal line = momentum shift (frequent, noisy).
- Histogram shrinking while trend continues = the push is fading (a divergence view).
- Zero-line side = broad bullish/bearish momentum regime.

### Bollinger Bands & ATR (volatility tools)
- **Bollinger Bands**: a 20 MA ± 2 standard deviations. Price hugging a band = strong trend (NOT auto-reversal). A tight "squeeze" = volatility compression that often precedes expansion. Band touches in RANGES = mean-reversion zones.
- **ATR (Average True Range)**: the average candle size — the stock's "normal daily wiggle." Its killer use: **stop placement**. A stop 1.5-2 ATR away respects normal noise; a stop inside 0.5 ATR is a donation. (Level 10 builds on this.)` },
        { t: 'warn', md: `**The indicator trap:** every indicator above is computed FROM price. Six indicators = six echoes of the same voice, not six confirmations. Adding more correlated indicators adds confidence, not accuracy — the most dangerous combination in trading. Pros use 1-3 tools answering DIFFERENT questions: trend (MA), momentum (RSI/MACD), volatility (ATR/BB), participation (volume).` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Oscillators",
          q: "A strong uptrending stock has had RSI above 70 for three weeks while rising 25%. What does RSI > 70 mean here?",
          opts: [
            { text: "Sell immediately — it's overbought", why: "Selling every RSI-70 in a strong trend means exiting the best stocks the moment they prove strength. 'Overbought' in trends = 'strong'." },
            { text: "The trend is exceptionally strong; RSI can stay elevated for a long time in real trends", why: "" },
            { text: "The indicator is broken", why: "It's working exactly as designed — measuring persistent buying pressure." },
            { text: "Short it with size", why: "Shorting strength on an oscillator reading alone is a famous account-killer." }
          ],
          correct: 1,
          why: "Oscillator readings mean different things in trends vs ranges. Range: 70 = fade zone. Trend: 70 = confirmation of strength. Environment first, indicator second — the same law as MAs.",
          retry: { q: "Where DOES 'buy near RSI 30, sell near RSI 70' work reasonably well?", opts: ["Strong trends", "Sideways ranges", "During earnings gaps", "Never"], correct: 1, why: "Mean-reversion tactics belong in mean-reverting environments — ranges." }
        },
        {
          t: 'mc', topic: "Oscillators",
          q: "Price prints a new high at $120 (prior high $115), but RSI peaks lower than at the $115 high. This is called…",
          opts: [
            { text: "Bullish confirmation", why: "Confirmation would be RSI ALSO making a higher high." },
            { text: "Bearish divergence — new price high on weaker internal momentum", why: "" },
            { text: "A golden cross", why: "That's a moving-average crossover (50 over 200), unrelated." },
            { text: "A squeeze", why: "A squeeze is Bollinger Band compression — a volatility concept." }
          ],
          correct: 1,
          why: "The car reached a higher point on the hill with less engine power — momentum is fading. A warning to tighten risk, which becomes actionable when structure (Level 4) actually breaks.",
        },
        {
          t: 'mc', topic: "Oscillators",
          q: "Your MA signal, MACD, RSI and two other price-based indicators ALL say 'buy'. How many independent confirmations do you have?",
          opts: [
            { text: "Five — very high conviction", why: "All five are computed from the same price series. Five echoes of one voice." },
            { text: "Roughly one — they're all derived from the same price data", why: "" },
            { text: "Zero", why: "You do have real information — about one dimension (price momentum). Just not five dimensions." },
            { text: "It depends on the chart colors", why: "Cosmetics don't change correlation." }
          ],
          correct: 1,
          why: "Genuinely independent evidence comes from DIFFERENT data: price structure + volume + volatility + market/sector context + (for swing) fundamentals. Stack different dimensions, not redundant indicators.",
        }
      ]
    },
    {
      id: "6-3", title: "VWAP, ADX & building your indicator stack", topics: ["VWAP & indicator selection"],
      blocks: [
        { t: 'md', md: `### VWAP: the day trader's anchor
**VWAP** (Volume-Weighted Average Price) = the average price paid today, weighted by volume — the session's true "fair price." Institutions benchmark their fills against it, which makes it self-fulfillingly important intraday:
- Price above VWAP = intraday buyers in control; VWAP often acts as support on pullbacks.
- Below = sellers in control; VWAP becomes resistance.
- Chronic mistake it prevents: buying a "dip" that is actually a stock pinned below VWAP all day (a distribution day). VWAP resets daily — it's an intraday tool.

### ADX: "is there even a trend?"
ADX (0-100) measures trend STRENGTH, not direction. Below ~20 = no trend (use range tactics / stand aside); above ~25-30 = real trend (use trend tactics). ADX answers the FIRST question — which environment am I in? — that determines every other tool choice.

### Building your stack (the honest recipe)
1. **Environment**: trend or range? (structure + ADX)
2. **Context**: market & sector direction (Level 2), key levels (Level 8)
3. **Trend/bias**: one MA set (e.g., 20/50/200)
4. **Timing**: price action (Level 5) ± one oscillator
5. **Risk**: ATR for stop distance; volume for confirmation

That's a complete professional toolkit. Everything beyond this is usually decoration — or worse, noise that delays decisions.` },
        { t: 'tip', md: `Indicator minimalism is a mark of experience. Beginners add indicators seeking certainty; pros remove them seeking clarity. If your chart looks like abstract art, you're hiding from the only thing that pays: price, volume, and levels.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "VWAP & indicator selection",
          q: "It's 1pm. A stock has spent the entire session below a declining VWAP. A trader wants to 'buy the dip.' What's the VWAP-informed read?",
          opts: [
            { text: "Great dip-buy — it's cheaper than this morning", why: "'Cheaper' below a falling VWAP means sellers have controlled the whole session. That's not a dip, it's a downtrend day." },
            { text: "Sellers own the session; buying against persistent institutional selling is low-odds — wait for a VWAP reclaim", why: "" },
            { text: "VWAP is irrelevant to entries", why: "Intraday, VWAP is one of the few genuinely institution-driven reference points." },
            { text: "Short only at the close", why: "Nothing special mandates close-only entries." }
          ],
          correct: 1,
          why: "A stock pinned under falling VWAP is being distributed. The high-probability long doesn't exist until buyers reclaim VWAP and hold it. This single filter prevents a huge fraction of losing intraday dip-buys.",
        },
        {
          t: 'mc', topic: "VWAP & indicator selection",
          q: "ADX reads 14. Your strategy is a moving-average pullback (trend-following) system. What now?",
          opts: [
            { text: "Trade it anyway — signals are signals", why: "ADX 14 = no trend. Trend systems in no-trend environments = whipsaw losses (Lesson 6-1's exact failure mode)." },
            { text: "Stand aside or switch to range tactics — there's no trend to follow", why: "" },
            { text: "Double the position size to compensate", why: "Sizing up in a hostile environment compounds the problem." },
            { text: "ADX only matters for options", why: "ADX is a general trend-strength gauge for any instrument." }
          ],
          correct: 1,
          why: "Environment selection > signal quality. A mediocre signal in the right environment beats a perfect signal in the wrong one. 'No trade' is a position — often the best-paying one.",
        },
        {
          t: 'match', topic: "VWAP & indicator selection",
          q: "Match each tool to the QUESTION it answers:",
          pairs: [
            ["ADX", "Is there a trend at all?"],
            ["Moving averages", "Which direction is the trend?"],
            ["ATR", "How far away must my stop be?"],
            ["VWAP", "Who controls today's session?"]
          ],
          why: "A professional stack = different tools answering different questions. Redundancy is the enemy."
        }
      ]
    }
  ],
  summary: `- MAs give trend direction and dynamic support — in trends. In ranges they whipsaw. **Diagnose the environment first (ADX/structure).**
- RSI/MACD measure momentum: fade extremes in RANGES, respect strength in TRENDS, and treat divergences as warnings, not triggers.
- ATR sizes your stops around normal noise; Bollinger squeezes flag coming volatility; VWAP referees the intraday session.
- Indicators are echoes of price. Stack DIFFERENT questions (trend, momentum, volatility, participation), never five versions of the same answer.`,
  cheatsheet: `- Famous MAs: 9/20 EMA (fast), 50 SMA (institutional dip line), 200 SMA (regime line)
- RSI in trend: 70+ = strength. RSI in range: 70 = fade zone. Know which game is on.
- Divergence = warning light. Structure break = action.
- Stop distance: 1.5–2 × ATR beyond your level. Inside 0.5 ATR = donation.
- Below falling VWAP all day = distribution. Don't "dip buy" that.`,
  mistakes: [
    "Selling strong trends because RSI hit 70",
    "Running trend systems in ADX<20 chop",
    "Treating five price-based indicators as five confirmations",
    "Stops placed inside the stock's normal ATR wiggle",
    "Charts so cluttered that price itself is invisible"
  ],
  flashcards: [
    { f: "SMA vs EMA", b: "Simple = smooth/slow; Exponential = recent-weighted/fast" },
    { f: "200-day SMA", b: "The market's regime line: above = bull regime, below = bear" },
    { f: "Golden cross / death cross", b: "50 MA crossing above / below the 200 MA" },
    { f: "RSI", b: "0-100 momentum oscillator; 70/30 extremes mean different things in trends vs ranges" },
    { f: "Divergence", b: "Price extreme not confirmed by the oscillator — momentum fading warning" },
    { f: "MACD", b: "EMA-based momentum gauge: line, signal line, histogram" },
    { f: "Bollinger Bands", b: "20 MA ± 2 standard deviations; squeeze = volatility about to expand" },
    { f: "ATR", b: "Average candle range — the stock's normal wiggle; the stop-distance ruler" },
    { f: "VWAP", b: "Volume-weighted average price of the session — the intraday fair-value anchor" },
    { f: "ADX", b: "Trend STRENGTH gauge (not direction): <20 range, >25 trending" },
    { f: "Whipsaw", b: "Repeated false crossover signals in choppy markets" }
  ],
  challenge: `**Assignment:** Design your personal indicator stack using the 5-question recipe (environment, context, bias, timing, risk) — maximum 4 indicators total. Write one sentence per tool: what question it answers and what its known failure mode is. If you can't state the failure mode, you don't get to use the tool.`
});

/* ================= LEVEL 7 ================= */
COURSE.levels.push({
  id: 7, title: "Trend Analysis", icon: "📈",
  lessons: [
    {
      id: "7-1", title: "Trendlines & channels done right", topics: ["Trendlines"],
      blocks: [
        { t: 'md', md: `### Drawing trendlines that mean something
A **trendline** connects swing lows in an uptrend (or swing highs in a downtrend). Rules that separate signal from art:
- **Two touches draw the line; the third touch validates it.** A twice-touched line is a hypothesis.
- More touches + longer duration = more meaningful (more traders defending it).
- Don't force it. If you're bending the line, cutting through candles, or choosing between five options — the market isn't respecting a line there. Move on.
- Wicks vs bodies: pick ONE convention and stay consistent. (Most use wicks on higher timeframes.)

### Channels
Clone the trendline to the opposite side of price and you get a **channel** — the trend's lane. Buy zone near channel bottom (with the trend), take-profit zone near the top. A channel that price can no longer reach the top of = weakening trend (it's undershooting its own lane).

### The trendline break — and the trap
A break of a validated trendline is a warning; **it is not, by itself, a reversal signal.** Trends often break their line, go sideways, then resume. The reliable sequence is: trendline break → THEN structure break (lower low) → THEN reversal confirmed. Line break = early warning system; structure break = evidence.` },
        { t: 'chart', data: [[50,52,49.5,51.5],[51.5,53,51,52.5],[52.5,53,50.5,51],[51,54,50.8,53.5],[53.5,55.5,53,55],[55,55.5,52.8,53.2],[53.2,56,53,55.5],[55.5,57.5,55,57],[57,57.5,54.8,55.2],[55.2,58,55,57.5],[57.5,59.5,57,59],[59,59.5,56.5,57]],
          opts: { trend: [{ x1Index: 2, y1: 50.5, x2Index: 11, y2: 56.4, color: '#3fb950', label: 'trendline (3+ touches)' }, { x1Index: 4, y1: 55.5, x2Index: 10, y2: 59.6, color: '#f85149', label: 'channel top' }] },
          cap: "A rising channel: trendline under the lows, parallel line over the highs. Buy zone low, target zone high — with the trend." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Trendlines",
          q: "How many touches make a trendline VALIDATED (not just drawn)?",
          opts: [
            { text: "One", why: "One point defines nothing — infinite lines pass through it." },
            { text: "Two draw it; the third validates it", why: "" },
            { text: "Ten", why: "Ten touches would be extraordinary — you'd have missed the whole trend waiting." },
            { text: "Touches don't matter", why: "Touches are literally the evidence that market participants defend the line." }
          ],
          correct: 1,
          why: "Two points = geometry. Three+ touches = the market repeatedly defending that slope = information. The more (unforced) touches, the more real the line.",
        },
        {
          t: 'mc', topic: "Trendlines",
          q: "A 6-month uptrend breaks its validated trendline on decent volume, but price has NOT yet made a lower low. Best description of the situation?",
          opts: [
            { text: "Confirmed reversal — go short", why: "Trendline breaks alone reverse far less often than they pause. Shorting here fights a trend that's merely slowing." },
            { text: "Early warning: the trend's pace is broken; watch the last higher low — a break there confirms", why: "" },
            { text: "Nothing happened", why: "A validated line breaking IS information — the trend's rhythm changed. It earns attention, not indifference." },
            { text: "Buy more aggressively", why: "Adding risk right as the trend flashes its first warning inverts sound risk management." }
          ],
          correct: 1,
          why: "Sequence discipline: line break (warning) → structure break (evidence) → reversal (confirmed). Each stage justifies more defensive action; none justifies skipping stages.",
        },
        {
          t: 'fill', topic: "Trendlines",
          q: "A trendline plus its parallel clone on the other side of price forms a ____.",
          a: ["channel"],
          why: "Channels turn a trend into a lane with a buy zone (with-trend side) and a target zone (far side)."
        }
      ]
    },
    {
      id: "7-2", title: "Market structure & multiple timeframes", topics: ["Market structure", "Multiple timeframes"],
      blocks: [
        { t: 'md', md: `### Pullback or reversal? The eternal question
Every trend has counter-moves. The evidence-based checklist for "healthy pullback" vs "the turn":
- **Depth**: pullbacks retracing 30-50% of the last leg are routine; 80%+ retraces question the trend.
- **Volume**: pullbacks on LIGHT volume = holders aren't selling (healthy). Heavy volume down-legs = distribution.
- **Speed/character**: slow drift down = rest. Violent, expanding red candles = character change — respect it.
- **Structure**: above the last higher low, the uptrend is innocent until proven guilty. Below it, guilty.

### Multiple timeframe analysis (the pro workflow)
Check three timeframes, always in this order:
1. **Higher TF (context)** — e.g., daily: what's the tide? Trend direction and major levels.
2. **Trading TF (setup)** — e.g., 1h: your actual pattern/structure.
3. **Lower TF (trigger)** — e.g., 5m: precision entry, tighter stop.

**The golden rule: trade lower-timeframe signals in the DIRECTION of the higher-timeframe trend.** A 5-minute buy signal within a daily uptrend has the tide behind it. The same signal against a daily downtrend is surfing toward rocks. When timeframes conflict, the higher one usually wins — or best of all, no trade.` },
        { t: 'ascii', text: `  DAILY (tide)        1-HOUR (wave)          5-MIN (ripple)
      /\\  /            pullback to             hammer + reclaim
     /  \\/   ← UP      support in the   ←      = trigger. Stop
    /                  daily's uptrend         under 5m swing low.
   /
  ALIGNED: daily up + 1h dip + 5m turn = high-quality long`, cap: "Three lenses, one decision. Context → setup → trigger." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Market structure",
          q: "In an uptrend, the latest pullback: retraces 40% of the prior leg, on volume half the rally's volume, in slow small candles, holding above the last higher low. Verdict?",
          opts: [
            { text: "Textbook healthy pullback — a with-trend entry zone", why: "" },
            { text: "Confirmed reversal", why: "Every item on the checklist (depth, volume, character, structure) reads 'healthy.' There is zero reversal evidence here." },
            { text: "Impossible to say anything", why: "This is exactly the situation where the checklist speaks clearly — all four signs align." },
            { text: "A short opportunity", why: "Shorting a shallow, quiet pullback in an intact uptrend is fighting the tide at its strongest." }
          ],
          correct: 0,
          why: "Shallow + quiet + slow + structure intact = holders holding, sellers absent. These pullbacks are where trend traders earn their living: entry near support, stop under the higher low, target the trend's continuation.",
        },
        {
          t: 'mc', topic: "Multiple timeframes",
          q: "The daily chart is in a clear downtrend. Your 5-minute chart flashes a beautiful bullish setup. The professional default is…",
          opts: [
            { text: "Take it with full size — a setup is a setup", why: "You'd be surfing a ripple against the tide. Counter-higher-TF trades have materially worse odds and worse follow-through." },
            { text: "Skip it, take it only with reduced size and quick targets, or wait for daily conditions to improve", why: "" },
            { text: "Reverse it and short instead", why: "Blindly inverting a signal isn't analysis either — the 5m structure genuinely is bullish; it's just fighting context." },
            { text: "Flip a coin", why: "The timeframe hierarchy gives you a real, non-random answer: higher TF rules." }
          ],
          correct: 1,
          why: "Counter-trend scalps CAN work for experienced traders — small, fast, exceptions. The default that builds accounts: align the ripple with the tide, or don't trade.",
        },
        {
          t: 'match', topic: "Multiple timeframes",
          q: "Match the timeframe role to its job:",
          pairs: [
            ["Higher timeframe", "Context: tide direction and major levels"],
            ["Trading timeframe", "The setup you're actually trading"],
            ["Lower timeframe", "Precision trigger and tighter stop"],
            ["Conflicting timeframes", "Reduce size or skip — the higher TF usually wins"]
          ],
          why: "Always analyze top-down: context → setup → trigger."
        }
      ]
    }
  ],
  summary: `- Trendlines: 2 touches draw, 3 validate, forced lines lie. Channels add a target zone. Line break = warning; structure break = evidence.
- Healthy pullbacks are shallow, quiet, slow, and hold the last higher low. Character change (deep, loud, violent) = respect it.
- Multiple timeframes: higher = tide, trading = wave, lower = trigger. Trade WITH the tide; when lenses conflict, the higher one rules.`,
  cheatsheet: `- Pullback health check: depth <50%? volume light? candles small? higher low intact? All yes = healthy.
- Sequence: trendline break → lower low → reversal. Never skip stages.
- Channel top = with-trend profit zone, not a shorting invitation (in strong trends).
- Setup against higher-TF trend? Default = skip.`,
  mistakes: [
    "Force-drawing trendlines through candles to fit a bias",
    "Treating every trendline break as a reversal",
    "Shorting healthy quiet pullbacks in strong uptrends",
    "Taking 5-minute signals that fight the daily chart"
  ],
  flashcards: [
    { f: "Trendline", b: "Line under uptrend swing lows / over downtrend swing highs; 3rd touch validates" },
    { f: "Channel", b: "Trendline + parallel clone — the trend's lane with buy and target zones" },
    { f: "Healthy pullback", b: "Shallow (<50%), light volume, slow candles, higher low intact" },
    { f: "Character change", b: "Sudden shift to violent counter-trend candles/volume — early reversal tell" },
    { f: "Multiple timeframe analysis", b: "Higher TF = context, trading TF = setup, lower TF = trigger" },
    { f: "The tide rule", b: "Trade lower-TF signals in the higher-TF trend's direction" }
  ],
  challenge: `**Assignment:** Pick one trending stock. On the daily: mark trend + last higher low. On the hourly: find the current pullback and grade it with the 4-point health check. On the 15-minute: identify what a trigger would look like. Write the full trade plan (entry, stop, target) even if you never take it.`
});

/* ================= LEVEL 8 ================= */
COURSE.levels.push({
  id: 8, title: "Support & Resistance", icon: "🧱",
  lessons: [
    {
      id: "8-1", title: "Why levels exist — and finding real ones", topics: ["Support & resistance"],
      blocks: [
        { t: 'md', md: `### The psychology that builds walls
**Support** = a zone where buying has repeatedly overwhelmed selling. **Resistance** = the mirror. They exist because memory + regret create real orders (Level 4):
- Trapped buyers at a level sell "to get out even" when price returns → resistance.
- Buyers who missed the level bid for "a second chance" when price returns → support.
- Round numbers ($50, $100, $1000) attract orders simply because humans think in round numbers.

### Rules for REAL levels
- **Zones, not lines.** Support is a band (e.g., 98.50–100.20), never one price to the penny. Draw rectangles, not hairlines.
- **The fewer, the truer.** Mark only levels a child could spot from across the room: major swing highs/lows, multi-touch zones, gap edges, all-time highs. If your chart has 12 levels, you have 0 levels.
- **Touches + reactions matter**: a level that produced three sharp reversals is battle-tested.
- **Fresh > worn out.** Each test consumes the resting orders that make a level work. A 5th test of support is far more likely to break than the 2nd. Levels erode with use.

### Role reversal: the flip
Broken resistance becomes support (and vice versa). The trapped shorts above old resistance buy back at breakeven when price revisits; breakout buyers add at the retest. This **flip zone retest** is one of the highest-quality entries in all of trading: breakout → pullback to the old level → holds → enter with stop just beyond the zone.` },
        { t: 'chart', data: [[45,47,44.5,46.5],[46.5,48,46,47.5],[47.5,48.2,46.8,47],[47,48,46.5,47.8],[47.8,50.5,47.5,50.2],[50.2,51.5,49.8,51],[51,51.5,49.5,49.8],[49.8,50,48.2,48.5],[48.5,49.5,48,49.2],[49.2,52,48.9,51.7],[51.7,53.5,51.4,53.2],[53.2,54,52.5,53.6]],
          opts: { lines: [{ y: 48, label: "resistance → support (flip)", color: "#d29922" }], annotations: [{ index: 8, text: "retest holds = entry", above: false }] },
          cap: "The flip: resistance near 48 breaks, price pulls back to retest it as support, holds, and the trend continues." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Support & resistance",
          q: "Why should support be drawn as a ZONE rather than an exact price line?",
          opts: [
            { text: "Because charts are inaccurate", why: "Chart data is accurate — human order placement is what's fuzzy." },
            { text: "Because the orders creating support cluster across a band of prices, not one tick", why: "" },
            { text: "To make charts prettier", why: "It's about representing reality, not aesthetics." },
            { text: "Zones and lines are identical in practice", why: "Traders using hairlines get shaken out by normal wick-pierces that zone-thinkers calmly hold through." }
          ],
          correct: 1,
          why: "Thousands of traders place orders 'around 100' — at 99.60, 100.00, 100.35... The result is a band of demand. Expect wicks INTO the zone; judge candles by where they CLOSE relative to it.",
        },
        {
          t: 'mc', topic: "Support & resistance",
          q: "A support zone has now been tested five times in three weeks, each bounce weaker than the last. What's the sophisticated read?",
          opts: [
            { text: "Five tests = super-strong support", why: "Popular myth. Each test CONSUMES the buy orders resting there. Weakening bounces = demand draining away." },
            { text: "The level is eroding — each test consumed demand; a break is increasingly likely", why: "" },
            { text: "Tests don't affect a level's strength", why: "Levels are piles of finite orders, not force fields. Use depletes them." },
            { text: "Buy with a wider stop", why: "Widening risk into a visibly eroding level is backwards — this is where you'd tighten or step aside." }
          ],
          correct: 1,
          why: "Think of support as a stack of buy orders. Every test fills some. Sharp first bounces = deep stack; feeble fifth bounce = nearly empty. Fresh levels bounce; worn levels break.",
          retry: { q: "Which support test would you trust MOST?", opts: ["The 6th test this month", "The 1st retest of a freshly flipped level with a sharp prior reaction", "A level touched once two years ago", "A line drawn through the middle of candles"], correct: 1, why: "Fresh flip retests combine trapped-trader psychology with an undepleted order stack." }
        },
        {
          t: 'mc', topic: "Support & resistance",
          q: "Price breaks above 6-month resistance at $80 on strong volume, runs to $85, then pulls back to $80.30 and prints a hammer. What is this setup?",
          opts: [
            { text: "A failed breakout — sell everything", why: "A pullback TO the breakout level is normal and healthy. Failure = closing back BELOW the zone, which hasn't happened." },
            { text: "The classic flip-zone retest: old resistance acting as new support, with a rejection candle as trigger", why: "" },
            { text: "A double top", why: "A double top needs two failed attempts at the SAME high; this is a breakout + retest." },
            { text: "Random noise", why: "Break → retest → hold is arguably the most well-documented repeatable sequence in technical trading." }
          ],
          correct: 1,
          why: "Everything stacks: broken level (trapped shorts fuel), retest (second-chance buyers), hammer (Level 5 trigger), defined risk (stop under the zone). This confluence entry should become a core setup in your playbook.",
        }
      ]
    },
    {
      id: "8-2", title: "Fibonacci, pivots & confluence", topics: ["Fibonacci & confluence"],
      blocks: [
        { t: 'md', md: `### Fibonacci retracement — the honest version
Stretch the tool from a swing low to swing high; it marks retracement levels at **38.2%, 50%, 61.8%**. Why might they work? Partly crowd behavior (pullbacks tend to be partial, not total), hugely because *millions of traders place orders at these exact levels* — self-fulfilling again. Treat fibs as **zones of interest**, not magic. The 38-62% band is really one big idea: "healthy pullbacks retrace part, not all" — which you already learned in Level 7.

### Pivot points
Formula-derived levels (from yesterday's high/low/close) that many day traders and algos watch: a central pivot plus R1/R2 above and S1/S2 below. Their power source is identical: shared attention creates real orders.

### Confluence: the actual secret of levels
A level matters in proportion to HOW MANY independent reasons point at it. The A+ zones are where several stack:
- Prior swing low ✚ 61.8% fib ✚ rising 50 SMA ✚ round number ✚ high-volume node
Each additional reason = more resting orders = stronger reaction. Professional level-work is a search for confluence, not a search for more tools.` },
        { t: 'tip', md: `Practical workflow: mark the 2-4 obvious structural levels FIRST (swings, flips, gaps). Only then overlay fibs/pivots/MAs and note where they AGREE with structure. Structure is the meal; fibs are seasoning. Never trade seasoning alone.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Fibonacci & confluence",
          q: "A pullback approaches an area where the 61.8% fib, a prior breakout level, the rising 50 SMA and $50.00 all coincide. Why is this zone genuinely powerful?",
          opts: [
            { text: "Because 61.8% is a magic universal constant", why: "The golden-ratio mysticism is marketing. Nothing in market microstructure obeys it inherently." },
            { text: "Because multiple independent reasons put REAL resting orders from different trader tribes in one zone", why: "" },
            { text: "It isn't — more lines never help", why: "More arbitrary lines don't help; more AGREEING reasons at one zone genuinely do — they represent distinct pools of orders." },
            { text: "Because the 50 SMA controls prices", why: "No indicator controls price; watchers' orders do." }
          ],
          correct: 1,
          why: "Fib traders, breakout-retest traders, MA-pullback traders and round-number bidders are DIFFERENT populations. When one zone attracts all four tribes' orders, the demand there is real and layered. Confluence = stacked order flow.",
        },
        {
          t: 'mc', topic: "Fibonacci & confluence",
          q: "In a healthy uptrend, price retraces 45% of the last rally leg and stabilizes. Per fib/pullback logic this is…",
          opts: [
            { text: "A broken trend — too deep", why: "45% sits comfortably inside the normal 38-62% pullback band." },
            { text: "Normal, healthy retracement territory — a with-trend entry hunting ground", why: "" },
            { text: "Meaningless without an exact 61.8% touch", why: "Fib levels are zones of interest, not tripwires needing exact touches." },
            { text: "A guaranteed bounce point", why: "No level guarantees anything — levels define where to LOOK for triggers and place stops, not certainties." }
          ],
          correct: 1,
          why: "The whole fib apparatus reduces to: partial retraces (roughly 1/3 to 2/3) are healthy; full retraces question the trend. Look for Level-5 triggers in the zone, risk defined below it.",
        }
      ]
    }
  ],
  summary: `- Levels are made of memory and regret: trapped traders and second-chance buyers place real orders at remembered prices.
- Draw ZONES, few and obvious. Fresh levels beat worn ones — every test drains the order stack.
- The flip-zone retest (break → pullback → hold) is a cornerstone professional entry.
- Fibs and pivots work mostly because everyone watches them. Their real use is CONFLUENCE with structure — stacked independent reasons = stacked real orders.`,
  cheatsheet: `- Only mark levels visible from across the room. >6 levels = start deleting.
- Judge zones by CLOSES, expect wick-pierces.
- Best entry sequence: breakout (volume!) → retest of flip zone → rejection candle → stop beyond zone.
- Healthy pullback band ≈ 38-62% of the prior leg.
- Confluence ranking: structure > flips > MAs/fibs/pivots/round numbers (as confirmation).`,
  mistakes: [
    "Hairline levels and getting wicked out of good trades",
    "Believing 'more tests = stronger support' (it's the opposite)",
    "Trading fib levels with no structural reason at the same zone",
    "Chasing breakouts instead of waiting for the retest"
  ],
  flashcards: [
    { f: "Support", b: "A zone where demand has repeatedly overwhelmed supply" },
    { f: "Resistance", b: "A zone where supply has repeatedly overwhelmed demand" },
    { f: "Role reversal (flip)", b: "Broken resistance becomes support and vice versa — trapped traders power it" },
    { f: "Flip-zone retest", b: "Breakout → pullback to the old level → hold = high-quality entry" },
    { f: "Level erosion", b: "Each test consumes resting orders; worn levels break" },
    { f: "Fibonacci retracement", b: "38.2/50/61.8% pullback zones — crowd-watched partial-retrace markers" },
    { f: "Pivot points", b: "Formula levels from yesterday's H/L/C, watched intraday" },
    { f: "Confluence", b: "Multiple independent reasons pointing at one zone — stacked real orders" }
  ],
  challenge: `**Assignment:** On a daily chart of a liquid stock, mark a maximum of 4 zones (rectangles!). For each: why does it exist (swing? flip? gap?), how many tests, how sharp were the reactions, and is it fresh or eroding? Then find ONE confluence zone where structure + an MA or fib agree. That zone is where you'd stalk an entry.`
});
