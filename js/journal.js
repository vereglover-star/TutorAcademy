/* ============================================================
   journal.js — TA_Journal: professional trading journal +
   analytics + Trade Review Assistant.
   - Journal entries live in S.journal (array, newest first).
   - The Review Assistant is RULE-BASED first (works fully offline,
     applies the course's own risk/psychology rules), with an
     optional "ask the AI mentor" deepening via TA_AI.
   Emits: 'journal:added', 'trade:reviewed' (for XP/achievements).
   ============================================================ */
(function () {
  let ctx = null;
  let view = 'log'; // 'log' | 'new' | 'review'

  const MISTAKES = ['none', 'chased entry (FOMO)', 'no stop / mental stop', 'moved stop wider', 'oversized', 'revenge trade', 'exited early on fear', 'held through earnings unplanned', 'ignored the plan', 'boredom/overtrade'];

  function ensure(S) { S.journal = S.journal || []; }

  /* ============ RENDER ============ */
  function render(main) {
    ensure(ctx.S);
    const tabs = `<div style="margin-bottom:14px">
      <button class="btn small ${view === 'log' ? '' : 'secondary'}" data-v="log">📊 Log & analytics</button>
      <button class="btn small ${view === 'new' ? '' : 'secondary'}" data-v="new">➕ New entry</button>
      <button class="btn small ${view === 'review' ? '' : 'secondary'}" data-v="review">🔍 Trade Review Assistant</button>
    </div>`;
    main.innerHTML = `<h2 class="pagetitle">📓 Trading Journal</h2>
      <div class="pagesub">Untracked trading is the same year of mistakes repeated five times (Level 19). Paper trades count — journal your Webull practice from day one.</div>
      ${tabs}<div id="jbody"></div>`;
    main.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { view = b.dataset.v; render(main); });
    const body = document.getElementById('jbody');
    if (view === 'new') renderNew(body, main);
    else if (view === 'review') renderReview(body);
    else renderLog(body, main);
    window.scrollTo(0, 0);
  }

  /* ============ NEW ENTRY ============ */
  function renderNew(body, main) {
    const f = (id, label, type, extra) => `<label style="font-size:12px;color:var(--muted)">${label}<br><input class="fillblank" style="width:100%" id="j_${id}" type="${type || 'text'}" ${extra || ''}></label>`;
    body.innerHTML = `<div class="card"><h3>New trade entry</h3>
      <div class="jgrid">
        ${f('date', 'Date', 'date', `value="${new Date().toISOString().slice(0, 10)}"`)}
        ${f('ticker', 'Ticker', 'text', 'placeholder="SPY"')}
        <label style="font-size:12px;color:var(--muted)">Account<br><select class="fillblank" style="width:100%" id="j_acct"><option>Webull (paper)</option><option>Fidelity (live)</option></select></label>
        <label style="font-size:12px;color:var(--muted)">Direction<br><select class="fillblank" style="width:100%" id="j_dir"><option>Long</option><option>Short</option><option>Option - call</option><option>Option - put</option><option>Option - spread</option></select></label>
        ${f('strategy', 'Setup / strategy', 'text', 'placeholder="Pullback-50, flip retest…"')}
        ${f('entry', 'Entry price', 'number', 'step="0.01"')}
        ${f('stop', 'Stop price', 'number', 'step="0.01"')}
        ${f('target', 'Target price', 'number', 'step="0.01"')}
        ${f('exit', 'Actual exit', 'number', 'step="0.01"')}
        ${f('size', 'Size (shares/contracts)', 'number')}
        ${f('emotion', 'Emotion during trade (1 calm - 10 tilted)', 'number', 'min="1" max="10" value="3"')}
        ${f('confidence', 'Confidence at entry (1-10)', 'number', 'min="1" max="10" value="5"')}
      </div>
      <label style="font-size:12px;color:var(--muted)">Mistakes made (honest!)<br>
        <select class="fillblank" style="width:100%" id="j_mistake">${MISTAKES.map(m => `<option>${m}</option>`).join('')}</select></label>
      <label style="font-size:12px;color:var(--muted)">Thesis + lesson learned<br>
        <textarea class="aita" id="j_notes" placeholder="Why did I take it? What did the trade teach me?"></textarea></label>
      <button class="btn green" id="j_save">Save entry (+XP)</button>
      <div id="j_out" style="margin-top:8px;font-size:13.5px"></div></div>`;

    document.getElementById('j_save').onclick = () => {
      const v = id => document.getElementById('j_' + id).value;
      const num = id => parseFloat(v(id)) || 0;
      if (!v('ticker').trim() || !num('entry')) { document.getElementById('j_out').innerHTML = '<span style="color:var(--red)">Ticker and entry price are required.</span>'; return; }
      const e = {
        date: v('date'), ticker: v('ticker').toUpperCase().trim(), acct: document.getElementById('j_acct').value,
        dir: document.getElementById('j_dir').value, strategy: v('strategy'),
        entry: num('entry'), stop: num('stop'), target: num('target'), exit: num('exit'), size: num('size'),
        emotion: num('emotion'), confidence: num('confidence'),
        mistake: document.getElementById('j_mistake').value, notes: v('notes'), ts: Date.now()
      };
      // R multiple: signed result / initial risk (long/short aware)
      const short = e.dir === 'Short' || e.dir === 'Option - put';
      const riskPS = e.stop ? Math.abs(e.entry - e.stop) : 0;
      const moved = e.exit ? (short ? e.entry - e.exit : e.exit - e.entry) : 0;
      e.r = riskPS && e.exit ? +(moved / riskPS).toFixed(2) : null;
      e.pl = e.exit && e.size ? +(moved * e.size).toFixed(2) : null;
      ctx.S.journal.unshift(e);
      ctx.save();
      TA_Bus.emit('journal:added', { r: e.r, mistake: e.mistake, acct: e.acct });
      view = 'log'; render(main.closest('#main') || document.getElementById('main'));
    };
  }

  /* ============ LOG + ANALYTICS ============ */
  function stats(J) {
    const closed = J.filter(e => e.r !== null && e.r !== undefined);
    const wins = closed.filter(e => e.r > 0), losses = closed.filter(e => e.r <= 0);
    const avg = a => a.length ? a.reduce((x, y) => x + y.r, 0) / a.length : 0;
    const winRate = closed.length ? wins.length / closed.length : 0;
    const expectancy = winRate * avg(wins) + (1 - winRate) * avg(losses);
    const mistakes = {};
    J.forEach(e => { if (e.mistake && e.mistake !== 'none') mistakes[e.mistake] = (mistakes[e.mistake] || 0) + 1; });
    const emoWins = wins.length ? wins.reduce((a, e) => a + (e.emotion || 0), 0) / wins.length : 0;
    const emoLoss = losses.length ? losses.reduce((a, e) => a + (e.emotion || 0), 0) / losses.length : 0;
    return { closed, wins, losses, winRate, avgWin: avg(wins), avgLoss: avg(losses), expectancy, mistakes, emoWins, emoLoss };
  }

  function renderLog(body, main) {
    const J = ctx.S.journal;
    if (!J.length) {
      body.innerHTML = `<div class="card"><h3>No trades logged yet</h3><p>Every trade — paper or live, win or loss — earns XP when journaled. The habit matters more than any single entry. Log your first Webull paper trade and the analytics below come alive.</p>
        <button class="btn" id="j_first">➕ Log my first trade</button></div>`;
      document.getElementById('j_first').onclick = () => { view = 'new'; render(main); };
      return;
    }
    const st = stats(J);
    const topMistakes = Object.entries(st.mistakes).sort((a, b) => b[1] - a[1]).slice(0, 3);
    body.innerHTML = `
      <div class="sim-stats">
        <div class="stat"><div class="val">${J.length}</div><div class="lbl">Entries</div></div>
        <div class="stat"><div class="val">${st.closed.length ? Math.round(st.winRate * 100) + '%' : '—'}</div><div class="lbl">Win rate</div></div>
        <div class="stat"><div class="val">${st.closed.length ? (st.expectancy >= 0 ? '+' : '') + st.expectancy.toFixed(2) + 'R' : '—'}</div><div class="lbl">Expectancy</div></div>
        <div class="stat"><div class="val">${st.wins.length ? '+' + st.avgWin.toFixed(1) + 'R' : '—'}</div><div class="lbl">Avg win</div></div>
        <div class="stat"><div class="val">${st.losses.length ? st.avgLoss.toFixed(1) + 'R' : '—'}</div><div class="lbl">Avg loss</div></div>
      </div>
      ${st.closed.length >= 5 ? analyticsHTML(st) : '<div class="callout tip"><div class="co-title">💡</div><p>Analytics unlock deeper insights after ~5 closed trades. Keep logging.</p></div>'}
      ${topMistakes.length ? `<div class="card"><h3>🚫 Mistake trends</h3>${topMistakes.map(([m, n]) => `<div class="coachitem">「${ctx.esc(m)}」 × ${n} ${n >= 3 ? '<span class="pill red">pattern — see Level 11/19</span>' : ''}</div>`).join('')}</div>` : ''}
      <div class="card"><h3>Trade log</h3>
        <table class="datatable"><tr><th>Date</th><th>Ticker</th><th>Dir</th><th>Acct</th><th>R</th><th>P/L</th><th>Emotion</th><th>Mistake</th><th></th></tr>
        ${J.slice(0, 50).map((e, i) => `<tr>
          <td>${ctx.esc(e.date)}</td><td><strong>${ctx.esc(e.ticker)}</strong></td><td>${ctx.esc(e.dir)}</td>
          <td style="font-size:12px">${e.acct && e.acct.includes('paper') ? '🔵 paper' : '🟢 live'}</td>
          <td style="color:${e.r > 0 ? 'var(--green)' : e.r !== null ? 'var(--red)' : 'var(--muted)'}">${e.r !== null && e.r !== undefined ? (e.r > 0 ? '+' : '') + e.r + 'R' : 'open'}</td>
          <td>${e.pl !== null && e.pl !== undefined ? (e.pl >= 0 ? '+' : '') + '$' + e.pl : '—'}</td>
          <td>${e.emotion || '—'}${e.emotion >= 7 ? '🔥' : ''}</td>
          <td style="font-size:12px">${e.mistake === 'none' ? '—' : ctx.esc(e.mistake || '')}</td>
          <td><button class="btn small secondary" data-del="${i}">✕</button></td></tr>`).join('')}
        </table>
        <button class="btn small secondary" id="j_csv">⬇️ Export CSV</button>
      </div>`;
    body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      if (confirm('Delete this journal entry?')) { ctx.S.journal.splice(+b.dataset.del, 1); ctx.save(); render(main); }
    });
    document.getElementById('j_csv').onclick = () => {
      const cols = ['date', 'ticker', 'dir', 'acct', 'strategy', 'entry', 'stop', 'target', 'exit', 'size', 'r', 'pl', 'emotion', 'confidence', 'mistake', 'notes'];
      const csv = cols.join(',') + '\n' + J.map(e => cols.map(c => `"${String(e[c] === null || e[c] === undefined ? '' : e[c]).replace(/"/g, '""')}"`).join(',')).join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
      a.download = 'trading-journal.csv'; a.click();
    };
  }

  function analyticsHTML(st) {
    const notes = [];
    if (st.avgLoss !== 0 && Math.abs(st.avgLoss) > st.avgWin && st.winRate > 0.5)
      notes.push('⚠️ <strong>The exit-leak signature</strong> (Level 19): your average loss is bigger than your average win despite a decent win rate. Mechanical partials + trail rules are the fix, not better entries.');
    if (st.expectancy > 0) notes.push(`✅ Positive expectancy of <strong>+${st.expectancy.toFixed(2)}R per trade</strong> over ${st.closed.length} closed trades. Protect it: same process, same size discipline.`);
    else notes.push(`⚠️ Expectancy is <strong>${st.expectancy.toFixed(2)}R</strong> — negative. Before changing strategies, check the journal for mistake patterns; most negative expectancy is behavior, not setup selection.`);
    if (st.emoLoss > st.emoWins + 1.5) notes.push(`🧠 Your losses average emotion <strong>${st.emoLoss.toFixed(1)}/10</strong> vs ${st.emoWins.toFixed(1)} on wins — tilted trades are losing trades for you, measurably. The cooldown rule (Level 11) has data behind it now.`);
    return `<div class="card"><h3>📈 What your data says</h3>${notes.map(n => `<p>${n}</p>`).join('')}</div>`;
  }

  /* ============ TRADE REVIEW ASSISTANT ============ */
  function renderReview(body) {
    body.innerHTML = `<div class="card"><h3>🔍 Trade Review Assistant</h3>
      <p style="font-size:13.5px;color:var(--muted)">Describe a trade idea BEFORE taking it (or a past trade to autopsy). The coach grades it against the course's risk and process rules — fully offline. ${window.TA_AI && TA_AI.enabled() ? 'Then optionally ask the AI mentor for a deeper critique.' : ''}</p>
      <div class="jgrid">
        <label style="font-size:12px;color:var(--muted)">Ticker<br><input class="fillblank" style="width:100%" id="r_ticker" placeholder="AAPL"></label>
        <label style="font-size:12px;color:var(--muted)">Direction<br><select class="fillblank" style="width:100%" id="r_dir"><option>Long</option><option>Short</option></select></label>
        <label style="font-size:12px;color:var(--muted)">Entry<br><input class="fillblank" style="width:100%" id="r_entry" type="number" step="0.01"></label>
        <label style="font-size:12px;color:var(--muted)">Stop<br><input class="fillblank" style="width:100%" id="r_stop" type="number" step="0.01"></label>
        <label style="font-size:12px;color:var(--muted)">Target<br><input class="fillblank" style="width:100%" id="r_target" type="number" step="0.01"></label>
        <label style="font-size:12px;color:var(--muted)">Size (shares)<br><input class="fillblank" style="width:100%" id="r_size" type="number"></label>
        <label style="font-size:12px;color:var(--muted)">Account size $<br><input class="fillblank" style="width:100%" id="r_acct" type="number" value="10000"></label>
        <label style="font-size:12px;color:var(--muted)">Earnings within 10 days?<br><select class="fillblank" style="width:100%" id="r_earn"><option>No</option><option>Yes</option><option>Not checked</option></select></label>
      </div>
      <label style="font-size:12px;color:var(--muted)">Your thesis — why this trade? (be specific: trend, level, trigger)<br>
        <textarea class="aita" id="r_thesis" placeholder="Daily uptrend, pulled back to the 48 flip zone on light volume, hammer today…"></textarea></label>
      <button class="btn" id="r_go">Review my trade</button>
      <div id="r_out"></div></div>`;

    document.getElementById('r_go').onclick = () => {
      const num = id => parseFloat(document.getElementById(id).value) || 0;
      const t = {
        ticker: document.getElementById('r_ticker').value.toUpperCase().trim(),
        dir: document.getElementById('r_dir').value,
        entry: num('r_entry'), stop: num('r_stop'), target: num('r_target'),
        size: num('r_size'), acct: num('r_acct'),
        earn: document.getElementById('r_earn').value,
        thesis: document.getElementById('r_thesis').value.trim()
      };
      if (!t.entry) { document.getElementById('r_out').innerHTML = '<p style="color:var(--red)">At minimum, give me an entry price.</p>'; return; }
      const rev = reviewTrade(t);
      TA_Bus.emit('trade:reviewed', {});
      document.getElementById('r_out').innerHTML = `
        <div class="card" style="margin-top:14px;border-color:${rev.grade === 'A' || rev.grade === 'B' ? 'var(--green)' : rev.grade === 'C' ? 'var(--gold)' : 'var(--red)'}">
          <h3>Process grade: ${rev.grade}</h3>
          ${rev.strengths.length ? `<h4 style="color:var(--green)">Strengths</h4><ul style="margin-left:20px">${rev.strengths.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}
          ${rev.issues.length ? `<h4 style="color:var(--red)">Issues</h4><ul style="margin-left:20px">${rev.issues.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}
          ${rev.psych.length ? `<h4 style="color:var(--purple)">Psychology check</h4><ul style="margin-left:20px">${rev.psych.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}
          <p style="font-size:12.5px;color:var(--muted);margin-top:8px">This is a process coach, not a signal service — a good grade means sound reasoning, never a predicted outcome.</p>
          ${window.TA_AI && TA_AI.enabled() ? '<button class="btn small secondary" id="r_ai">🤖 Deeper review from the AI mentor</button><div id="r_aiout"></div>' : ''}
        </div>`;
      const aiBtn = document.getElementById('r_ai');
      if (aiBtn) aiBtn.onclick = async () => {
        aiBtn.disabled = true;
        document.getElementById('r_aiout').innerHTML = '<p style="color:var(--muted)">🤔 Thinking…</p>';
        try {
          const ans = await TA_AI.ask(
            'You are an elite trading mentor reviewing a student trade plan. Never predict outcomes or give signals. Critique the PROCESS: thesis quality, risk placement, alternatives, psychological red flags. Socratic where useful. Under 300 words.',
            `Student profile: beginner, paper trades options on Webull, will eventually trade live on Fidelity.\nTrade plan: ${JSON.stringify(t)}\nRule-based pre-review found — strengths: ${rev.strengths.join('; ')} | issues: ${rev.issues.join('; ')}`);
          document.getElementById('r_aiout').innerHTML = `<div class="callout story"><div class="co-title">🤖 Mentor</div>${ctx.md(ans)}</div>`;
        } catch (e) {
          document.getElementById('r_aiout').innerHTML = `<div class="callout warn"><div class="co-title">⚠️</div><p>${ctx.esc(e.message)}</p></div>`;
        }
        aiBtn.disabled = false;
      };
    };
  }

  /* the offline rule engine — every rule cites its course level */
  function reviewTrade(t) {
    const strengths = [], issues = [], psych = [];
    const short = t.dir === 'Short';

    if (!t.stop) issues.push('<strong>No stop.</strong> This is the cardinal rule (Level 10): no defined invalidation = not a trade, a hope.');
    else if ((short && t.stop <= t.entry) || (!short && t.stop >= t.entry)) issues.push(`Stop is on the wrong side of entry for a ${t.dir.toLowerCase()} — the order would trigger immediately or never protect you.`);
    else strengths.push('Stop is defined and on the correct side — invalidation exists.');

    if (t.stop && t.target) {
      const risk = Math.abs(t.entry - t.stop), reward = Math.abs(t.target - t.entry);
      const rr = reward / risk;
      if (rr >= 1.5) strengths.push(`R:R = 1:${rr.toFixed(1)} — clears the minimum; at 1:2 you profit from a 34% win rate (Level 10).`);
      else issues.push(`R:R = 1:${rr.toFixed(1)} — below 1:1.5. At realistic win rates this loses money even when your read is decent (Level 10).`);
      if (t.size && t.acct) {
        const pct = (risk * t.size) / t.acct * 100;
        if (pct <= 1.2) strengths.push(`Position risk ≈ ${pct.toFixed(1)}% of account — inside the 1% rule.`);
        else issues.push(`Position risk ≈ <strong>${pct.toFixed(1)}%</strong> of account — the 1% rule says ${Math.floor(t.acct * 0.01 / risk)} shares max at this stop distance (Level 10's formula).`);
      } else issues.push('No size given — run the formula: Shares = (Account × 1%) ÷ (Entry − Stop). Size is a calculation, never a feeling.');
    } else if (!t.target) issues.push('No target — without one you can\'t compute R:R before entry, and exits become improvisation (Level 10).');

    if (t.earn === 'Yes') issues.push('<strong>Earnings within 10 days.</strong> Unplanned binary-event holds are how good swings die (Level 13). Exit before, size for the gap, or hedge — decide NOW, not the night before.');
    if (t.earn === 'Not checked') issues.push('Earnings date not checked — this goes on the pre-entry checklist, every trade, no exceptions (Level 13).');

    // thesis text analysis
    const th = t.thesis.toLowerCase();
    if (!th) issues.push('No thesis written. If you can\'t state WHY in one sentence, the trade doesn\'t exist yet (Level 16).');
    else {
      const structureWords = ['trend', 'support', 'resistance', 'level', 'zone', 'volume', 'retest', 'breakout', 'pullback', 'structure', 'higher low', 'vwap', 'flag', 'hammer', 'engulf'];
      const hits = structureWords.filter(w => th.includes(w));
      if (hits.length >= 2) strengths.push(`Thesis cites real structure (${hits.slice(0, 4).join(', ')}) — this is a chart-based reason, not a feeling.`);
      else issues.push('Thesis doesn\'t reference structure (trend, level, volume, trigger). What exactly makes THIS price the entry (Levels 7-8)?');
      const redFlags = [['can\'t lose', 'certainty language'], ['sure thing', 'certainty language'], ['everyone', 'crowd-following'], ['moon', 'hype language'], ['feel', 'feeling-based'], ['due for', 'gambler\'s fallacy'], ['get back', 'revenge motive'], ['fomo', 'self-aware FOMO — listen to yourself'], ['make back', 'revenge motive']];
      redFlags.forEach(([w, label]) => { if (th.includes(w)) psych.push(`Your thesis contains "<em>${w}</em>" — ${label}. Level 11 says: this word predicts the mistake before the trade does.`); });
      if (t.dir === 'Short' && (th.includes('too high') || th.includes('overvalued') || th.includes('overextended'))) psych.push('"Too high" is not a level (Level 12). Shorts need broken structure + defined risk, not altitude sickness.');
    }

    const score = strengths.length - issues.length - psych.length;
    const grade = score >= 3 ? 'A' : score >= 1 ? 'B' : score >= -1 ? 'C' : 'D';
    return { strengths, issues, psych, grade };
  }

  window.TA_Journal = {
    init(c) { ctx = c; ensure(c.S); },
    render,
    stats: () => stats(ctx.S.journal || [])
  };
})();
