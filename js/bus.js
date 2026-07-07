/* ============================================================
   bus.js — tiny pub/sub event bus + shared config.
   Loaded FIRST. Every feature module (gamification, adaptive,
   AI) subscribes to events; the engine and simulator emit them.
   This is the seam that keeps features decoupled: new features
   subscribe here instead of patching the engine.

   Events emitted across the app:
     'quiz:answered'   {lessonId, topic, correct, firstTryWrong}
     'lesson:passed'   {lessonId, pct, firstTime}
     'level:completed' {levelId}
     'review:answered' {correct, retired}
     'card:graded'     {grade}            // 0=again 1=hard 2=good 3=easy
     'sim:completed'   {id, pl, good, bad, flags}
     'trainer:completed' {mode, score 0..1, r? (replay mode: session R)}
     'journal:added'   {r, mistake, acct}
     'trade:reviewed'  {}
     'xp:gained'       {amount, total, reason}
     'rank:up'         {rank}
     'achievement'     {id, name, icon, xp}
   Subscribers include: gamification (XP/counters), sfx (sounds),
   ui (confetti). Achievement checks also see synthetic ev types
   'streak', 'daily:completed', 'weekly:completed'.
   ============================================================ */
(function () {
  const handlers = {};
  window.TA_Bus = {
    on(event, fn) { (handlers[event] = handlers[event] || []).push(fn); },
    emit(event, payload) {
      (handlers[event] || []).forEach(fn => {
        try { fn(payload || {}); } catch (e) { console.error('[TA_Bus]', event, e); }
      });
    }
  };

  window.TA_Config = {
    PASS_PCT: 70,
    XP: {
      lessonFirstPass: 50,
      perfectBonus: 25,
      lessonRetake: 10,
      levelComplete: 150,
      reviewCorrect: 15,
      reviewRetired: 30,
      cardGraded: 2,
      cardDailyCap: 40,
      simBase: 40,
      simGoodDecision: 10,
      simBadDecision: -10,
      simMin: 10
    },
    RANKS: [
      [0, '📉', 'Rookie'], [250, '📖', 'Student'], [600, '🎓', 'Apprentice'],
      [1200, '📊', 'Chartist'], [2000, '🛡️', 'Risk Manager'], [3000, '🧭', 'Strategist'],
      [4500, '⚡', 'Trader'], [6500, '🌊', 'Veteran'], [9000, '🏆', 'Elite'], [12000, '🧙', 'Market Wizard']
    ],
    TIERS: [
      { id: 'foundations', name: 'Market Foundations', icon: '🌱', levels: [1, 2, 3, 4, 5] },
      { id: 'technical', name: 'Technical Analysis', icon: '📊', levels: [6, 7, 8, 9] },
      { id: 'riskpsych', name: 'Risk & Psychology', icon: '🛡️', levels: [10, 11] },
      { id: 'execution', name: 'Trading Execution', icon: '⚡', levels: [12, 13, 14, 15] },
      { id: 'professional', name: 'Professional Trader', icon: '🏆', levels: [16, 17, 18, 19, 20] }
    ]
  };
})();
