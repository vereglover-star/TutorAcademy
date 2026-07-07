/* ============================================================
   simulator.js — scenario-based paper trading simulator.
   Scenarios live in data/scenarios.js (window.TA_SCENARIOS).
   Each scenario = a sequence of decision steps. Every choice is
   graded on PROCESS (good/ok/bad + emotional flags), and the
   scenario script determines the market outcome — teaching the
   most important lesson: good process ≠ guaranteed win.
   ============================================================ */
(function () {
  let run = null; // {scenario, stepIdx, log:[{choice, step}], pl}

  const FLAG_LABELS = {
    fomo: '😱 FOMO', revenge: '😡 Revenge trading', oversize: '💣 Oversized position',
    nostop: '🕳️ No stop loss', hope: '🙏 Hope-based holding', overtrade: '🔁 Overtrading',
    panic: '😨 Panic exit', greed: '🤑 Greed', discipline: '🏅 Discipline', patience: '⏳ Patience'
  };
  const GOOD_FLAGS = { discipline: 1, patience: 1 };

  function render(main, S, save, H) {
    if (run) return renderStep(main, S, save, H);
    // stats
    const t = S.sim.trades;
    const wins = t.filter(x => x.pl > 0).length, losses = t.filter(x => x.pl < 0).length;
    const totalPl = t.reduce((a, x) => a + x.pl, 0);
    const goodPct = t.length ? Math.round(t.reduce((a, x) => a + x.good, 0) / Math.max(1, t.reduce((a, x) => a + x.good + x.bad, 0)) * 100) : 0;
    main.innerHTML = `
      <h2 class="pagetitle">🎮 Paper Trading Simulator</h2>
      <div class="pagesub">Realistic scenarios. You'll be graded on <strong>process</strong>, not just profit — because in real trading, good decisions sometimes lose and bad decisions sometimes win.</div>
      <div class="sim-stats">
        <div class="stat"><div class="val">${t.length}</div><div class="lbl">Scenarios played</div></div>
        <div class="stat"><div class="val" style="color:${totalPl >= 0 ? 'var(--green)' : 'var(--red)'}">${totalPl >= 0 ? '+' : ''}$${totalPl.toFixed(0)}</div><div class="lbl">Total P/L</div></div>
        <div class="stat"><div class="val">${wins}W / ${losses}L</div><div class="lbl">Record</div></div>
        <div class="stat"><div class="val">${goodPct}%</div><div class="lbl">Decision quality</div></div>
      </div>
      ${emotionReport(S)}
      <div class="card"><h3>Choose a scenario</h3>
        ${TA_SCENARIOS.map((sc, i) => {
          const played = t.filter(x => x.id === sc.id);
          return `<button class="decision" data-sc="${i}"><strong>${sc.title}</strong> <span class="pill blue">${sc.difficulty}</span> ${played.length ? `<span class="pill ${played[played.length - 1].pl >= 0 ? 'green' : 'red'}">last: ${played[played.length - 1].pl >= 0 ? '+' : ''}$${played[played.length - 1].pl}</span>` : ''}<br><span style="color:var(--muted);font-size:13px">${sc.blurb}</span></button>`;
        }).join('')}
      </div>`;
    main.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => {
      run = { scenario: TA_SCENARIOS[+b.dataset.sc], stepIdx: 0, log: [], pl: 0 };
      renderStep(main, S, save, H);
    });
  }

  function renderStep(main, S, save, H) {
    const sc = run.scenario;
    if (run.stepIdx >= sc.steps.length) return renderEnd(main, S, save, H);
    const st = sc.steps[run.stepIdx];
    main.innerHTML = `
      <div class="breadcrumb"><a id="simquit">← Quit scenario</a> · ${sc.title} · Decision ${run.stepIdx + 1} of ${sc.steps.length}</div>
      ${run.stepIdx === 0 ? `<div class="card"><h3>${sc.title}</h3>${H.md(sc.setup)}</div>` : ''}
      ${st.chart ? `<div class="chartbox">${TA_Charts.candles(st.chart.data, st.chart.opts || {})}${st.chart.cap ? `<div class="cap">${H.esc(st.chart.cap)}</div>` : ''}</div>` : ''}
      <div class="card"><h3>🤔 ${st.title || 'What do you do?'}</h3>${H.md(st.prompt)}
        <div id="choices">${st.choices.map((c, i) => `<button class="decision" data-c="${i}">${String.fromCharCode(65 + i)}. ${H.esc(c.text)}</button>`).join('')}</div>
        <div id="feedback"></div>
      </div>`;
    document.getElementById('simquit').onclick = () => { run = null; render(main, S, save, H); };
    main.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const c = st.choices[+b.dataset.c];
      main.querySelectorAll('[data-c]').forEach(x => x.disabled = true);
      b.style.borderColor = c.quality === 'good' ? 'var(--green)' : c.quality === 'bad' ? 'var(--red)' : 'var(--gold)';
      run.log.push({ step: st, choice: c });
      if (typeof c.pl === 'number') run.pl += c.pl;
      const qLabel = { good: '<span class="pill green">✓ Good decision</span>', ok: '<span class="pill gold">◐ Acceptable</span>', bad: '<span class="pill red">✗ Poor decision</span>' }[c.quality];
      document.getElementById('feedback').innerHTML = `
        <div class="whybox ${c.quality === 'bad' ? 'bad' : 'good'}" style="margin-top:12px">${qLabel}
        ${(c.flags || []).map(f => `<span class="pill ${GOOD_FLAGS[f] ? 'green' : 'red'}">${FLAG_LABELS[f] || f}</span>`).join('')}
        <div style="margin-top:8px">${H.md(c.feedback)}</div>
        <button class="btn" id="simnext" style="margin-top:10px">${run.stepIdx + 1 < sc.steps.length ? 'Continue →' : 'See results →'}</button></div>`;
      document.getElementById('simnext').onclick = () => { run.stepIdx++; renderStep(main, S, save, H); };
      document.getElementById('feedback').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function renderEnd(main, S, save, H) {
    const sc = run.scenario;
    const good = run.log.filter(l => l.choice.quality === 'good').length;
    const bad = run.log.filter(l => l.choice.quality === 'bad').length;
    const flags = {};
    run.log.forEach(l => (l.choice.flags || []).forEach(f => flags[f] = (flags[f] || 0) + 1));
    // persist
    S.sim.trades.push({ id: sc.id, pl: Math.round(run.pl), good, bad, flags, date: Date.now() });
    Object.entries(flags).forEach(([f, n]) => S.sim.flags[f] = (S.sim.flags[f] || 0) + n);
    save();
    // 'bad' here counts only truly poor decisions (quality==='bad'), matching achievement semantics
    if (window.TA_Bus) TA_Bus.emit('sim:completed', { id: sc.id, pl: Math.round(run.pl), good, bad, flags });

    main.innerHTML = `
      <h2 class="pagetitle">${run.pl >= 0 ? '🟢' : '🔴'} Scenario complete: ${sc.title}</h2>
      <div class="sim-stats">
        <div class="stat"><div class="val" style="color:${run.pl >= 0 ? 'var(--green)' : 'var(--red)'}">${run.pl >= 0 ? '+' : ''}$${run.pl.toFixed(0)}</div><div class="lbl">P/L</div></div>
        <div class="stat"><div class="val">${good}/${run.log.length}</div><div class="lbl">Good decisions</div></div>
        <div class="stat"><div class="val">${bad}</div><div class="lbl">Poor decisions</div></div>
      </div>
      ${sc.debrief ? `<div class="card"><h3>📖 What actually happened</h3>${H.md(sc.debrief)}</div>` : ''}
      <div class="card"><h3>🔍 Decision review</h3>
        ${run.log.map((l, i) => `<div class="quizq"><div class="qnum">Decision ${i + 1} · ${l.choice.quality.toUpperCase()}</div>
          <div class="qtext">You chose: "${H.esc(l.choice.text)}"</div>
          <div style="font-size:14px">${H.md(l.choice.review || l.choice.feedback)}</div></div>`).join('')}
      </div>
      <div class="card"><h3>🧠 Process vs outcome</h3>
        <p>${run.pl >= 0 && bad > 0 ? '<strong>Careful:</strong> you made money despite poor decisions. This is the most dangerous outcome in trading — it rewards bad habits. The market will collect eventually.' :
        run.pl < 0 && bad === 0 ? '<strong>Well done, actually.</strong> You lost money with a good process. That happens — no strategy wins every time. Keep making these decisions and the math works out over many trades.' :
        run.pl >= 0 ? 'Good process, good outcome. Repeat this hundreds of times and you have a trading career.' :
        'Poor decisions and a loss. Read each review above — the market charged you tuition; make sure you actually get the lesson.'}</p>
      </div>
      <button class="btn" id="simback">← Back to scenarios</button>`;
    document.getElementById('simback').onclick = () => { run = null; render(main, S, save, H); };
    window.scrollTo(0, 0);
  }

  function emotionReport(S) {
    const f = S.sim.flags || {};
    const badFlags = Object.entries(f).filter(([k]) => !GOOD_FLAGS[k]).sort((a, b) => b[1] - a[1]);
    const goodFlags = Object.entries(f).filter(([k]) => GOOD_FLAGS[k]);
    if (!badFlags.length && !goodFlags.length) return '';
    return `<div class="card"><h3>🧠 Your emotional patterns</h3>
      ${badFlags.length ? `<p>Recurring mistakes to watch: ${badFlags.map(([k, n]) => `<span class="pill red">${FLAG_LABELS[k] || k} ×${n}</span>`).join(' ')}</p>` : ''}
      ${goodFlags.length ? `<p>Strengths: ${goodFlags.map(([k, n]) => `<span class="pill green">${FLAG_LABELS[k] || k} ×${n}</span>`).join(' ')}</p>` : ''}
      ${badFlags.length ? `<p style="color:var(--muted);font-size:13.5px">Your #1 pattern is <strong>${FLAG_LABELS[badFlags[0][0]] || badFlags[0][0]}</strong> — revisit Level 11 (Trading Psychology) for the antidote.</p>` : ''}
    </div>`;
  }

  function reportHTML(S) {
    const t = S.sim.trades;
    if (!t.length) return '<p style="color:var(--muted)">No simulator trades yet.</p>';
    const wins = t.filter(x => x.pl > 0).length;
    const totalPl = t.reduce((a, x) => a + x.pl, 0);
    return `<p>${t.length} scenarios · ${wins} wins / ${t.filter(x => x.pl < 0).length} losses · net <strong style="color:${totalPl >= 0 ? 'var(--green)' : 'var(--red)'}">${totalPl >= 0 ? '+' : ''}$${totalPl}</strong></p>` + emotionReport(S);
  }

  window.TA_Sim = { render, reportHTML };
})();
