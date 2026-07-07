/* ============================================================
   sfx.js — TA_Sfx: subtle synthesized sound effects (WebAudio).
   No audio files: every sound is generated, so it works offline
   and adds zero bytes of assets. Toggle lives in Progress ▸
   Settings and persists as S.sound ('on' | 'off', default on).
   Subscribes to bus events; engine also calls play() directly for
   quiz answers and clicks. Every call is safe when disabled or
   when WebAudio is unavailable.
   ============================================================ */
(function () {
  let ctx = null;         // app ctx
  let ac = null;          // AudioContext, lazily created on first user gesture
  const VOL = 0.14;       // master volume — deliberately quiet

  const on = () => ctx && ctx.S.sound !== 'off';

  function audio() {
    if (!ac) {
      try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  /* one enveloped tone */
  function tone(freq, dur, type, delay, vol) {
    const a = audio(); if (!a) return;
    const t0 = a.currentTime + (delay || 0);
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol || VOL, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }

  /* named sounds — short, soft, non-annoying */
  const SOUNDS = {
    click: () => tone(600, 0.05, 'sine', 0, VOL * 0.5),
    correct: () => { tone(660, 0.09, 'triangle'); tone(880, 0.14, 'triangle', 0.08); },
    wrong: () => tone(196, 0.16, 'triangle', 0, VOL * 0.8),
    xp: () => tone(987, 0.07, 'sine', 0, VOL * 0.6),
    pass: () => { tone(523, 0.1, 'triangle'); tone(659, 0.1, 'triangle', 0.09); tone(784, 0.18, 'triangle', 0.18); },
    levelup: () => { tone(523, 0.11, 'triangle'); tone(659, 0.11, 'triangle', 0.1); tone(784, 0.11, 'triangle', 0.2); tone(1047, 0.22, 'triangle', 0.3); },
    achievement: () => { tone(880, 0.08, 'sine'); tone(1109, 0.08, 'sine', 0.07); tone(1319, 0.16, 'sine', 0.14); },
    rankup: () => { tone(392, 0.12, 'triangle'); tone(523, 0.12, 'triangle', 0.11); tone(659, 0.12, 'triangle', 0.22); tone(784, 0.12, 'triangle', 0.33); tone(1047, 0.25, 'triangle', 0.44); },
    streak: () => { tone(740, 0.07, 'sine'); tone(988, 0.12, 'sine', 0.06); }
  };

  function play(name) {
    if (!on()) return;
    const fn = SOUNDS[name];
    if (fn) { try { fn(); } catch (e) { /* audio can never break the app */ } }
  }

  /* bus wiring — celebration sounds ride existing events */
  function wire() {
    TA_Bus.on('quiz:answered', ev => play(ev.correct ? 'correct' : 'wrong'));
    TA_Bus.on('review:answered', ev => play(ev.correct ? 'correct' : 'wrong'));
    TA_Bus.on('lesson:passed', ev => { if (ev.firstTime) play('pass'); });
    TA_Bus.on('level:completed', () => play('levelup'));
    TA_Bus.on('achievement', () => play('achievement'));
    TA_Bus.on('rank:up', () => play('rankup'));
    TA_Bus.on('xp:gained', ev => { if (ev.reason && !/achievement|level|daily|weekly|lesson|retake/.test(ev.reason)) play('xp'); });
    // soft click on primary navigation
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.navtab, .levelitem')) play('click'); }, true);
  }

  function settingsHTML() {
    return `<label style="font-size:14px;display:inline-flex;align-items:center;gap:6px">
      <input type="checkbox" id="sfxToggle" ${on() ? 'checked' : ''}> 🔔 Sound effects <span style="color:var(--muted);font-size:12px">(subtle chimes for XP, quizzes, achievements)</span>
    </label>`;
  }
  function wireSettings() {
    const t = document.getElementById('sfxToggle');
    if (t) t.onchange = () => { ctx.S.sound = t.checked ? 'on' : 'off'; ctx.save(); if (t.checked) play('correct'); };
  }

  window.TA_Sfx = {
    init(c) { ctx = c; if (c.S.sound === undefined) c.S.sound = 'on'; wire(); },
    play, settingsHTML, wireSettings
  };
})();
