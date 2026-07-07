/* ============================================================
   adaptive.js — the coach. Watches your mistakes and adapts:
   - detects weak topics (low accuracy) and repeat-missed questions
   - detects struggling lessons (multiple failed quiz attempts)
   - renders a Coach card on the dashboard with a concrete study plan
   - renders in-lesson help when you're stuck on a quiz
   Read-only over state; it computes everything fresh each render
   so there's nothing to migrate or corrupt.
   ============================================================ */
(function () {
  let ctx = null;

  /* ---------- diagnostics ---------- */
  function weakTopics(S) {
    return Object.entries(S.topics)
      .map(([name, t]) => ({ name, pct: Math.round(t.right / Math.max(1, t.right + t.wrong) * 100), n: t.right + t.wrong }))
      .filter(t => t.n >= 3 && t.pct < 65)
      .sort((a, b) => a.pct - b.pct);
  }
  function strugglingLessons(S) {
    const out = [];
    COURSE.levels.forEach(lv => lv.lessons.forEach((L, idx) => {
      const r = S.lessons[L.id];
      if (r && !r.passed && r.attempts >= 2) out.push({ lesson: L, lv, idx, attempts: r.attempts });
    }));
    return out;
  }
  function repeatMisses(S) {
    return Object.entries(S.missed)
      .filter(([k, m]) => m.count >= 3 && m.stage < 4)
      .sort((a, b) => b[1].count - a[1].count);
  }
  // topic -> the lesson that teaches it (for "go re-read" links)
  function lessonForTopic(topic) {
    for (const lv of COURSE.levels) {
      for (let i = 0; i < lv.lessons.length; i++) {
        const L = lv.lessons[i];
        if ((L.topics || []).includes(topic) || (L.quiz || []).some(q => q.topic === topic)) return { lv, idx: i, lesson: L };
      }
    }
    return null;
  }

  /* ---------- dashboard coach card ---------- */
  function coachHTML() {
    const S = ctx.S;
    const weak = weakTopics(S);
    const stuck = strugglingLessons(S);
    const repeats = repeatMisses(S);
    const hasData = Object.keys(S.topics).length >= 2;

    if (!hasData) {
      return `<div class="card coach"><h3>🧑‍🏫 Coach</h3><p>I'll start giving you personalized guidance once you've taken a few quizzes. For now: begin at Level 1 and answer honestly — wrong answers teach me where to help.</p></div>`;
    }
    if (!weak.length && !stuck.length && !repeats.length) {
      return `<div class="card coach"><h3>🧑‍🏫 Coach</h3><p>No weak spots detected right now — your accuracy is holding up across topics. 💪 Keep the streak alive: clear any due reviews first, then continue the course. Retaking old quizzes at 95%+ upgrades your level mastery toward Gold.</p></div>`;
    }

    let items = '';
    if (stuck.length) {
      const s = stuck[0];
      items += `<div class="coachitem">⛔ <strong>You're stuck on "${s.lesson.title}"</strong> (${s.attempts} attempts). That's normal — this one's dense. Re-read the sections you missed, use the "explain differently" buttons, and try again slowly. <button class="btn small" data-goto="${s.lv.id}|${s.idx}">Reopen lesson</button></div>`;
    }
    weak.slice(0, 3).forEach(t => {
      const loc = lessonForTopic(t.name);
      items += `<div class="coachitem">📉 <strong>${t.name}</strong> is at ${t.pct}% accuracy (${t.n} questions). ${loc ? `The concept lives in <em>${loc.lesson.title}</em> (Level ${loc.lv.id}). <button class="btn small secondary" data-goto="${loc.lv.id}|${loc.idx}">Re-read it</button>` : ''}</div>`;
    });
    if (repeats.length) {
      items += `<div class="coachitem">🔁 <strong>${repeats.length} question${repeats.length > 1 ? 's' : ''} you keep missing</strong> (3+ times each). These are your highest-value 5 minutes: <button class="btn small secondary" data-goto="review">Go to Review</button></div>`;
    }
    return `<div class="card coach"><h3>🧑‍🏫 Coach — here's what I'm seeing</h3>${items}
      <p style="font-size:12.5px;color:var(--muted);margin-top:8px">This adapts automatically: fix a weak topic and it disappears from this list.</p></div>`;
  }
  function wireCoach(root) {
    (root || document).querySelectorAll('[data-goto]').forEach(b => b.onclick = () => {
      const v = b.dataset.goto;
      if (v === 'review') ctx.goto('review');
      else { const [lvl, idx] = v.split('|'); ctx.goto('course', +lvl, +idx); }
    });
  }

  /* ---------- in-lesson help (shows when you're struggling) ---------- */
  function lessonHelpHTML(lesson) {
    const r = ctx.S.lessons[lesson.id];
    if (!r || r.passed || r.attempts < 2) return '';
    // which topics has this lesson's quiz hurt?
    const hurt = Object.entries(ctx.S.missed)
      .filter(([k]) => k.split('|')[0] === lesson.id)
      .map(([k, m]) => m.topic);
    const uniq = [...new Set(hurt)];
    return `<div class="card coach"><h3>🧑‍🏫 Stuck? Let's change the approach</h3>
      <p>You've attempted this quiz <strong>${r.attempts} times</strong> (best: ${r.best}%). That's not failure — it's data. Try this sequence:</p>
      <ol style="margin-left:22px">
        <li><strong>Slow down on the reading.</strong> Re-read the lesson above, but this time say each key idea out loud in your own words before moving on.</li>
        ${uniq.length ? `<li><strong>Your misses cluster around:</strong> ${uniq.map(t => `<code>${t}</code>`).join(', ')} — focus there.</li>` : ''}
        ${lesson.alt && lesson.alt.length ? '<li><strong>Use the "explain differently" buttons</strong> below the lesson — a different angle often unlocks it.</li>' : ''}
        <li><strong>Read the quiz explanations fully</strong> — including why each wrong answer is wrong. The explanations ARE the lesson.</li>
        ${window.TA_AI && TA_AI.enabled() ? '<li><strong>Ask the AI tutor</strong> (box below) to explain the specific part that isn\'t clicking.</li>' : ''}
      </ol>
      <p style="font-size:12.5px;color:var(--muted)">The 70% gate isn't a punishment — moving on with a shaky foundation makes every later level harder.</p></div>`;
  }

  window.TA_Adaptive = {
    init(c) { ctx = c; },
    coachHTML, wireCoach, lessonHelpHTML, weakTopics
  };
})();
