/* ============================================================
   ai.js — OPTIONAL AI mentor with three providers, local-first:

   1. OLLAMA (preferred): free local inference, zero API cost,
      works offline. User runs Ollama (ollama.com), pulls a model
      (e.g. `ollama pull llama3.2`), and points the app at it.
      NOTE for browser access: Ollama must allow the page's origin —
      easiest is setting the env var OLLAMA_ORIGINS=* before starting
      Ollama (the settings panel explains this).
   2. GEMINI (free cloud): Google's Generative Language API has a
      genuinely free tier — get a key at aistudio.google.com (no
      billing required). Best choice for users who won't run Ollama.
   3. CLAUDE (paid cloud): bring-your-own Anthropic API key.

   All keys stored OUTSIDE app state (localStorage ta_ai_*) so
   progress exports never contain them.

   The mentor is PROGRESS-AWARE: every prompt includes a compact
   summary of the student's rank, weak topics, recent mistakes and
   journal patterns (see progressContext()).

   With provider 'none' (default) the app is 100% offline and this
   module renders only a small hint. Every call degrades gracefully.
   Public API: init(ctx), enabled(), ask(system,user), boxHTML(),
   wireLesson(lesson,lv), settingsHTML(), wireSettings(rerender).
   ============================================================ */
(function () {
  let ctx = null;
  const LS = {
    provider: 'ta_ai_provider',   // 'none' | 'ollama' | 'gemini' | 'claude'
    key: 'ta_ai_key',
    geminiKey: 'ta_gemini_key',
    geminiModel: 'ta_gemini_model',
    ollamaUrl: 'ta_ollama_url',
    ollamaModel: 'ta_ollama_model'
  };
  const get = (k, d) => localStorage.getItem(LS[k]) || d;
  const set = (k, v) => v ? localStorage.setItem(LS[k], v) : localStorage.removeItem(LS[k]);

  const provider = () => get('provider', 'none');
  const enabled = () => provider() === 'ollama'
    || (provider() === 'gemini' && !!get('geminiKey', ''))
    || (provider() === 'claude' && !!get('key', ''));

  /* ---------- providers ---------- */
  async function askOllama(system, user) {
    const url = get('ollamaUrl', 'http://localhost:11434').replace(/\/$/, '');
    const model = get('ollamaModel', 'llama3.2');
    let res;
    try {
      res = await fetch(url + '/api/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ model, stream: false, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] })
      });
    } catch (e) {
      throw new Error('Cannot reach Ollama at ' + url + '. Is it running? (If the app is open in a browser, start Ollama with OLLAMA_ORIGINS=* — see Settings.)');
    }
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(res.status === 404 ? `Model "${model}" not found — run: ollama pull ${model}` : `Ollama error ${res.status}: ${body.slice(0, 120)}`);
    }
    const data = await res.json();
    return (data.message && data.message.content) || '';
  }

  async function askGemini(system, user) {
    const model = get('geminiModel', 'gemini-2.5-flash');
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(get('geminiKey', ''))}`;
    let res;
    try {
      res = await fetch(url, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text: user }] }],
          generationConfig: { maxOutputTokens: 1024 }
        })
      });
    } catch (e) { throw new Error('Cannot reach Gemini — are you online?'); }
    if (!res.ok) {
      throw new Error(res.status === 400 || res.status === 403 ? 'Invalid Gemini API key — check Settings (get a free key at aistudio.google.com).'
        : res.status === 429 ? 'Gemini free-tier rate limit hit — wait a minute and try again.'
        : res.status === 404 ? `Model "${model}" not found — try gemini-2.5-flash or gemini-2.0-flash.`
        : 'Gemini API error ' + res.status);
    }
    const data = await res.json();
    return ((data.candidates || [])[0]?.content?.parts || []).map(p => p.text || '').join('')
      || (() => { throw new Error('Gemini returned an empty answer (safety filter or quota) — try rephrasing.'); })();
  }

  async function askClaude(system, user) {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json', 'x-api-key': get('key', ''),
        'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({ model: 'claude-sonnet-5', max_tokens: 1024, system, messages: [{ role: 'user', content: user }] })
    });
    if (!res.ok) {
      throw new Error(res.status === 401 ? 'Invalid API key — check Settings.'
        : res.status === 429 ? 'Rate limited — wait a moment.' : 'Claude API error ' + res.status);
    }
    const data = await res.json();
    return (data.content || []).map(c => c.text || '').join('');
  }

  async function ask(system, user) {
    const sys = system + '\n\n' + progressContext();
    if (provider() === 'ollama') return askOllama(sys, user);
    if (provider() === 'gemini') return askGemini(sys, user);
    if (provider() === 'claude') return askClaude(sys, user);
    throw new Error('No AI provider configured — see Progress ▸ Settings.');
  }

  /* ---------- progress-aware context (makes the mentor personal) ---------- */
  function progressContext() {
    try {
      const S = ctx.S;
      const passed = Object.values(S.lessons).filter(l => l.passed).length;
      const rank = window.TA_Game ? TA_Game.rank() : null;
      const weak = window.TA_Adaptive ? TA_Adaptive.weakTopics(S).slice(0, 4).map(t => `${t.name} (${t.pct}%)`) : [];
      const recentMisses = Object.values(S.missed).filter(m => m.count >= 2).slice(0, 4).map(m => m.topic);
      const J = S.journal || [];
      const mistakes = {};
      J.forEach(e => (e.mistakes || []).forEach(mk => mistakes[mk] = (mistakes[mk] || 0) + 1));
      const topMistakes = Object.entries(mistakes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${k} (×${n})`);
      return `STUDENT PROGRESS SNAPSHOT (use this to personalize; don't recite it back):
- Lessons passed: ${passed}/46${rank ? ` · rank: ${rank.name} · streak: ${TA_Game.streak().n} days` : ''}
- Currently on Level ${S.levelId}
${weak.length ? '- Weak topics (quiz accuracy): ' + weak.join(', ') : '- No weak topics detected yet'}
${recentMisses.length ? '- Repeatedly missed concepts: ' + [...new Set(recentMisses)].join(', ') : ''}
${topMistakes.length ? '- Recurring journal mistakes: ' + topMistakes.join(', ') : ''}
- Brokers: ${S.profile.mainBroker} (live, eventually), ${S.profile.paperBroker} (paper options practice now)`;
    } catch (e) { return ''; }
  }

  /* ---------- tutor prompt + lesson context ---------- */
  const SYSTEM = `You are a patient, encouraging trading tutor inside an offline trading course app. The student is working through a structured 20-level curriculum (main brokerage: Fidelity; paper trades options on Webull). Rules: explain simply first, then deeper; use analogies (sports, video games, everyday life); never give financial advice or trade signals; if asked about a specific trade, teach the decision framework instead; keep answers under 250 words unless asked; relate answers back to the provided lesson content; when the progress snapshot shows weak topics relevant to the question, gently reinforce those fundamentals.`;

  function lessonContext(lesson, lv) {
    const text = (lesson.blocks || []).map(b => {
      if (['md', 'tip', 'warn', 'example', 'story'].includes(b.t)) return b.md || '';
      if (b.t === 'table') return b.head.join(' | ') + '\n' + b.rows.map(r => r.join(' | ')).join('\n');
      return '';
    }).join('\n').replace(/\*\*/g, '');
    return `Course level: ${lv.id} — ${lv.title}\nLesson: ${lesson.title}\n\nLesson content:\n${text}`.slice(0, 6500);
  }

  /* ---------- in-lesson tutor box ---------- */
  function boxHTML() {
    if (!enabled()) {
      return `<div class="card" style="border-style:dashed"><h3>🤖 AI Tutor <span class="pill blue">optional</span></h3>
        <p style="font-size:13.5px;color:var(--muted)">Enable a FREE local AI (Ollama), a FREE Gemini key, or a Claude API key in <strong>📊 Progress ▸ Settings</strong> to ask questions about any lesson. The course itself never needs it.</p></div>`;
    }
    const pillTxt = { ollama: 'local · free', gemini: 'free cloud', claude: 'cloud' }[provider()];
    return `<div class="card"><h3>🤖 Ask the AI Tutor <span class="pill ${provider() === 'ollama' || provider() === 'gemini' ? 'green' : 'blue'}">${pillTxt}</span></h3>
      <p style="font-size:13.5px;color:var(--muted)">Confused about something in this lesson? Ask in your own words — the tutor sees the lesson content.</p>
      <textarea id="aiq" class="aita" placeholder="e.g. I still don't get why a limit order might not fill…"></textarea>
      <button class="btn small" id="aiask">Ask</button>
      <div id="aiout"></div></div>`;
  }
  function wireLesson(lesson, lv) {
    const btn = document.getElementById('aiask');
    if (!btn) return;
    btn.onclick = async () => {
      const q = document.getElementById('aiq').value.trim();
      const out = document.getElementById('aiout');
      if (!q) return;
      btn.disabled = true;
      out.innerHTML = '<p style="color:var(--muted)">🤔 Thinking…' + (provider() === 'ollama' ? ' (local model — speed depends on your hardware)' : '') + '</p>';
      try {
        const answer = await ask(SYSTEM, lessonContext(lesson, lv) + '\n\nStudent question: ' + q);
        out.innerHTML = `<div class="callout story"><div class="co-title">🤖 Tutor</div>${ctx.md(answer)}</div>`;
      } catch (e) {
        out.innerHTML = `<div class="callout warn"><div class="co-title">⚠️ Tutor unavailable</div><p>${ctx.esc(e.message || 'Error')}</p></div>`;
      }
      btn.disabled = false;
    };
  }

  /* ---------- settings (rendered in Progress tab) ---------- */
  function settingsHTML() {
    const p = provider();
    return `<div class="card"><h3>🤖 AI Mentor settings <span class="pill blue">optional</span></h3>
      <p style="font-size:13.5px;color:var(--muted)">Adds an AI tutor to lessons and a mentor to the Trade Review Assistant — and it knows your progress (weak topics, journal patterns). <strong>Ollama is free & private (local)</strong>; <strong>Gemini has a genuinely free cloud tier</strong>; Claude is a paid cloud option. With none, everything else works 100% offline.</p>
      <div style="margin:8px 0">
        ${[['none', '🚫 Off (fully offline)'], ['ollama', '🖥️ Ollama — local, free'], ['gemini', '✨ Gemini — free cloud tier'], ['claude', '☁️ Claude API — paid cloud']].map(([v, l]) =>
          `<label style="margin-right:16px;font-size:14px"><input type="radio" name="aiprov" value="${v}" ${p === v ? 'checked' : ''}> ${l}</label>`).join('')}
      </div>
      <div id="aiprovbox">
        ${p === 'ollama' ? `
          <div class="callout tip"><div class="co-title">Setup (one time)</div>
          <p style="font-size:13px">1. Install Ollama from <strong>ollama.com</strong> · 2. In a terminal: <code>ollama pull llama3.2</code> · 3. Allow browser access: set the environment variable <code>OLLAMA_ORIGINS=*</code> and restart Ollama (Windows: System Properties ▸ Environment Variables, or run <code>$env:OLLAMA_ORIGINS="*"; ollama serve</code> in PowerShell).</p></div>
          <label style="font-size:12.5px;color:var(--muted)">Ollama URL<br><input class="fillblank" id="aiourl" value="${ctx.esc(get('ollamaUrl', 'http://localhost:11434'))}"></label>
          <label style="font-size:12.5px;color:var(--muted);margin-left:8px">Model<br><input class="fillblank" id="aiomodel" value="${ctx.esc(get('ollamaModel', 'llama3.2'))}"></label>
          <button class="btn small secondary" id="ailist" style="vertical-align:bottom">List installed models</button>` : ''}
        ${p === 'gemini' ? `
          <div class="callout tip"><div class="co-title">Free key (one time, ~2 min)</div>
          <p style="font-size:13px">1. Go to <strong>aistudio.google.com</strong> and sign in with any Google account · 2. Click <strong>Get API key</strong> ▸ Create API key (no billing/credit card needed for the free tier) · 3. Paste it below. Free tier has generous daily limits — plenty for tutoring.</p></div>
          <input type="password" id="aigkey" class="fillblank" style="width:min(420px,100%)" placeholder="AIza…" value="${get('geminiKey', '') ? '••••••••' + get('geminiKey', '').slice(-4) : ''}">
          <label style="font-size:12.5px;color:var(--muted);margin-left:8px">Model<br><input class="fillblank" id="aigmodel" value="${ctx.esc(get('geminiModel', 'gemini-2.5-flash'))}"></label>
          <p style="font-size:12px;color:var(--muted)">Key stays on this device, never in progress exports. Requires internet; the rest of the app doesn't.</p>` : ''}
        ${p === 'claude' ? `
          <input type="password" id="aikey" class="fillblank" style="width:min(420px,100%)" placeholder="sk-ant-…" value="${get('key', '') ? '••••••••' + get('key', '').slice(-4) : ''}">
          <p style="font-size:12px;color:var(--muted)">Key stays on this device, never in progress exports; usage billed to your key.</p>` : ''}
      </div>
      <div style="margin-top:8px">
        <button class="btn small" id="aisave">Save</button>
        <button class="btn small secondary" id="aitest">Test connection</button>
      </div>
      <div id="aisettingsout" style="margin-top:8px;font-size:13.5px"></div></div>`;
  }
  function wireSettings(rerender) {
    const out = () => document.getElementById('aisettingsout');
    document.querySelectorAll('input[name="aiprov"]').forEach(r => r.onchange = () => { set('provider', r.value === 'none' ? '' : r.value); if (r.value === 'none') localStorage.setItem(LS.provider, 'none'); if (rerender) rerender(); });
    const save = document.getElementById('aisave');
    if (save) save.onclick = () => {
      if (provider() === 'ollama') {
        const u = document.getElementById('aiourl'), m = document.getElementById('aiomodel');
        if (u) set('ollamaUrl', u.value.trim());
        if (m) set('ollamaModel', m.value.trim() || 'llama3.2');
        out().innerHTML = '<span style="color:var(--green)">✓ Saved. Local tutor active — free and private.</span>';
      } else if (provider() === 'gemini') {
        const k = document.getElementById('aigkey'), m = document.getElementById('aigmodel');
        if (k && k.value.trim() && !k.value.startsWith('••')) set('geminiKey', k.value.trim());
        if (m) set('geminiModel', m.value.trim() || 'gemini-2.5-flash');
        out().innerHTML = '<span style="color:var(--green)">✓ Saved. Free-tier Gemini tutor active.</span>';
      } else if (provider() === 'claude') {
        const k = document.getElementById('aikey');
        if (k && k.value.trim() && !k.value.startsWith('••')) set('key', k.value.trim());
        out().innerHTML = '<span style="color:var(--green)">✓ Saved.</span>';
      } else out().textContent = 'AI is off — app is fully offline.';
    };
    const test = document.getElementById('aitest');
    if (test) test.onclick = async () => {
      out().textContent = 'Testing…';
      try { await ask('Reply with exactly: ok', 'ping'); out().innerHTML = '<span style="color:var(--green)">✓ Connected — the mentor is working.</span>'; }
      catch (e) { out().innerHTML = `<span style="color:var(--red)">✗ ${ctx.esc(e.message)}</span>`; }
    };
    const list = document.getElementById('ailist');
    if (list) list.onclick = async () => {
      out().textContent = 'Checking…';
      try {
        const res = await fetch(get('ollamaUrl', 'http://localhost:11434').replace(/\/$/, '') + '/api/tags');
        const data = await res.json();
        const names = (data.models || []).map(m => m.name);
        out().innerHTML = names.length ? 'Installed: ' + names.map(n => `<code>${ctx.esc(n)}</code>`).join(' ') : 'No models yet — run <code>ollama pull llama3.2</code>';
      } catch (e) { out().innerHTML = '<span style="color:var(--red)">✗ Cannot reach Ollama — is it running with OLLAMA_ORIGINS=* ?</span>'; }
    };
  }

  window.TA_AI = {
    init(c) { ctx = c; },
    enabled, ask, boxHTML, wireLesson, settingsHTML, wireSettings, provider
  };
})();
