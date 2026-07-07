/* ============================================================
   ui.js — TA_UI: premium-feel layer. Owns:
   - first-run onboarding modal (3 steps, sets S.onboarded)
   - command palette (Ctrl/Cmd+K): jump to any tab or lesson
   - confetti bursts on achievements / rank-ups / level completes
     (respects prefers-reduced-motion)
   - PWA install button (captures beforeinstallprompt)
   - unlockable accent themes (rank-gated), body[data-accent]
   - market session clock (pure local computation, no network)
   All optional garnish: nothing here is load-bearing.
   ============================================================ */
(function () {
  let ctx = null;
  let installEvt = null;
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============ ACCENT THEMES (unlocked by rank) ============ */
  const ACCENTS = [
    { id: 'default', name: 'Classic Blue', rank: 0, accent: '#58a6ff', accent2: '#1f6feb' },
    { id: 'emerald', name: 'Emerald', rank: 2, accent: '#2dd4a7', accent2: '#0f9d6e' },   // Apprentice
    { id: 'sunset', name: 'Sunset', rank: 4, accent: '#ff9666', accent2: '#e05d2d' },     // Risk Manager
    { id: 'royal', name: 'Royal Purple', rank: 6, accent: '#c297ff', accent2: '#8250df' },// Trader
    { id: 'gold', name: 'Gold Elite', rank: 8, accent: '#ffd25e', accent2: '#c99700' }    // Elite
  ];
  function applyAccent() {
    const a = ACCENTS.find(x => x.id === (ctx.S.accent || 'default')) || ACCENTS[0];
    document.documentElement.style.setProperty('--accent', a.accent);
    document.documentElement.style.setProperty('--accent2', a.accent2);
  }
  function accentSettingsHTML() {
    const rankIdx = ctx.S.game ? ctx.S.game.rankIdx : 0;
    return `<div style="margin-top:10px"><strong style="font-size:14px">🎨 Accent theme</strong> <span style="color:var(--muted);font-size:12px">(unlock more by ranking up)</span><br>
      ${ACCENTS.map(a => {
        const locked = rankIdx < a.rank;
        return `<button class="btn small ${ctx.S.accent === a.id || (!ctx.S.accent && a.id === 'default') ? '' : 'secondary'}" data-accent="${a.id}" ${locked ? 'disabled' : ''} style="border-left:14px solid ${a.accent}">${locked ? '🔒 ' : ''}${a.name}${locked ? ` <span style="font-size:10px">(${TA_Config.RANKS[a.rank][2]})</span>` : ''}</button>`;
      }).join('')}</div>`;
  }
  function wireAccentSettings() {
    document.querySelectorAll('[data-accent]').forEach(b => b.onclick = () => {
      ctx.S.accent = b.dataset.accent; ctx.save(); applyAccent();
      if (window.TA_Sfx) TA_Sfx.play('click');
      if (ctx.goto) ctx.goto('progress');
    });
  }

  /* ============ CONFETTI ============ */
  function confetti(n) {
    if (reducedMotion()) return;
    const parts = ['🎉', '⭐', '💛', '💚', '💙', '🔥', '🏆', '✨'];
    for (let i = 0; i < (n || 22); i++) {
      const el = document.createElement('div');
      el.className = 'confetti-p';
      el.textContent = parts[Math.floor(Math.random() * parts.length)];
      el.style.left = (8 + Math.random() * 84) + 'vw';
      el.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      el.style.animationDelay = (Math.random() * 0.35) + 's';
      el.style.fontSize = (14 + Math.random() * 16) + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3400);
    }
  }

  /* ============ ONBOARDING (first run) ============ */
  const OB_STEPS = [
    { icon: '📈', title: 'Welcome to Trading Academy', body: `A complete beginner-to-advanced trading course that runs on <strong>your</strong> computer — 20 levels, quizzes that actually teach, a paper-trading simulator, chart drills, a journal, and a progression system with XP, ranks and certificates.<br><br>No account, no subscription, works offline. Your progress saves automatically.` },
    { icon: '🎯', title: 'How you\'ll learn', body: `<strong>1.</strong> Read a lesson → pass its quiz (70%+) to unlock the next.<br><strong>2.</strong> Missed questions come back on a spaced-repetition schedule until you own them.<br><strong>3.</strong> Practice in the 🎮 Simulator and 📐 Chart Trainer — they grade your <em>process</em>, not just profits.<br><strong>4.</strong> The 🧑‍🏫 Coach watches your mistakes and builds you a study plan.<br><br>Do the ⚡ daily challenge to keep your 🔥 streak alive.` },
    { icon: '🏦', title: 'Your trading path', body: `This course is set up for your plan: learn here → paper trade options on <strong>Webull</strong> → only move to <strong>Fidelity</strong> with real money once your journal proves consistent discipline. The 🏦 Brokers tab has the full setup guide.<br><br><label style="font-size:14px">What should we call you? (used on certificates)<br><input class="fillblank" id="obName" placeholder="Your name (optional)" style="margin-top:6px"></label>` }
  ];
  function onboarding() {
    if (ctx.S.onboarded) return;
    let step = 0;
    const ov = document.createElement('div');
    ov.id = 'onboard';
    ov.innerHTML = '<div class="ob-card" role="dialog" aria-modal="true"></div>';
    document.body.appendChild(ov);
    const draw = () => {
      const s = OB_STEPS[step];
      ov.querySelector('.ob-card').innerHTML = `
        <div class="ob-icon">${s.icon}</div>
        <h2>${s.title}</h2>
        <p>${s.body}</p>
        <div class="ob-dots">${OB_STEPS.map((_, i) => `<span class="${i === step ? 'on' : ''}"></span>`).join('')}</div>
        <div style="display:flex;justify-content:space-between;margin-top:18px">
          <button class="btn secondary" id="obSkip">${step === 0 ? 'Skip tour' : '← Back'}</button>
          <button class="btn" id="obNext">${step === OB_STEPS.length - 1 ? "Let's go! 🚀" : 'Next →'}</button>
        </div>`;
      ov.querySelector('#obSkip').onclick = () => { if (step === 0) finishOb(ov); else { step--; draw(); } };
      ov.querySelector('#obNext').onclick = () => {
        const nameEl = ov.querySelector('#obName');
        if (nameEl && nameEl.value.trim()) { ctx.S.profile.name = nameEl.value.trim(); }
        if (step === OB_STEPS.length - 1) finishOb(ov);
        else { step++; draw(); if (window.TA_Sfx) TA_Sfx.play('click'); }
      };
    };
    draw();
  }
  function finishOb(ov) {
    ctx.S.onboarded = true; ctx.save();
    ov.classList.add('bye');
    setTimeout(() => ov.remove(), 350);
    confetti(14);
  }

  /* ============ COMMAND PALETTE (Ctrl/Cmd+K) ============ */
  function paletteIndex() {
    const items = [
      { icon: '🏠', label: 'Home / Dashboard', go: () => ctx.goto('dashboard') },
      { icon: '🎮', label: 'Simulator', go: () => ctx.goto('simulator') },
      { icon: '📐', label: 'Chart Trainer', go: () => ctx.goto('trainer') },
      { icon: '🃏', label: 'Flashcards', go: () => ctx.goto('flashcards') },
      { icon: '🔁', label: 'Review queue', go: () => ctx.goto('review') },
      { icon: '📓', label: 'Trading Journal', go: () => ctx.goto('journal') },
      { icon: '🏅', label: 'Awards & achievements', go: () => ctx.goto('awards') },
      { icon: '🏦', label: 'Brokers guide (Fidelity / Webull)', go: () => ctx.goto('brokers') },
      { icon: '📊', label: 'Progress & settings', go: () => ctx.goto('progress') }
    ];
    // lessons — respect the course's unlock gating (same rules as the sidebar)
    const S = ctx.S;
    const levelUnlocked = i => i === 0 || COURSE.levels[i - 1].lessons.every(L => S.lessons[L.id] && S.lessons[L.id].passed);
    COURSE.levels.forEach((lv, li) => {
      const lvOpen = levelUnlocked(li);
      lv.lessons.forEach((L, idx) => {
        const open = lvOpen && (idx === 0 || (S.lessons[lv.lessons[idx - 1].id] && S.lessons[lv.lessons[idx - 1].id].passed));
        items.push({
          icon: open ? (lv.icon || '📚') : '🔒',
          label: `L${lv.id} · ${L.title}${open ? '' : ' (locked)'}`,
          sub: lv.title,
          locked: !open,
          go: () => { if (open) ctx.goto('course', lv.id, idx); }
        });
      });
      if (lvOpen) items.push({ icon: '📋', label: `L${lv.id} wrap-up: ${lv.title} (summary, cheat sheet)`, go: () => ctx.goto('course', lv.id, -1) });
    });
    return items;
  }
  function openPalette() {
    if (document.getElementById('palette')) return;
    const items = paletteIndex();
    const ov = document.createElement('div');
    ov.id = 'palette';
    ov.innerHTML = `<div class="pal-box" role="dialog" aria-label="Command palette">
      <input id="palInput" placeholder="Jump to any lesson or page…  (Esc to close)" autocomplete="off" aria-label="Search">
      <div id="palList" role="listbox"></div></div>`;
    document.body.appendChild(ov);
    const input = ov.querySelector('#palInput'), list = ov.querySelector('#palList');
    let sel = 0, view = [];
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      view = items.filter(it => !q || it.label.toLowerCase().includes(q) || (it.sub || '').toLowerCase().includes(q)).slice(0, 12);
      sel = Math.min(sel, Math.max(0, view.length - 1));
      list.innerHTML = view.map((it, i) => `<div class="pal-item ${i === sel ? 'sel' : ''}" data-i="${i}" role="option">${it.icon} ${it.label}${it.sub ? ` <span style="color:var(--muted);font-size:11.5px">· ${it.sub}</span>` : ''}</div>`).join('')
        || '<div class="pal-item" style="color:var(--muted)">No matches</div>';
      list.querySelectorAll('.pal-item[data-i]').forEach(el => {
        el.onclick = () => pick(+el.dataset.i);
        el.onmouseenter = () => { sel = +el.dataset.i; draw(); };
      });
    };
    const pick = i => { const it = view[i]; if (!it || it.locked) return; close(); it.go(); if (window.TA_Sfx) TA_Sfx.play('click'); };
    const close = () => ov.remove();
    input.oninput = () => { sel = 0; draw(); };
    input.onkeydown = e => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, view.length - 1); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); }
      else if (e.key === 'Enter') pick(sel);
    };
    ov.onclick = e => { if (e.target === ov) close(); };
    draw();
    input.focus();
  }

  /* ============ PWA INSTALL ============ */
  const isStandalone = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  function wireInstall() {
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault(); installEvt = e;
      // the dashboard may already be rendered — refresh it so the Install button appears
      if (ctx && ctx.S.tab === 'dashboard' && ctx.goto) ctx.goto('dashboard');
    });
    window.addEventListener('appinstalled', () => {
      installEvt = null;
      if (window.TA_Game) TA_Game.toast('📲 Installed! Trading Academy now opens from your Start menu / desktop — fully offline.');
      confetti(16);
      if (ctx && ctx.S.tab === 'dashboard' && ctx.goto) ctx.goto('dashboard');
    });
  }
  function installHTML() {
    if (isStandalone()) return `<p style="font-size:13px;color:var(--green)">📲 Running as an installed app ✓</p>`;
    if (location.protocol === 'file:') {
      return `<p style="font-size:13px;color:var(--muted)">📲 <strong>Install as an app:</strong> close this tab and double-click <strong>Start Trading Academy.bat</strong> in the course folder instead — then click the Install button that appears. (Browsers only allow app installs from served pages, not from directly-opened files.)</p>`;
    }
    return installEvt
      ? `<button class="btn small" id="installBtn">📲 Install as an app</button> <span style="font-size:12.5px;color:var(--muted)">Own window, own icon, works offline.</span>`
      : `<p style="font-size:13px;color:var(--muted)">📲 Installable via your browser menu: Chrome/Edge ⋮ ▸ <strong>"Install Trading Academy"</strong> (or the ⊕ icon in the address bar).</p>`;
  }
  function wireInstallBtn() {
    const b = document.getElementById('installBtn');
    if (b) b.onclick = async () => { if (installEvt) { installEvt.prompt(); installEvt = null; } };
  }
  /* prominent dashboard card (dismissable) */
  function installCardHTML() {
    if (isStandalone() || (ctx && ctx.S.hideInstall)) return '';
    if (location.protocol === 'file:') {
      return `<div class="card" style="border-color:var(--accent)"><h3>📲 Get the app <span class="pill blue">2 minutes</span></h3>
        <p style="font-size:14px">Want Trading Academy as a real installed app — own icon, own window, opens from your Start menu, no browser tab?</p>
        <ol style="margin:8px 0 10px 22px;font-size:14px">
          <li>Close this tab.</li>
          <li>In the <strong>trading-academy</strong> folder, double-click <strong>Start Trading Academy.bat</strong>.</li>
          <li>Your browser opens the app — click <strong>📲 Install as an app</strong> on this dashboard (or the ⊕ icon in the address bar).</li>
        </ol>
        <p style="font-size:12.5px;color:var(--muted)">After installing once, the app works fully offline — you won't need the .bat again. <a id="hideInstall" style="color:var(--accent);cursor:pointer">Don't show this again</a></p></div>`;
    }
    return `<div class="card" style="border-color:var(--accent)"><h3>📲 Get the app</h3>
      ${installEvt
        ? `<p style="font-size:14px">Install Trading Academy as a real app: own icon, own window, opens from your Start menu, fully offline.</p><button class="btn" id="installBtn">📲 Install as an app</button>`
        : `<p style="font-size:14px">Install via your browser: look for the <strong>⊕ install icon</strong> in the address bar, or menu ⋮ ▸ <strong>"Install Trading Academy"</strong>. Own icon, own window, fully offline.</p>`}
      <p style="font-size:12.5px;color:var(--muted)"><a id="hideInstall" style="color:var(--accent);cursor:pointer">Don't show this again</a></p></div>`;
  }
  function wireInstallCard() {
    wireInstallBtn();
    const h = document.getElementById('hideInstall');
    if (h) h.onclick = () => { ctx.S.hideInstall = true; ctx.save(); if (ctx.goto) ctx.goto('dashboard'); };
  }

  /* ============ MARKET SESSION CLOCK (local computation) ============ */
  function marketClockHTML() {
    // NYSE: 9:30-16:00 ET, Mon-Fri. Compute ET via Intl (works offline).
    let et;
    try {
      et = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    } catch (e) { return ''; }
    const day = et.getDay(), mins = et.getHours() * 60 + et.getMinutes();
    const openM = 9 * 60 + 30, closeM = 16 * 60, preM = 4 * 60, postM = 20 * 60;
    const weekday = day >= 1 && day <= 5;
    let phase, color, detail;
    const fmt = m => `${Math.floor(m / 60)}h ${m % 60}m`;
    if (!weekday) { phase = '🌙 Weekend'; color = 'var(--muted)'; detail = 'Markets closed — perfect time to study and review.'; }
    else if (mins >= openM && mins < closeM) {
      phase = '🟢 Market OPEN'; color = 'var(--green)';
      detail = `Closes in ${fmt(closeM - mins)}.` + (mins < openM + 60 ? ' Opening hour — highest volume & volatility (Level 12).' : mins >= 11 * 60 + 30 && mins < 14 * 60 ? ' Lunch chop — the pros sit out (Level 12).' : mins >= 15 * 60 ? ' Power hour — institutions rebalance into the close.' : '');
    }
    else if (mins >= preM && mins < openM) { phase = '🟡 Pre-market'; color = 'var(--gold)'; detail = `Opens in ${fmt(openM - mins)}. Thin liquidity, wide spreads — observation time.`; }
    else if (mins >= closeM && mins < postM) { phase = '🟠 After-hours'; color = 'var(--gold)'; detail = 'Earnings often drop now; gaps form here (Level 3).'; }
    else { phase = '🌙 Closed'; color = 'var(--muted)'; detail = `Pre-market opens at 4:00 AM ET.`; }
    return `<div class="card" style="padding:14px 22px"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
      <div><strong style="color:${color}">${phase}</strong> <span style="color:var(--muted);font-size:13px">· NYSE ${et.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })} ET</span></div>
      <div style="font-size:13px;color:var(--muted)">${detail}</div></div></div>`;
  }

  /* ============ init ============ */
  function init(c) {
    ctx = c;
    applyAccent();
    wireInstall();
    // celebrations
    TA_Bus.on('achievement', () => confetti(18));
    TA_Bus.on('rank:up', () => confetti(30));
    TA_Bus.on('level:completed', () => confetti(26));
    // command palette
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    });
    // onboarding after first paint
    setTimeout(onboarding, 300);
  }

  window.TA_UI = { init, confetti, openPalette, installHTML, wireInstallBtn, installCardHTML, wireInstallCard, marketClockHTML, accentSettingsHTML, wireAccentSettings, applyAccent };
})();
