/* ============================================================
   chartgen.js — TA_ChartGen: procedural OHLC generator + analysis
   utilities for the Chart Trainer. Pure functions, no state, no DOM.

   generate(opts?) -> {
     candles: [[o,h,l,c,v], ...],
     regime: 'uptrend'|'downtrend'|'range'|'volatile',
     event: null|'gap-up'|'gap-down'|'fakeout',
     atr, swings: {highs:[{i,price}], lows:[{i,price}]},
     supportZone: {y1,y2} | null, resistanceZone: {y1,y2} | null,
     nextBias: 'up'|'down'|'side'   // how the hidden continuation behaves
   }
   Seedable RNG so daily challenges are reproducible.
   ============================================================ */
(function () {
  /* mulberry32 — tiny seedable PRNG */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function seedFromString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function generate(opts) {
    opts = opts || {};
    const r = rng(opts.seed !== undefined ? opts.seed : Math.floor(Math.random() * 1e9));
    const regimes = opts.regime ? [opts.regime] : ['uptrend', 'downtrend', 'range', 'volatile'];
    const regime = regimes[Math.floor(r() * regimes.length)];
    const n = opts.bars || 44;
    const start = 40 + r() * 120;
    const baseVol = start * (regime === 'volatile' ? 0.028 : 0.012) * (0.7 + r() * 0.6);

    // drift per bar by regime
    const drift = regime === 'uptrend' ? baseVol * 0.45
      : regime === 'downtrend' ? -baseVol * 0.45 : 0;

    // range regime oscillates between two rails
    const railLow = start - baseVol * 6, railHigh = start + baseVol * 6;

    // optional event
    let event = null;
    if (!opts.noEvent && r() < 0.35) event = ['gap-up', 'gap-down', 'fakeout'][Math.floor(r() * 3)];
    const eventBar = Math.floor(n * (0.4 + r() * 0.3));

    const candles = [];
    let price = start;
    let pullbackTimer = 0;
    for (let i = 0; i < n; i++) {
      let d = drift;
      // rhythm: trends pull back every ~6-9 bars
      if (regime === 'uptrend' || regime === 'downtrend') {
        if (pullbackTimer <= 0 && r() < 0.16) pullbackTimer = 2 + Math.floor(r() * 3);
        if (pullbackTimer > 0) { d = -drift * 0.8; pullbackTimer--; }
      }
      if (regime === 'range') {
        if (price > railHigh) d = -baseVol * 0.5;
        else if (price < railLow) d = baseVol * 0.5;
        else d = (r() - 0.5) * baseVol * 0.8;
      }
      if (regime === 'volatile') d = (r() - 0.5) * baseVol * 1.6;

      let o = price;
      // events
      if (event === 'gap-up' && i === eventBar) o = price * (1 + 0.03 + r() * 0.04);
      if (event === 'gap-down' && i === eventBar) o = price * (1 - 0.03 - r() * 0.04);

      const body = d + (r() - 0.5) * baseVol;
      let c = o + body;
      // fakeout: pierce the rail/extreme then close back
      if (event === 'fakeout' && i === eventBar) {
        const ext = regime === 'range' ? railLow : Math.min(...candles.map(x => x[2]).concat([o]));
        c = o + Math.abs(body); // strong reclaim close
        const pierceLow = ext - baseVol * (0.6 + r());
        candles.push([+o.toFixed(2), +(Math.max(o, c) + r() * baseVol * 0.3).toFixed(2), +pierceLow.toFixed(2), +c.toFixed(2), Math.round(800 + r() * 2500)]);
        price = c; continue;
      }
      const h = Math.max(o, c) + r() * baseVol * 0.5;
      const l = Math.min(o, c) - r() * baseVol * 0.5;
      const vol = Math.round(600 + r() * 900 + (Math.abs(body) / baseVol) * 900);
      candles.push([+o.toFixed(2), +h.toFixed(2), +l.toFixed(2), +c.toFixed(2), vol]);
      price = c;
    }

    const atr = candles.reduce((a, b) => a + (b[1] - b[2]), 0) / n;
    const swings = findSwings(candles);
    const supportZone = zoneFrom(swings.lows, atr);
    const resistanceZone = zoneFrom(swings.highs, atr, true);

    // hidden continuation bias: trends usually continue, ranges rotate, fakeouts reverse
    let nextBias = regime === 'uptrend' ? 'up' : regime === 'downtrend' ? 'down' : 'side';
    if (event === 'fakeout') nextBias = 'up';                 // spring resolves up
    if (regime === 'range' && r() < 0.3) nextBias = r() < 0.5 ? 'up' : 'down'; // occasional range break
    if ((regime === 'uptrend' || regime === 'downtrend') && r() < 0.18) nextBias = 'side'; // trends stall sometimes

    return { candles, regime, event, atr: +atr.toFixed(2), swings, supportZone, resistanceZone, nextBias };
  }

  /* swing detection: local extremes with lookback k */
  function findSwings(candles, k) {
    k = k || 2;
    const highs = [], lows = [];
    for (let i = k; i < candles.length - k; i++) {
      const hi = candles[i][1], lo = candles[i][2];
      let isH = true, isL = true;
      for (let j = i - k; j <= i + k; j++) {
        if (j === i) continue;
        if (candles[j][1] >= hi) isH = false;
        if (candles[j][2] <= lo) isL = false;
      }
      if (isH) highs.push({ i, price: hi });
      if (isL) lows.push({ i, price: lo });
    }
    return { highs, lows };
  }

  /* cluster the 2 nearest swing extremes into a zone */
  function zoneFrom(swings, atr, isHigh) {
    if (!swings.length) return null;
    const sorted = [...swings].sort((a, b) => a.price - b.price);
    // find the tightest pair (most-tested area); fall back to the single extreme
    let best = null;
    for (let i = 0; i < sorted.length - 1; i++) {
      const gap = sorted[i + 1].price - sorted[i].price;
      if (gap < atr * 0.9 && (!best || gap < best.gap)) best = { a: sorted[i].price, b: sorted[i + 1].price, gap };
    }
    if (best) return { y1: +best.a.toFixed(2), y2: +best.b.toFixed(2) };
    const p = isHigh ? sorted[sorted.length - 1].price : sorted[0].price;
    return { y1: +(p - atr * 0.3).toFixed(2), y2: +(p + atr * 0.3).toFixed(2) };
  }

  /* continue an existing series for 'predict' reveals */
  function continueSeries(gen, bars, seed) {
    const r = rng(seed !== undefined ? seed : Math.floor(Math.random() * 1e9));
    const out = [];
    let price = gen.candles[gen.candles.length - 1][3];
    const step = gen.atr * 0.6;
    const drift = gen.nextBias === 'up' ? step * 0.55 : gen.nextBias === 'down' ? -step * 0.55 : 0;
    for (let i = 0; i < bars; i++) {
      const o = price;
      const c = o + drift + (r() - 0.5) * step * 1.4;
      out.push([+o.toFixed(2), +(Math.max(o, c) + r() * step * 0.4).toFixed(2), +(Math.min(o, c) - r() * step * 0.4).toFixed(2), +c.toFixed(2), Math.round(700 + r() * 1200)]);
      price = c;
    }
    return out;
  }

  window.TA_ChartGen = { generate, findSwings, continueSeries, rng, seedFromString };
})();
