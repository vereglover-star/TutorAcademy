/* ============================================================
   broker-guide.js — "My Brokers" page, personalized to the user's
   setup: Fidelity as the main/live brokerage, Webull for paper
   trading options. Rendered by the engine at tab 'brokers'.
   Content-only module: edit freely, no logic lives here beyond render.
   ============================================================ */
(function () {
  function render(main, ctx) {
    const md = ctx.md;
    main.innerHTML = `
      <h2 class="pagetitle">🏦 My Brokers: Fidelity + Webull</h2>
      <div class="pagesub">Your setup: <span class="pill green">Fidelity — main/live brokerage</span> <span class="pill blue">Webull — options paper trading</span></div>

      <div class="card"><h3>🗺️ The game plan (why this combo works)</h3>${md(`
Your two-platform setup is genuinely one of the smartest configurations for a learning trader:
- **Fidelity** is where real money lives: rock-solid, well regulated, excellent for stocks, ETFs and (eventually) live options. Its weakness for you: **no paper trading mode**.
- **Webull** fills exactly that gap: a free, realistic **paper trading environment including options**, with modern charts, so you can practice everything from this course with zero risk.

**The pipeline:** learn a concept here → practice it on Webull paper until it's boring → only then (and only after Level 17's forward-testing gate) execute it small and live on Fidelity. Skills flow left to right; money never enters until the skill is proven.`)}</div>

      <div class="card"><h3>🟢 Fidelity — your live brokerage</h3>${md(`
#### What to set up (once)
- **Active Trader Pro (ATP)** — Fidelity's free desktop platform. The website is fine for investing; ATP is what you want for charting and fast order entry. Download it early and get comfortable while stakes are zero.
- **Order types** (Level 1 in the real world): Fidelity supports market, limit, stop-loss, stop-limit, and trailing stops. Practice finding each in the order ticket. Default to **limit orders** — exactly as Level 1 taught.
- **Cash vs margin account:** a cash account cannot get margin-called and is the sane starting point. Note: in a cash account, funds from sales settle before reuse (T+1) — trade too frequently and you'll meet "good faith violations." A margin account under $25k triggers the **PDT rule** (Level 1/12: max 3 day trades per 5 days).
- **Options approval:** live options on Fidelity require applying for an options tier. Tier 1 covers covered calls/CSPs (Level 15's income workhorses); spreads need Tier 2. Don't apply until your Webull paper results say you're ready — the queue will still be there.

#### Fidelity strengths to lean on
- Excellent execution quality on stocks/ETFs (price improvement matters more than it sounds — Level 1's spread lesson).
- Fractional shares — practice position sizing (Level 10's formula) precisely even with a small account.
- No commissions on stocks/ETFs; options cost $0.65/contract live — remember to include that in Level 17-style cost accounting.

#### Watch out for
- No paper mode: **never** test a new idea live on Fidelity "just small." Webull is where tests live.
- The mobile app makes impulse-trading frictionless. Level 11's environment design: do analysis on desktop, keep the phone for alerts.`)}</div>

      <div class="card"><h3>🔵 Webull — your options practice arena</h3>${md(`
#### Setting up paper trading
- Webull's **Paper Trading** mode gives you a resettable simulated account with real-time prices — find it in the main menu, and reset the balance to something HONEST (match your realistic future live account, not $1,000,000; sizing habits are the whole point).
- **Paper options:** Webull supports simulated options trading — chains, greeks, IV, multi-leg spreads. This is your Level 14-15 laboratory: buy a call, watch theta eat it, sell a covered call, build a vertical, place an iron condor. Every structure from the course, zero dollars at risk.

#### How to practice honestly (paper's hidden trap)
Paper fills are KINDER than reality — you'll get filled at prices real orders wouldn't, especially on wide-spread options. Compensate:
- Trade only **liquid** underlyings (big ETFs, mega-caps) where paper fills ≈ real fills — this also matches Level 1's liquidity rule.
- Always use **limit orders at the mid or worse**, never market orders on options.
- Mentally add ~$0.02-0.05/share slippage on stocks and one spread-width tick on options when you journal results (Level 17's cost honesty).
- Paper cannot simulate FEAR. A 40%-down paper option is a shrug; live it's a stomach ache. That's exactly why the ramp is: paper → tiny live → normal size (Level 17's half-size gate).

#### Suggested Webull practice ladder (maps to the course)
1. **Levels 3-9:** chart reading practice — mark levels, watch volume, place paper stock trades with stops.
2. **Level 14:** buy ONE call and ONE put on a liquid ETF, ~30 days out. Watch delta/theta daily for two weeks. This teaches more than any paragraph.
3. **Level 15:** paper the income structures: covered call, CSP, then a vertical spread. One at a time, journaled.
4. **Levels 16-17:** run your full written strategy on paper for 20+ trades — this IS your forward test.`)}</div>

      <div class="card"><h3>🔀 Rules of the road for a two-broker life</h3>${md(`
- **One journal for both.** Paper trades and (future) live trades go in the same journal with a paper/live tag — otherwise your Level 17-18 statistics fragment.
- **Graduation gate per strategy:** a setup earns Fidelity money only after 20+ profitable-process paper trades on Webull AND the Level 17 checklist passes. Write this in your Level 18 plan.
- **Never mirror impulsively:** seeing a live-looking opportunity while in Webull and "quickly" taking it on Fidelity outside your plan is exactly the FOMO pipeline from Level 11 — the two-app setup makes this temptingly easy. Your written setup criteria remain the only door.
- **Data differences:** platforms can show slightly different quotes/indicator values (data feeds, session settings). Pick ONE charting home base for analysis so your levels stay consistent.`)}</div>

      <div class="callout warn" style="margin-top:4px"><div class="co-title">⚠️ Reality check</div><p>Neither platform is a strategy. Fidelity executing your orders well and Webull simulating them safely does not create an edge — Levels 16-17 do. The brokers are the racetrack and the practice track; the driver is still you.</p></div>`;
    window.scrollTo(0, 0);
  }

  window.TA_Brokers = { render };
})();
