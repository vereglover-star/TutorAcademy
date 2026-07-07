/* ============================================================
   charts.js — tiny SVG candlestick / line chart renderer.
   Used by lessons, quizzes and the simulator.
   API:
     TA_Charts.candles(ohlcArray, opts) -> svg string
       ohlc item: [open, high, low, close] or {o,h,l,c,v}
       opts: { width, height, lines:[{y,label,color,dash}],
               trend:[{x1Index,y1,x2Index,y2,color,label}],
               zones:[{y1,y2,color,label}], volume:true,
               annotations:[{index, text, above}] , caption }
   ============================================================ */
(function () {
  const GREEN = '#3fb950', RED = '#f85149', MUTED = '#8b949e';

  function norm(c) {
    if (Array.isArray(c)) return { o: c[0], h: c[1], l: c[2], c: c[3], v: c[4] || 0 };
    return { v: 0, ...c };
  }

  function candles(data, opts) {
    opts = opts || {};
    const W = opts.width || 640;
    const hasVol = !!opts.volume;
    const H = opts.height || (hasVol ? 340 : 280);
    const volH = hasVol ? 60 : 0;
    const priceH = H - volH - 20;
    const padL = 46, padR = 14, padT = 14;
    const bars = data.map(norm);

    let lo = Math.min(...bars.map(b => b.l));
    let hi = Math.max(...bars.map(b => b.h));
    (opts.lines || []).forEach(L => { lo = Math.min(lo, L.y); hi = Math.max(hi, L.y); });
    (opts.zones || []).forEach(Z => { lo = Math.min(lo, Z.y1, Z.y2); hi = Math.max(hi, Z.y1, Z.y2); });
    const range = (hi - lo) || 1;
    lo -= range * 0.06; hi += range * 0.06;

    const plotW = W - padL - padR;
    const step = plotW / bars.length;
    const bw = Math.max(3, Math.min(18, step * 0.6));
    const y = p => padT + (hi - p) / (hi - lo) * priceH;
    const x = i => padL + i * step + step / 2;
    const maxV = Math.max(1, ...bars.map(b => b.v));

    // opts.meta embeds scale data so callers can map click coords -> price (see priceFromClick)
    const metaAttrs = opts.meta ? ` data-lo="${lo}" data-hi="${hi}" data-padt="${padT}" data-priceh="${priceH}" data-vh="${H}" class="ta-interactive"` : '';
    let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${W}px;height:auto;font-family:Consolas,monospace"${metaAttrs}>`;

    // gridlines + price labels
    for (let g = 0; g <= 4; g++) {
      const p = lo + (hi - lo) * g / 4;
      const yy = y(p);
      s += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="#21262d" stroke-width="1"/>`;
      s += `<text x="${padL - 6}" y="${yy + 4}" fill="${MUTED}" font-size="10" text-anchor="end">${p >= 100 ? p.toFixed(0) : p.toFixed(2)}</text>`;
    }

    // zones (supply/demand etc.)
    (opts.zones || []).forEach(Z => {
      const yTop = y(Math.max(Z.y1, Z.y2)), yBot = y(Math.min(Z.y1, Z.y2));
      s += `<rect x="${padL}" y="${yTop}" width="${plotW}" height="${yBot - yTop}" fill="${Z.color || '#d29922'}" opacity="0.13"/>`;
      if (Z.label) s += `<text x="${padL + 6}" y="${yTop + 13}" fill="${Z.color || '#d29922'}" font-size="11">${Z.label}</text>`;
    });

    // candles
    bars.forEach((b, i) => {
      const col = b.c >= b.o ? GREEN : RED;
      const cx = x(i);
      s += `<line x1="${cx}" y1="${y(b.h)}" x2="${cx}" y2="${y(b.l)}" stroke="${col}" stroke-width="1.2"/>`;
      const top = y(Math.max(b.o, b.c)), bot = y(Math.min(b.o, b.c));
      s += `<rect x="${cx - bw / 2}" y="${top}" width="${bw}" height="${Math.max(1.5, bot - top)}" fill="${col}" rx="1"/>`;
    });

    // horizontal lines (S/R, stops, targets)
    (opts.lines || []).forEach(L => {
      const yy = y(L.y);
      s += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="${L.color || '#58a6ff'}" stroke-width="1.4" ${L.dash === false ? '' : 'stroke-dasharray="6 4"'}/>`;
      if (L.label) s += `<text x="${W - padR - 4}" y="${yy - 5}" fill="${L.color || '#58a6ff'}" font-size="11" text-anchor="end">${L.label}</text>`;
    });

    // trendlines
    (opts.trend || []).forEach(T => {
      s += `<line x1="${x(T.x1Index)}" y1="${y(T.y1)}" x2="${x(T.x2Index)}" y2="${y(T.y2)}" stroke="${T.color || '#bc8cff'}" stroke-width="1.6"/>`;
      if (T.label) s += `<text x="${x(T.x2Index) - 4}" y="${y(T.y2) - 7}" fill="${T.color || '#bc8cff'}" font-size="11" text-anchor="end">${T.label}</text>`;
    });

    // annotations (arrows + text on specific candles)
    (opts.annotations || []).forEach(A => {
      const b = bars[A.index]; if (!b) return;
      const cx = x(A.index);
      const above = A.above !== false;
      const ty = above ? y(b.h) - 14 : y(b.l) + 20;
      const ay1 = above ? ty + 3 : ty - 12, ay2 = above ? y(b.h) - 3 : y(b.l) + 3;
      s += `<line x1="${cx}" y1="${ay1}" x2="${cx}" y2="${ay2}" stroke="#e6edf3" stroke-width="1"/>`;
      s += `<text x="${cx}" y="${above ? ty : ty}" fill="#e6edf3" font-size="11" text-anchor="middle">${A.text}</text>`;
    });

    // volume
    if (hasVol) {
      const vTop = padT + priceH + 10;
      bars.forEach((b, i) => {
        const col = b.c >= b.o ? GREEN : RED;
        const vh = (b.v / maxV) * volH;
        s += `<rect x="${x(i) - bw / 2}" y="${vTop + volH - vh}" width="${bw}" height="${vh}" fill="${col}" opacity="0.55"/>`;
      });
      s += `<text x="${padL - 6}" y="${vTop + volH}" fill="${MUTED}" font-size="10" text-anchor="end">Vol</text>`;
    }

    s += '</svg>';
    return s;
  }

  /* Simple line/payoff diagram: series = [{points:[[x,y]...], color, label}] */
  function lines(series, opts) {
    opts = opts || {};
    const W = opts.width || 560, H = opts.height || 260;
    const padL = 50, padR = 16, padT = 16, padB = 30;
    let xs = [], ys = [];
    series.forEach(S => S.points.forEach(p => { xs.push(p[0]); ys.push(p[1]); }));
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (y0 === y1) { y0 -= 1; y1 += 1; }
    const yPad = (y1 - y0) * 0.1; y0 -= yPad; y1 += yPad;
    const X = v => padL + (v - x0) / (x1 - x0) * (W - padL - padR);
    const Y = v => padT + (y1 - v) / (y1 - y0) * (H - padT - padB);

    let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${W}px;height:auto;font-family:Consolas,monospace">`;
    for (let g = 0; g <= 4; g++) {
      const v = y0 + (y1 - y0) * g / 4, yy = Y(v);
      s += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="#21262d"/>`;
      s += `<text x="${padL - 6}" y="${yy + 4}" fill="${MUTED}" font-size="10" text-anchor="end">${v.toFixed(0)}</text>`;
    }
    if (y0 < 0 && y1 > 0) s += `<line x1="${padL}" y1="${Y(0)}" x2="${W - padR}" y2="${Y(0)}" stroke="#8b949e" stroke-width="1.3"/>`;
    for (let g = 0; g <= 4; g++) {
      const v = x0 + (x1 - x0) * g / 4;
      s += `<text x="${X(v)}" y="${H - 8}" fill="${MUTED}" font-size="10" text-anchor="middle">${v.toFixed(0)}</text>`;
    }
    series.forEach(S => {
      const d = S.points.map((p, i) => `${i ? 'L' : 'M'}${X(p[0])},${Y(p[1])}`).join(' ');
      s += `<path d="${d}" fill="none" stroke="${S.color || '#58a6ff'}" stroke-width="2.2"/>`;
    });
    // legend
    let lx = padL + 8;
    series.forEach(S => {
      if (!S.label) return;
      s += `<rect x="${lx}" y="${padT}" width="12" height="4" fill="${S.color || '#58a6ff'}"/>`;
      s += `<text x="${lx + 16}" y="${padT + 6}" fill="#e6edf3" font-size="11">${S.label}</text>`;
      lx += 16 + S.label.length * 6.5 + 18;
    });
    if (opts.xlabel) s += `<text x="${(W + padL) / 2}" y="${H - 8}" fill="${MUTED}" font-size="11" text-anchor="middle" dy="-14"></text>`;
    s += '</svg>';
    return s;
  }

  /* Map a click event on a candles(...{meta:true}) svg to a price.
     Accounts for the responsive scaling between viewBox and rendered size. */
  function priceFromClick(svgEl, clientY) {
    const lo = +svgEl.dataset.lo, hi = +svgEl.dataset.hi;
    const padT = +svgEl.dataset.padt, priceH = +svgEl.dataset.priceh, vh = +svgEl.dataset.vh;
    const rect = svgEl.getBoundingClientRect();
    const yView = (clientY - rect.top) / rect.height * vh; // rendered px -> viewBox units
    const price = hi - (yView - padT) / priceH * (hi - lo);
    return Math.min(hi, Math.max(lo, price));
  }

  window.TA_Charts = { candles, lines, priceFromClick };
})();
