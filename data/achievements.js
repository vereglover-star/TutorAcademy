/* ============================================================
   achievements.js — achievement definitions (pure data + checks).
   Each: { id, icon, name, desc, xp, check(S, ev) -> bool }
     S  = full app state (see engine.js DEFAULT_STATE)
     ev = the bus event that just fired: {type, ...payload}
   Counters maintained by gamification.js live in S.game.counters:
     reviewsCorrect, retired, cardsGraded, simCleanStreak,
     perfectFirstTry, simPlayed
   To add an achievement: append an object here. Nothing else needed.
   ============================================================ */
window.TA_ACHIEVEMENTS = [
  // --- Course progress ---
  { id: 'first-steps', icon: '👣', name: 'First Steps', desc: 'Pass your first lesson', xp: 25,
    check: (S) => Object.values(S.lessons).some(l => l.passed) },
  { id: 'level-1', icon: '🌱', name: 'Off the Ground', desc: 'Complete Level 1', xp: 50,
    check: (S, ev) => ev.type === 'level:completed' && ev.levelId === 1 },
  { id: 'level-5', icon: '🕯️', name: 'Candle Reader', desc: 'Complete Level 5 — Candlestick Patterns', xp: 75,
    check: (S, ev) => ev.type === 'level:completed' && ev.levelId === 5 },
  { id: 'level-10', icon: '🛡️', name: 'Risk Manager', desc: 'Complete Level 10 — the most important level', xp: 100,
    check: (S, ev) => ev.type === 'level:completed' && ev.levelId === 10 },
  { id: 'level-15', icon: '🧩', name: 'Options Architect', desc: 'Complete Level 15 — Advanced Options', xp: 100,
    check: (S, ev) => ev.type === 'level:completed' && ev.levelId === 15 },
  { id: 'graduate', icon: '🎓', name: 'Graduate', desc: 'Complete all 20 levels', xp: 500,
    check: (S, ev) => ev.type === 'level:completed' && window.COURSE.levels.every(lv => lv.lessons.every(L => S.lessons[L.id] && S.lessons[L.id].passed)) },
  { id: 'halfway', icon: '⛰️', name: 'Halfway Up', desc: 'Pass 23 of 46 lessons', xp: 75,
    check: (S) => Object.values(S.lessons).filter(l => l.passed).length >= 23 },

  // --- Quiz quality ---
  { id: 'perfect-quiz', icon: '💯', name: 'Perfect Score', desc: 'Score 100% on any quiz', xp: 25,
    check: (S, ev) => ev.type === 'lesson:passed' && ev.pct === 100 },
  { id: 'flawless-five', icon: '✨', name: 'Flawless Five', desc: '5 first-try perfect quizzes', xp: 75,
    check: (S) => (S.game.counters.perfectFirstTry || 0) >= 5 },
  { id: 'comeback', icon: '🔄', name: 'The Comeback', desc: 'Pass a quiz after failing it twice — persistence pays', xp: 40,
    check: (S, ev) => ev.type === 'lesson:passed' && ev.firstTime && (S.lessons[ev.lessonId].attempts || 0) >= 3 },

  // --- Review & retention ---
  { id: 'reviewer-10', icon: '🔁', name: 'Spaced Out', desc: 'Answer 10 review questions correctly', xp: 40,
    check: (S) => (S.game.counters.reviewsCorrect || 0) >= 10 },
  { id: 'retired-5', icon: '🧠', name: 'Long-Term Memory', desc: 'Fully master (retire) 5 review questions', xp: 60,
    check: (S) => (S.game.counters.retired || 0) >= 5 },
  { id: 'card-shark', icon: '🃏', name: 'Card Shark', desc: 'Grade 50 flashcards', xp: 40,
    check: (S) => (S.game.counters.cardsGraded || 0) >= 50 },
  { id: 'memory-machine', icon: '🗃️', name: 'Memory Machine', desc: 'Grade 200 flashcards', xp: 100,
    check: (S) => (S.game.counters.cardsGraded || 0) >= 200 },

  // --- Streaks ---
  { id: 'streak-3', icon: '🔥', name: 'Warming Up', desc: '3-day study streak', xp: 30,
    check: (S) => S.game.streak.n >= 3 },
  { id: 'streak-7', icon: '🔥', name: 'On Fire', desc: '7-day study streak', xp: 75,
    check: (S) => S.game.streak.n >= 7 },
  { id: 'streak-14', icon: '🌋', name: 'Unstoppable', desc: '14-day study streak', xp: 150,
    check: (S) => S.game.streak.n >= 14 },
  { id: 'streak-30', icon: '☄️', name: 'Habit Formed', desc: '30-day study streak — this is what consistency looks like', xp: 300,
    check: (S) => S.game.streak.n >= 30 },

  // --- Simulator (process-focused, on purpose) ---
  { id: 'first-sim', icon: '🎮', name: 'Paper Cuts', desc: 'Complete your first simulator scenario', xp: 25,
    check: (S) => (S.game.counters.simPlayed || 0) >= 1 },
  { id: 'clean-process', icon: '🏅', name: 'Clean Process', desc: 'Finish a scenario with zero poor decisions', xp: 50,
    check: (S, ev) => ev.type === 'sim:completed' && ev.bad === 0 },
  { id: 'iron-discipline', icon: '⚔️', name: 'Iron Discipline', desc: '3 scenarios in a row with zero poor decisions', xp: 120,
    check: (S) => (S.game.counters.simCleanStreak || 0) >= 3 },
  { id: 'good-loss', icon: '🎖️', name: 'The Good Loss', desc: 'Lose money in a scenario with a perfect process — the most important lesson in trading', xp: 75,
    check: (S, ev) => ev.type === 'sim:completed' && ev.pl < 0 && ev.bad === 0 },
  { id: 'sim-veteran', icon: '🎯', name: 'Scenario Veteran', desc: 'Complete 10 simulator scenarios', xp: 100,
    check: (S) => (S.game.counters.simPlayed || 0) >= 10 },
  { id: 'no-fomo', icon: '🧊', name: 'Ice in the Veins', desc: 'Complete "The Runaway Rocket" without a single FOMO flag', xp: 60,
    check: (S, ev) => ev.type === 'sim:completed' && ev.id === 'fomo-runner' && !(ev.flags && ev.flags.fomo) },

  // --- Mastery ---
  { id: 'gold-level', icon: '🥇', name: 'Gold Standard', desc: 'Earn Gold mastery on any level (95%+ average, all reviews cleared)', xp: 100,
    check: (S) => window.TA_Game && TA_Game.anyGoldMastery(S) },

  // --- Chart Trainer ---
  { id: 'trainer-first', icon: '📐', name: 'Chart Cadet', desc: 'Complete your first Chart Trainer drill', xp: 20,
    check: (S) => (S.game.counters.trainerDone || 0) >= 1 },
  { id: 'trainer-sharp', icon: '🎯', name: 'Sharp Eye', desc: 'Score 90%+ on 5 trainer drills', xp: 80,
    check: (S) => (S.game.counters.trainerSharp || 0) >= 5 },
  { id: 'trainer-50', icon: '🔬', name: 'Pattern Machine', desc: 'Complete 50 trainer drills', xp: 120,
    check: (S) => (S.game.counters.trainerDone || 0) >= 50 },

  // --- Journal & review ---
  { id: 'journal-first', icon: '📓', name: 'Dear Journal', desc: 'Log your first trade — the habit that separates traders from gamblers', xp: 25,
    check: (S) => (S.game.counters.journalCount || 0) >= 1 },
  { id: 'journal-10', icon: '📚', name: 'Ten on Record', desc: 'Log 10 journal entries', xp: 75,
    check: (S) => (S.game.counters.journalCount || 0) >= 10 },
  { id: 'coach-client', icon: '🔍', name: 'Second Opinion', desc: 'Run a trade through the Trade Review Assistant BEFORE taking it', xp: 20,
    check: (S) => (S.game.counters.tradeReviews || 0) >= 1 },

  // --- Daily challenges ---
  { id: 'daily-3', icon: '⚡', name: 'Three-peat', desc: 'Complete 3 daily challenges', xp: 60,
    check: (S) => (S.game.counters.dailyDone || 0) >= 3 },
  { id: 'daily-10', icon: '🌟', name: 'Regular', desc: 'Complete 10 daily challenges', xp: 120,
    check: (S) => (S.game.counters.dailyDone || 0) >= 10 },

  // --- Weekly challenges ---
  { id: 'weekly-1', icon: '🗓️', name: 'Week One Done', desc: 'Complete your first weekly challenge', xp: 50,
    check: (S) => (S.game.counters.weeklyDone || 0) >= 1 },
  { id: 'weekly-4', icon: '📅', name: 'A Month of Weeks', desc: 'Complete 4 weekly challenges', xp: 150,
    check: (S) => (S.game.counters.weeklyDone || 0) >= 4 },

  // --- Market replay ---
  { id: 'replay-first', icon: '⏯️', name: 'Time Traveler', desc: 'Complete your first Market Replay session', xp: 25,
    check: (S) => (S.game.counters.replayDone || 0) >= 1 },
  { id: 'replay-profit', icon: '💹', name: 'Replay Winner', desc: 'Finish a Market Replay session up 2R or more', xp: 60,
    check: (S, ev) => ev.type === 'trainer:completed' && ev.mode === 'replay' && (ev.r || 0) >= 2 }
];
