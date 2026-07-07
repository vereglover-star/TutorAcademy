/* ============================================================
   trainer.js — TA_Trainer: interactive chart practice drills on
   procedurally generated charts (TA_ChartGen). Four drills:
     trend   — call the regime from structure
     level   — CLICK the chart to mark the strongest support zone
     trade   — CLICK entry, stop, target; graded on structure + R:R
     predict — see 2/3 of a chart, call the continuation, reveal
   Emits 'trainer:completed' {mode, score 0..1} for XP/achievements.
   Stateless between drills; uses ctx only for md/esc + goto.
   ============================================================ */
(function () {
  let ctx = null;
  let drill = null; // current drill state

  const MODES = [
    { id: 'trend', icon: '📈', name: 'Call the Trend', desc: 'Read structure: uptrend, downtrend, or range?' },
    { id: 'level', icon: '🧱', name: 'Mark the Level', desc: 'Click the chart where the strongest support sits' },
    { id: 'trade', icon: '🎯', name: 'Place the Trade', desc: 'Click entry, stop, and target — graded on structure and R:R' },
    { id: 'predict', icon: '🔮', name: 'Predict the Move', desc: 'See part of a chart, call the continuation, get the reveal' },
    { id: 'replay', icon: '⏯️', name: 'Market Replay', desc: 'Candles play forward one by one — trade it live, in R, with auto-stops' }
  ];

  function render(main) {
    if (drill) return renderDrill(main);
    main.innerHTML = `
      <h2 class="pagetitle">📐 Chart Trainer</h2>
      <div class="pagesub">Infinite practice on generated charts — every drill is a fresh, never-seen-before market. Applies Levels 3-9.</div>
      <div class="card"><h3>Pick a drill</h3>
        ${MODES.map(m => `<button class="decision" data-mode="${m.id}"><strong>${m.icon} ${m.name}</strong><br><span style="color:var(--muted);font-size:13px">${m.desc}</span></button>`).join('')}
      </div>
      <div class="callout tip"><div class="co-title">💡 How scoring works</div><p>Each drill scores 0-100% and pays XP. These charts are synthetic but statistically realistic — including fake breakouts and gaps. If a drill feels hard, that's the point: reading REAL charts is harder, because money is watching.</p></div>`;
    main.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => start(b.dataset.mode, main));
  }

  function start(mode, main) {
    const gen = TA_ChartGen.generate(mode === 'level' ? { regime: ['range', 'uptrend'][Math.floor(Math.random() * 2)], noEvent: mode !== 'predict' } : mode === 'trade' ? { regime: 'uptrend', noEvent: true } : {});
    drill = { mode, gen, clicks: [], done: false };
    if (mode === 'replay') {
      drill.full = gen.candles.concat(TA_ChartGen.continueSeries(gen, 16));
      drill.shown = 16;                    // bars visible at the start
      drill.pos = null;                    // {entry, stop}
      drill.totalR = 0;
      drill.trades = [];                   // {entry, exit, r, how}
      drill.stopDist = +(gen.atr * 1.5).toFixed(2);
    }
    renderDrill(main);
  }

  function chartHTML(candles, opts) {
    return `<div class="chartbox" id="drillchart">${TA_Charts.candles(candles, Object.assign({ volume: true, meta: true, width: 680 }, opts || {}))}</div>`;
  }

  function finish(main, score, feedbackHTML, extraChartOpts) {
    drill.done = true;
    TA_Bus.emit('trainer:completed', Object.assign({ mode: drill.mode, score }, drill.emitExtra || {}));
    const pct = Math.round(score * 100);
    document.getElementById('drillfeedback').innerHTML = `
      <div class="card" style="border-color:${score >= 0.7 ? 'var(--green)' : score >= 0.4 ? 'var(--gold)' : 'var(--red)'}">
        <h3>${score >= 0.7 ? '✅' : score >= 0.4 ? '🟡' : '❌'} Score: ${pct}%</h3>
        ${feedbackHTML}
        <button class="btn" id="drillagain">Another ${MODES.find(m => m.id === drill.mode).name} →</button>
        <button class="btn secondary" id="drillmenu">Drill menu</button>
      </div>`;
    if (extraChartOpts) {
      document.getElementById('drillchart').innerHTML = TA_Charts.candles(extraChartOpts.candles || drill.gen.candles, Object.assign({ volume: true, width: 680 }, extraChartOpts.opts));
    }
    document.getElementById('drillagain').onclick = () => start(drill.mode, main);
    document.getElementById('drillmenu').onclick = () => { drill = null; render(main); };
    document.getElementById('drillfeedback').scrollIntoView({ behavior: 'smooth' });
  }

  function renderDrill(main) {
    const g = drill.gen;
    const M = MODES.find(m => m.id === drill.mode);

    /* ---------- TREND ---------- */
    if (drill.mode === 'trend') {
      main.innerHTML = head(M) + chartHTML(g.candles) + `
        <div class="card"><h3>What is this market doing?</h3>
          <div>${['uptrend', 'downtrend', 'range', 'volatile'].map(x => `<button class="btn secondary" data-ans="${x}">${{ uptrend: '📈 Uptrend', downtrend: '📉 Downtrend', range: '↔️ Range', volatile: '⚡ Volatile chop' }[x]}</button>`).join(' ')}</div>
          <div id="drillfeedback"></div></div>`;
      wireBack(main);
      main.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => {
        if (drill.done) return;
        const ans = b.dataset.ans;
        // 'range' and 'volatile' are close cousins — give half credit across them
        const score = ans === g.regime ? 1 : ((ans === 'range' && g.regime === 'volatile') || (ans === 'volatile' && g.regime === 'range')) ? 0.5 : 0;
        const hhll = describeStructure(g);
        finish(main, score, `<p>This was generated as a <strong>${g.regime}</strong>${g.event ? ` with a <strong>${g.event}</strong> event` : ''}.</p><p>${hhll}</p><p style="color:var(--muted);font-size:13px">Remember Level 4: uptrend = higher highs AND higher lows; downtrend = both lower; anything else is a range/chop until proven otherwise.</p>`);
      });
      return;
    }

    /* ---------- LEVEL ---------- */
    if (drill.mode === 'level') {
      main.innerHTML = head(M) + chartHTML(g.candles) + `
        <div class="card"><h3>Click the chart at the strongest SUPPORT</h3>
          <p style="color:var(--muted);font-size:13.5px">Think in zones: where do the swing lows cluster? One click = your call.</p>
          <div id="drillfeedback"></div></div>`;
      wireBack(main);
      wireChartClick(main, price => {
        if (drill.done || !g.supportZone) return;
        const zMid = (g.supportZone.y1 + g.supportZone.y2) / 2;
        const dist = Math.abs(price - zMid);
        const score = dist <= g.atr * 0.6 ? 1 : dist <= g.atr * 1.2 ? 0.6 : dist <= g.atr * 2 ? 0.3 : 0;
        finish(main, score,
          `<p>You marked <strong>${price.toFixed(2)}</strong>. The strongest support zone (clustered swing lows) is <strong>${g.supportZone.y1}–${g.supportZone.y2}</strong> — you were ${dist < g.atr ? 'within' : (dist / g.atr).toFixed(1) + '× ATR from'} the zone.</p><p style="color:var(--muted);font-size:13px">Level 8: zones, not lines — and the best zones are where multiple swing lows agree, not the single lowest wick.</p>`,
          { opts: { zones: [{ y1: g.supportZone.y1, y2: g.supportZone.y2, color: '#3fb950', label: 'actual support zone' }], lines: [{ y: price, label: 'your call', color: '#bc8cff' }] } });
      });
      return;
    }

    /* ---------- TRADE ---------- */
    if (drill.mode === 'trade') {
      const stepNames = ['ENTRY', 'STOP LOSS', 'TAKE PROFIT'];
      main.innerHTML = head(M) + chartHTML(g.candles, g.supportZone ? { zones: [{ y1: g.supportZone.y1, y2: g.supportZone.y2, color: '#d29922', label: 'support zone' }] } : {}) + `
        <div class="card"><h3>Plan a LONG in this uptrend</h3>
          <p>Click the chart three times, in order: <strong id="stepname">1. ENTRY</strong></p>
          <div id="picks" style="font-size:14px;color:var(--muted)"></div>
          <div id="drillfeedback"></div></div>`;
      wireBack(main);
      wireChartClick(main, price => {
        if (drill.done || drill.clicks.length >= 3) return;
        drill.clicks.push(+price.toFixed(2));
        const n = drill.clicks.length;
        document.getElementById('picks').innerHTML = drill.clicks.map((p, i) => `${stepNames[i]}: <strong>${p}</strong>`).join(' · ');
        if (n < 3) { document.getElementById('stepname').textContent = (n + 1) + '. ' + stepNames[n]; return; }
        gradeTrade(main);
      });
      return;
    }

    /* ---------- REPLAY ---------- */
    if (drill.mode === 'replay') {
      const visible = drill.full.slice(0, drill.shown);
      const last = visible[visible.length - 1][3];
      const posLines = drill.pos ? [
        { y: drill.pos.entry, label: 'entry', color: '#58a6ff' },
        { y: drill.pos.stop, label: 'stop (auto)', color: '#f85149' }
      ] : [];
      main.innerHTML = head(M) + chartHTML(visible, { lines: posLines }) + `
        <div class="card"><h3>⏯️ Bar ${drill.shown} of ${drill.full.length} · Last: <strong>${last.toFixed(2)}</strong></h3>
          <div class="sim-stats">
            <div class="stat"><div class="val" style="color:${drill.totalR >= 0 ? 'var(--green)' : 'var(--red)'}">${drill.totalR >= 0 ? '+' : ''}${drill.totalR.toFixed(2)}R</div><div class="lbl">Session P/L</div></div>
            <div class="stat"><div class="val">${drill.trades.length}</div><div class="lbl">Trades</div></div>
            <div class="stat"><div class="val">${drill.pos ? '🟢 LONG @ ' + drill.pos.entry.toFixed(2) : '—'}</div><div class="lbl">Position</div></div>
          </div>
          <p style="font-size:13px;color:var(--muted)">Longs only for this drill. Every entry risks exactly <strong>1R</strong> with an automatic stop ${drill.stopDist} below entry (1.5×ATR). If a bar's low touches your stop, you're out at −1R — just like a real stop order. Not trading is also a decision.</p>
          <div>
            <button class="btn" id="rpNext">▶ Next bar</button>
            <button class="btn secondary" id="rpSkip">⏩ Skip 4</button>
            ${drill.pos ? '<button class="btn red" id="rpClose">🔴 Close position</button>' : '<button class="btn green" id="rpBuy">🟢 Buy here</button>'}
          </div>
          <div id="rpLog" style="font-size:13px;color:var(--muted);margin-top:8px">${drill.trades.map(t => `${t.r >= 0 ? '🟢' : '🔴'} in ${t.entry.toFixed(2)} → out ${t.exit.toFixed(2)} (${t.r >= 0 ? '+' : ''}${t.r.toFixed(2)}R, ${t.how})`).join('<br>')}</div>
          <div id="drillfeedback"></div></div>`;
      wireBack(main);
      const step = n => {
        for (let k = 0; k < n && drill.shown < drill.full.length; k++) {
          drill.shown++;
          const bar = drill.full[drill.shown - 1];
          if (drill.pos && bar[2] <= drill.pos.stop) {   // stop hit intrabar
            drill.trades.push({ entry: drill.pos.entry, exit: drill.pos.stop, r: -1, how: 'stopped out' });
            drill.totalR -= 1;
            drill.pos = null;
            break; // pause the tape on a stop-out so it registers
          }
        }
        if (drill.shown >= drill.full.length) return endReplay(main);
        renderDrill(main);
      };
      document.getElementById('rpNext').onclick = () => step(1);
      document.getElementById('rpSkip').onclick = () => step(4);
      const buy = document.getElementById('rpBuy');
      if (buy) buy.onclick = () => {
        drill.pos = { entry: last, stop: +(last - drill.stopDist).toFixed(2) };
        renderDrill(main);
      };
      const cls = document.getElementById('rpClose');
      if (cls) cls.onclick = () => {
        const r = (last - drill.pos.entry) / drill.stopDist;
        drill.trades.push({ entry: drill.pos.entry, exit: last, r, how: 'closed manually' });
        drill.totalR += r;
        drill.pos = null;
        renderDrill(main);
      };
      return;
    }

    /* ---------- PREDICT ---------- */
    if (drill.mode === 'predict') {
      const shown = Math.floor(g.candles.length * 0.68);
      drill.shown = g.candles.slice(0, shown);
      drill.future = TA_ChartGen.continueSeries(g, g.candles.length - shown);
      main.innerHTML = head(M) + chartHTML(drill.shown) + `
        <div class="card"><h3>What happens next?</h3>
          <p style="color:var(--muted);font-size:13.5px">Read the structure and volume, then commit. (Honest truth from Level 4: even perfect reads are probabilities, not certainties — a good call can still "lose".)</p>
          <div>
            <button class="btn secondary" data-p="up">⬆️ Continues / breaks up</button>
            <button class="btn secondary" data-p="down">⬇️ Continues / breaks down</button>
            <button class="btn secondary" data-p="side">↔️ Chops sideways</button>
          </div><div id="drillfeedback"></div></div>`;
      wireBack(main);
      main.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
        if (drill.done) return;
        // grade on what the reveal actually did, not the hidden bias
        const first = drill.future[0][0], last = drill.future[drill.future.length - 1][3];
        const chg = (last - first) / first;
        const actual = chg > 0.015 ? 'up' : chg < -0.015 ? 'down' : 'side';
        const score = b.dataset.p === actual ? 1 : 0.15; // committing + reviewing has value even when wrong
        finish(main, score,
          `<p>The market went <strong>${{ up: '⬆️ up', down: '⬇️ down', side: '↔️ sideways' }[actual]}</strong> (${(chg * 100).toFixed(1)}%). You called <strong>${b.dataset.p}</strong>.</p>
           <p style="color:var(--muted);font-size:13px">${score === 1 ? 'Good read — but log WHY you were right so it becomes repeatable, not lucky.' : 'A miss on a probabilistic call is tuition, not failure. What structure clue did the reveal validate? That answer is the actual lesson.'} This chart was a ${g.regime}${g.event ? ' with a ' + g.event : ''}.</p>`,
          { candles: drill.shown.concat(drill.future), opts: { annotations: [{ index: drill.shown.length, text: '← your decision point', above: true }] } });
      });
      return;
    }
  }

  function endReplay(main) {
    // force-close any open position at the final bar
    const lastClose = drill.full[drill.full.length - 1][3];
    if (drill.pos) {
      const r = (lastClose - drill.pos.entry) / drill.stopDist;
      drill.trades.push({ entry: drill.pos.entry, exit: lastClose, r, how: 'session end' });
      drill.totalR += r;
      drill.pos = null;
    }
    const g = drill.gen, n = drill.trades.length, R = drill.totalR;
    const notes = [];
    if (n === 0) notes.push(g.regime === 'range' || g.regime === 'volatile'
      ? '🏅 Zero trades in a ' + g.regime + ' — standing aside in hostile conditions is a professional decision (Level 12: "no trade" is a position).'
      : '⚠️ Zero trades in a ' + g.regime + ' — in a trending market, waiting forever has a cost too. What stopped you from taking a pullback entry?');
    if (n > 6) notes.push(`⚠️ ${n} trades in one short session — overtrading territory (Level 19). Each round trip pays spread and stops; fewer, better entries win.`);
    if (n >= 1 && n <= 4) notes.push(`✅ ${n} trade${n > 1 ? 's' : ''} — selective. That's the retail edge (Level 2).`);
    const stopOuts = drill.trades.filter(t => t.how === 'stopped out').length;
    if (stopOuts > 0) notes.push(`ℹ️ ${stopOuts} stop-out${stopOuts > 1 ? 's' : ''} at exactly −1R each — this is what capped, planned losses look like. Boring is the goal.`);
    notes.push(`This market was a <strong>${g.regime}</strong>${g.event ? ' with a ' + g.event : ''} — ${g.regime === 'uptrend' ? 'buying pullbacks was the aligned play' : g.regime === 'downtrend' ? 'longs were fighting the tide all session (shorts aren\'t in this drill — flat was fine)' : 'a regime where most long entries get chopped'}.`);
    const score = Math.max(0.15, Math.min(1, n === 0 ? (g.regime === 'range' || g.regime === 'volatile' ? 0.7 : 0.3) : 0.5 + R * 0.18 - (n > 6 ? 0.2 : 0)));
    drill.emitExtra = { r: +R.toFixed(2) };
    finish(main, score,
      `<p>Session result: <strong style="color:${R >= 0 ? 'var(--green)' : 'var(--red)'}">${R >= 0 ? '+' : ''}${R.toFixed(2)}R</strong> over ${n} trade${n === 1 ? '' : 's'}.</p>
       <ul style="margin-left:20px">${notes.map(x => `<li>${x}</li>`).join('')}</ul>
       <p style="color:var(--muted);font-size:13px">Remember Level 10: judge the session by process (entries at structure? respected the tape?), not by one session's R. Twenty replays from now, your average tells the truth.</p>`,
      { candles: drill.full, opts: {} });
  }

  function gradeTrade(main) {
    const g = drill.gen;
    const [entry, stop, target] = drill.clicks;
    const notes = [];
    let pts = 0, max = 5;

    // 1. direction sanity
    if (stop < entry && target > entry) { pts++; notes.push('✅ Order geometry correct: stop below entry, target above (long).'); }
    else notes.push('❌ Geometry broken: for a long, the stop must sit BELOW entry and target ABOVE. This alone invalidates the plan.');
    // 2. entry near value (support zone or lower half of recent range)
    const z = g.supportZone;
    if (z && entry >= z.y1 - g.atr && entry <= z.y2 + g.atr * 1.5) { pts++; notes.push('✅ Entry near the support zone — buying value, not chasing.'); }
    else notes.push(`⚠️ Entry is far from the marked zone (${z ? z.y1 + '–' + z.y2 : 'n/a'}). Entries away from structure have no logical stop anchor (Level 8).`);
    // 3. stop beyond structure with ATR pad
    if (z && stop < z.y1 && stop > z.y1 - g.atr * 2.5) { pts++; notes.push('✅ Stop beyond the zone with a sane pad — past the obvious liquidity pool (Level 9).'); }
    else if (stop >= (z ? z.y1 : entry)) notes.push('⚠️ Stop sits inside/above the zone — normal wicks will collect it (Levels 6/8: pad by ~1 ATR beyond structure).');
    else notes.push('⚠️ Stop is very far below structure — that slashes your R:R and position size for no extra protection.');
    // 4. R:R
    const risk = entry - stop, reward = target - entry;
    const rr = risk > 0 ? reward / risk : 0;
    if (rr >= 1.5 && rr <= 6) { pts++; notes.push(`✅ R:R = 1:${rr.toFixed(1)} — clears the 1:1.5 minimum (Level 10).`); }
    else if (rr > 6) notes.push(`⚠️ R:R = 1:${rr.toFixed(1)} — targets this far are rarely reached before the trade round-trips; consider partials.`);
    else notes.push(`❌ R:R = 1:${Math.max(0, rr).toFixed(1)} — below 1:1.5 the math doesn't work at realistic win rates (Level 10).`);
    // 5. target respects resistance
    const rz = g.resistanceZone;
    if (!rz || target <= rz.y2 + g.atr) { pts++; notes.push('✅ Target doesn\'t require blasting far through overhead resistance.'); }
    else notes.push(`⚠️ Target sits well above the resistance zone (${rz.y1}–${rz.y2}) — the first battle will be there; put the target in front of the wall, not behind it.`);

    finish(main, pts / max, `<p><strong>Entry ${entry} · Stop ${stop} · Target ${target}</strong> (risk/share ${risk > 0 ? risk.toFixed(2) : 'invalid'}, ATR ${g.atr})</p><ul style="margin-left:20px">${notes.map(x => `<li>${x}</li>`).join('')}</ul>`,
      { opts: { zones: g.supportZone ? [{ y1: g.supportZone.y1, y2: g.supportZone.y2, color: '#d29922', label: 'support' }] : [], lines: [{ y: entry, label: 'entry', color: '#58a6ff' }, { y: stop, label: 'stop', color: '#f85149' }, { y: target, label: 'target', color: '#3fb950' }] } });
  }

  function describeStructure(g) {
    const highs = g.swings.highs.map(h => h.price), lows = g.swings.lows.map(l => l.price);
    if (highs.length < 2 || lows.length < 2) return 'Too few swings formed to read structure cleanly — that itself says "chop".';
    const hh = highs[highs.length - 1] > highs[0], hl = lows[lows.length - 1] > lows[0];
    return `Swing highs went ${hh ? 'UP' : 'DOWN'} and swing lows went ${hl ? 'UP' : 'DOWN'} across the chart — ${hh && hl ? 'the HH+HL signature of an uptrend' : !hh && !hl ? 'the LH+LL signature of a downtrend' : 'mixed structure = range/chop'}.`;
  }

  function head(M) {
    return `<div class="breadcrumb"><a id="drillback">← Drill menu</a> · ${M.icon} ${M.name}</div>`;
  }
  function wireBack(main) {
    const b = document.getElementById('drillback');
    if (b) b.onclick = () => { drill = null; render(main); };
  }
  function wireChartClick(main, onPrice) {
    const svg = main.querySelector('svg.ta-interactive');
    if (!svg) return;
    svg.style.cursor = 'crosshair';
    svg.addEventListener('click', e => onPrice(TA_Charts.priceFromClick(svg, e.clientY)));
  }

  window.TA_Trainer = {
    init(c) { ctx = c; },
    render,
    /* daily-challenge hook: start a specific seeded drill */
    startDaily(main, mode) { drill = null; start(mode, main); }
  };
})();
