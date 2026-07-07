/* ============================================================
   engine.js — Trading Academy app engine
   Tabs: dashboard / course / simulator / flashcards / review / progress
   All state persists to localStorage under key 'ta_state_v1'.
   ============================================================ */
(function () {
  const $ = sel => document.querySelector(sel);
  const main = $('#main');
  const PASS_PCT = 70;

  /* ---------------- State ---------------- */
  const DEFAULT_STATE = {
    v: 2,               // state schema version — bump + migrate below when shape changes
    tab: 'dashboard',
    levelId: 1,
    lessonIdx: 0,
    lessons: {},        // lessonId -> {passed:bool, best:pct, attempts:n}
    missed: {},         // "lessonId|qIdx" -> {count, lastMiss, due, topic, levelId}
    topics: {},         // topic -> {right, wrong}
    cards: {},          // cardKey -> {ease, ivl, due}
    sim: { trades: [], flags: {} },
    quizLog: [],        // {date, lessonId, pct}
    profile: { name: '', mainBroker: 'Fidelity', paperBroker: 'Webull' },
    game: null,         // owned & shaped by gamification.js (ensure())
    journal: [],        // owned by journal.js
    goals: '',          // free-text goals & notes (dashboard)
    theme: 'dark'       // 'dark' | 'light'
  };
  let S;
  const rawState = localStorage.getItem('ta_state_v1');
  try { S = Object.assign({}, DEFAULT_STATE, JSON.parse(rawState || '{}')); }
  catch (e) { S = JSON.parse(JSON.stringify(DEFAULT_STATE)); }
  // migrations: v1 (pre-gamification) states just gain the new sub-objects
  S.profile = Object.assign({ name: '', mainBroker: 'Fidelity', paperBroker: 'Webull' }, S.profile || {});
  S.v = 2;
  function save() {
    const str = JSON.stringify(S);
    localStorage.setItem('ta_state_v1', str);
    if (window.TA_Storage) TA_Storage.mirror(str);   // IndexedDB write-behind backup
  }
  const bus = window.TA_Bus;

  // Disaster recovery: localStorage empty/corrupt but an IndexedDB mirror exists
  // (e.g. "clear site data" hit localStorage only, or quota eviction).
  if (!rawState && window.TA_Storage) {
    TA_Storage.restore().then(mirrored => {
      if (!mirrored) return;
      try {
        const M = JSON.parse(mirrored);
        const hasProgress = M && M.lessons && Object.keys(M.lessons).length > 0;
        const stillVirgin = Object.keys(S.lessons).length === 0;
        if (hasProgress && stillVirgin && confirm('Found a backup of your course progress from this device. Restore it?')) {
          localStorage.setItem('ta_state_v1', mirrored);
          location.reload();
        }
      } catch (e) { /* corrupt mirror — ignore */ }
    });
  }

  /* ---------------- Markdown-lite ---------------- */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function inline(s) {
    return s
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }
  function md(text) {
    if (!text) return '';
    const lines = esc(text).split('\n');
    let out = '', inUl = false, inOl = false, para = [];
    const flushP = () => { if (para.length) { out += `<p>${inline(para.join(' '))}</p>`; para = []; } };
    const closeLists = () => { if (inUl) { out += '</ul>'; inUl = false; } if (inOl) { out += '</ol>'; inOl = false; } };
    for (let raw of lines) {
      const line = raw.trimEnd();
      if (!line.trim()) { flushP(); closeLists(); continue; }
      let m;
      if ((m = line.match(/^####?\s+(.*)/))) { flushP(); closeLists(); out += line.startsWith('####') ? `<h4>${inline(m[1])}</h4>` : `<h3>${inline(m[1])}</h3>`; }
      else if ((m = line.match(/^[-•]\s+(.*)/))) { flushP(); if (inOl) { out += '</ol>'; inOl = false; } if (!inUl) { out += '<ul>'; inUl = true; } out += `<li>${inline(m[1])}</li>`; }
      else if ((m = line.match(/^\d+[.)]\s+(.*)/))) { flushP(); if (inUl) { out += '</ul>'; inUl = false; } if (!inOl) { out += '<ol>'; inOl = true; } out += `<li>${inline(m[1])}</li>`; }
      else para.push(line.trim());
    }
    flushP(); closeLists();
    return out;
  }

  /* ---------------- Block renderer ---------------- */
  function renderBlock(b) {
    switch (b.t) {
      case 'md': return `<div class="lesson-block">${md(b.md)}</div>`;
      case 'ascii': return `<pre class="ascii">${esc(b.text)}</pre>${b.cap ? `<div class="cap" style="font-size:12.5px;color:var(--muted);margin:-6px 0 12px 4px">${esc(b.cap)}</div>` : ''}`;
      case 'chart': return `<div class="chartbox">${TA_Charts.candles(b.data, b.opts || {})}${b.cap ? `<div class="cap">${esc(b.cap)}</div>` : ''}</div>`;
      case 'payoff': return `<div class="chartbox">${TA_Charts.lines(b.series, b.opts || {})}${b.cap ? `<div class="cap">${esc(b.cap)}</div>` : ''}</div>`;
      case 'table': {
        let h = '<table class="datatable"><tr>' + b.head.map(x => `<th>${inline(esc(x))}</th>`).join('') + '</tr>';
        b.rows.forEach(r => { h += '<tr>' + r.map(x => `<td>${inline(esc(String(x)))}</td>`).join('') + '</tr>'; });
        return h + '</table>';
      }
      case 'tip': case 'warn': case 'example': case 'story':
        return `<div class="callout ${b.t}"><div class="co-title">${b.title || { tip: '💡 Pro Tip', warn: '⚠️ Watch Out', example: '📖 Real Example', story: '🧠 Think About It' }[b.t]}</div>${md(b.md)}</div>`;
      default: return '';
    }
  }

  /* ---------------- Sidebar ---------------- */
  function levelUnlocked(li) {
    if (li === 0) return true;
    const prev = COURSE.levels[li - 1];
    return prev.lessons.every(L => S.lessons[L.id] && S.lessons[L.id].passed);
  }
  function levelPct(lv) {
    const done = lv.lessons.filter(L => S.lessons[L.id] && S.lessons[L.id].passed).length;
    return Math.round(done / lv.lessons.length * 100);
  }
  function renderSidebar() {
    document.querySelectorAll('.navtab').forEach(t => t.classList.toggle('active', t.dataset.tab === S.tab));
    const gb = $('#gamebar');
    if (gb && window.TA_Game) gb.innerHTML = TA_Game.sidebarHTML();
    const el = $('#levellist');
    el.innerHTML = COURSE.levels.map((lv, i) => {
      const unlocked = levelUnlocked(i);
      const pct = levelPct(lv);
      return `<div class="levelitem ${unlocked ? '' : 'locked'} ${pct === 100 ? 'done' : ''} ${S.tab === 'course' && S.levelId === lv.id ? 'active' : ''}" data-level="${lv.id}" data-unlocked="${unlocked}">
        <div class="num">${pct === 100 ? '✓' : lv.id}</div>
        <div>${lv.icon || ''} ${lv.title}</div>
        <div class="pct">${pct > 0 && pct < 100 ? pct + '%' : ''}${!unlocked ? '🔒' : ''}</div>
      </div>`;
    }).join('');
    el.querySelectorAll('.levelitem').forEach(item => {
      item.onclick = () => {
        if (item.dataset.unlocked !== 'true') { flashLockedMsg(item); return; }
        S.tab = 'course'; S.levelId = +item.dataset.level; S.lessonIdx = 0; save(); render();
      };
    });
  }
  function flashLockedMsg(item) {
    item.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 250 });
  }

  /* ---------------- Dashboard ---------------- */
  function renderDashboard() {
    const totalLessons = COURSE.levels.reduce((a, l) => a + l.lessons.length, 0);
    const doneLessons = Object.values(S.lessons).filter(l => l.passed).length;
    const dueReviews = reviewQueue().length;
    const avg = S.quizLog.length ? Math.round(S.quizLog.reduce((a, q) => a + q.pct, 0) / S.quizLog.length) : 0;
    const next = nextLesson();
    main.innerHTML = `
      <h2 class="pagetitle">Welcome back, trader 👋</h2>
      <div class="pagesub">Your interactive, offline trading course. Work through the levels in order — each unlocks the next.</div>
      <div class="sim-stats">
        <div class="stat"><div class="val">${doneLessons}/${totalLessons}</div><div class="lbl">Lessons passed</div></div>
        <div class="stat"><div class="val">${avg}%</div><div class="lbl">Avg quiz score</div></div>
        <div class="stat"><div class="val">${dueReviews}</div><div class="lbl">Reviews due</div></div>
        <div class="stat"><div class="val">🔥 ${window.TA_Game ? TA_Game.streak().n : 0}</div><div class="lbl">Day streak</div></div>
        <div class="stat"><div class="val">${window.TA_Game ? TA_Game.rank().icon : ''} ${S.game ? S.game.xp : 0}</div><div class="lbl">XP</div></div>
      </div>
      ${window.TA_UI ? TA_UI.marketClockHTML() : ''}
      ${window.TA_UI && TA_UI.installCardHTML ? TA_UI.installCardHTML() : ''}
      ${dailyChallengeHTML(dueReviews)}
      ${weeklyQuestHTML()}
      ${window.TA_Adaptive ? TA_Adaptive.coachHTML() : ''}
      <div class="card">
        <h3>▶️ Continue learning</h3>
        ${next ? `<p>Next up: <strong>Level ${next.level.id} — ${next.level.title}</strong> · Lesson: <strong>${next.lesson.title}</strong></p>
        <button class="btn" id="continueBtn">Continue course →</button>` : `<p>🎉 You've passed every lesson! Use Review, Flashcards and the Simulator to keep sharpening.</p>`}
        ${dueReviews ? `<button class="btn secondary" id="goReview">🔁 Do ${dueReviews} due review${dueReviews > 1 ? 's' : ''}</button>` : ''}
      </div>
      ${journalSnapshotHTML()}
      <div class="card"><h3>🎯 My goals & notes</h3>
        <textarea class="aita" id="goalsText" placeholder="e.g. Finish Level 10 by Friday. 20 Webull paper trades before touching Fidelity. Stop checking positions at work.">${esc(S.goals || '')}</textarea>
        <button class="btn small secondary" id="goalsSave">Save</button><span id="goalsOut" style="margin-left:8px;font-size:13px"></span>
      </div>
      <div class="card">
        <h3>How this course works</h3>
        <ul style="margin-left:20px">
          <li><strong>📚 Course</strong> — 20 levels, beginner → advanced. Every lesson ends with a quiz. Score ${PASS_PCT}%+ to unlock the next lesson. Wrong answers get explained and re-tested.</li>
          <li><strong>🎮 Simulator</strong> — paper-trade realistic scenarios. It tracks your wins, risk management and emotional mistakes.</li>
          <li><strong>🃏 Flashcards</strong> — every term in the course, with spaced repetition (cards you struggle with come back sooner).</li>
          <li><strong>🔁 Review</strong> — questions you missed come back on a schedule (1 → 3 → 7 → 14 days) until you own them.</li>
          <li><strong>📊 Progress</strong> — weak topics, strong topics, and what to study next.</li>
        </ul>
        <div class="callout warn"><div class="co-title">⚠️ Reality check</div><p>Most new traders lose money. This course exists so you understand <strong>why</strong> — and manage risk like a professional before putting real money at stake. Nothing here is financial advice.</p></div>
      </div>`;
    const cb = $('#continueBtn'); if (cb) cb.onclick = () => { S.tab = 'course'; S.levelId = next.level.id; S.lessonIdx = next.idx; save(); render(); };
    const gr = $('#goReview'); if (gr) gr.onclick = () => { S.tab = 'review'; save(); render(); };
    if (window.TA_Adaptive) TA_Adaptive.wireCoach(main);
    if (window.TA_UI && TA_UI.wireInstallCard) TA_UI.wireInstallCard();
    // daily challenge wiring
    document.querySelectorAll('[data-dc]').forEach(b => b.onclick = () => goto(b.dataset.dc));
    const dcClaim = $('#dcClaim'); if (dcClaim) dcClaim.onclick = () => { if (window.TA_Game && TA_Game.claimDaily()) render(); };
    const wkClaim = $('#wkClaim'); if (wkClaim) wkClaim.onclick = () => { if (window.TA_Game && TA_Game.claimWeekly()) render(); };
    // journal shortcut + goals
    const jgo = $('#journalGo'); if (jgo) jgo.onclick = () => goto('journal');
    const gs = $('#goalsSave'); if (gs) gs.onclick = () => { S.goals = $('#goalsText').value; save(); $('#goalsOut').innerHTML = '<span style="color:var(--green)">✓ Saved</span>'; };
  }

  function dailyChallengeHTML(dueReviews) {
    if (!window.TA_Game || !TA_Game.daily) return '';
    const d = TA_Game.daily();
    const reviewDone = d.review || dueReviews === 0;
    const tasks = [
      { done: d.quiz, icon: '📝', text: 'Answer quiz questions (any lesson — new or retake)', tab: 'course' },
      { done: d.trainer, icon: '📐', text: 'Complete one Chart Trainer drill', tab: 'trainer' },
      { done: reviewDone, icon: '🔁', text: dueReviews === 0 && !d.review ? 'Reviews — all clear today ✓' : 'Clear a due review question', tab: 'review' }
    ];
    const allDone = tasks.every(t => t.done);
    return `<div class="card" style="border-color:${d.claimed ? 'var(--green)' : 'var(--gold)'}">
      <h3>⚡ Daily challenge ${d.claimed ? '<span class="pill green">✓ claimed +50 XP</span>' : allDone ? '<span class="pill gold">ready to claim!</span>' : ''}</h3>
      ${tasks.map(t => `<div class="coachitem">${t.done ? '✅' : '⬜'} ${t.icon} ${t.text} ${t.done ? '' : `<button class="btn small secondary" data-dc="${t.tab}">Go</button>`}</div>`).join('')}
      ${!d.claimed ? `<button class="btn green" id="dcClaim" ${allDone ? '' : 'disabled'} style="margin-top:8px">🎁 Claim +50 XP</button>` : ''}
    </div>`;
  }

  function weeklyQuestHTML() {
    if (!window.TA_Game || !TA_Game.weekly) return '';
    const w = TA_Game.weekly();
    return `<div class="card" style="border-color:${w.claimed ? 'var(--green)' : 'var(--purple)'}">
      <h3>🗓️ Weekly challenge ${w.claimed ? '<span class="pill green">✓ claimed +150 XP</span>' : w.allDone ? '<span class="pill gold">ready to claim!</span>' : '<span class="pill purple">resets Monday</span>'}</h3>
      ${w.quests.map(q => `<div class="coachitem">${q.done ? '✅' : '⬜'} ${q.icon} ${q.text}
        <span style="float:right;color:var(--muted);font-size:12.5px">${q.have}/${q.target}</span>
        <div class="scorebar" style="height:5px;margin:6px 0 0"><div class="fill" style="width:${Math.round(q.have / q.target * 100)}%;background:${q.done ? 'var(--green)' : 'var(--accent2)'}"></div></div></div>`).join('')}
      ${!w.claimed ? `<button class="btn" id="wkClaim" ${w.allDone ? '' : 'disabled'} style="margin-top:8px">🏆 Claim +150 XP</button>` : ''}
    </div>`;
  }

  function journalSnapshotHTML() {
    if (!window.TA_Journal) return '';
    const st = TA_Journal.stats();
    const J = S.journal || [];
    const topMistake = Object.entries(st.mistakes || {}).sort((a, b) => b[1] - a[1])[0];
    return `<div class="card"><h3>📓 Journal snapshot</h3>
      ${J.length ? `<p>${J.length} trades logged · ${st.closed.length ? `win rate <strong>${Math.round(st.winRate * 100)}%</strong> · expectancy <strong>${(st.expectancy >= 0 ? '+' : '') + st.expectancy.toFixed(2)}R</strong>` : 'no closed trades yet'}${topMistake ? ` · most common mistake: <strong>${esc(topMistake[0])}</strong> (×${topMistake[1]})` : ''}</p>`
      : '<p style="color:var(--muted)">No trades journaled yet. Your Webull paper trades belong here — the journal is where your edge gets discovered (Level 18).</p>'}
      <button class="btn small secondary" id="journalGo">Open journal →</button></div>`;
  }
  function nextLesson() {
    for (let i = 0; i < COURSE.levels.length; i++) {
      if (!levelUnlocked(i)) return null;
      const lv = COURSE.levels[i];
      for (let j = 0; j < lv.lessons.length; j++) {
        const L = lv.lessons[j];
        if (!(S.lessons[L.id] && S.lessons[L.id].passed)) return { level: lv, lesson: L, idx: j };
      }
    }
    return null;
  }

  /* ---------------- Course / Lesson view ---------------- */
  function lessonUnlocked(lv, j) {
    if (j === 0) return true;
    const prev = lv.lessons[j - 1];
    return S.lessons[prev.id] && S.lessons[prev.id].passed;
  }

  function renderCourse() {
    let lv = COURSE.levels.find(l => l.id === S.levelId) || COURSE.levels[0];
    // gating guard: if this level is locked (deep link, palette, stale state), snap to the last unlocked one
    if (!levelUnlocked(COURSE.levels.indexOf(lv))) {
      let li = 0;
      while (li + 1 < COURSE.levels.length && levelUnlocked(li + 1)) li++;
      lv = COURSE.levels[li];
      S.levelId = lv.id; S.lessonIdx = 0; save();
    }
    // Level overview page when lessonIdx === -1
    if (S.lessonIdx === -1) return renderLevelEnd(lv);
    if (S.lessonIdx >= lv.lessons.length) S.lessonIdx = 0;
    const L = lv.lessons[S.lessonIdx];
    if (!lessonUnlocked(lv, S.lessonIdx)) { S.lessonIdx = 0; save(); }
    const lesson = lv.lessons[S.lessonIdx];
    const rec = S.lessons[lesson.id];

    let html = `<div class="breadcrumb"><a data-nav="dashboard">Home</a> › Level ${lv.id}: ${lv.title} › Lesson ${S.lessonIdx + 1} of ${lv.lessons.length}</div>
      <h2 class="pagetitle">${lesson.title}</h2>
      <div class="pagesub">${lv.icon || ''} Level ${lv.id} — ${lv.title} ${rec && rec.passed ? '<span class="pill green">✓ Passed ' + rec.best + '%</span>' : ''}
        ${'speechSynthesis' in window ? '<button class="btn small secondary" id="ttsBtn" title="Read this lesson aloud (browser text-to-speech)">🔊 Listen</button>' : ''}</div>`;

    html += lesson.blocks.map(renderBlock).join('');

    if (lesson.alt && lesson.alt.length) {
      html += `<div class="card altexp"><h3>🤔 Still confused? Get it explained differently</h3>
        <div>${lesson.alt.map((a, i) => `<button class="btn secondary small altbtn" data-alt="${i}">${a.label}</button>`).join('')}</div>
        <div id="altbox" style="margin-top:10px"></div></div>`;
    }

    html += window.TA_Adaptive ? TA_Adaptive.lessonHelpHTML(lesson) : '';
    html += `<div class="card" id="quizcard"><h3>✅ Checkpoint quiz — score ${PASS_PCT}%+ to continue</h3><div id="quizarea"></div></div>`;
    html += window.TA_AI ? TA_AI.boxHTML() : '';
    html += `<div class="lessonnav">
      <button class="btn secondary" id="prevL" ${S.lessonIdx === 0 ? 'disabled' : ''}>← Previous lesson</button>
      <button class="btn secondary" id="levelHub">Level summary & extras</button>
      <button class="btn" id="nextL" ${canGoNext(lv) ? '' : 'disabled'}>Next lesson →</button>
    </div>`;
    main.innerHTML = html;
    main.scrollIntoView();
    window.scrollTo(0, 0);

    document.querySelectorAll('[data-nav]').forEach(a => a.onclick = () => { S.tab = a.dataset.nav; save(); render(); });
    document.querySelectorAll('.altbtn').forEach(b => b.onclick = () => {
      $('#altbox').innerHTML = `<div class="callout story"><div class="co-title">${lesson.alt[+b.dataset.alt].label}</div>${md(lesson.alt[+b.dataset.alt].md)}</div>`;
    });
    $('#prevL').onclick = () => { S.lessonIdx--; save(); render(); };
    $('#levelHub').onclick = () => { S.lessonIdx = -1; save(); render(); };
    $('#nextL').onclick = () => {
      if (S.lessonIdx < lv.lessons.length - 1) { S.lessonIdx++; }
      else { S.lessonIdx = -1; } // level end page
      save(); render();
    };
    mountQuiz(lesson, lv);
    if (window.TA_AI) TA_AI.wireLesson(lesson, lv);
    wireTTS(lesson);
  }

  /* Voice narration via free browser text-to-speech (works offline). */
  function wireTTS(lesson) {
    const btn = $('#ttsBtn');
    if (!btn) return;
    btn.onclick = () => {
      if (speechSynthesis.speaking) { speechSynthesis.cancel(); btn.textContent = '🔊 Listen'; return; }
      const text = (lesson.title + '. ' + lesson.blocks.map(b => {
        if (['md', 'tip', 'warn', 'example', 'story'].includes(b.t)) return (b.md || '');
        return '';
      }).join(' ')).replace(/[#*`]/g, '').replace(/\s+/g, ' ').slice(0, 12000);
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.02;
      u.onend = () => { btn.textContent = '🔊 Listen'; };
      speechSynthesis.speak(u);
      btn.textContent = '⏹ Stop';
    };
  }
  function canGoNext(lv) {
    const L = lv.lessons[S.lessonIdx];
    return S.lessons[L.id] && S.lessons[L.id].passed;
  }

  /* ---------------- Quiz engine ---------------- */
  function mountQuiz(lesson, lv) {
    const area = $('#quizarea');
    const qs = lesson.quiz || [];
    if (!qs.length) { markPassed(lesson, 100); area.innerHTML = '<p>No quiz for this lesson — marked complete.</p>'; renderSidebar(); return; }
    let answered = new Array(qs.length).fill(null); // true/false
    area.innerHTML = qs.map((q, i) => renderQuestion(q, i)).join('') +
      `<div id="quizresult"></div>`;

    qs.forEach((q, i) => wireQuestion(q, i, (res, firstTryWrong) => {
      answered[i] = res;
      logTopic(lesson, q, res);
      if (!res || firstTryWrong) scheduleMiss(lesson, i, lv);
      if (answered.every(a => a !== null)) finishQuiz();
    }));

    function finishQuiz() {
      const right = answered.filter(Boolean).length;
      const pct = Math.round(right / qs.length * 100);
      const passed = pct >= PASS_PCT;
      S.quizLog.push({ date: Date.now(), lessonId: lesson.id, pct });
      if (passed) markPassed(lesson, pct);
      else { const r = S.lessons[lesson.id] || { passed: false, best: 0, attempts: 0 }; r.attempts++; r.best = Math.max(r.best, pct); S.lessons[lesson.id] = r; }
      save(); renderSidebar();
      $('#quizresult').innerHTML = `
        <div class="card" style="border-color:${passed ? 'var(--green)' : 'var(--red)'}">
          ${passed ? '<div class="confetti">🎉</div>' : ''}
          <h3>${passed ? 'Passed!' : 'Not yet — that\'s okay'} ${pct}% (${right}/${qs.length})</h3>
          <div class="scorebar"><div class="fill" style="width:${pct}%;background:${passed ? 'var(--green)' : 'var(--red)'}"></div></div>
          ${passed
          ? `<p>Nice work. The next lesson is unlocked. Missed questions were added to your 🔁 Review queue.</p><button class="btn green" id="qnext">Continue →</button>`
          : `<p>You need ${PASS_PCT}%. Re-read the sections above (especially where you missed), try the "explain differently" buttons, then retake the quiz. Every attempt teaches you something.</p><button class="btn" id="qretry">🔄 Retake quiz</button>`}
        </div>`;
      if (passed) { const n = $('#nextL'); if (n) n.disabled = false; }
      const qn = $('#qnext'); if (qn) qn.onclick = () => { if (S.lessonIdx < lv.lessons.length - 1) S.lessonIdx++; else S.lessonIdx = -1; save(); render(); };
      const qr = $('#qretry'); if (qr) qr.onclick = () => render();
      $('#quizresult').scrollIntoView({ behavior: 'smooth' });
    }
    // Already passed? show note
    if (S.lessons[lesson.id] && S.lessons[lesson.id].passed) {
      area.insertAdjacentHTML('afterbegin', `<div class="locknote">✓ You already passed this quiz (best: ${S.lessons[lesson.id].best}%). Feel free to retake it for practice.</div>`);
    }
  }

  function renderQuestion(q, i) {
    const head = `<div class="qnum">Question ${i + 1} · ${q.t === 'fill' ? 'Fill in the blank' : q.t === 'match' ? 'Matching' : q.t === 'scenario' ? 'Scenario — what would you do?' : 'Multiple choice'}</div>
      <div class="qtext">${md(q.q)}</div>`;
    if (q.t === 'fill') {
      return `<div class="quizq" id="q${i}">${head}<input class="fillblank" id="q${i}input" placeholder="Type your answer…"> <button class="btn small" id="q${i}go">Check</button><div id="q${i}why"></div></div>`;
    }
    if (q.t === 'match') {
      const rights = q.pairs.map(p => p[1]);
      const shuffled = [...rights].sort(() => Math.random() - 0.5);
      return `<div class="quizq" id="q${i}">${head}
        ${q.pairs.map((p, r) => `<div class="matchrow"><div class="left">${esc(p[0])}</div><select id="q${i}s${r}"><option value="">— choose —</option>${shuffled.map(o => `<option>${esc(o)}</option>`).join('')}</select></div>`).join('')}
        <button class="btn small" id="q${i}go" style="margin-top:8px">Check matches</button><div id="q${i}why"></div></div>`;
    }
    // mc / scenario
    return `<div class="quizq" id="q${i}">${head}
      ${q.opts.map((o, oi) => `<button class="opt" data-q="${i}" data-o="${oi}">${String.fromCharCode(65 + oi)}. ${esc(o.text)}</button>`).join('')}
      <div id="q${i}why"></div></div>`;
  }

  function wireQuestion(q, i, done) {
    const whyEl = () => $(`#q${i}why`);
    let settled = false;
    const settle = ok => { if (!settled) { settled = true; done(ok); } };

    if (q.t === 'fill') {
      $(`#q${i}go`).onclick = () => {
        if (settled) return;
        const v = $(`#q${i}input`).value.trim().toLowerCase();
        const ok = q.a.some(a => v === a.toLowerCase() || (a.length > 3 && v.includes(a.toLowerCase())));
        whyEl().innerHTML = `<div class="whybox ${ok ? 'good' : 'bad'}"><strong>${ok ? '✓ Correct!' : '✗ Not quite.'}</strong> Accepted answer: <code>${esc(q.a[0])}</code>. ${md(q.why || '')}</div>`;
        settle(ok);
      };
      return;
    }
    if (q.t === 'match') {
      $(`#q${i}go`).onclick = () => {
        if (settled) return;
        let allPicked = q.pairs.every((p, r) => $(`#q${i}s${r}`).value);
        if (!allPicked) { whyEl().innerHTML = '<div class="whybox">Pick an answer for every row first.</div>'; return; }
        let right = 0;
        q.pairs.forEach((p, r) => {
          const sel = $(`#q${i}s${r}`);
          const ok = sel.value === p[1];
          sel.style.borderColor = ok ? 'var(--green)' : 'var(--red)';
          if (ok) right++;
        });
        const ok = right === q.pairs.length;
        whyEl().innerHTML = `<div class="whybox ${ok ? 'good' : 'bad'}"><strong>${ok ? '✓ All matched!' : `✗ ${right}/${q.pairs.length} correct.`}</strong> ${ok ? '' : 'Correct pairs: ' + q.pairs.map(p => `<br>• <strong>${esc(p[0])}</strong> → ${esc(p[1])}`).join('')} ${md(q.why || '')}</div>`;
        settle(ok);
      };
      return;
    }
    // mc / scenario — with wrong-answer teaching + retry question
    document.querySelectorAll(`#q${i} .opt`).forEach(btn => {
      btn.onclick = () => {
        if (settled) return;
        const oi = +btn.dataset.o;
        const isRight = oi === q.correct;
        document.querySelectorAll(`#q${i} .opt`).forEach(b => b.disabled = true);
        btn.classList.add(isRight ? 'correct' : 'wrong');
        if (!isRight) document.querySelector(`#q${i} .opt[data-o="${q.correct}"]`).classList.add('reveal');

        let html = `<div class="whybox ${isRight ? 'good' : 'bad'}"><strong>${isRight ? '✓ Correct!' : '✗ Not this one.'}</strong> ${md(q.why || '')}`;
        if (!isRight && q.opts[oi].why) html += `<p style="margin-top:6px"><strong>Why "${esc(q.opts[oi].text)}" is wrong:</strong> ${inline(esc(q.opts[oi].why))}</p>`;
        if (!isRight) {
          // explain all other wrong options too
          const others = q.opts.map((o, k) => ({ o, k })).filter(x => x.k !== q.correct && x.k !== oi && x.o.why);
          if (others.length) html += `<p style="margin-top:6px;color:var(--muted)">Other wrong answers: ${others.map(x => `<br>• <em>${esc(x.o.text)}</em> — ${inline(esc(x.o.why))}`).join('')}</p>`;
          if (q.reteach) html += `<div class="callout story" style="margin-top:8px"><div class="co-title">🧠 Let's look at it another way</div>${md(q.reteach)}</div>`;
        }
        html += '</div>';
        whyEl().innerHTML = html;

        if (!isRight && q.retry) {
          whyEl().insertAdjacentHTML('beforeend', `<div class="quizq" style="margin-top:10px;border-color:var(--gold)">
            <div class="qnum" style="color:var(--gold)">One more try — similar question</div>
            <div class="qtext">${md(q.retry.q)}</div>
            ${q.retry.opts.map((o, k) => `<button class="opt retryopt" data-o="${k}">${String.fromCharCode(65 + k)}. ${esc(o)}</button>`).join('')}
            <div id="q${i}retrywhy"></div></div>`);
          whyEl().querySelectorAll('.retryopt').forEach(rb => rb.onclick = () => {
            if (settled) return;
            const ok2 = +rb.dataset.o === q.retry.correct;
            whyEl().querySelectorAll('.retryopt').forEach(b => b.disabled = true);
            rb.classList.add(ok2 ? 'correct' : 'wrong');
            if (!ok2) whyEl().querySelector(`.retryopt[data-o="${q.retry.correct}"]`).classList.add('reveal');
            $(`#q${i}retrywhy`).innerHTML = `<div class="whybox ${ok2 ? 'good' : 'bad'}"><strong>${ok2 ? '✓ You got it this time — half credit.' : '✗ Still tricky.'}</strong> ${md(q.retry.why || '')}</div>`;
            if (!settled) { settled = true; done(ok2, true); } // retry success counts for scoring, but still goes to review
          });
        } else {
          settle(isRight);
        }
      };
    });
  }

  function markPassed(lesson, pct) {
    const r = S.lessons[lesson.id] || { passed: false, best: 0, attempts: 0 };
    const firstTime = !r.passed;
    r.passed = true; r.attempts++; r.best = Math.max(r.best, pct);
    S.lessons[lesson.id] = r; save();
    bus.emit('lesson:passed', { lessonId: lesson.id, pct, firstTime });
    if (firstTime) {
      const lv = COURSE.levels.find(l => l.lessons.some(x => x.id === lesson.id));
      if (lv && lv.lessons.every(x => S.lessons[x.id] && S.lessons[x.id].passed)) {
        bus.emit('level:completed', { levelId: lv.id });
      }
    }
  }
  function logTopic(lesson, q, ok) {
    const topic = q.topic || (lesson.topics && lesson.topics[0]) || lesson.title;
    const t = S.topics[topic] || { right: 0, wrong: 0 };
    ok ? t.right++ : t.wrong++;
    S.topics[topic] = t; save();
    bus.emit('quiz:answered', { lessonId: lesson.id, topic, correct: ok });
  }
  function scheduleMiss(lesson, qIdx, lv) {
    const key = lesson.id + '|' + qIdx;
    const m = S.missed[key] || { count: 0, stage: 0, topic: (lesson.quiz[qIdx].topic || lesson.title), levelId: lv.id };
    m.count++; m.stage = 0; m.lastMiss = Date.now();
    m.due = Date.now() + 1 * 864e5; // 1 day
    S.missed[key] = m; save();
  }

  /* ---------------- Level end page (summary, flashcards, cheatsheet…) ---------------- */
  function renderLevelEnd(lv) {
    const pct = levelPct(lv);
    main.innerHTML = `
      <div class="breadcrumb"><a data-nav="dashboard">Home</a> › Level ${lv.id}: ${lv.title} › Level wrap-up</div>
      <h2 class="pagetitle">${lv.icon || ''} Level ${lv.id} wrap-up: ${lv.title}</h2>
      <div class="pagesub">${pct === 100 ? '<span class="pill green">Level complete ✓</span>' : `<span class="pill gold">${pct}% complete — finish all lessons to unlock Level ${lv.id + 1}</span>`}</div>
      <div class="card"><h3>📋 Summary</h3>${md(lv.summary || '')}</div>
      ${lv.cheatsheet ? `<div class="card"><h3>📄 Cheat sheet</h3>${md(lv.cheatsheet)}</div>` : ''}
      ${lv.mistakes && lv.mistakes.length ? `<div class="card"><h3>🚫 Common mistakes at this stage</h3><ul style="margin-left:20px">${lv.mistakes.map(m => `<li>${inline(esc(m))}</li>`).join('')}</ul></div>` : ''}
      ${lv.flashcards && lv.flashcards.length ? `<div class="card"><h3>🃏 Key vocabulary (${lv.flashcards.length} cards — also in the Flashcards tab)</h3>
        <table class="datatable">${lv.flashcards.map(c => `<tr><td style="width:40%"><strong>${esc(c.f)}</strong></td><td>${inline(esc(c.b))}</td></tr>`).join('')}</table></div>` : ''}
      ${lv.challenge ? `<div class="card"><h3>🏆 Challenge assignment</h3>${md(lv.challenge)}<p style="color:var(--muted);font-size:13px">Do this on paper or in a notes app — it cements the level far better than reading.</p></div>` : ''}
      <div class="lessonnav">
        <button class="btn secondary" id="backLessons">← Back to lessons</button>
        ${pct === 100 && COURSE.levels.find(l => l.id === lv.id + 1) ? `<button class="btn green" id="nextLevel">Start Level ${lv.id + 1} →</button>` : ''}
      </div>`;
    document.querySelectorAll('[data-nav]').forEach(a => a.onclick = () => { S.tab = a.dataset.nav; save(); render(); });
    $('#backLessons').onclick = () => { S.lessonIdx = 0; save(); render(); };
    const nl = $('#nextLevel'); if (nl) nl.onclick = () => { S.levelId = lv.id + 1; S.lessonIdx = 0; save(); render(); };
    window.scrollTo(0, 0);
  }

  /* ---------------- Flashcards (SRS) ---------------- */
  function allCards() {
    const out = [];
    COURSE.levels.forEach(lv => (lv.flashcards || []).forEach((c, i) => {
      if (levelUnlocked(COURSE.levels.indexOf(lv))) out.push({ key: `L${lv.id}c${i}`, f: c.f, b: c.b, level: lv.id });
    }));
    return out;
  }
  function dueCards() {
    const now = Date.now();
    return allCards().filter(c => { const r = S.cards[c.key]; return !r || r.due <= now; });
  }
  let fcState = { queue: [], idx: 0, flipped: false };
  function renderFlashcards() {
    const due = dueCards();
    const total = allCards().length;
    if (!fcState.queue.length || fcState.idx >= fcState.queue.length) {
      fcState = { queue: due.sort(() => Math.random() - 0.5).slice(0, 25), idx: 0, flipped: false };
    }
    const c = fcState.queue[fcState.idx];
    main.innerHTML = `
      <h2 class="pagetitle">🃏 Flashcards</h2>
      <div class="pagesub">${total} cards from unlocked levels · <strong>${due.length} due now</strong> · spaced repetition: cards you miss come back sooner</div>
      ${!c ? `<div class="card"><h3>All caught up! 🎉</h3><p>No cards are due. Come back tomorrow, or unlock more levels to add cards.</p><button class="btn secondary" id="fcforce">Practice 10 random cards anyway</button></div>` : `
      <div class="pagesub">Card ${fcState.idx + 1} of ${fcState.queue.length} (Level ${c.level})</div>
      <div class="fc-wrap"><div class="flashcard" id="fc"><span class="side-label">${fcState.flipped ? 'ANSWER' : 'TERM — click to flip'}</span>${fcState.flipped ? inline(esc(c.b)) : '<strong>' + esc(c.f) + '</strong>'}</div></div>
      ${fcState.flipped ? `
        <div style="text-align:center">
          <button class="btn red" data-g="0">😖 Again (10 min)</button>
          <button class="btn secondary" data-g="1">😐 Hard (1 day)</button>
          <button class="btn" data-g="2">🙂 Good (3 days)</button>
          <button class="btn green" data-g="3">😎 Easy (7 days)</button>
        </div>` : '<div style="text-align:center;color:var(--muted)">Click the card to reveal the answer, then grade yourself honestly.</div>'}`}`;
    const fc = $('#fc'); if (fc) fc.onclick = () => { fcState.flipped = !fcState.flipped; renderFlashcards(); };
    const ff = $('#fcforce'); if (ff) ff.onclick = () => { fcState = { queue: allCards().sort(() => Math.random() - 0.5).slice(0, 10), idx: 0, flipped: false }; renderFlashcards(); };
    document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = +b.dataset.g;
      const r = S.cards[c.key] || { ivl: 0 };
      const mins = [10 / 1440, 1, 3, 7][g];
      // grow interval if it was already long and answered well
      const newIvl = g >= 2 ? Math.max(mins, (r.ivl || 0) * (g === 3 ? 2.5 : 2)) : mins;
      S.cards[c.key] = { ivl: newIvl, due: Date.now() + newIvl * 864e5 };
      save();
      bus.emit('card:graded', { grade: g });
      fcState.idx++; fcState.flipped = false; renderFlashcards();
    });
  }

  /* ---------------- Review queue (missed questions SRS) ---------------- */
  const STAGES = [1, 3, 7, 14]; // days
  function reviewQueue() {
    const now = Date.now();
    return Object.entries(S.missed).filter(([k, m]) => m.due <= now && m.stage < STAGES.length);
  }
  function findQuestion(key) {
    const [lessonId, qIdx] = key.split('|');
    for (const lv of COURSE.levels) for (const L of lv.lessons)
      if (L.id === lessonId && L.quiz && L.quiz[+qIdx]) return { q: L.quiz[+qIdx], lesson: L, lv };
    return null;
  }
  function renderReview() {
    const queue = reviewQueue();
    const upcoming = Object.entries(S.missed).filter(([k, m]) => m.due > Date.now() && m.stage < STAGES.length);
    if (!queue.length) {
      main.innerHTML = `<h2 class="pagetitle">🔁 Review</h2>
        <div class="pagesub">Questions you missed come back on a 1 → 3 → 7 → 14 day schedule until you answer them right at every stage.</div>
        <div class="card"><h3>Nothing due right now ${upcoming.length ? '⏳' : '🎉'}</h3>
        <p>${upcoming.length ? `${upcoming.length} question${upcoming.length > 1 ? 's' : ''} scheduled. Next one due: <strong>${new Date(Math.min(...upcoming.map(([k, m]) => m.due))).toLocaleDateString()}</strong>.` : 'Miss a quiz question and it will show up here for spaced review.'}</p></div>`;
      return;
    }
    const [key, m] = queue[0];
    const found = findQuestion(key);
    if (!found) { delete S.missed[key]; save(); renderReview(); return; }
    const { q, lesson, lv } = found;
    main.innerHTML = `<h2 class="pagetitle">🔁 Review (${queue.length} due)</h2>
      <div class="pagesub">From: Level ${lv.id} — ${lv.title} › ${lesson.title} · missed ${m.count}× · review stage ${m.stage + 1}/${STAGES.length}</div>
      <div id="quizarea">${renderQuestion(q, 0)}</div><div id="reviewnext"></div>`;
    wireQuestion(q, 0, ok => {
      let retired = false;
      if (ok) {
        m.stage++;
        if (m.stage >= STAGES.length) { retired = true; $('#reviewnext').innerHTML = '<div class="callout tip"><div class="co-title">💡 Mastered</div><p>You\'ve answered this correctly at every review stage — it\'s retired. 🎓</p></div>'; }
        else m.due = Date.now() + STAGES[m.stage] * 864e5;
      } else { m.stage = 0; m.due = Date.now() + 864e5; m.count++; }
      S.missed[key] = m; save();
      bus.emit('review:answered', { correct: ok, retired });
      $('#reviewnext').insertAdjacentHTML('beforeend', `<button class="btn" id="rnext">${queue.length > 1 ? 'Next review →' : 'Done'}</button>`);
      $('#rnext').onclick = () => render();
    });
  }

  /* ---------------- Progress report ---------------- */
  function renderProgress() {
    const topics = Object.entries(S.topics).map(([name, t]) => ({ name, ...t, pct: Math.round(t.right / Math.max(1, t.right + t.wrong) * 100), n: t.right + t.wrong }));
    const weak = topics.filter(t => t.n >= 2 && t.pct < 70).sort((a, b) => a.pct - b.pct);
    const strong = topics.filter(t => t.n >= 2 && t.pct >= 85).sort((a, b) => b.pct - a.pct);
    const freqMissed = Object.entries(S.missed).sort((a, b) => b[1].count - a[1].count).slice(0, 8);
    const totalLessons = COURSE.levels.reduce((a, l) => a + l.lessons.length, 0);
    const doneLessons = Object.values(S.lessons).filter(l => l.passed).length;
    const recent = S.quizLog.slice(-10);
    const next = nextLesson();

    main.innerHTML = `
      <h2 class="pagetitle">📊 Progress report</h2>
      <div class="pagesub">Generated ${new Date().toLocaleString()}</div>
      <div class="sim-stats">
        <div class="stat"><div class="val">${Math.round(doneLessons / totalLessons * 100)}%</div><div class="lbl">Course complete</div></div>
        <div class="stat"><div class="val">${doneLessons}/${totalLessons}</div><div class="lbl">Lessons passed</div></div>
        <div class="stat"><div class="val">${S.quizLog.length}</div><div class="lbl">Quizzes taken</div></div>
        <div class="stat"><div class="val">${recent.length ? Math.round(recent.reduce((a, q) => a + q.pct, 0) / recent.length) + '%' : '—'}</div><div class="lbl">Recent avg score</div></div>
      </div>
      <div class="card"><h3>🎯 What to study next</h3>
        ${next ? `<p>Continue with <strong>Level ${next.level.id}: ${next.level.title} — ${next.lesson.title}</strong>.</p>` : '<p>Course complete — focus on the simulator and reviews.</p>'}
        ${weak.length ? `<p>Before moving on, shore up your weakest topics below — especially <strong>${esc(weak[0].name)}</strong>.</p>` : ''}
        ${reviewQueue().length ? `<p>🔁 You have <strong>${reviewQueue().length} reviews due</strong> — do those first, they're the highest-value 10 minutes available to you.</p>` : ''}
      </div>
      <div class="card"><h3>📉 Weak topics (under 70% accuracy)</h3>
        ${weak.length ? `<div class="progressgrid">${weak.map(t => `<div class="topicchip"><span class="pill red">${t.pct}%</span> ${esc(t.name)} <span style="color:var(--muted)">(${t.n} q)</span></div>`).join('')}</div>` : '<p style="color:var(--muted)">None yet — keep answering quizzes to build data.</p>'}
      </div>
      <div class="card"><h3>📈 Strong topics (85%+)</h3>
        ${strong.length ? `<div class="progressgrid">${strong.map(t => `<div class="topicchip"><span class="pill green">${t.pct}%</span> ${esc(t.name)}</div>`).join('')}</div>` : '<p style="color:var(--muted)">None yet.</p>'}
      </div>
      <div class="card"><h3>❌ Most frequently missed questions</h3>
        ${freqMissed.length ? `<ul style="margin-left:20px">${freqMissed.map(([k, m]) => { const f = findQuestion(k); return f ? `<li>${inline(esc(f.q.q.split('\n')[0]))} <span class="pill red">missed ${m.count}×</span></li>` : ''; }).join('')}</ul>` : '<p style="color:var(--muted)">Nothing missed yet. 💪</p>'}
      </div>
      <div class="card"><h3>🎮 Simulator performance</h3>${window.TA_Sim ? TA_Sim.reportHTML(S) : '<p>Open the Simulator tab to start.</p>'}</div>
      ${heatmapHTML()}
      <div class="card"><h3>⚙️ App settings</h3>
        ${window.TA_Sfx ? TA_Sfx.settingsHTML() : ''}
        ${window.TA_UI ? TA_UI.accentSettingsHTML() : ''}
        <div style="margin-top:12px">${window.TA_UI ? TA_UI.installHTML() : ''}</div>
        <p style="font-size:12.5px;color:var(--muted);margin-top:8px">⌨️ Tip: press <code>Ctrl+K</code> anywhere to jump to any lesson or page instantly.</p>
      </div>
      <div class="card"><h3>👤 Profile</h3>
        <p style="font-size:13.5px;color:var(--muted)">Used for certificates and broker-specific guidance (see the 🏦 Brokers tab).</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end">
          <label style="font-size:12.5px;color:var(--muted)">Your name<br><input class="fillblank" id="pfName" value="${esc(S.profile.name)}" placeholder="Name on certificates"></label>
          <label style="font-size:12.5px;color:var(--muted)">Main brokerage<br><input class="fillblank" id="pfMain" value="${esc(S.profile.mainBroker)}"></label>
          <label style="font-size:12.5px;color:var(--muted)">Paper trading<br><input class="fillblank" id="pfPaper" value="${esc(S.profile.paperBroker)}"></label>
          <button class="btn small" id="pfSave">Save</button>
        </div>
        <div id="pfOut" style="margin-top:6px;font-size:13px"></div>
      </div>
      ${window.TA_AI ? TA_AI.settingsHTML() : ''}
      <div class="card"><h3>⚙️ Data</h3>
        <p style="font-size:13.5px;color:var(--muted)">Progress is saved in your browser (localStorage) on this computer. Export a backup below.</p>
        <button class="btn secondary small" id="exportBtn">⬇️ Export progress</button>
        <button class="btn secondary small" id="importBtn">⬆️ Import progress</button>
        <button class="btn red small" id="resetBtn">Reset all progress</button>
        <input type="file" id="importFile" style="display:none" accept=".json">
      </div>`;
    $('#pfSave').onclick = () => {
      S.profile.name = $('#pfName').value.trim();
      S.profile.mainBroker = $('#pfMain').value.trim() || 'Fidelity';
      S.profile.paperBroker = $('#pfPaper').value.trim() || 'Webull';
      save();
      $('#pfOut').innerHTML = '<span style="color:var(--green)">✓ Saved.</span>';
    };
    if (window.TA_AI) TA_AI.wireSettings(() => render());
    if (window.TA_Sfx) TA_Sfx.wireSettings();
    if (window.TA_UI) { TA_UI.wireAccentSettings(); TA_UI.wireInstallBtn(); }
    $('#exportBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'trading-academy-progress.json'; a.click();
    };
    $('#importBtn').onclick = () => $('#importFile').click();
    $('#importFile').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { try { S = Object.assign({}, DEFAULT_STATE, JSON.parse(rd.result)); save(); render(); } catch (err) { alert('Invalid file'); } };
      rd.readAsText(f);
    };
    $('#resetBtn').onclick = () => { if (confirm('Really erase ALL progress? This cannot be undone.')) { localStorage.removeItem('ta_state_v1'); location.reload(); } };
  }

  /* GitHub-style study-activity heatmap: last 18 weeks of XP-earning actions. */
  function heatmapHTML() {
    if (!window.TA_Game || !TA_Game.activity) return '';
    const act = TA_Game.activity();
    const weeks = 18, cells = [];
    const end = new Date();
    // start on the Monday <weeks> back
    const start = new Date(end); start.setDate(end.getDate() - (weeks * 7 - 1) - ((end.getDay() + 6) % 7));
    let maxN = 1;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const key = d.toISOString().slice(0, 10);
      const n = act[key] || 0;
      if (n > maxN) maxN = n;
      cells.push({ key, n });
    }
    const lvl = n => n === 0 ? 0 : n <= maxN * 0.25 ? 1 : n <= maxN * 0.5 ? 2 : n <= maxN * 0.75 ? 3 : 4;
    const activeDays = cells.filter(c => c.n > 0).length;
    return `<div class="card"><h3>🟩 Study activity <span style="font-size:13px;color:var(--muted);font-weight:400">· ${activeDays} active day${activeDays === 1 ? '' : 's'} in the last ${weeks} weeks</span></h3>
      <div class="heatmap" role="img" aria-label="Study activity heatmap">${cells.map(c => `<span class="hm hm${lvl(c.n)}" title="${c.key}: ${c.n} action${c.n === 1 ? '' : 's'}"></span>`).join('')}</div>
      <div style="font-size:11.5px;color:var(--muted);margin-top:6px">less <span class="hm hm0" style="display:inline-block;vertical-align:middle"></span><span class="hm hm1" style="display:inline-block;vertical-align:middle"></span><span class="hm hm2" style="display:inline-block;vertical-align:middle"></span><span class="hm hm3" style="display:inline-block;vertical-align:middle"></span><span class="hm hm4" style="display:inline-block;vertical-align:middle"></span> more · every XP-earning action counts</div>
    </div>`;
  }

  /* ---------------- Router ---------------- */
  function render() {
    if ('speechSynthesis' in window && speechSynthesis.speaking) speechSynthesis.cancel();
    renderSidebar();
    switch (S.tab) {
      case 'dashboard': renderDashboard(); break;
      case 'course': renderCourse(); break;
      case 'simulator': TA_Sim.render(main, S, save, { md, esc, inline }); break;
      case 'flashcards': renderFlashcards(); break;
      case 'review': renderReview(); break;
      case 'trainer': window.TA_Trainer ? TA_Trainer.render(main) : renderDashboard(); break;
      case 'journal': window.TA_Journal ? TA_Journal.render(main) : renderDashboard(); break;
      case 'awards': window.TA_Game ? TA_Game.renderAwards(main) : renderDashboard(); break;
      case 'brokers': window.TA_Brokers ? TA_Brokers.render(main, { S, md, esc }) : renderDashboard(); break;
      case 'progress': renderProgress(); break;
      default: renderDashboard();
    }
  }
  document.querySelectorAll('.navtab').forEach(t => {
    const go = () => { S.tab = t.dataset.tab; save(); render(); };
    t.onclick = go;
    t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  });

  /* ---------- module bootstrap ----------
     Feature modules receive a shared context and subscribe to TA_Bus.
     Adding a future module = create it, add a <script> tag, init it here. */
  function goto(tab, levelId, lessonIdx) {
    S.tab = tab;
    if (levelId !== undefined) S.levelId = levelId;
    if (lessonIdx !== undefined) S.lessonIdx = lessonIdx;
    save(); render();
  }
  const ctx = { S, save, md, esc, inline, goto, renderSidebar, PASS_PCT };
  [window.TA_Game, window.TA_Adaptive, window.TA_AI, window.TA_Trainer, window.TA_Journal, window.TA_Sfx, window.TA_UI].forEach(m => { if (m && m.init) m.init(ctx); });

  // theme
  function applyTheme() { document.body.classList.toggle('light', S.theme === 'light'); }
  applyTheme();
  const tt = $('#themetoggle');
  if (tt) tt.onclick = () => { S.theme = S.theme === 'light' ? 'dark' : 'light'; save(); applyTheme(); };

  window.TA = { render, state: () => S, md, ctx };
  render();
})();
