/* Paper trading simulator scenarios.
   Each choice: quality good|ok|bad, optional flags (emotional patterns), optional pl (realized P/L in $),
   feedback shown immediately, review shown in the end screen. Account assumed $10,000, 1% rule = $100 risk. */
window.TA_SCENARIOS = [
  {
    id: "pullback-long",
    title: "The Trend Pullback",
    difficulty: "Beginner",
    blurb: "A healthy uptrend pulls back to support. Textbook — if you follow the process.",
    setup: `Account: **$10,000**, risk rule **1% ($100 max loss per trade)**.
Stock **MERI** is in a clean daily uptrend (higher highs, higher lows). SPY is also trending up. MERI has pulled back for 3 quiet days to a confluence zone: the prior breakout level at **$48** plus the rising 20-day EMA. No earnings for 5 weeks.`,
    steps: [
      {
        title: "Decision 1: The setup",
        chart: { data: [[42,44,41.5,43.5],[43.5,45.5,43,45],[45,47,44.5,46.5],[46.5,49.5,46,49],[49,51.5,48.5,51],[51,52,49.8,50.2],[50.2,50.8,48.8,49.3],[49.3,49.8,47.9,48.4],[48.4,49.6,48.1,49.4]], opts: { lines: [{ y: 48, label: "flip zone + 20 EMA", color: "#d29922" }], annotations: [{ index: 8, text: "hammer at zone", above: false }] }, cap: "3-day quiet pullback into the $48 zone; today printed a hammer holding the level." },
        prompt: `Today printed a **hammer holding the $48 zone** on the daily. What's your move?`,
        choices: [
          { text: "Buy now at $49.40 with a stop at $47.20 (below zone, ATR-padded), size = $100 ÷ $2.20 = 45 shares", quality: "good", flags: ["discipline"], feedback: "Textbook. Trend ✓ zone ✓ trigger candle ✓ structural stop ✓ size from the formula ✓. This is the whole course in one order ticket.", review: "Entry followed the full checklist: with-trend, at confluence, on a trigger, risk-defined, correctly sized." },
          { text: "Buy 200 shares — this setup is too good to waste on 45 shares", quality: "bad", flags: ["oversize"], feedback: "With a $2.20 stop distance, 200 shares risks $440 — 4.4% of the account. One normal loss now does a week of damage. Conviction is never a sizing argument (Level 19).", review: "Oversized 4× beyond the risk rule. Even good setups lose ~half the time." },
          { text: "Wait for it to fall to $46 to get a better price", quality: "bad", flags: ["hope"], feedback: "$46 is BELOW the support zone — if price gets there, the setup is invalidated, and you'd be buying a broken level. 'Cheaper' isn't better when cheap means broken.", review: "The limit order was placed where the trade thesis would already be dead." },
          { text: "Skip — pullbacks in uptrends are too risky", quality: "ok", flags: [], feedback: "Skipping is never catastrophic, but this declines an A-grade, plan-conforming setup. If your plan includes this setup, not taking it is also a discipline leak.", review: "Passed on a plan-valid A-setup. No harm done, but plans only work if executed." }
        ]
      },
      {
        title: "Decision 2: The shakeout",
        chart: { data: [[49.3,49.8,47.9,48.4],[48.4,49.6,48.1,49.4],[49.4,49.7,47.8,48.1],[48.1,48.9,47.6,48.7]], opts: { lines: [{ y: 48, label: "zone", color: "#d29922" }, { y: 47.2, label: "your stop", color: "#f85149" }] }, cap: "Two red-ish days. Price dipped to $47.60 intraday — above your stop — and closed back at $48.70." },
        prompt: `You're long from $49.40 (or watching, if you skipped). Price dipped to **$47.60** intraday — your stop at $47.20 survived by 40 cents — and closed back inside the zone at $48.70. You're down about $32 on paper. What now?`,
        choices: [
          { text: "Do nothing. The stop is untouched, the zone held on a closing basis, the thesis is intact", quality: "good", flags: ["patience"], feedback: "Correct. Zones get wicked (Level 8) — that dip probably WAS the liquidity raid below the obvious level (Level 9). Judge by closes; your close is back in the zone.", review: "Held through a normal shakeout because no exit condition was met. This is what 'trust the stop' means." },
          { text: "Sell now — it nearly stopped you out, clearly it's failing", quality: "bad", flags: ["panic"], feedback: "Exiting on fear at $48.70 when your written exit is $47.20 means the plan was decoration. The candle CLOSED back in the zone — that's the level working, not failing.", pl: -32, review: "Panic exit with no exit condition met. Locked a small loss on a trade that was behaving normally." },
          { text: "Move the stop down to $45 to give it more room", quality: "bad", flags: ["nostop"], feedback: "Widening a stop under pressure is the cardinal sin (Level 10). Your $47.20 was set by calm-you at the structural invalidation point. Below $47.20 the trade is WRONG — more room just means a bigger wrong.", review: "Widened the stop under pressure — converts planned losses into unplanned ones. Cardinal sin." },
          { text: "Double the position here — it's cheaper and the zone held", quality: "ok", flags: ["oversize"], feedback: "The read (zone held) is right, but adding was not in the plan, and it doubles risk mid-trade to ~2%. Adding to positions is fine only when pre-planned with total risk still capped (Level 19).", review: "Right analysis, wrong process: unplanned add doubled the intended risk." }
        ]
      },
      {
        title: "Decision 3: The payoff",
        chart: { data: [[48.1,48.9,47.6,48.7],[48.7,50.5,48.5,50.2],[50.2,52,50,51.8],[51.8,53.5,51.5,53.2]], opts: { lines: [{ y: 51.6, label: "+1R", color: "#3fb950" }, { y: 53.8, label: "+2R", color: "#3fb950" }] }, cap: "Three strong days. Price at $53.20 — just under +2R ($53.80). Prior swing high is $51.50, now below price." },
        prompt: `Price is at **$53.20**, nearly +2R on your $2.20 risk. Your plan says: half off at +2R, trail the rest. What do you do?`,
        choices: [
          { text: "Follow the plan: sell half around here (~+1.7R banked), stop to breakeven+ on the rest, trail under each new higher low", quality: "good", flags: ["discipline"], pl: 240, feedback: "Executed as written. Half banked ≈ $170, the runner made another ~$70 before the structure trail exited. Total ≈ +$240 — a clean ~2.4R trade, start to finish.", review: "Plan executed exactly: partial at target zone, risk removed, runner trailed. The repeatable version of winning." },
          { text: "Sell everything right now — a bird in the hand", quality: "ok", flags: [], pl: 170, feedback: "+$170 (1.7R) banked is a fine outcome — but systematically cutting every winner at the first urge caps your right tail. Your EV depends on some runners running (Level 10).", review: "Took the full profit early. Profitable, but a habit of it shrinks average winners — watch the exit-leak arithmetic." },
          { text: "Hold everything and move the stop UP to $53 — it's going to $60", quality: "ok", flags: ["greed"], pl: 130, feedback: "A $53 stop on a stock whose daily range is ~$1.80 sits inside the noise. It stopped you next morning on a normal dip for +$130 total. Trailing is right; strangling is not (Level 10's breakeven-too-early lesson at the other end).", review: "Greed skipped the partial, then an inside-the-noise stop gave a worse exit than the plan's." },
          { text: "Hold with no stop at all — maximize the runner", quality: "bad", flags: ["nostop", "greed"], pl: -15, feedback: "Two days later the market dipped 2% and MERI gave everything back to your entry before you reacted. Unprotected winners becoming scratches/losers is one of trading's most demoralizing self-inflicted wounds (Level 11: greed).", review: "Removed all protection at maximum open profit. The market reclaimed it — as it eventually always does to the unprotected." }
        ]
      }
    ],
    debrief: `The stock did exactly what healthy pullbacks in uptrends often do: shake below the obvious level (collecting stops), then resume. The full-process path returned about **+2.4R** — and notice that every 'bad' branch lost money or slept worse **on the same chart**. Process, not prediction, made the difference.`
  },

  {
    id: "fomo-runner",
    title: "The Runaway Rocket",
    difficulty: "Beginner",
    blurb: "A stock is up 32% today and your feed won't shut up about it. Everyone's getting rich but you.",
    setup: `Account: **$10,000**. It's 1:30pm. **ZAPP** — a small-cap with 8% of yearly average volume traded by 10am — is up **+32% today** on a vague partnership press release. Your social feed is wall-to-wall rocket emojis. You have NO position and ZAPP matches nothing in your strategy document. It's currently ripping to new highs of day at $18.40, up from $13.90 at the open.`,
    steps: [
      {
        title: "Decision 1: The itch",
        chart: { data: [[13.9,14.8,13.6,14.6,900],[14.6,15.9,14.4,15.7,1400],[15.7,16.4,15.2,16.2,1600],[16.2,17.5,16,17.3,2100],[17.3,18.6,17.1,18.4,2600]], opts: { volume: true }, cap: "ZAPP 30-min candles: vertical all day, no pullbacks, at highs. Where's the level? Where's the stop?" },
        prompt: `Your hands are itching. What do you do at $18.40?`,
        choices: [
          { text: "Nothing. Not my setup, no level, no definable stop — log it in the skipped-trades journal and check back in a week", quality: "good", flags: ["discipline", "patience"], feedback: "This is the hardest 'nothing' in trading and you just did it. No structure = no stop = no size formula = no trade — that's not caution, it's arithmetic (Level 11's FOMO antidote).", review: "Declined a structureless chase at peak hype. The skipped-trade log will show you how these usually end." },
          { text: "Buy $2,000 worth 'small, just in case it keeps going'", quality: "bad", flags: ["fomo"], pl: 0, feedback: "'Small, just in case' is FOMO negotiating. Where's the stop? At $18.40 after a vertical +32%, any structural stop is ~25% away — meaning this size risks ~5% of your account, or you'll use a random tight stop that noise will destroy.", review: "A FOMO entry with no definable risk. Sometimes these win — which is worse, because it trains the habit (Level 19)." },
          { text: "Buy $5,000 — half the account. This is the one", quality: "bad", flags: ["fomo", "oversize"], pl: 0, feedback: "Half the account into a vertical small-cap on a vague press release, at 1:30pm, at highs. Read that sentence back. This is the exact anatomy of the trades people tell horror stories about.", review: "Maximum FOMO + maximum size at the point of maximum risk. The market was designed to collect this order." },
          { text: "Short it — it's obviously overextended", quality: "bad", flags: ["oversize"], feedback: "Up 32% with momentum and squeeze potential? 'Too high' is not a level (Level 12). Shorts here face uncapped risk against a possible squeeze. Fading parabolas without structure or defined risk is just FOMO's mirror image.", review: "Counter-trend short into momentum with no structure — uncapped risk against forced buyers." }
        ]
      },
      {
        title: "Decision 2: The afternoon",
        chart: { data: [[17.3,18.6,17.1,18.4,2600],[18.4,19.9,18.2,19.6,3400],[19.6,20.4,17.8,18.1,3800],[18.1,18.3,15.9,16.2,3200],[16.2,16.8,14.8,15.1,2400]], opts: { volume: true, annotations: [{ index: 1, text: "the top: $19.90", above: true }] }, cap: "ZAPP pushed to $19.90 by 2:15pm... then gave back the entire afternoon: closing at $15.10." },
        prompt: `By close, ZAPP topped at **$19.90** and collapsed to **$15.10** — a 24% drop from the high, in three hours. If you bought at $18.40, you're down 18%. If you stayed out, you watched it happen. Either way: what's the lesson you write in tonight's journal?`,
        choices: [
          { text: "\"Vertical moves without structure offer no risk definition. By the time it's on my feed, I'm the exit liquidity. The skip WAS the trade.\"", quality: "good", flags: ["discipline"], feedback: "Exactly. The 1:30pm buyer wasn't early — they were the liquidity the 9:45am buyers sold into (Level 4's distribution, Level 19's feed-trading). The pattern repeats weekly somewhere; now you recognize it in advance.", review: "Correct generalization: the trade was unanalyzable at entry, which is what made it untakeable — regardless of outcome." },
          { text: "\"I should have bought at the open instead\"", quality: "bad", flags: ["fomo"], feedback: "That's hindsight shopping for a version where the chase worked. At the open you had even LESS information (no structure at all). The lesson isn't 'chase earlier' — it's 'chases aren't trades.'", review: "Rewrote the lesson into 'FOMO faster next time.' The market will happily keep teaching this one at full price." },
          { text: "\"Shorting the top would've made 24%\"", quality: "bad", flags: ["revenge"], feedback: "Also hindsight — at $19.90 there was no reversal evidence, and an hour earlier the same logic said short at $18.40 (−8% in 45 min against you, on a possible squeeze). Fantasy trades in both directions are how tilt starts.", review: "Replaced one fantasy (the chase) with its mirror (the perfect top-tick short). Neither was available in real time with defined risk." },
          { text: "\"Small caps are rigged; the market is a scam\"", quality: "bad", flags: ["revenge"], feedback: "Nothing rigged happened: early buyers sold to late buyers, as they do every time. Externalizing the pattern ('scam') guarantees you don't internalize the defense (structure or skip).", review: "Blamed the game instead of learning its most repeatable pattern. This mindset re-buys the next rocket." }
        ]
      }
    ],
    debrief: `ZAPP closed the WEEK at **$11.80** — below the open of rocket day. The 1:30pm chorus of rocket emojis fell silent. This exact pattern — vague news, vertical morning, feed frenzy, afternoon distribution, week-long bleed — recurs constantly in small caps. The only winning moves were: early with structure (rarely available to you), or **not playing**. Your skipped-trades log will prove it with your own data.`
  },

  {
    id: "revenge-day",
    title: "The Red Morning",
    difficulty: "Intermediate",
    blurb: "Two stop-outs before 10:30. Your rules say one more trade max. Your ego says otherwise.",
    setup: `You day trade with: **max 4 trades/day, −2% daily halt ($200), risk $65 per trade**. It's 10:25am. Trade 1: stopped out, −$65. Trade 2: stopped out, −$63. You're down **−$128 (−1.3%)** and irritated. Both losses were valid setups that just didn't work — but they don't FEEL that way.`,
    steps: [
      {
        title: "Decision 1: The state check",
        prompt: `Before any chart: what's the honest read of your own state, and the correct posture for the rest of the morning?`,
        choices: [
          { text: "I'm at −1.3% with $72 of room to the halt. Irritation is present — so: one more trade MAX, only if A+, at reduced size (~$40 risk), or just stop for the day", quality: "good", flags: ["discipline"], feedback: "Professional self-assessment: acknowledging tilt-pressure BEFORE it acts, and shrinking risk as the halt approaches (Level 12). Note the option to simply stop — red days that stay small are wins.", review: "Correct posture: near the halt, risk shrinks; emotional state acknowledged and priced in." },
          { text: "I'm 'due' for a winner — the next setup gets double size to recover the morning", quality: "bad", flags: ["revenge", "oversize"], feedback: "'Due' is the gambler's fallacy, and doubling size at the exact moment your judgment is most compromised is the revenge-trading recipe (Level 11). This single pattern has ended more accounts than every crash combined.", review: "Revenge posture: martingale sizing driven by ego repair, not setup quality." },
          { text: "The system is clearly broken after 2 losses — abandon it and trade what feels right today", quality: "bad", flags: ["overtrade"], feedback: "Two losses is NOISE (Level 11's recency bias). Your backtest (Level 17) showed 7-loss streaks. 'Trading what feels right' means trading with no edge at maximum emotional interference.", review: "Recency bias: judged a system on a sample of 2, then swapped a tested edge for feelings." },
          { text: "Take a 15-minute walk, then reassess with the reduced-risk posture", quality: "good", flags: ["discipline", "patience"], feedback: "Also excellent. Physical circuit-breakers (leave the screen) are among the most effective tilt interventions. The market will still be there in 15 minutes; your judgment might be too.", review: "Used a circuit-breaker to reset state before re-engaging at reduced risk." }
        ]
      },
      {
        title: "Decision 2: The temptation",
        chart: { data: [[31.2,31.5,30.9,31.1,700],[31.1,31.3,30.7,30.9,600],[30.9,31.4,30.8,31.3,650],[31.3,31.6,31,31.2,500],[31.2,31.5,31,31.4,550]], opts: { volume: true }, cap: "11:50am. BORL, 5-min candles: drifting sideways on shrinking volume. No level nearby. Lunch chop." },
        prompt: `It's 11:50am — lunch hours. **BORL** is drifting sideways on dying volume, near no level, matching no setup in your plan. But you're bored, still red, and it 'looks like it might break out.' Do you take it?`,
        choices: [
          { text: "No. Lunch chop + no setup + red-day emotions = three separate reasons this trade doesn't exist", quality: "good", flags: ["discipline", "patience"], feedback: "Correct on all three axes: environment (Level 12's lunch rule), setup (Level 16's criteria), state (Level 11). Boredom is a cost of doing business, not a signal.", review: "Declined a boredom trade that failed environment, setup, and state checks simultaneously." },
          { text: "Take it small — 'staying engaged'", quality: "bad", flags: ["overtrade"], pl: -40, feedback: "It chopped you out for −$40. 'Staying engaged' is overtrading's business card: paying spread + risk for entertainment. You're now −$168, uncomfortably close to the halt, with your 3rd trade spent on nothing.", review: "Overtrade: no setup, hostile session, emotional motive. Small size doesn't make a non-trade a trade." },
          { text: "Take it at DOUBLE size — it would fix the whole morning if it works", quality: "bad", flags: ["revenge", "oversize"], pl: -130, feedback: "It chopped you out for −$130 — through your daily halt (−$258 total). And trades taken to 'fix the morning' are chosen by the ego, not the edge. This is exactly how −1.3% days become −5% days (Level 12).", review: "The classic disaster sequence: revenge motive + oversized + no setup + hostile hours. The halt exists for exactly this moment." },
          { text: "Set an alert at the range high and walk away — if it actually breaks with volume, reassess", quality: "ok", flags: ["patience"], feedback: "Reasonable compromise: converts an itch into a condition. (For the record: BORL never broke out. The alert never fired. The itch was never information.)", review: "Turned an impulse into a conditional order — a solid harm-reduction technique for the twitchy hours." }
        ]
      },
      {
        title: "Decision 3: The real setup",
        chart: { data: [[52,52.6,51.7,52.4,2000],[52.4,53.2,52.2,53,2400],[53,53.4,52.6,52.8,1400],[52.8,53,52.3,52.5,1100],[52.5,52.9,52.2,52.7,1000],[52.7,53.8,52.6,53.6,3100]], opts: { volume: true, lines: [{ y: 52.3, label: "VWAP", color: "#58a6ff" }], annotations: [{ index: 5, text: "trigger: break on volume", above: true }] }, cap: "2:45pm. NOVA: strong all day above VWAP, tight 40-min pullback holding above it, now breaking the pullback high on expanding volume." },
        prompt: `2:45pm. **NOVA** — a name from your MORNING watchlist — prints your exact A+ setup: strong above VWAP all day, tight pullback holding VWAP, now breaking out on volume. You're at −$128 (or worse). Your rules allow one more trade. Do you take it, and at what size?`,
        choices: [
          { text: "Yes — it's the plan's A+ setup — at the REDUCED size decided at 10:25 (~$40 risk), stop below the pullback low", quality: "good", flags: ["discipline"], pl: 85, feedback: "It worked: +$85, ending the day −$43. But the P/L isn't the point — the point is that the SETUP chose the trade and the morning's posture chose the size. Red day, fully controlled: that's a professionally executed losing day.", review: "Took the valid setup at state-adjusted size. Day ended small-red with 100% rule adherence — a 'perfect day' by Level 20's definition." },
          { text: "Yes, at triple size — finally, the one that makes the day green", quality: "bad", flags: ["revenge", "oversize"], pl: 255, feedback: "It worked — +$255, day green — and this is the WORST outcome for your career: the market just paid you for revenge-sizing (Level 11's outcome bias). This exact reinforcement, repeated, is how the eventual −40% day gets built.", review: "Won money, lost process. Rewarded rule-breaking is the most expensive kind of luck (the sim flags it; real life won't)." },
          { text: "No — after a red morning I don't deserve to trade", quality: "ok", flags: [], feedback: "Stopping is always allowed and never fatal. But note the reasoning: 'deserve' is ego talk too. The rules said one more A+ trade was fine — skipping from shame is emotion-driven, just quieter.", review: "Skipped a plan-valid setup on shame rather than rules. Harmless today; a leak if habitual." },
          { text: "Yes, but with a mental stop instead of a real order — more flexibility", quality: "bad", flags: ["nostop"], pl: 30, feedback: "It went your way, but you exited early on a wiggle ('flexibility' = fear with better branding) for +$30. Mental stops fail in both directions: hold too long when losing, fold too fast when winning (Level 11).", review: "Mental stop degraded a clean setup into an emotion-managed scratch. Real orders exist to remove you from the loop." }
        ]
      }
    ],
    debrief: `The mathematically boring path — reduced size, setup-only, real stops — turned a bad morning into a **−$43 day: an excellent result.** The seductive paths either blew the halt or (worse) got PAID for breaking rules. Track your own pattern here: if the simulator keeps flagging 'revenge' and 'oversize' on your choices, that's not a quiz score — that's a preview of your live trading. Level 11 has the antidotes.`
  },

  {
    id: "earnings-hold",
    title: "The Earnings Gamble",
    difficulty: "Intermediate",
    blurb: "Your swing trade is up nicely — and earnings are tomorrow night. The classic crossroads.",
    setup: `Account **$10,000**, swing account, 1% rule. You're long 40 shares of **CYBR** from $74.50 (stop since moved to $76, +1R locked). It's now **$81.20** — up 9%, about +2.7R unrealized (~$268). **Earnings are tomorrow after the close.** The options market prices an implied move of **±11%**. Your plan says: 'no unplanned holds through earnings' — but you never wrote a plan for THIS trade's earnings because you expected to be out by now.`,
    steps: [
      {
        title: "Decision 1: The crossroads",
        prompt: `Tomorrow night, CYBR will gap ±11% (the market's own estimate). Your choices:`,
        choices: [
          { text: "Exit fully at $81.20 before the report: +$268 banked, the plan's default honored", quality: "good", flags: ["discipline"], pl: 268, feedback: "The clean professional default. You hold no view on the earnings coin-flip, and your edge was the technical swing — which has now paid. Binary events are not your edge; declining the flip is a skill (Level 13).", review: "Banked +2.7R and declined an unplanned binary gamble. This is what 'trade your edge, only your edge' looks like." },
          { text: "Sell 30 shares, keep 10 through the report (risk: a −15% gap costs the runner ~$122, survivable)", quality: "ok", flags: [], pl: 240, feedback: "Defensible: profits mostly banked, remaining gap-risk quantified and survivable. It IS a deviation from the written plan — if you do this, amend the plan this weekend so next time it's a rule, not an improvisation (Level 18).", review: "A quantified, survivable compromise — but note it was improvised. Rules should absorb it or forbid it." },
          { text: "Hold everything — it's been strong, strong stocks beat earnings", quality: "bad", flags: ["greed", "hope"], feedback: "'Strong into the print' is a story, not an edge — the ±11% is a genuine coin flip that can erase 100% of your profit and more (a −11% gap = $77.50... below your ORIGINAL entry region after slippage past your stop, Level 3). You're risking 2.7R of banked edge on a flip.", review: "Bet the whole realized edge on a binary event with no analytical claim on the outcome. Hope-based holding." },
          { text: "Hold everything AND buy more calls for the report — maximize the beat", quality: "bad", flags: ["greed", "oversize"], feedback: "Now it's the coin flip PLUS IV crush (Level 14): even a beat with a +6% move loses money on those calls (implied was ±11%). Layering leveraged bets on an event you have no edge in, funded by profits your ACTUAL edge earned.", review: "Escalated an unplanned gamble with instruments that lose even when 'right' (IV crush). Two levels of the course violated at once." }
        ]
      },
      {
        title: "Decision 2: The morning after",
        chart: { data: [[80.5,81.6,80.2,81.2],[68.9,71.5,67.8,70.4]], opts: { annotations: [{ index: 1, text: "gap: -13%", above: false }] }, cap: "CYBR beat on earnings but guided down. Gap open: $68.90 — down 13%, straight through where any stop had been." },
        prompt: `CYBR **beat estimates but cut guidance**: it opens at **$68.90, −13%**. (If you exited: you're watching, whole. If you held 40 shares: your $76 stop filled near the open — you gave back ALL profit and lost ~$225 from entry.) What's the durable lesson?`,
        choices: [
          { text: "\"Stops don't work overnight (gap risk). Earnings are binary events outside my edge. The exit-before-earnings rule now has a scar to remember it by — it goes in the plan as law.\"", quality: "good", flags: ["discipline"], feedback: "All three lessons, correctly generalized: gap mechanics (Level 3), edge boundaries (Level 16), and plan-amendment done properly — offline, from experience, in writing (Level 18).", review: "Extracted the structural lessons instead of the outcome-lesson. The rule is now permanent." },
          { text: "\"Next time hold — it BEAT estimates, the market got it wrong\"", quality: "bad", flags: ["hope"], feedback: "The market didn't get it wrong; your model of earnings did — reactions price guidance, positioning and expectations, not the headline beat. 'The market is wrong' is how one bad hold becomes a philosophy (Level 11's confirmation bias).", review: "Externalized the loss to 'the wrong market.' This lesson-shape guarantees repetition." },
          { text: "\"Earnings are easy money — just buy puts next time\"", quality: "bad", flags: ["revenge"], feedback: "Hindsight again: pre-report, the ±11% implied move made puts just as much a coin flip (and IV crush punishes them on a flat report). There was no side of this bet with an edge — that was the entire point.", review: "Swapped one edgeless earnings bet for its mirror. The lesson was 'don't play,' not 'play the other side.'" },
          { text: "\"My stop at $76 failed — I need wider stops\"", quality: "bad", flags: ["nostop"], feedback: "The stop didn't fail — stops CAN'T work across gaps (Level 3). No stop width fixes overnight binary risk; only position size and event avoidance do. Wrong diagnosis → wrong medicine → same disease.", review: "Misdiagnosed gap risk as stop placement. The fix lives in sizing and event rules, not stop distance." }
        ]
      }
    ],
    debrief: `The exit-before-earnings path banked **+$268**; every holding path surrendered the entire trade (and the 'beat estimates!' twist is routine — reactions trade on guidance and positioning, not headlines). Two structural truths did all the work: **stops cannot protect across gaps**, and **a binary event you have no edge in is not a trade, it's a wager** — however strong the chart looked going in.`
  },

  {
    id: "breakout-trap",
    title: "The Breakout and the Trap",
    difficulty: "Advanced",
    blurb: "Two breakouts, one real, one trap. Volume knows which is which. Do you?",
    setup: `Account **$10,000**, 1% rule ($100). **DELT** has coiled under resistance at **$60** for seven weeks (tested 4 times). You've stalked it patiently. Average daily volume: ~2M shares.`,
    steps: [
      {
        title: "Decision 1: The first break",
        chart: { data: [[57,58.5,56.5,58,2000],[58,59.5,57.5,59,2100],[59,59.8,58,58.4,1800],[58.4,59.6,58.2,59.4,1700],[59.4,60.8,59.2,60.4,900]], opts: { volume: true, lines: [{ y: 60, label: "7-week resistance", color: "#f85149" }], annotations: [{ index: 4, text: "break... on 45% volume", above: true }] }, cap: "DELT pokes above $60 to $60.40 — on 45% of average volume, mid-afternoon, no news." },
        prompt: `Price is above the line at **$60.40**. But volume is running at **45% of average**, and there's no catalyst. Buy the breakout?`,
        choices: [
          { text: "No — a 7-week level breaking on HALF volume is the classic trap profile (Level 3). Wait for either real volume or a retest that holds", quality: "good", flags: ["patience", "discipline"], feedback: "Correct read. Breakouts need fuel: real money pushing through the sellers stacked at a 4-touch level. 45% volume means the big participants didn't show up — this is drift, not demand.", review: "Applied the volume lie-detector to a tempting technical break. The single most valuable breakout filter." },
          { text: "Buy the break — price above the line is all that matters", quality: "bad", flags: ["fomo"], pl: -100, feedback: "By the close, DELT was back at $58.90 — a textbook low-volume fakeout, stopping out breakout buyers (you, −$100). The level didn't lie; the PARTICIPATION did. Price says what; volume says whether to believe it.", review: "Bought a fuel-less breakout. The fakeout collected the stop — exactly as the volume warned." },
          { text: "Buy DOUBLE size — 7 weeks of coiling means a huge move", quality: "bad", flags: ["fomo", "oversize"], pl: -200, feedback: "The coil logic is right — the TIMING tool (volume) said 'not this one.' Double size on the fakeout = −$200, and worse: you're now emotionally scarred against the REAL breakout when it comes.", review: "Right thesis, wrong trigger, double the tuition. Conviction about the pattern is not confirmation of the moment." },
          { text: "Short the fakeout at $60.40 with a stop at $61", quality: "ok", flags: [], pl: 60, feedback: "Aggressive but coherent: fading a low-volume break IS a real strategy (Level 9's upthrust logic), and your risk was defined. It worked (+$60). Just know: this is an experienced trader's play with a modest win rate — the patient no-trade was equally correct with zero risk.", review: "A defined-risk fade of a weak break — legitimate, advanced, worked this time. Patience would have been equally right for free." }
        ]
      },
      {
        title: "Decision 2: The real one",
        chart: { data: [[58.9,59.6,58.4,59.2,1900],[59.2,59.8,58.8,59.5,1800],[59.5,62.4,59.4,62,6800],[62,63,61.4,62.6,4900]], opts: { volume: true, lines: [{ y: 60, label: "the level", color: "#f85149" }], annotations: [{ index: 2, text: "gap + 3.4x volume + news", above: true }] }, cap: "Six days later: DELT guides revenue up, gaps through $60 and closes at $62 on 3.4× average volume." },
        prompt: `Six days later, DELT raises guidance, **gaps through $60 and closes at $62 on 3.4× average volume**. It's now $62.60 — 4.3% past the level. NOW what?`,
        choices: [
          { text: "It's real (catalyst + volume + close through), but extended — place the plan: bid the retest zone $60-60.80, stop $58.90 (below level + pad), size by formula IF it comes", quality: "good", flags: ["discipline", "patience"], pl: 210, feedback: "Professional sequence: validate the break (volume+catalyst), refuse the chase, pre-commit to the retest (Level 8's flip-zone entry). DELT tagged $60.70 three days later, held, and ran to $66: +$210 on a clean, risk-defined entry.", review: "Validated with volume, entered on the retest with structure-defined risk. The complete Level 3+8+9 synthesis." },
          { text: "Chase it right now at $62.60 — can't miss it twice", quality: "ok", flags: ["fomo"], pl: 40, feedback: "The break IS real this time — but at $62.60 your structural stop ($58.90) is $3.70 away, forcing tiny size, and you bought a short-term extension: it dipped to $60.70 first (nearly stopping you emotionally if not literally) before running. Small profit (+$40), maximum stress. The retest bid got a better price, bigger size, calmer ride.", review: "Right direction, impatient location: chasing extension instead of bidding the retest halved the R:R and doubled the anxiety." },
          { text: "Skip — the first one was fake so this one probably is too", quality: "bad", flags: ["panic"], feedback: "This inverts the evidence: the two breaks are OPPOSITES on every axis that matters (volume 0.45× vs 3.4×, no news vs guidance raise, drift vs gap-and-hold). Refusing to update on new evidence is recency bias wearing a prudence costume (Level 11).", review: "Let the last outcome override the current evidence. The whole point of the volume filter is telling these two apart." },
          { text: "Short it again — fading worked last time", quality: "bad", flags: ["revenge", "oversize"], pl: -140, feedback: "Fading a CONFIRMED breakout (catalyst, 3.4× volume, acceptance above the level) is fighting exactly the force the fade strategy avoids. Stopped for −$140. One working trick, reapplied without its conditions, becomes a losing system (Level 17's overfitting — live edition).", review: "Generalized a conditional tactic into a universal one. The conditions WERE the strategy." }
        ]
      }
    ],
    debrief: `Same stock, same level, six days apart — one break fake, one real, and **volume + catalyst told you which was which in real time**. The best-performing path never chased either move: it declined the fuel-less break, validated the real one, and let the retest deliver a defined-risk entry. That patience→validation→retest sequence is arguably the highest-quality repeatable trade in this entire course.`
  },

  {
    id: "portfolio-storm",
    title: "The Correlated Storm",
    difficulty: "Advanced",
    blurb: "Five positions, one headline. A stress test of everything in Level 10.",
    setup: `Account **$25,000**. You hold five swing positions, each individually sized at 1% risk: **three AI-chip names (NVAX-C, SEMI, CHIPR), one bank, one utility**. Individually they all check out. It's Sunday night. Headlines: a sweeping export ban on AI chips is announced. Futures: Nasdaq −2.8%.`,
    steps: [
      {
        title: "Decision 1: Sunday night triage",
        prompt: `Chip futures imply your three semis open **−7 to −10%** — all gapping far past their stops. The bank and utility barely move. What's the honest assessment of what went wrong BEFORE tonight?`,
        choices: [
          { text: "Position-level sizing was fine, but I held ~3% of correlated risk in one theme — this was ONE bet wearing three costumes, and the Level-10 correlation bucket rule existed for exactly this", quality: "good", flags: ["discipline"], feedback: "Exactly. Each trade passed its own checklist; the PORTFOLIO failed its check. Correlated positions share one risk bucket (~3% cap — you were at it, which is why this hurts but doesn't wound).", review: "Correct diagnosis: theme concentration, not trade selection. The 3% bucket cap is what separates a bad week from a bad year." },
          { text: "Nothing went wrong — bad luck, nobody could predict the ban", quality: "bad", flags: ["hope"], feedback: "The BAN wasn't predictable; the EXPOSURE was your choice. Risk management isn't predicting storms — it's not mooring your whole fleet in one harbor (Level 2's 2008 lesson: correlations converge exactly when it hurts).", review: "'Bad luck' framing prevents the only useful fix (bucketing). The storm was random; the fleet placement wasn't." },
          { text: "My stops were too tight", why: "", quality: "bad", flags: ["nostop"], feedback: "Stops are irrelevant to this event — gaps jump past any stop (Level 3). Overnight correlated exposure is governed by SIZING and BUCKETING, the only two tools that work while markets are closed.", review: "Wrong tool blamed. No stop width survives a Sunday-night policy headline." },
          { text: "I should have held only ONE chip name at 3× the size", quality: "bad", flags: ["oversize"], feedback: "That's the same 3% theme bet with extra single-name risk (now one bad earnings report ALSO nukes it). The fix is capping the THEME, not consolidating it.", review: "Rearranged the concentration instead of reducing it." }
        ]
      },
      {
        title: "Decision 2: Monday's open",
        chart: { data: [[100,101,99,100.5],[92.5,94.8,90.8,93.9]], opts: { annotations: [{ index: 1, text: "gap -7.5%, then stabilizing", above: false }] }, cap: "Your chip names (indexed): gap −7.5-9%, first 30 min choppy-stabilizing. Total portfolio damage if exited at the open: about −$1,050 (−4.2%)." },
        prompt: `The three semis open −7.5% to −9% and stabilize choppily. Exiting all three at the open realizes about **−$1,050 (−4.2% of account)** — beyond your stops' planned −$750, but that ship sailed with the gap. The tempting alternatives are live. What do you do?`,
        choices: [
          { text: "Exit all three into the first stabilization — the theses (technical setups) are invalidated by the structural break; realize the loss, keep the uncorrelated pair, run the drawdown protocol (−4.2% → reduce size on new trades)", quality: "good", flags: ["discipline"], pl: -1050, feedback: "Painful and correct. The setups were technical; a −8% structural gap invalidates them regardless of price 'stabilizing.' Loss realized: −4.2% — survivable BECAUSE the bucket cap existed. Protocol engaged. This is what a professionally-handled disaster looks like.", review: "Realized an invalidated-thesis loss promptly, at survivable scale, and engaged the drawdown protocol. Ugly day, clean process." },
          { text: "Hold them — they'll bounce back; selling now just locks in the loss", quality: "bad", flags: ["hope"], pl: -1850, feedback: "'Locking in the loss' is loss-aversion's slogan (Level 11) — the loss exists whether realized or not. The ban was a structural repricing: the names bled another 8% over two weeks before basing. Hope cost an extra −$800.", review: "Sunk-cost hold through a structural change. The market doesn't know your entry, and repricings don't owe bounces." },
          { text: "AVERAGE DOWN on all three — same stocks, 40% cheaper", quality: "bad", flags: ["oversize", "hope"], pl: -2400, feedback: "Adding to invalidated positions after a structural break, tripling exposure to the damaged theme, mid-drawdown. This is Level 19's bomb #1, live. The continued bleed took the account to −9.6% — protocol territory, morale crater.", review: "Averaged down into a broken thesis — the single most catastrophic pattern in this course's case studies (Leeson, retail edition)." },
          { text: "Exit the chips AND panic-sell the bank and utility too — everything must go", quality: "ok", flags: ["panic"], pl: -1130, feedback: "The chips exit is right; dumping the UNCORRELATED, unaffected positions is pure amygdala (−$80 extra in spreads and abandoned valid setups). Precision matters even mid-storm: sell what's broken, keep what isn't.", review: "Overcorrected: correct triage on the damaged theme, needless liquidation of the healthy positions." }
        ]
      }
    ],
    debrief: `Final scores: disciplined exit **−4.2%** (recoverable in a normal month), hope **−7.4%**, averaging down **−9.6%** and falling. Two Level-10 rules did all the work: the **correlation bucket cap** decided the damage BEFORE the news existed, and the **drawdown protocol** decided the response before emotions voted. Notice what had zero influence: prediction. Nobody saw the ban coming — and the prepared trader didn't need to.`
  }
];
