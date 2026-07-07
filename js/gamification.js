/* ============================================================
   gamification.js — XP, ranks, streaks, achievements, mastery,
   milestones, certificates, and the Awards page.
   Subscribes to TA_Bus events; never called directly by the
   engine except: init(ctx), sidebarHTML(), renderAwards(main),
   streak()/rank() for dashboard display.
   State lives under S.game (see ensure() for shape).
   ============================================================ */
(function () {
  let ctx = null; // {S, save, md, esc, inline, goto, renderSidebar}
  const CFG = () => window.TA_Config;

  /* ---------- state shape ---------- */
  function ensure(S) {
    S.game = S.game || {};
    const g = S.game;
    g.xp = g.xp || 0;
    g.ach = g.ach || {};                        // id -> timestamp
    g.streak = g.streak || { last: '', n: 0, best: 0 };
    g.milestones = g.milestones || [];          // {date, icon, text}
    g.counters = g.counters || {};
    g.lvlDone = g.lvlDone || {};                // levelId -> true (dedupe)
    g.daily = g.daily || { date: '', cardXp: 0 };
    g.dailyc = g.dailyc || { date: '', quiz: false, trainer: false, review: false, claimed: false };
    g.rankIdx = typeof g.rankIdx === 'number' ? g.rankIdx : 0;
    g.activity = g.activity || {};              // 'YYYY-MM-DD' -> action count (study heatmap)
    g.weekly = g.weekly || { week: '', start: 0, base: {}, claimed: false };
  }

  /* ---------- weekly quests (Mon-Sun) ---------- */
  const WEEKLY_QUESTS = [
    { id: 'lessons', icon: '📚', text: 'Pass 3 lessons (new or retakes count on first pass only)', target: 3 },
    { id: 'sharp', icon: '💯', text: 'Score 90%+ on 2 quizzes', target: 2 },
    { id: 'drills', icon: '📐', text: 'Complete 3 Chart Trainer drills', target: 3 },
    { id: 'reviews', icon: '🔁', text: 'Answer 5 review questions correctly', target: 5 }
  ];
  function weekKey() {
    const d = new Date(); const off = (d.getDay() + 6) % 7; // Monday=0
    const mon = new Date(d); mon.setDate(d.getDate() - off);
    return mon.toISOString().slice(0, 10);
  }
  function weeklySnapshot() {
    const S = ctx.S, c = S.game.counters;
    return {
      lessons: Object.values(S.lessons).filter(l => l.passed).length,
      drills: c.trainerDone || 0,
      reviews: c.reviewsCorrect || 0
    };
  }
  function weekly() {
    const g = ctx.S.game, wk = weekKey();
    if (g.weekly.week !== wk) {
      const mon = new Date(wk + 'T00:00:00');
      g.weekly = { week: wk, start: mon.getTime(), base: weeklySnapshot(), claimed: false };
      ctx.save();
    }
    const now = weeklySnapshot();
    const prog = {
      lessons: Math.max(0, now.lessons - (g.weekly.base.lessons || 0)),
      drills: Math.max(0, now.drills - (g.weekly.base.drills || 0)),
      reviews: Math.max(0, now.reviews - (g.weekly.base.reviews || 0)),
      sharp: ctx.S.quizLog.filter(q => q.date >= g.weekly.start && q.pct >= 90).length
    };
    const quests = WEEKLY_QUESTS.map(q => ({ ...q, have: Math.min(prog[q.id], q.target), done: prog[q.id] >= q.target }));
    return { quests, allDone: quests.every(q => q.done), claimed: g.weekly.claimed };
  }
  function claimWeekly() {
    const w = weekly();
    if (w.claimed || !w.allDone) return false;
    ctx.S.game.weekly.claimed = true;
    ctx.S.game.counters.weeklyDone = (ctx.S.game.counters.weeklyDone || 0) + 1;
    toast('🏆 Weekly challenge complete! <strong>+150 XP</strong>');
    milestone('🏆', 'Completed a weekly challenge');
    addXP(150, 'weekly-challenge');
    checkAchievements({ type: 'weekly:completed' });
    return true;
  }

  /* daily challenge state — auto-resets each calendar day */
  function daily() {
    const g = ctx.S.game;
    if (g.dailyc.date !== today()) g.dailyc = { date: today(), quiz: false, trainer: false, review: false, claimed: false };
    return g.dailyc;
  }
  function claimDaily() {
    const d = daily();
    if (d.claimed) return false;
    d.claimed = true;
    ctx.S.game.counters.dailyDone = (ctx.S.game.counters.dailyDone || 0) + 1;
    toast('🎁 Daily challenge complete! <strong>+50 XP</strong>');
    addXP(50, 'daily-challenge');
    checkAchievements({ type: 'daily:completed' });
    return true;
  }

  /* ---------- helpers ---------- */
  const today = () => new Date().toISOString().slice(0, 10);
  function yesterdayStr() { const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); }

  function rankFor(xp) {
    const R = CFG().RANKS;
    let idx = 0;
    R.forEach((r, i) => { if (xp >= r[0]) idx = i; });
    return { idx, icon: R[idx][1], name: R[idx][2], next: R[idx + 1] || null, floor: R[idx][0] };
  }

  function milestone(icon, text) {
    ctx.S.game.milestones.unshift({ date: Date.now(), icon, text });
    if (ctx.S.game.milestones.length > 60) ctx.S.game.milestones.length = 60;
  }

  function touchStreak() {
    const g = ctx.S.game, t = today();
    if (g.streak.last === t) return;
    g.streak.n = (g.streak.last === yesterdayStr()) ? g.streak.n + 1 : 1;
    g.streak.last = t;
    if (g.streak.n > g.streak.best) g.streak.best = g.streak.n;
    checkAchievements({ type: 'streak' });
  }

  function addXP(amount, reason) {
    if (!amount) return;
    const g = ctx.S.game;
    g.xp += amount;
    // study-activity heatmap data (pruned to ~26 weeks)
    const t = today();
    g.activity[t] = (g.activity[t] || 0) + 1;
    const keys = Object.keys(g.activity);
    if (keys.length > 190) keys.sort().slice(0, keys.length - 190).forEach(k => delete g.activity[k]);
    touchStreak();
    const r = rankFor(g.xp);
    if (r.idx > g.rankIdx) {
      g.rankIdx = r.idx;
      milestone(r.icon, `Ranked up to ${r.name}`);
      toast(`${r.icon} Rank up! You are now a <strong>${r.name}</strong>`);
      TA_Bus.emit('rank:up', { rank: r.name });
    }
    ctx.save();
    if (ctx.renderSidebar) ctx.renderSidebar();
    TA_Bus.emit('xp:gained', { amount, total: g.xp, reason });
  }

  /* ---------- achievements ---------- */
  function checkAchievements(ev) {
    const g = ctx.S.game;
    (window.TA_ACHIEVEMENTS || []).forEach(def => {
      if (g.ach[def.id]) return;
      let ok = false;
      try { ok = def.check(ctx.S, ev); } catch (e) { /* bad check never crashes the app */ }
      if (ok) {
        g.ach[def.id] = Date.now();
        toast(`${def.icon} Achievement unlocked: <strong>${def.name}</strong> (+${def.xp} XP)`);
        milestone(def.icon, `Achievement: ${def.name}`);
        TA_Bus.emit('achievement', { id: def.id, name: def.name, icon: def.icon, xp: def.xp });
        addXP(def.xp, 'achievement:' + def.id);
      }
    });
    ctx.save();
  }

  /* ---------- mastery (computed, never stored) ---------- */
  function levelMastery(S, lv) {
    const recs = lv.lessons.map(L => S.lessons[L.id]).filter(Boolean);
    if (recs.length < lv.lessons.length || !recs.every(r => r.passed)) return { tier: 0, label: '—' };
    const avg = recs.reduce((a, r) => a + r.best, 0) / recs.length;
    const lessonIds = lv.lessons.map(L => L.id);
    const pendingMisses = Object.entries(S.missed).some(([k, m]) => lessonIds.includes(k.split('|')[0]) && m.stage < 4);
    if (avg >= 95 && !pendingMisses) return { tier: 3, label: '🥇 Gold' };
    if (avg >= 85) return { tier: 2, label: '🥈 Silver' };
    return { tier: 1, label: '🥉 Bronze' };
  }
  function anyGoldMastery(S) {
    return window.COURSE.levels.some(lv => levelMastery(S, lv).tier === 3);
  }

  /* ---------- certificates ---------- */
  function tierComplete(S, tier) {
    return tier.levels.every(id => {
      const lv = COURSE.levels.find(l => l.id === id);
      return lv && lv.lessons.every(L => S.lessons[L.id] && S.lessons[L.id].passed);
    });
  }
  function certHTML(tier, name, date) {
    const isFinal = tier.id === 'final';
    return `<!DOCTYPE html><html><head><title>Certificate</title><style>
      body{font-family:Georgia,'Times New Roman',serif;background:#f6f1e7;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0}
      .cert{background:#fffdf7;border:14px double #b08d2f;max-width:820px;width:92%;padding:60px 70px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.15)}
      .top{font-size:13px;letter-spacing:4px;color:#b08d2f;text-transform:uppercase}
      h1{font-size:40px;margin:18px 0 4px;color:#1f2937}
      .sub{font-style:italic;color:#6b7280;margin-bottom:26px}
      .name{font-size:34px;color:#b08d2f;border-bottom:2px solid #b08d2f;display:inline-block;padding:0 30px 6px;margin-bottom:26px}
      .body{font-size:17px;color:#374151;line-height:1.7;max-width:560px;margin:0 auto 30px}
      .row{display:flex;justify-content:space-between;margin-top:44px;font-size:14px;color:#6b7280}
      .row .line{border-top:1px solid #9ca3af;padding-top:6px;min-width:180px}
      .seal{font-size:52px;margin-top:6px}
      @media print{body{background:#fff}.cert{box-shadow:none;border-color:#b08d2f}.noprint{display:none}}
      .noprint{position:fixed;top:14px;right:14px}
      button{padding:10px 18px;font-size:15px;cursor:pointer}
    </style></head><body>
      <div class="noprint"><button onclick="window.print()">🖨️ Print / Save as PDF</button></div>
      <div class="cert">
        <div class="top">Trading Academy</div>
        <h1>Certificate of ${isFinal ? 'Graduation' : 'Completion'}</h1>
        <div class="sub">${isFinal ? 'The Complete Trading Course' : 'Curriculum Tier'}</div>
        <div class="name">${name}</div>
        <div class="body">has successfully completed <strong>${tier.icon} ${tier.name}</strong>${isFinal ? ' — all twenty levels of the Trading Academy curriculum, including technical analysis, risk management, trading psychology, options, strategy design, and backtesting' : ` (Levels ${tier.levels[0]}–${tier.levels[tier.levels.length - 1]})`}, demonstrating comprehension through checkpoint examinations and applied scenario practice.</div>
        <div class="seal">${isFinal ? '🎓' : tier.icon}</div>
        <div class="row">
          <div class="line">Date<br><strong>${date}</strong></div>
          <div class="line">Program<br><strong>Trading Academy — Interactive Course</strong></div>
        </div>
      </div>
    </body></html>`;
  }
  function openCert(tier) {
    let name = ctx.S.profile.name;
    if (!name) {
      name = prompt('Name to print on the certificate:') || '';
      if (!name) return;
      ctx.S.profile.name = name; ctx.save();
    }
    const w = window.open('', '_blank');
    if (!w) { toast('⚠️ Popup blocked — allow popups to view certificates'); return; }
    w.document.write(certHTML(tier, name, new Date().toLocaleDateString()));
    w.document.close();
  }

  /* ---------- toasts ---------- */
  function toast(html) {
    let box = document.getElementById('toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = html;
    box.appendChild(el);
    setTimeout(() => el.classList.add('show'), 20);
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 4500);
  }

  /* ---------- event wiring ---------- */
  function wire() {
    const XP = CFG().XP, g = () => ctx.S.game;

    TA_Bus.on('lesson:passed', ev => {
      if (ev.firstTime) {
        let amt = XP.lessonFirstPass;
        if (ev.pct === 100) {
          amt += XP.perfectBonus;
          if ((ctx.S.lessons[ev.lessonId].attempts || 1) === 1) g().counters.perfectFirstTry = (g().counters.perfectFirstTry || 0) + 1;
        }
        addXP(amt, 'lesson:' + ev.lessonId);
      } else addXP(XP.lessonRetake, 'retake:' + ev.lessonId);
      checkAchievements({ type: 'lesson:passed', ...ev });
    });

    TA_Bus.on('level:completed', ev => {
      if (g().lvlDone[ev.levelId]) return;       // dedupe
      g().lvlDone[ev.levelId] = true;
      const lv = COURSE.levels.find(l => l.id === ev.levelId);
      milestone(lv ? lv.icon : '✅', `Completed Level ${ev.levelId}: ${lv ? lv.title : ''}`);
      toast(`✅ Level ${ev.levelId} complete! +${CFG().XP.levelComplete} XP`);
      addXP(XP.levelComplete, 'level:' + ev.levelId);
      // certificate milestones
      CFG().TIERS.forEach(t => {
        if (t.levels.includes(ev.levelId) && tierComplete(ctx.S, t) && !g().ach['cert-' + t.id]) {
          g().ach['cert-' + t.id] = Date.now();
          milestone('📜', `Earned certificate: ${t.name}`);
          toast(`📜 Certificate earned: <strong>${t.name}</strong> — view it in 🏅 Awards`);
        }
      });
      checkAchievements({ type: 'level:completed', ...ev });
    });

    TA_Bus.on('quiz:answered', ev => { touchStreak(); daily().quiz = true; ctx.save(); });

    TA_Bus.on('trainer:completed', ev => {
      g().counters.trainerDone = (g().counters.trainerDone || 0) + 1;
      if (ev.mode === 'replay') g().counters.replayDone = (g().counters.replayDone || 0) + 1;
      if (ev.score >= 0.9) g().counters.trainerSharp = (g().counters.trainerSharp || 0) + 1;
      daily().trainer = true;
      addXP(Math.round(10 + ev.score * 15), 'trainer:' + ev.mode);
      checkAchievements({ type: 'trainer:completed', ...ev });
    });

    TA_Bus.on('journal:added', ev => {
      g().counters.journalCount = (g().counters.journalCount || 0) + 1;
      addXP(15, 'journal');
      checkAchievements({ type: 'journal:added', ...ev });
    });

    TA_Bus.on('trade:reviewed', () => {
      g().counters.tradeReviews = (g().counters.tradeReviews || 0) + 1;
      addXP(10, 'trade-review');
      checkAchievements({ type: 'trade:reviewed' });
    });

    TA_Bus.on('review:answered', ev => {
      daily().review = true;
      if (ev.correct) {
        g().counters.reviewsCorrect = (g().counters.reviewsCorrect || 0) + 1;
        addXP(XP.reviewCorrect, 'review');
      }
      if (ev.retired) { g().counters.retired = (g().counters.retired || 0) + 1; addXP(XP.reviewRetired, 'retired'); }
      checkAchievements({ type: 'review:answered', ...ev });
    });

    TA_Bus.on('card:graded', ev => {
      g().counters.cardsGraded = (g().counters.cardsGraded || 0) + 1;
      const d = g().daily;
      if (d.date !== today()) { d.date = today(); d.cardXp = 0; }
      if (d.cardXp < XP.cardDailyCap) { d.cardXp += XP.cardGraded; addXP(XP.cardGraded, 'card'); }
      else { touchStreak(); ctx.save(); }
      checkAchievements({ type: 'card:graded', ...ev });
    });

    TA_Bus.on('sim:completed', ev => {
      g().counters.simPlayed = (g().counters.simPlayed || 0) + 1;
      g().counters.simCleanStreak = ev.bad === 0 ? (g().counters.simCleanStreak || 0) + 1 : 0;
      const amt = Math.max(XP.simMin, XP.simBase + ev.good * XP.simGoodDecision + ev.bad * XP.simBadDecision);
      addXP(amt, 'sim:' + ev.id);
      checkAchievements({ type: 'sim:completed', ...ev });
    });
  }

  /* ---------- UI: sidebar gamebar ---------- */
  function sidebarHTML() {
    const g = ctx.S.game, r = rankFor(g.xp);
    const span = r.next ? r.next[0] - r.floor : 1;
    const pct = r.next ? Math.min(100, Math.round((g.xp - r.floor) / span * 100)) : 100;
    return `<div class="gb-rank">${r.icon} <strong>${r.name}</strong><span class="gb-streak">${g.streak.n > 0 ? '🔥 ' + g.streak.n : ''}</span></div>
      <div class="gb-bar"><div class="gb-fill" style="width:${pct}%"></div></div>
      <div class="gb-xp">${g.xp} XP${r.next ? ` · ${r.next[0] - g.xp} to ${r.next[1]} ${r.next[2]}` : ' · MAX RANK'}</div>`;
  }

  /* ---------- UI: Awards page ---------- */
  function renderAwards(main) {
    const S = ctx.S, g = S.game, r = rankFor(g.xp);
    const defs = window.TA_ACHIEVEMENTS || [];
    const earned = defs.filter(d => g.ach[d.id]);
    const locked = defs.filter(d => !g.ach[d.id]);
    const span = r.next ? r.next[0] - r.floor : 1;
    const pct = r.next ? Math.min(100, Math.round((g.xp - r.floor) / span * 100)) : 100;

    main.innerHTML = `
      <h2 class="pagetitle">🏅 Awards & Progress</h2>
      <div class="pagesub">XP, ranks, achievements, mastery and certificates</div>

      <div class="card"><h3>${r.icon} ${r.name} — ${g.xp} XP</h3>
        <div class="scorebar" style="height:14px"><div class="fill" style="width:${pct}%;background:var(--accent2)"></div></div>
        <p style="color:var(--muted);font-size:13.5px">${r.next ? `${r.next[0] - g.xp} XP to ${r.next[1]} ${r.next[2]}` : 'Maximum rank reached — Market Wizard 🧙'}</p>
        <div class="sim-stats">
          <div class="stat"><div class="val">🔥 ${g.streak.n}</div><div class="lbl">Day streak</div></div>
          <div class="stat"><div class="val">${g.streak.best}</div><div class="lbl">Best streak</div></div>
          <div class="stat"><div class="val">${earned.length}/${defs.length}</div><div class="lbl">Achievements</div></div>
          <div class="stat"><div class="val">${Object.keys(g.ach).filter(k => k.startsWith('cert-')).length}/${CFG().TIERS.length + 1}</div><div class="lbl">Certificates</div></div>
        </div>
        <div class="ranktrack">${CFG().RANKS.map((rk, i) => `<span class="rankchip ${i <= r.idx ? 'got' : ''}" title="${rk[0]} XP">${rk[1]} ${rk[2]}</span>`).join('')}</div>
      </div>

      <div class="card"><h3>📜 Certificates</h3>
        <p style="font-size:13.5px;color:var(--muted)">Complete a curriculum tier to earn its certificate. Printable / saveable as PDF.</p>
        ${CFG().TIERS.map(t => {
          const done = tierComplete(S, t);
          return `<div class="certrow ${done ? '' : 'lockedcert'}">
            <span style="font-size:22px">${t.icon}</span>
            <div style="flex:1"><strong>${t.name}</strong><br><span style="font-size:12.5px;color:var(--muted)">Levels ${t.levels.join(', ')}</span></div>
            ${done ? `<button class="btn small" data-cert="${t.id}">View certificate</button>` : '<span class="pill gold">🔒 In progress</span>'}</div>`;
        }).join('')}
        ${(() => {
          const allDone = COURSE.levels.every(lv => lv.lessons.every(L => S.lessons[L.id] && S.lessons[L.id].passed));
          return `<div class="certrow ${allDone ? '' : 'lockedcert'}" style="border-color:var(--gold)">
            <span style="font-size:22px">🎓</span>
            <div style="flex:1"><strong>Graduation Diploma</strong><br><span style="font-size:12.5px;color:var(--muted)">All 20 levels</span></div>
            ${allDone ? '<button class="btn small green" data-cert="final">View diploma</button>' : '<span class="pill gold">🔒 Complete the course</span>'}</div>`;
        })()}
      </div>

      <div class="card"><h3>🥇 Level mastery</h3>
        <p style="font-size:13.5px;color:var(--muted)">Bronze = passed · Silver = 85%+ average · Gold = 95%+ average with every review question retired. Retake quizzes and clear reviews to upgrade.</p>
        <div class="progressgrid">${COURSE.levels.map(lv => {
          const m = levelMastery(S, lv);
          return `<div class="topicchip">${m.tier ? m.label.split(' ')[0] : '⬜'} L${lv.id} ${lv.title}${m.tier ? ` <span style="color:var(--muted);font-size:11px">${m.label.split(' ')[1]}</span>` : ''}</div>`;
        }).join('')}</div>
      </div>

      <div class="card"><h3>🏆 Achievements (${earned.length}/${defs.length})</h3>
        <div class="achgrid">
          ${earned.map(d => `<div class="achv got"><span class="achicon">${d.icon}</span><div><strong>${d.name}</strong><br><span>${d.desc}</span><br><span class="pill green" style="margin-top:3px">+${d.xp} XP · ${new Date(g.ach[d.id]).toLocaleDateString()}</span></div></div>`).join('')}
          ${locked.map(d => `<div class="achv"><span class="achicon">🔒</span><div><strong>${d.name}</strong><br><span>${d.desc}</span><br><span class="pill blue" style="margin-top:3px">+${d.xp} XP</span></div></div>`).join('')}
        </div>
      </div>

      <div class="card"><h3>🗓️ Milestones</h3>
        ${g.milestones.length ? `<div class="timeline">${g.milestones.map(m => `<div class="tl-item"><span class="tl-date">${new Date(m.date).toLocaleDateString()}</span> ${m.icon} ${m.text}</div>`).join('')}</div>` : '<p style="color:var(--muted)">Your journey\'s notable moments will appear here — level completions, rank-ups, certificates, records.</p>'}
      </div>`;

    main.querySelectorAll('[data-cert]').forEach(b => b.onclick = () => {
      const id = b.dataset.cert;
      const tier = id === 'final'
        ? { id: 'final', name: 'The Complete Trading Course', icon: '🎓', levels: [1, 20] }
        : CFG().TIERS.find(t => t.id === id);
      openCert(tier);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- public API ---------- */
  window.TA_Game = {
    init(c) { ctx = c; ensure(c.S); wire(); c.save(); },
    sidebarHTML, renderAwards, anyGoldMastery, levelMastery, daily, claimDaily,
    weekly, claimWeekly, activity: () => ctx.S.game.activity,
    streak: () => ctx.S.game.streak, rank: () => rankFor(ctx.S.game.xp), toast
  };
})();
