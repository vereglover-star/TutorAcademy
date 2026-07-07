/* Levels 13-16: Swing Trading, Options Trading, Advanced Options, Strategy Building */
window.COURSE = window.COURSE || { levels: [] };

/* ================= LEVEL 13 ================= */
COURSE.levels.push({
  id: 13, title: "Swing Trading", icon: "🌊",
  lessons: [
    {
      id: "13-1", title: "The swing trader's game", topics: ["Swing trading basics"],
      blocks: [
        { t: 'md', md: `### Days to weeks: the sweet spot for most humans
Swing trading holds positions 2 days to a few weeks, riding one "swing" of the daily/4h structure. Why it suits most people better than day trading:
- Decisions happen on DAILY charts, after market close, with a calm mind — not in 9:31am adrenaline.
- Compatible with a job. One hour an evening is genuinely enough.
- Fewer trades, lower costs, wider (more forgiving) noise tolerance, and the PDT rule doesn't apply.
- The trade-off: **overnight and weekend gap risk** (Level 3) is now a permanent roommate — managed by sizing, not stops.

### The core swing setups (all old friends by now)
**1. The trend pullback.** Daily uptrend (HH+HL), healthy pullback (Level 7's four-point check) into confluence support (Level 8) — enter on the daily reversal candle (Level 5), stop under the zone + ATR pad, target the prior high and beyond (1:2 R/R minimum).
**2. The breakout-retest.** Level 8's flip-zone entry on daily scale: base breakout on volume → first pullback to the flip zone → rejection candle → in.
**3. The range swing.** In established ranges: buy zone-bottom rejections, sell zone-top rejections, until the range breaks (then stop — the environment changed).

### Earnings: the swing trader's minefield
Every stock reports quarterly, and gaps of ±10-20% are routine. Non-negotiable habit: **know the earnings date of everything you hold.** Choices before a report: exit fully (cleanest while learning), trim to a size where a −20% gap is a shrug, or hedge with options (Level 15). "I forgot earnings was tonight" is a $2,000 sentence spoken by every new swing trader exactly once.` },
        { t: 'chart', data: [[95,98,94,97],[97,101,96.5,100],[100,104,99.5,103],[103,105,101,102],[102,103,99.5,100.2],[100.2,101.5,98.5,99.4],[99.4,100.5,98.2,100.1],[100.1,103.5,99.8,103],[103,107,102.5,106.4],[106.4,109,105.5,108.2]],
          opts: { lines: [{ y: 99, label: "prior breakout zone (flip)", color: "#d29922" }], annotations: [{ index: 6, text: "reversal candle at support", above: false }] },
          cap: "The bread-and-butter swing: uptrend, 3-day pullback into the flip zone, daily hammer, entry with stop under the zone." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Swing trading basics",
          q: "The single risk that swing traders accept and day traders don't is…",
          opts: [
            { text: "Commissions", why: "Swing traders pay FEWER commissions (fewer trades)." },
            { text: "Overnight/weekend gap risk — news can jump price straight past any stop", why: "" },
            { text: "The PDT rule", why: "Backwards — PDT constrains day traders; swing traders barely notice it." },
            { text: "Volatility", why: "Both face volatility; only one sleeps through news cycles while holding." }
          ],
          correct: 1,
          why: "Gap risk can't be stopped out of — it must be SIZED for: positions small enough that a surprise −20% gap hurts but never wounds. This is why swing position sizing runs more conservative than intraday.",
        },
        {
          t: 'mc', topic: "Swing trading basics",
          q: "Your swing long is up 8% after four days. Earnings are tomorrow night. Your original plan didn't mention earnings. Best lesson-and-action?",
          opts: [
            { text: "Hold — you're playing with house money", why: "'House money' is a bias (it's YOUR money now), and holding an unplanned binary event isn't a strategy, it's a coin flip with your week's profit." },
            { text: "The planning failure already happened (earnings dates go in the plan BEFORE entry); now de-risk: take profit fully or trim to gap-survivable size", why: "" },
            { text: "Double up before the report", why: "Adding size into a binary event you never planned for compounds the original error." },
            { text: "Buy more only if futures are green", why: "Overnight futures tell you nothing about this company's report." }
          ],
          correct: 1,
          why: "Earnings roulette with a profitable position converts a process win into a gamble. The deeper fix is upstream: the pre-entry checklist gains a line — 'earnings date: ___, plan for it: ___.'",
        },
        {
          t: 'match', topic: "Swing trading basics",
          q: "Match the swing setup to its trigger:",
          pairs: [
            ["Trend pullback", "Reversal candle at confluence support in a daily uptrend"],
            ["Breakout-retest", "First return to the flipped level after a volume breakout"],
            ["Range swing", "Rejection candles at established zone edges"],
            ["No setup", "Middle of a range, mid-pullback, no level in sight"]
          ],
          why: "The fourth row is the most profitable one to memorize: most of the time, the correct position is none."
        }
      ]
    },
    {
      id: "13-2", title: "Adding fundamentals & managing the swing", topics: ["Fundamentals & trade management"],
      blocks: [
        { t: 'md', md: `### A dash of fundamentals (swing-relevant only)
You don't need a finance degree — you need a filter for WHICH charts to trade:
- **Catalysts create swings**: earnings beats, guidance raises, sector news, analyst upgrades. A breakout WITH a catalyst has real fuel; a random no-news breakout more often fizzles.
- **Relative strength**: in a market dip, the stocks that FELL LEAST (or rose) are showing you where institutions are defending. Trade those on the rebound — leadership persists.
- **Simple quality screen** for long setups: real revenue growth? profitable or credibly heading there? not a bankruptcy meme? That's plenty. You're renting the stock for two weeks, not marrying it.
- **Float & short interest** (Levels 1/12): small float + high short interest = explosive but treacherous. Know what you're holding.

### Managing a swing trade, start to finish
1. **Entry day**: order placed, stop placed (a REAL order), size from the 1% formula, earnings date checked, thesis written in one sentence.
2. **While open**: check ONCE daily after the close. Intraday staring generates panic exits on noise that daily closes would have ignored. The daily close is your information unit.
3. **At +1R**: stop to breakeven (Level 10's rule).
4. **At target / +2R**: take half. Trail the rest under each new higher low.
5. **Exit triggers, any of**: stop hit (fine — planned), structure breaks (Level 4), thesis invalidated (catalyst reversed), or time stop — the move you predicted didn't happen within ~2x its expected window. Dead money is also a loss.
6. **After**: journal it — including the emotion column.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Fundamentals & trade management",
          q: "During a 5% market dip, Stock A fell 12%, Stock B fell 1%. The market turns back up. Relative-strength logic says…",
          opts: [
            { text: "Buy A — it's 'cheaper' and will bounce more", why: "A's deeper fall reveals weaker sponsorship — sellers overwhelmed its buyers. 'More beaten down' is not 'more spring-loaded'; usually it's just weaker." },
            { text: "Favor B — its resilience reveals institutional defense; leaders out of a dip tend to keep leading", why: "" },
            { text: "They're equal", why: "Their behavior under stress was the most unequal thing about them — that's exactly the information." },
            { text: "Short B for being overextended", why: "Shorting demonstrated strength in a recovering market is fighting both the stock AND the tide." }
          ],
          correct: 1,
          why: "Stress reveals sponsorship. When the tide went out, someone kept buying B — that someone is still there for the rebound. Relative strength is among the most robust effects in market history.",
        },
        {
          t: 'mc', topic: "Fundamentals & trade management",
          q: "Your swing position has gone sideways for 12 days; your thesis expected a move within 5. Nothing is 'wrong' — no stop hit, structure intact. The 'time stop' concept says…",
          opts: [
            { text: "Hold forever — no exit signal, no exit", why: "Capital sitting in a dead trade has a real cost: every day it's parked here, it can't take the setups that ARE moving." },
            { text: "Exit or reduce — the predicted move failing to arrive IS information, and idle capital has opportunity cost", why: "" },
            { text: "Add more to lower your basis", why: "Adding to a thesis the market keeps declining to confirm is doubling a bet you're currently losing on time." },
            { text: "Convert it to a long-term investment", why: "Level 1's original sin: rebranding a failed trade as an 'investment.'" }
          ],
          correct: 1,
          why: "Trades are predictions with expiry dates. 'It didn't go down' isn't success — the prediction was that it would go UP, by roughly WHEN. Time stops recycle capital from dead theses into live ones.",
        }
      ]
    }
  ],
  summary: `- Swing trading rides daily-chart swings over days-to-weeks: calmer decisions, job-compatible, but married to gap risk — managed by size, never stops.
- Three core setups: trend pullback, breakout-retest, range swing. All are prior levels' concepts on the daily.
- Know every holding's earnings date. Catalysts fuel breakouts; relative strength reveals institutional sponsorship.
- Manage by daily closes: breakeven at 1R, half off at 2R, trail structure, and let time stops recycle dead money.`,
  cheatsheet: `- Pre-entry checklist: trend? level? trigger candle? R/R ≥ 1:2? size via 1% formula? earnings date? thesis in one sentence?
- Check positions once daily, after the close. The daily close is the information unit.
- Dip leadership (fell least) = rebound watchlist.
- Time stop: expected move absent after ~2× its window → recycle the capital.`,
  mistakes: [
    "Holding unplanned positions through earnings",
    "Watching swing positions tick-by-tick and panic-exiting on intraday noise",
    "Buying the most beaten-down name instead of the most resilient",
    "Letting dead sideways trades squat on capital for weeks"
  ],
  flashcards: [
    { f: "Swing trading", b: "Holding 2 days-to-weeks to capture one daily-structure swing" },
    { f: "Gap risk management", b: "Sizing so a surprise ±20% overnight gap is survivable — stops can't help overnight" },
    { f: "Catalyst", b: "News event (earnings, guidance, upgrades) providing fuel for a swing" },
    { f: "Relative strength", b: "Outperformance vs market/sector under stress — reveals institutional sponsorship" },
    { f: "Float", b: "Shares actually available for public trading" },
    { f: "Time stop", b: "Exit when the predicted move doesn't arrive within its expected window" },
    { f: "House money effect", b: "Bias: treating recent profits as 'free' and gambling them — it's all your money" }
  ],
  challenge: `**Assignment:** Build a 5-stock swing watchlist right now: for each — daily trend state, nearest confluence zone, days until earnings, and relative strength vs SPY over the last month (eyeball is fine). Rank them. Write the full if-then plan for only the #1 name. This exact exercise, repeated weekly, is a swing trader's core workflow.`
});

/* ================= LEVEL 14 ================= */
COURSE.levels.push({
  id: 14, title: "Options Trading", icon: "🎟️",
  lessons: [
    {
      id: "14-1", title: "Calls & puts from zero", topics: ["Options basics"],
      blocks: [
        { t: 'md', md: `### The honest definition
An **option** is a contract giving its buyer the RIGHT (not obligation) to buy or sell 100 shares of a stock at a fixed price, until a deadline.
- **Call** = right to BUY at the **strike price**. You want the stock UP.
- **Put** = right to SELL at the strike. You want the stock DOWN (or you own shares and want insurance).
- **Premium** = what you pay for the contract. It's the most you can lose as a buyer.
- **Expiration** = the deadline. Options are melting assets — they die on a date.

### The rental-contract analogy (keep this one)
A call is like paying $2,000 for the right to buy a $500,000 house at $500,000 anytime this year. House jumps to $560,000 → your contract is worth ~$60,000 (30× your money — **leverage**). House stays flat or falls → you lose the $2,000. All of it. That asymmetry — capped loss, leveraged upside, near-certain decay if nothing happens — is the entire character of long options.

### Moneyness & value anatomy
For a call with strike $100:
- Stock $110 → **ITM** (in the money): $10 of hard **intrinsic value**.
- Stock $100 → **ATM** (at the money): $0 intrinsic — pure hope.
- Stock $90 → **OTM** (out of the money): $0 intrinsic — hope at a discount.

**Premium = intrinsic value + extrinsic value.** Extrinsic ("time value") is what you pay for possibility: more time and more expected volatility = more extrinsic. Extrinsic melts to ZERO by expiration — only intrinsic survives. That melt is **theta decay**, and it accelerates in the final weeks. Whoever owns extrinsic value is in a race against the clock.` },
        { t: 'payoff', series: [
          { points: [[80,-500],[100,-500],[105,0],[120,1500]], color: '#3fb950', label: 'Long call (K=100, paid $5)' },
          { points: [[80,2000],[95,500],[100,-300],[120,-300]], color: '#f85149', label: 'Long put (K=100, paid $3)' }
        ], opts: { width: 620, height: 280 }, cap: "Payoff at expiration per contract (100 shares). Flat segments = your maximum loss: the premium. Break-even = strike ± premium." },
        { t: 'md', md: `### Read the diagram like a pro
- The **long call** loses exactly $500 (its premium) everywhere below $100, breaks even at $105 (strike + premium!), and wins unboundedly above.
- Note the break-even: the stock rising isn't enough — it must rise PAST strike + premium by expiration. Stocks that "went up like you predicted" still kill call buyers via this gap. Being right about direction is only a third of an options trade: **direction, magnitude, and deadline** — you must be right about all three.` }
      ],
      alt: [
        { label: "Like I'm 15", md: `A call option is a pre-order coupon. You pay $5 for a coupon that lets you buy the new console for $500 anytime in the next 3 months, no matter what the store charges. If it starts selling for $600, your coupon is worth $100 (and you only paid $5!). If the console price stays $500 or drops, your coupon expires worthless — you're out the $5. A put is the reverse coupon: the right to SELL yours at a locked price — insurance against the price crashing.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Options basics",
          q: "You buy a $50-strike call for $2.00 ($200/contract). At expiration the stock is $51.50. What happened?",
          opts: [
            { text: "You profited — the stock is above the strike", why: "Above strike, yes: it's ITM with $1.50 intrinsic. But you PAID $2.00. Value at expiry $1.50 − cost $2.00 = −$0.50. Right direction, wrong magnitude." },
            { text: "You lost $50: the option is worth $1.50 intrinsic but cost $2.00 — direction right, magnitude insufficient", why: "" },
            { text: "You lost the full $200", why: "Not the whole premium — the $1.50 intrinsic survives. Loss = $200 − $150 = $50." },
            { text: "You made $150", why: "That ignores what you paid. Profit = value − cost, always." }
          ],
          correct: 1,
          why: "Break-even = strike + premium = $52. Stock at $51.50 = up, ITM, and still a losing trade. This is THE lesson call buyers learn expensively: the premium raises the bar your prediction must clear.",
          retry: { q: "Same call ($50 strike, $2 premium). Stock finishes at $55. Profit per contract?", opts: ["$500", "$300", "$200", "$50"], correct: 1, why: "Intrinsic $5 − premium $2 = $3/share = $300. The math is always (finish − strike − premium) × 100 for ITM calls." }
        },
        {
          t: 'mc', topic: "Options basics",
          q: "Which position has UNLIMITED risk?",
          opts: [
            { text: "Buying a call", why: "Buyer's max loss = premium. Always." },
            { text: "Buying a put", why: "Same — premium is the cap." },
            { text: "SELLING a call without owning the stock (naked call)", why: "" },
            { text: "All options positions are capped", why: "Buyers are capped. SELLERS of uncovered calls face a stock that can rise without limit — they must deliver shares at any price." }
          ],
          correct: 2,
          why: "Option SELLERS take the other side of the coupon: they collect the premium and assume the obligation. A naked call seller owes 100 shares at the strike no matter how high the stock flies — the uncapped nightmare (remember Level 10's System B: steady small wins, occasional catastrophe). Selling options isn't evil — it just demands defined-risk structures (Level 15).",
        },
        {
          t: 'match', topic: "Options basics",
          q: "Stock trades at $80. Classify each option:",
          pairs: [
            ["$70-strike call", "ITM — $10 intrinsic value"],
            ["$90-strike call", "OTM — pure extrinsic value"],
            ["$90-strike put", "ITM — $10 intrinsic value"],
            ["$80-strike call", "ATM — at the money"]
          ],
          why: "Calls are ITM below the stock price; puts are ITM above it. Drill until instant."
        },
        {
          t: 'fill', topic: "Options basics",
          q: "Premium = ____ value + extrinsic value.",
          a: ["intrinsic"],
          why: "Intrinsic = real, locked-in value if exercised now. Extrinsic = the melting price of time and possibility."
        }
      ]
    },
    {
      id: "14-2", title: "The Greeks & implied volatility", topics: ["Greeks & IV"],
      blocks: [
        { t: 'md', md: `### The Greeks: your option's instrument panel
- **Delta (Δ)** — price sensitivity: how much the option moves per $1 of stock move. A 0.60-delta call gains ~$0.60 per $1 up. Doubles as a rough probability gauge: ~0.60 delta ≈ ~60% chance of expiring ITM. (Deep ITM → delta ~1, behaves like stock; far OTM → delta ~0.05, behaves like a lottery ticket.)
- **Gamma (Γ)** — delta's accelerator: how fast delta itself changes. Explodes near expiration for ATM options — why 0-days-to-expiry options behave like nitroglycerin.
- **Theta (Θ)** — the daily rent: dollars your option loses per day from time decay. Buyers PAY theta; sellers COLLECT it. Accelerates brutally in the last 2-3 weeks.
- **Vega (V)** — sensitivity to implied volatility changes. Long options are long vega (IV up = your option gains); short options are short vega.
- **Rho** — interest-rate sensitivity. Ignorable at your stage.

### Implied volatility: the price of possibility
**IV** is the market's forecast of future movement, baked into the premium. High IV = expensive options; low IV = cheap. It is mean-reverting and event-driven — which creates the most important options trap:

**IV crush.** Before earnings, IV inflates (a big move is expected). The report drops, uncertainty resolves, IV collapses instantly. The stock can move IN YOUR DIRECTION and your option still loses — the vega loss outweighs the delta gain. Every quarter, thousands of traders buy calls before earnings, watch the stock rise 4%, and open their account to a red position. The move was real; it was just *smaller than the priced-in expectation*.

**The rule that falls out:** compare an option's IV to its own history (IV rank). Prefer BUYING options when IV is low, and SELLING premium (defined-risk, Level 15) when IV is high. Buying high-IV options = buying umbrellas mid-hurricane, at hurricane prices.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Greeks & IV",
          q: "You buy calls the day before earnings. The stock beats and rises 4% next morning — but your calls are DOWN 20%. What happened?",
          opts: [
            { text: "The broker made an error", why: "No error — this outcome is so common it has a name." },
            { text: "IV crush: the uncertainty premium collapsed after the report; vega losses swamped the delta gains from a smaller-than-priced-in move", why: "" },
            { text: "Theta decay from one day", why: "One day's theta stings but doesn't cause −20% on a 4% favorable move. The vega collapse does." },
            { text: "Options don't track stocks", why: "They track precisely — through delta AND vega AND theta simultaneously. All three voted; vega won." }
          ],
          correct: 1,
          why: "Pre-earnings premium priced in (say) a ±8% move. A +4% move UNDERPERFORMED the priced expectation, so possibility-value evaporated. Buying options is a bet against the priced-in move, not just a bet on direction.",
        },
        {
          t: 'mc', topic: "Greeks & IV",
          q: "Which option loses value fastest to time decay (theta)?",
          opts: [
            { text: "Deep ITM call, 6 months out", why: "Mostly intrinsic value — little extrinsic to melt, and slowly." },
            { text: "ATM option with 10 days left", why: "" },
            { text: "Far OTM call, 2 years out (LEAPS)", why: "Long-dated decay is glacial — that's why LEAPS exist (Level 15)." },
            { text: "All identical", why: "Theta concentrates violently in near-dated, at-the-money extrinsic value." }
          ],
          correct: 1,
          why: "Theta feasts where extrinsic value is maximal (ATM) and time is scarcest (near expiry). Holding short-dated ATM/OTM longs is renting the most expensive real estate in finance by the day.",
        },
        {
          t: 'match', topic: "Greeks & IV",
          q: "Match the Greek to what it measures:",
          pairs: [
            ["Delta", "Option move per $1 stock move (≈ ITM probability)"],
            ["Gamma", "How fast delta itself changes"],
            ["Theta", "Daily loss to time decay"],
            ["Vega", "Sensitivity to implied volatility changes"]
          ],
          why: "Every options P/L is these four forces voting simultaneously. Know whose side each is on."
        }
      ]
    }
  ],
  summary: `- Options = rights (buyers, risk capped at premium) vs obligations (sellers, potentially uncapped — naked calls worst). Calls bet up, puts bet down or insure.
- Premium = intrinsic + extrinsic; extrinsic melts to zero (theta). Break-even = strike ± premium — direction alone doesn't pay; you need direction + magnitude + deadline.
- Greeks: delta (speed/probability), gamma (acceleration), theta (rent), vega (volatility exposure).
- IV is the price of possibility: buy when historically low, sell (defined-risk) when high. Earnings IV crush punishes even correct directional calls.`,
  cheatsheet: `- Call break-even = strike + premium · Put break-even = strike − premium
- ITM: call = stock>strike · put = stock<strike
- Buyers: pay theta, long vega. Sellers: collect theta, short vega.
- Delta ≈ probability of ITM. ATM near expiry = max gamma + max theta = nitro.
- Pre-earnings long options fight IV crush — the move must beat the PRICED move.`,
  mistakes: [
    "Buying weekly OTM options as lottery tickets (max theta, low delta)",
    "Judging by direction only — forgetting the break-even includes premium",
    "Buying calls into earnings without understanding IV crush",
    "Selling naked calls before understanding uncapped obligations"
  ],
  flashcards: [
    { f: "Call option", b: "Right to BUY 100 shares at the strike until expiration" },
    { f: "Put option", b: "Right to SELL 100 shares at the strike until expiration" },
    { f: "Premium", b: "The option's price — a buyer's maximum loss" },
    { f: "Strike price", b: "The fixed transaction price the contract locks in" },
    { f: "Intrinsic value", b: "In-the-money amount — survives to expiration" },
    { f: "Extrinsic (time) value", b: "The melting price of time + possibility" },
    { f: "ITM / ATM / OTM", b: "In / at / out of the money vs current stock price" },
    { f: "Delta", b: "Move per $1 of stock; rough ITM probability" },
    { f: "Gamma", b: "Rate of change of delta — explodes ATM near expiry" },
    { f: "Theta", b: "Daily time decay — buyers pay it, sellers collect it" },
    { f: "Vega", b: "Sensitivity to IV changes" },
    { f: "Implied volatility (IV)", b: "Market's priced-in movement forecast; mean-reverting" },
    { f: "IV crush", b: "Post-event IV collapse that can beat a correct directional bet" },
    { f: "Assignment", b: "Seller's obligation being exercised — shares called away or put to you" }
  ],
  challenge: `**Assignment:** Open any free option chain (broker demo or public site). For one liquid stock: find an ATM call ~30 days out. Record: premium, intrinsic vs extrinsic split, delta, theta, IV. Compute break-even. Then answer: how much must the stock move, by when, just for this trade to break even — and what does theta cost you per week of waiting?`
});

/* ================= LEVEL 15 ================= */
COURSE.levels.push({
  id: 15, title: "Advanced Options", icon: "🧩",
  lessons: [
    {
      id: "15-1", title: "Income & insurance: covered calls, CSPs, protective puts", topics: ["Income strategies"],
      blocks: [
        { t: 'md', md: `### Flipping to the seller's side (safely)
Level 14 showed buyers racing theta. These three strategies put theta on YOUR side — with defined, understood risk. They're the workhorses of practical options use.

**Covered call** — own 100 shares, sell a call against them. You collect the premium (income); in exchange you cap your upside at the strike. If the stock soars, shares get "called away" at the strike (you still profit up to there + premium). Risk profile = still ~owning stock, minus a small cushion. Best on stocks you'd happily sell at the strike anyway.

**Cash-secured put (CSP)** — sell a put while holding cash to buy 100 shares at the strike. Two outcomes, both pre-agreed: stock stays up → keep the premium; stock falls through the strike → you buy shares at the strike (at a discount to where it was, minus premium). Golden rule: **only sell CSPs on stocks you genuinely want to own at that price.** Selling puts on junk for "free income" is how the strategy gets people hurt.

**Protective put** — own shares, buy a put as insurance. Caps your downside at the strike, costs the premium (like any insurance). The correct tool for holding through binary events (earnings, Level 13) when exiting isn't desired. Insurance costs most exactly when you want it most (high IV) — buy protection when things are calm, not mid-panic.` },
        { t: 'payoff', series: [
          { points: [[70,-2200],[100,800],[110,800],[130,800]], color: '#3fb950', label: 'Covered call (own @92, sold 100C for $8)' },
          { points: [[70,-2600],[96,0],[100,400],[130,400]], color: '#d29922', label: 'CSP (sold 100P for $4)' }
        ], opts: { width: 620, height: 280 }, cap: "Seller-side shapes: capped upside, premium cushion, stock-like downside. Compare with Level 14's buyer shapes." },
        { t: 'md', md: `### The wheel (a popular combo)
Sell CSPs on a stock you want → if assigned, you own shares at a discount → sell covered calls against them → if called away, back to CSPs. Income at every step. It works — as long as the underlying is something you'd hold through a drawdown, because the strategy's real risk is simply: **you own a stock that keeps falling** (premiums soften, never save).` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Income strategies",
          q: "You own 100 shares at $92 and sell a $100 call for $3. The stock rockets to $120 at expiration. Your result?",
          opts: [
            { text: "You ride it to $120 plus keep the $3", why: "The sold call is an obligation: your shares WILL be called away at $100. The $20 of extra upside belongs to the call's buyer." },
            { text: "Shares called away at $100: profit = $8 (92→100) + $3 premium = $11/share — a fine outcome that still stings watching $120 print", why: "" },
            { text: "You lose money", why: "You made $1,100 on the position. The 'loss' is only opportunity cost above $100 — real emotionally, imaginary financially." },
            { text: "You owe the buyer $2,000 cash", why: "Covered = the shares ARE your settlement. Delivering them at $100 fulfills everything; no naked cash liability exists." }
          ],
          correct: 1,
          why: "Covered calls trade away tail upside for certain income. The classic mistake isn't financial — it's psychological: regret at capped winners leading to selling calls on nothing, or worse, naked calls. Sell covered calls at strikes you'd genuinely be content selling at.",
        },
        {
          t: 'mc', topic: "Income strategies",
          q: "The safest candidate for a cash-secured put is…",
          opts: [
            { text: "A meme stock with 180% IV — the premium is huge!", why: "The premium is huge BECAUSE assignment into a collapsing stock is likely. CSP sellers eat stock-like downside; junk underneath = junk outcome." },
            { text: "A quality stock you already wanted to buy, at a strike you'd consider a good entry, sized for full assignment", why: "" },
            { text: "Any stock, if the premium is over $5", why: "Premium size is compensation for risk, not a safety signal — the fattest premiums sit atop the biggest risks." },
            { text: "A stock you'd never want to own", why: "The strategy's floor outcome IS owning it. Never sell a put on a stock you don't want at that price." }
          ],
          correct: 1,
          why: "The CSP litmus test: 'If I get assigned, am I pleased?' Yes → it's a paid limit order. No → it's picking up pennies in front of the steamroller.",
        },
        {
          t: 'match', topic: "Income strategies",
          q: "Match the strategy to its job:",
          pairs: [
            ["Covered call", "Income from shares you own; upside capped at strike"],
            ["Cash-secured put", "Paid to wait for your buy price"],
            ["Protective put", "Insurance floor under shares you keep"],
            ["The wheel", "CSP → assignment → covered calls → repeat"]
          ],
          why: "All three are theta-collecting or risk-defining structures on stocks you actually want — that qualifier does all the safety work."
        }
      ]
    },
    {
      id: "15-2", title: "Spreads: verticals, condors, and friends", topics: ["Spreads"],
      blocks: [
        { t: 'md', md: `### The spread idea: buy one option, sell another — sculpt the risk
**Vertical spreads** (same expiry, different strikes) are the foundation:
- **Bull call spread (debit)**: buy the $100 call, sell the $110 call. Costs less than the naked call (the sold leg pays part), caps profit at $110. Max loss = net debit; max gain = width − debit. The sold leg also offsets theta and IV-crush pain — verticals are how directional options bets SHOULD usually be expressed.
- **Bull put spread (credit)**: sell the $95 put, buy the $90 put. Collect a credit; profit if the stock stays ABOVE $95 (up, flat, even slightly down all win). Max loss = width − credit, fully defined. This is 'selling premium' with a seatbelt — the retail-appropriate version of Level 14's seller side.
- Bear versions mirror both directions.

**Iron condor** = a put credit spread below the market + a call credit spread above it. You profit if price stays INSIDE the range while theta melts both sides. The trade is: high win rate, small wins, defined-but-larger max loss — a System-B-shaped profile (Level 10!) that's only sustainable because losses are CAPPED and sized. Best deployed when IV is high (rich premiums) on range-bound underlyings.

**Straddle/strangle** (buy both a call and a put): a bet on MOVEMENT, direction unknown — you need a move bigger than the combined premiums (which, pre-event, price that move in… recall IV crush). Selling them naked is uncapped in both directions — leave that to well-capitalized desks.

**Calendars** (sell near-dated, buy far-dated, same strike): harvest fast near-term theta against slow far-term theta. **LEAPS** (1-2+ year options): deep-ITM high-delta LEAPS behave like discounted stock — a defined-risk substitute for share ownership; the sane version of 'options for the long run.'

**Butterflies**: a narrow-bodied, cheap, high-payoff bet that price PINS a specific level — precision tools for later in your journey.` },
        { t: 'payoff', series: [
          { points: [[80,-300],[100,-300],[110,700],[130,700]], color: '#3fb950', label: 'Bull call spread 100/110 (debit $3)' },
          { points: [[70,-380],[90,-380],[95,120],[105,120],[110,-380],[130,-380]], color: '#bc8cff', label: 'Iron condor 90/95/105/110 (credit $1.2)' }
        ], opts: { width: 640, height: 300 }, cap: "Sculpted risk: the vertical caps both ends; the condor profits in the middle while both tails are strictly capped." }
      ],
      quiz: [
        {
          t: 'mc', topic: "Spreads",
          q: "Versus buying a naked call, a bull call spread trades away ____ in exchange for ____.",
          opts: [
            { text: "Defined risk … unlimited profit", why: "Backwards on both ends: the naked call already had defined risk (premium); the spread CAPS profit." },
            { text: "Upside above the short strike … lower cost, less theta bleed, and less IV-crush exposure", why: "" },
            { text: "Nothing … everything", why: "Every option structure is a trade-off; spreads are no exception." },
            { text: "Time value … more gamma", why: "Word salad — the actual exchange is capped upside for cheaper, better-behaved exposure." }
          ],
          correct: 1,
          why: "The sold leg finances the bought leg: less capital at risk, the short leg's theta offsets yours, and vega exposure shrinks. Most single-leg call buys that fail (Level 14's break-even gap) would have succeeded as spreads.",
        },
        {
          t: 'mc', topic: "Spreads",
          q: "When does an iron condor make the most sense?",
          opts: [
            { text: "Before earnings on a volatile mover", why: "Condors LOSE when price escapes the range — parking one in front of a scheduled binary gap is condor suicide (well… at least the loss is capped)." },
            { text: "On a range-bound underlying when IV is HIGH — rich premiums, wide breakevens, and you profit as time passes inside the range", why: "" },
            { text: "On a stock in a strong breakout trend", why: "Trending price seeks one of your short strikes — the exact loss scenario." },
            { text: "When IV is at yearly lows", why: "Low IV = thin premiums for the same capped-loss risk — poor pay for the trade." }
          ],
          correct: 1,
          why: "Condors monetize two course themes at once: range-bound environments (Level 6/7 diagnosis) and expensive IV mean-reverting (Level 14). Sell possibility when it's overpriced and the chart agrees price is going nowhere.",
        },
        {
          t: 'mc', topic: "Spreads",
          q: "A deep-ITM 0.85-delta LEAPS call (18 months out) most resembles…",
          opts: [
            { text: "A lottery ticket", why: "That's the far-OTM weekly. This is its opposite on every axis." },
            { text: "Owning ~85 shares per contract, at a fraction of the capital, with loss capped at the premium and glacial theta", why: "" },
            { text: "An iron condor", why: "Condors are range bets; deep LEAPS are directional stock substitutes." },
            { text: "A covered call", why: "No shares are owned or covered here — it's a long-dated, high-delta long." }
          ],
          correct: 1,
          why: "High delta = stock-like movement; long dating = negligible daily theta; premium = built-in maximum loss. The most 'investing-like' options structure — commonly used as capital-efficient share replacement.",
        }
      ]
    }
  ],
  summary: `- Seller-side workhorses: covered calls (income, capped upside), CSPs (paid limit orders — only on stocks you want), protective puts (insurance, priced by fear).
- Verticals sculpt directional bets: debit spreads cut cost/theta/vega pain for capped upside; credit spreads sell premium with a seatbelt.
- Iron condors monetize high IV + range-bound charts; straddles bet on movement (against the priced move); deep-ITM LEAPS ≈ defined-risk stock.
- Every structure is a deliberate trade-off. If you can't draw the payoff diagram from memory, you don't trade it yet.`,
  cheatsheet: `- Covered call test: happy selling at the strike? CSP test: happy buying at the strike?
- Directional options default: vertical spread, not naked long.
- IV high → structures that SELL premium (credit spreads, condors). IV low → structures that BUY it (debit spreads, straddles, LEAPS).
- Max loss must be known, in dollars, before entry — for every structure, every time.`,
  mistakes: [
    "Selling CSPs on stocks you'd hate to own for the premium's sake",
    "Regret-driven graduation from covered calls to naked calls",
    "Iron condors placed across earnings dates",
    "Buying straddles at peak pre-event IV (paying for the move that's already priced)",
    "Trading structures whose payoff diagram you can't sketch"
  ],
  flashcards: [
    { f: "Covered call", b: "Own 100 shares + sell a call: income now, upside capped at strike" },
    { f: "Cash-secured put", b: "Sell a put + hold cash to buy at strike: paid to wait for your price" },
    { f: "Protective put", b: "Shares + long put: insurance floor at the strike" },
    { f: "Vertical spread", b: "Buy one strike, sell another (same expiry) — sculpted, defined risk" },
    { f: "Debit vs credit spread", b: "Pay net (directional, capped) vs collect net (profit if level holds)" },
    { f: "Iron condor", b: "Credit spreads above AND below: profit inside the range, capped tails" },
    { f: "Straddle / strangle", b: "Long call + put: betting realized movement beats the priced move" },
    { f: "Calendar spread", b: "Sell near-dated, buy far-dated: harvesting theta's time asymmetry" },
    { f: "LEAPS", b: "1-2+ year options; deep-ITM high-delta ones ≈ defined-risk stock substitute" },
    { f: "The wheel", b: "CSP → assignment → covered call → called away → repeat" }
  ],
  challenge: `**Assignment:** Draw (by hand) the expiration payoff diagrams for: (1) a covered call, (2) a bull put spread, (3) an iron condor, (4) a long straddle — labeling max profit, max loss and break-evens with real numbers you pick. Then, for a stock you follow, state today's best-fit structure given its IV (high/low vs its year) and chart state (trend/range) — and justify it in two sentences.`
});

/* ================= LEVEL 16 ================= */
COURSE.levels.push({
  id: 16, title: "Strategy Building", icon: "🏗️",
  lessons: [
    {
      id: "16-1", title: "What an edge actually is", topics: ["Edge & strategy design"],
      blocks: [
        { t: 'md', md: `### Edge, precisely defined
An **edge** is a repeatable condition under which your expected value is positive (Level 10's equation with a plus sign) — for a reason you can ARTICULATE. No articulable reason = no edge, just a pattern that fit the past.

Real, durable edge sources available to retail traders:
- **Behavioral**: other humans predictably panic, chase, and anchor (Levels 4, 8, 11). Fading panic at support, buying flip-zone retests — these monetize permanent human wiring.
- **Structural**: forced flows — squeezed shorts must buy (Level 12), stopped-out traders must sell (Level 9's raids), passive funds must rebalance. 'Must' is the strongest word in markets.
- **Selection/patience**: you don't have to trade. Waiting for confluence (Level 8) while others must stay busy is a real edge — the retail superpower (Level 2).
- **Timeframe arbitrage**: institutions can't take a $4,000 two-week swing trade; you can. You're harvesting fruit too small for them to pick.

What is NOT an edge: an indicator combo with no rationale, a guru's alerts, 'I'm usually right,' or anything whose entire evidence is one good month.

### The strategy document: if it's not written, it doesn't exist
A tradeable strategy answers, in writing, with zero ambiguity:
1. **Market/instrument** — what you trade, and the liquidity floor it must meet.
2. **Environment filter** — when the strategy is ON (trend? range? IV level? ADX? market regime?). Most strategies fail from running in the wrong regime, not from bad entries (Level 6's law).
3. **Setup** — the exact conditions that must ALL be true. Screenshots of 5 perfect examples.
4. **Trigger** — the precise event that pulls you in (candle close beyond X, retest hold, etc.).
5. **Stop** — where the idea is objectively wrong (structure + ATR, Level 10).
6. **Size** — the 1% formula. Already decided forever.
7. **Exits** — target logic, partial rules, trail rules, time stop.
8. **The 'never' list** — earnings? shorts? counter-tide trades? Write the prohibitions.

The test of a good strategy document: **a stranger could trade it identically.** Every ambiguity ('strong support', 'good volume') is a hole where emotions will pour in mid-trade.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Edge & strategy design",
          q: "Which of these is a genuine, articulable edge?",
          opts: [
            { text: "'The 13/48 EMA cross with RSI 55+ won a lot last quarter'", why: "That's a backtest artifact until it has a REASON. Why would those numbers force anyone to buy from you at a loss? (Level 17 covers this trap fully.)" },
            { text: "'At flip-zone retests, trapped shorts covering + breakout re-buyers create real demand — I buy from panicking sellers there with defined risk'", why: "" },
            { text: "'I have a strong feeling for markets'", why: "Feelings are not conditions; they can't be tested, sized or repeated. (Trained intuition exists — after ~1000 journaled trades, not before.)" },
            { text: "'My alerts service is usually right'", why: "Unverifiable, unarticulated, and rented. If the service HAD an edge, its incentive is to trade it quietly, not sell it." }
          ],
          correct: 1,
          why: "Option B names WHO is forced to act (trapped shorts), WHY demand appears (their covering + re-buyers), and HOW it's harvested (defined-risk entry). Mechanism → testable → sizeable → edge. Everything else on the list is astrology with charts.",
        },
        {
          t: 'mc', topic: "Edge & strategy design",
          q: "Why must a strategy be written so 'a stranger could trade it identically'?",
          opts: [
            { text: "So you can sell it", why: "The document is for defending YOUR execution, not marketing." },
            { text: "Because every ambiguous term ('strong support', 'decent volume') becomes a gap that in-trade emotions fill — usually with FOMO or fear", why: "" },
            { text: "Strangers trade better", why: "The stranger is a precision test, not a hiring plan." },
            { text: "Regulators require strategy documents", why: "No regulator asks; your drawdowns will." }
          ],
          correct: 1,
          why: "Level 11's engineering principle applied to strategy: discretion under pressure defaults to bias. Precision in writing = fewer decisions left for tilted-you. It also makes the strategy TESTABLE — Level 17's entry requirement.",
        },
        {
          t: 'match', topic: "Edge & strategy design",
          q: "Match the edge type to its example:",
          pairs: [
            ["Behavioral edge", "Buying panic flushes into major support"],
            ["Structural edge", "Trading squeezes where shorts MUST buy"],
            ["Patience edge", "Trading 3 confluence setups a month, skipping 50"],
            ["Not an edge", "An unexplained indicator combo that won last quarter"]
          ],
          why: "If you can't name which category your edge lives in, Level 17 will show you it probably doesn't exist."
        }
      ]
    },
    {
      id: "16-2", title: "Assembling YOUR strategy (worked example)", topics: ["Strategy assembly"],
      blocks: [
        { t: 'md', md: `### A complete example: the "Pullback-50" swing strategy
Study the FORM (not to copy the strategy — to copy its completeness):

1. **Instrument**: US large-caps + liquid ETFs, price >$20, avg volume >2M shares.
2. **Environment filter**: SPY above its rising 50-day SMA (bull regime only). Stock's ADX(14) > 20. No entries within 10 calendar days before the stock's earnings.
3. **Setup (ALL required)**: daily uptrend (HH+HL intact) · pullback of 3-8 days touching the rising 50 SMA zone · pullback retraces 30-60% of prior leg · pullback volume < rally volume.
4. **Trigger**: daily close back above the prior day's high, with a bullish candle (Level 5), while holding the zone.
5. **Stop**: 1 ATR(14) below the pullback's lowest low.
6. **Size**: 1% rule via the formula. Max 4 concurrent positions, max 2 per sector.
7. **Exits**: half off at +2R · stop to breakeven at +1R · trail rest under each new higher low · time stop 15 trading days · hard exit if SPY closes below its 50 SMA.
8. **Never**: no shorts, no biotech binaries, no entries on FOMC days, no re-entry same week after 2 stop-outs on one name.

Every line traces to a level of this course. That's the point: you already own all the parts.

### Your turn — the constraints that make it YOURS
- **Your schedule** decides your timeframe (evenings only → daily swing, not scalping).
- **Your temperament** decides your style: hate losing often → trend-following (fewer, bigger wins); hate waiting → range/mean-reversion (frequent small wins); Level 10's EV lens makes either work IF sized right.
- **Your account size** decides instruments (small account → no illiquid names; options only with defined risk).
- **One strategy, mastered**, beats five dabbled. Add a second only after 50+ journaled trades on the first.` }
      ],
      quiz: [
        {
          t: 'mc', topic: "Strategy assembly",
          q: "In the Pullback-50 example, why does 'SPY above its rising 50 SMA' exist as a filter?",
          opts: [
            { text: "Decoration — filters don't matter much", why: "Regime filters are typically the HIGHEST-impact line in a strategy: they decide whether the whole game is playable (Level 6's environment law, Level 2's tide)." },
            { text: "It's the strategy's regime switch: long pullback-buying has the wind at its back only in a bull regime — the filter turns the strategy OFF when the tide reverses", why: "" },
            { text: "Because SPY is the only stock that matters", why: "SPY here is a proxy for the tide that moves ~40% of every stock's variance (Level 2)." },
            { text: "To reduce commissions", why: "It reduces DISASTERS, which merely look like reduced activity." }
          ],
          correct: 1,
          why: "Most strategy 'failures' are regime failures: a fine bull-market system fed into a bear market. The single most professional feature a strategy can have is knowing when to be OFF.",
        },
        {
          t: 'mc', topic: "Strategy assembly",
          q: "A trader who hates frequent small losses but can patiently wait weeks for results should lean toward…",
          opts: [
            { text: "Scalping — 30 trades a day", why: "Scalping IS frequent small losses, at maximum emotional frequency. This temperament would tilt by Tuesday." },
            { text: "Trend-following swing trading: fewer trades, lower win rate is avoided… wait, actually — trend following DOES lose often. The honest answer is: match the profile knowingly", why: "Half-right instinct, but this option contradicts itself — see the correct one." },
            { text: "Understanding the real trade-off: trend systems = frequent small losses + rare big wins; mean-reversion = frequent small wins + rare bigger losses. Pick the pain you can actually endure, then let sizing make it profitable", why: "" },
            { text: "Temperament is irrelevant; only EV matters", why: "A +EV system you abandon mid-drawdown (because its loss pattern tortures you) realizes NEGATIVE EV. The best system is the one you'll still be executing in month eight." }
          ],
          correct: 2,
          why: "There's no pain-free style — only a choice of which pain: many small losses (trend) or occasional larger ones (mean-reversion). Sustainable trading = EV math (Level 10) × a pain pattern you can psychologically survive (Level 11). Choose with open eyes.",
        }
      ]
    }
  ],
  summary: `- Edge = repeatable +EV with an articulable mechanism (behavioral, structural, patience, timeframe). No mechanism, no edge.
- A strategy exists only in writing: instrument, regime filter, setup, trigger, stop, size, exits, prohibitions — precise enough for a stranger to clone.
- The regime filter is usually the highest-impact line: great strategies know when to be OFF.
- Match the strategy's pain pattern to your temperament — an abandoned +EV system pays nothing. One strategy, mastered, then expand.`,
  cheatsheet: `- Edge question: WHO is forced/likely to hand me money here, and WHY?
- The 8 sections: instrument · regime · setup · trigger · stop · size · exits · nevers
- Ambiguity audit: circle every adjective in your strategy doc ('strong', 'good', 'clear') — each one is an emotion-leak to quantify.
- One strategy → 50 journaled trades → only then consider a second.`,
  mistakes: [
    "Trading 'edges' that are just unexplained backtest patterns",
    "Strategy docs full of adjectives a stranger couldn't execute",
    "No regime filter — running bull systems into bear markets",
    "Choosing a style whose loss pattern your temperament can't survive",
    "Collecting five half-learned strategies instead of mastering one"
  ],
  flashcards: [
    { f: "Edge", b: "A repeatable +EV condition with an articulable mechanism" },
    { f: "Behavioral edge", b: "Monetizing predictable human panic, chasing, and anchoring" },
    { f: "Structural edge", b: "Monetizing forced flows — 'must buy/sell' participants" },
    { f: "Regime filter", b: "The rule that turns a strategy OFF in hostile environments" },
    { f: "Setup vs trigger", b: "Conditions that must be true vs the exact event that executes" },
    { f: "The stranger test", b: "A strategy is written well when a stranger would trade it identically" },
    { f: "Style-temperament fit", b: "Pick the loss pattern (many small vs rare large) you can actually endure" }
  ],
  challenge: `**Assignment:** Write YOUR strategy document — all 8 sections, one page, zero unquantified adjectives. Base it on the setups you rated highest in Levels 5-13. Then run the stranger test: could someone trade this without asking you a single question? Fix every spot where they couldn't. This document is Level 17's raw material.`
});
