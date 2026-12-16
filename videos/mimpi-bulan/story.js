// Mimpi Bulan Raksasa, in the annotated collage look: engraved paper cut-outs on an old star chart, and every moving piece
// wears a red detector box whose chip prints the live value that moves it. Palette, engraving, chart and box are taken from
// the collage-annotated pack; the moon, people, dream, field and clock are new and original.
(() => {
  const { seg, lerp, clamp, rng, text, disc } = RS, S = 'Georgia, "Times New Roman", serif', M = 'Consolas, monospace';
  const C = { bg: '#efdcb4', ink: '#33261c', red: '#b8432c', ochre: '#c98f35', teal: '#3f6f6c', cream: '#f1e4c6', box: '#ef2b2d' };
  const SH = (g, a = 0.45) => { g.shadowColor = `rgba(40,24,10,${a})`; g.shadowOffsetX = 5; g.shadowOffsetY = 7; g.shadowBlur = 6; };
  const f2 = (v) => v.toFixed(2), dots = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  /** engraving: parallel ink lines, closer and thicker towards the shadow side, clipped to the shape */
  const engrave = (g, path, x0, x1, y0, y1, step = 9) => { g.save(); g.clip(path); g.strokeStyle = C.ink; for (let x = x1; x > x0; ) { const q = (x - x0) / (x1 - x0); g.globalAlpha = 0.18 + q * 0.5; g.lineWidth = 0.7 + q * 2; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); x -= step * (0.45 + (1 - q) * 1.3); } g.restore(); };
  /** a cut-out: shadowed fill, engraving, ink outline */
  const cut = (g, path, fill, [x0, x1, y0, y1], step) => { g.save(); SH(g); g.fillStyle = fill; g.fill(path); g.restore(); engrave(g, path, x0, x1, y0, y1, step); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(path); };

  const chart = (seed) => RS.cache('chart' + seed, (g, w, h) => {
    g.fillStyle = C.bg; g.fillRect(0, 0, w, h); const r = rng(seed); g.strokeStyle = 'rgba(70,46,22,.3)'; g.lineWidth = 2; const cx = 360, cy = 1500;
    for (let i = 1; i < 16; i++) { g.beginPath(); g.arc(cx, cy, i * 92, 0, 7); g.stroke(); }
    for (let i = 0; i < 36; i++) { const a = (i / 36) * RS.TAU; g.globalAlpha = 0.6; g.beginPath(); g.moveTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92); g.lineTo(cx + Math.cos(a) * 1600, cy + Math.sin(a) * 1600); g.stroke(); } g.globalAlpha = 1;
    for (let i = 0; i < 60; i++) { const x = r() * w, y = 180 + r() * 1000, s = 4 + r() * 8; g.fillStyle = 'rgba(70,46,22,.55)'; g.fill(RS.poly([0, 1, 2, 3, 4, 5, 6, 7].map((j) => [x + Math.cos(j * 0.785) * (j % 2 ? s * 0.35 : s), y + Math.sin(j * 0.785) * (j % 2 ? s * 0.35 : s)]))); }
    RS.grain(g, 0.18, 0, { blend: 'multiply', scale: 2 }); RS.vignette(g, 0.3, '90,50,14');
  });
  /** two engraved hills, a separate layer so the moon can rise behind them */
  const hills = (seed, top = 760) => RS.cache('hills' + seed + top, (g) => {
    for (const [y, c, a] of [[top, '#b99a64', 34], [top + 80, '#8f7c4c', 24]]) {
      const p = [[-20, 1300], [-20, y]]; for (let i = 0; i <= 12; i++) p.push([i * 62, y + RS.noise(i * 0.9, y + seed) * a]); p.push([740, 1300]); const path = RS.wobble(p, 4, 3 + seed, true, 2);
      g.save(); g.shadowColor = 'rgba(40,24,10,.45)'; g.shadowBlur = 10; g.shadowOffsetY = -5; g.fillStyle = c; g.fill(path); g.restore();
      g.save(); g.clip(path); g.strokeStyle = 'rgba(51,38,28,.4)'; g.lineWidth = 2; for (let v = y - 60; v < 1300; v += 11) { g.beginPath(); for (let x = 0; x <= 720; x += 24) g.lineTo(x, v + RS.noise(x * 0.01, v) * 16); g.stroke(); } g.restore();
    }
  });

  /** detector box: red frame, four handles, black chip with the live value. Locks in over 0.22 s from `at` */
  const box = (g, k, at, x, y, w, h, label, side = 'top') => {
    const q = seg(k.u, at, at + 0.22, 'out3'); if (q <= 0) return; w *= lerp(1.25, 1, q); h *= lerp(1.25, 1, q);
    g.save(); g.globalAlpha = q; g.strokeStyle = C.box; g.lineWidth = 3.5; g.strokeRect(x - w / 2, y - h / 2, w, h);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.fillStyle = '#fff'; g.fillRect(x + (a * w) / 2 - 6, y + (b * h) / 2 - 6, 12, 12); g.lineWidth = 3; g.strokeRect(x + (a * w) / 2 - 6, y + (b * h) / 2 - 6, 12, 12); }
    g.font = `700 22px ${M}`; const tw = g.measureText(label).width + 20, lx = clamp(x - w / 2 - 2, 40, 680 - tw), ly = side === 'top' ? y - h / 2 - 42 : y + h / 2 + 10;
    g.fillStyle = '#14110e'; g.fillRect(lx, ly, tw, 34); text(g, label, lx + 10, ly + 24, { font: M, weight: 700, size: 22, color: '#fff' }); g.restore();
  };

  /** the moon: engraved disc with craters and a sleepy face. phase 0 = new, 1 = full. glow 0..1 */
  const moon = (g, x, y, r, phase = 1, glow = 0) => {
    if (glow > 0) { const gr = g.createRadialGradient(x, y, r * 0.8, x, y, r * 2.6); gr.addColorStop(0, `rgba(240,200,120,${0.55 * glow})`); gr.addColorStop(1, 'rgba(240,200,120,0)'); g.fillStyle = gr; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
    const body = new Path2D(); body.arc(x, y, r, 0, 7); cut(g, body, C.cream, [x - r * 0.2, x + r, y - r, y + r], r * 0.1);
    g.save(); g.clip(body); g.strokeStyle = C.ink; g.lineWidth = 2;
    for (const [a, b, c] of [[-0.45, -0.35, 0.16], [0.42, 0.32, 0.12], [-0.1, 0.58, 0.09], [0.55, -0.45, 0.07]]) { g.beginPath(); g.arc(x + a * r, y + b * r, c * r, 0, 7); g.fillStyle = 'rgba(201,143,53,.35)'; g.fill(); g.stroke(); }
    g.lineWidth = 3.2; for (const d of [-1, 1]) { g.beginPath(); g.arc(x + d * r * 0.3, y - r * 0.08, r * 0.13, 0.15, Math.PI - 0.15); g.stroke(); }   // closed, smiling eyes
    g.beginPath(); g.arc(x, y + r * 0.18, r * 0.16, 0.3, Math.PI - 0.3); g.stroke();
    if (phase < 1) { g.fillStyle = 'rgba(38,28,20,.82)'; g.beginPath(); g.arc(x - r * 0.15 + phase * r * 2.3, y, r * 1.02, 0, 7); g.fill(); }
    g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2.6; g.stroke(body);
  };

  /** a paper person, feet at (x, y). mood -1 sad .. 1 happy, sleep 0..1, lie 0..1 (lying down), arms 0..1 (raised), hoe */
  const COLS = [C.teal, C.red, C.ochre, '#5b4a7a', C.teal, C.red, C.ochre];
  const person = (g, x, y, s, { col = C.teal, mood = 0, sleep = 0, lie = 0, arms = 0, hoe = false, slump = 0 } = {}) => {
    g.save(); g.translate(x, y); g.rotate(-lie * 1.45);
    const torso = RS.poly([[-0.5 * s, 0], [0.5 * s, 0], [0.33 * s, -1.3 * s], [-0.33 * s, -1.3 * s]]);
    if (arms > 0 || hoe) { g.strokeStyle = C.ink; g.lineWidth = s * 0.16; g.lineCap = 'round'; for (const d of [-1, 1]) { const a = lerp(0.35, 2.5, arms) * d; g.beginPath(); g.moveTo(d * 0.3 * s, -1.15 * s); g.lineTo(d * 0.3 * s + Math.sin(a) * 0.75 * s, -1.15 * s - Math.cos(a) * 0.75 * s * (arms > 0.5 ? 1 : -1)); g.stroke(); } }
    if (hoe) { g.strokeStyle = '#6b4a2c'; g.lineWidth = s * 0.1; const hx = 0.3 * s + Math.sin(lerp(0.35, 2.5, arms)) * 0.75 * s, hy = -1.15 * s - Math.cos(lerp(0.35, 2.5, arms)) * 0.75 * s * (arms > 0.5 ? 1 : -1); g.beginPath(); g.moveTo(hx, hy + 0.5 * s); g.lineTo(hx, hy - 0.9 * s); g.stroke(); g.fillStyle = '#7a6a55'; g.fillRect(hx - 0.04 * s, hy - 0.95 * s, 0.38 * s, 0.16 * s); }
    cut(g, torso, col, [-0.1 * s, 0.5 * s, -1.4 * s, 0], s * 0.13);
    const hy = -1.72 * s + slump * 0.18 * s, hx = slump * 0.12 * s, head = new Path2D(); head.arc(hx, hy, 0.4 * s, 0, 7); cut(g, head, C.cream, [hx, hx + 0.4 * s, hy - 0.4 * s, hy + 0.4 * s], s * 0.1);
    g.strokeStyle = C.ink; g.lineWidth = Math.max(1.6, s * 0.07); g.lineCap = 'round';
    for (const d of [-1, 1]) { if (sleep > 0.5) { g.beginPath(); g.arc(hx + d * 0.15 * s, hy - 0.04 * s, 0.07 * s, 0.2, Math.PI - 0.2); g.stroke(); } else disc(g, hx + d * 0.15 * s, hy - 0.05 * s, 0.05 * s, C.ink); }
    g.beginPath(); g.moveTo(hx - 0.14 * s, hy + 0.17 * s); g.quadraticCurveTo(hx, hy + 0.17 * s + mood * 0.16 * s, hx + 0.14 * s, hy + 0.17 * s); g.stroke();
    g.restore();
  };
  const zz = (g, x, y, k, a = 1) => { for (let i = 0; i < 2; i++) { const q = (k.t * 0.6 + i * 0.5) % 1; text(g, 'z', x + q * 26, y - q * 40, { font: S, style: 'italic', size: 22 + i * 8, color: C.ink, alpha: a * Math.sin(q * Math.PI) }); } };

  /** a cloud puff, as in the pack */
  const puff = (g, x, y, r, i) => { const pts = RS.circlePts(x, y, r, 40).map(([a, b], j) => { const z = 1 + 0.16 * Math.abs(Math.sin(j * 0.55 + i)); return [x + (a - x) * z, y + (b - y) * z]; }), p = RS.wobble(pts, 2, i, true, 3); cut(g, p, i % 3 ? C.cream : '#dccaa4', [x - r * 0.1, x + r * 1.1, y - r * 1.2, y + r * 1.2], r * 0.16); };
  /** rice plants in rows; grow 0..1 */
  const field = (g, y0, grow, seed = 3) => { const r = rng(seed); for (let row = 0; row < 4; row++) for (let i = 0; i < 9; i++) { const x = 70 + i * 72 + (row % 2) * 36 + r() * 8, y = y0 + row * 46, h = lerp(8, 70 + row * 10, grow) * (0.85 + r() * 0.3); g.strokeStyle = grow > 0.3 ? '#6f7a3a' : '#7a6a55'; g.lineWidth = 3; for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 6, y - h * 0.6, x + d * 14 * grow, y - h); g.stroke(); } if (grow > 0.6) disc(g, x + 12 * grow, y - h + 4, 5 * grow, C.ochre); } };
  const clock = (g, x, y, r, ring) => { g.save(); g.translate(x, y); g.rotate(Math.sin(ring * 60) * 0.12 * (ring > 0 ? 1 : 0)); for (const d of [-1, 1]) { const b = new Path2D(); b.arc(d * r * 0.62, -r * 0.82, r * 0.34, Math.PI, 0); b.closePath(); cut(g, b, C.red, [d * r * 0.62 - r * 0.3, d * r * 0.62 + r * 0.34, -r * 1.2, -r * 0.8], 7); } const f = new Path2D(); f.arc(0, 0, r, 0, 7); cut(g, f, C.cream, [-r * 0.2, r, -r, r], 9); g.strokeStyle = C.ink; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * 0.62); g.moveTo(0, 0); g.lineTo(r * 0.45, r * 0.12); g.stroke(); disc(g, 0, 0, 7, C.ink); g.restore();
    if (ring > 0) { g.strokeStyle = C.ink; g.lineWidth = 3; for (const d of [-1, 1]) for (let i = 1; i <= 2; i++) { g.beginPath(); g.arc(x, y, r + 18 * i + Math.sin(ring * 30) * 4, d < 0 ? Math.PI * 1.05 : -0.35, d < 0 ? Math.PI * 1.35 : -0.05); g.stroke(); } } };

  const crowd = (g, k, y0, n, s, f) => { for (let i = 0; i < n; i++) { const o = f(i); person(g, 92 + i * (536 / (n - 1)), y0 + (i % 2) * 14, s, { col: COLS[i % COLS.length], ...o }); } };
  const BX = [[0, 0.5], [0, 1.2], [1, 0.6], [1, 1.6], [2, 0.4], [2, 0.9], [3, 0.7], [3, 1.4], [4, 1.0], [4, 1.6], [4, 2.2], [5, 0.5], [5, 1.0], [6, 0.4], [6, 1.4], [6, 2.2]];   // [scene, at] of every box, for the blip as it locks
  const at = (i, a) => a;

  /** caption card that grows with the spoken words. Same line layout as RS.caption, which then draws the words on top */
  const CAP = { font: S, style: 'italic', size: 46, weight: 700, y: 1000, color: C.ink, hi: C.red, maxw: 600 }, BOXC = { px: 24, py: 12, sw: 2, grow: 0.1, lead: 0.1 };
  const growBox = (g, k, o) => {
    const ws = k.words; if (!ws.length || k.t < ws[0].start - BOXC.lead) return; let size = o.size; while (size >= 34 && !RS.fits(g, k, { ...o, size })) size *= 0.94;
    g.save(); g.font = `${o.style} ${o.weight} ${size}px ${o.font}`; const sp = size * 0.27, lh = size * 1.18, maxw = o.maxw, lines = [[]]; let w = 0;
    for (const c of ws) { const m = g.measureText(c.word).width; if (w + m > maxw && lines[lines.length - 1].length) { lines.push([]); w = 0; } lines[lines.length - 1].push({ s: c.word, m, c }); w += m + sp; }
    if (lines.length === 2) { const all = lines.flat(), wide = (l) => l.reduce((n, q) => n + q.m + sp, -sp); let best = 1e9; for (let i = 1; i < all.length; i++) { const a = wide(all.slice(0, i)), b = wide(all.slice(i)), cost = Math.max(a, b) + (a > maxw || b > maxw ? 1e6 : 0) + (all[i].c.key && all[i - 1].c.key ? 400 : 0) + (/[.,?]$/.test(all[i - 1].s) ? -60 : 0); if (cost < best) { best = cost; lines[0] = all.slice(0, i); lines[1] = all.slice(i); } } }
    const top = o.y - ((lines.length - 1) * lh) / 2, { px, py } = BOXC, rects = [];
    lines.forEach((l, li) => { const lw = l.reduce((n, q) => n + q.m + sp, -sp), X0 = 360 - lw / 2; let end = X0, X = X0;
      for (const q of l) { const f = clamp((k.t - q.c.start + BOXC.lead) / BOXC.grow); if (f > 0) end = X + q.m * RS.E.out3(f); X += q.m + sp; }
      if (end > X0) rects.push([X0 - px, top + li * lh - lh / 2 - py + (li ? 0 : 0), end - X0 + px * 2, lh + py * 2 - (li < lines.length - 1 ? py * 2 - 6 : 0) + (li ? 0 : 0)]); });
    if (!rects.length) { g.restore(); return; }
    rects.forEach((r, i) => { if (i) { r[1] -= py - 6; r[3] += py - 6; } });   // line 2 meets line 1, so the two read as one card
    g.save(); SH(g); g.fillStyle = C.cream; for (const r of rects) g.fillRect(...r); g.restore();
    g.strokeStyle = C.ink; g.lineWidth = BOXC.sw; for (const r of rects) g.strokeRect(...r);
    g.fillStyle = C.cream; for (const r of rects) g.fillRect(r[0] + 1.5, r[1] + 1.5, r[2] - 3, r[3] - 3);   // hide the seam where the two lines overlap
    g.restore();
  };

  RS.define({
    open: 0.3,
    scenes: [
      // 1. tired people under a grey sky: derita trembles near 1
      (g, k) => { g.drawImage(chart(3), 0, 0); g.drawImage(hills(1), 0, 0); for (let i = 0; i < 3; i++) puff(g, 180 + i * 170, 330 + (i % 2) * 30 + Math.sin(k.t + i) * 4, 62, i + 1);
        const d = 0.95 + Math.sin(k.t * 7) * 0.02; crowd(g, k, 820, 5, 46, (i) => ({ mood: -0.9, slump: 1 }));
        box(g, k, at(0, 0.5), 360, 730, 600, 210, `rakyat.derita ${f2(d)}`); box(g, k, at(0, 1.2), 360, 340, 520, 170, 'langit.cerah false', 'bottom'); },
      // 2. the moon rises behind the hills
      (g, k) => { g.drawImage(chart(5), 0, 0); const q = seg(k.u, 0.2, 2.6, 'io'), y = lerp(860, 420, q); moon(g, 360, y, 130, 1, q); g.drawImage(hills(2), 0, 0); crowd(g, k, 830, 5, 40, () => ({ mood: lerp(-0.9, 0, q), slump: 1 - q }));
        box(g, k, at(1, 0.6), 360, y, 290, 290, `bulan.y -${Math.round(q * 440)}`); box(g, k, at(1, 1.6), 360, y, 120, 70, 'jurus: mimpi', 'bottom'); },
      // 3. the phase fills to full
      (g, k) => { g.drawImage(chart(7), 0, 0); const p = seg(k.u, 0.2, 1.7, 'io'); moon(g, 360, 520, 190, p, p);
        box(g, k, at(2, 0.4), 360, 520, 420, 420, `bulan.phase ${f2(p)}`); const full = seg(k.u, 1.75, 2.05, 'back'); if (full > 0) text(g, 'PURNAMA', 360, 822, { font: S, weight: 700, size: 58, align: 'center', color: C.red, alpha: clamp(full), ls: 6 });
        box(g, k, at(2, 0.9), 360, 802, 330, 72, `purnama: ${p >= 0.999 ? 'true' : 'false'}`, 'bottom'); },
      // 4. one beam over everybody, the counter runs to 280 juta
      (g, k) => { g.drawImage(chart(9), 0, 0); const b = seg(k.u, 0.3, 1.2, 'out3'), c = seg(k.u, 0.6, 3.0, 'out3'), n = Math.round(280e6 * c);
        if (b > 0) { const gr = g.createLinearGradient(0, 330, 0, 900); gr.addColorStop(0, `rgba(240,200,120,${0.55 * b})`); gr.addColorStop(1, `rgba(240,200,120,${0.15 * b})`); g.fillStyle = gr; g.beginPath(); g.moveTo(300, 330); g.lineTo(420, 330); g.lineTo(700, 900); g.lineTo(20, 900); g.closePath(); g.fill(); }
        moon(g, 360, 300, 90, 1, 1); g.drawImage(hills(4, 800), 0, 0);
        for (let row = 0; row < 2; row++) for (let i = 0; i < 9; i++) { const j = row * 9 + i, s = seg(k.u, 0.8 + j * 0.1, 1.1 + j * 0.1); person(g, 70 + i * 72 + row * 36, 830 + row * 50, 22, { col: COLS[j % 7], sleep: s, mood: 0.4 * s }); }
        text(g, dots(n), 360, 560, { font: S, size: 78, align: 'center', color: C.red, alpha: seg(k.u, 0.5, 0.8) });
        box(g, k, at(3, 0.7), 360, 534, 470, 104, `orang.tidur ${dots(n)}`); box(g, k, at(3, 1.4), 360, 850, 650, 130, `sinar.lebar ${f2(b)}`, 'top'); },
      // 5. asleep, dreaming of cheap rice and a raise
      (g, k) => { g.drawImage(chart(11), 0, 0); g.drawImage(hills(6, 820), 0, 0); person(g, 270, 880, 60, { col: C.teal, sleep: 1, lie: 1, mood: 0.8 }); zz(g, 150, 760, k);
        const q = seg(k.u, 0.5, 2.8, 'out3'); for (const [x, y, r] of [[230, 720, 16], [280, 650, 24]]) puff(g, x, y, r, 4);
        const bub = seg(k.u, 0.2, 0.7, 'back'); if (bub > 0) { g.save(); g.translate(440, 430); g.scale(bub, bub); for (const [x, y, r, i] of [[-110, 0, 105, 1], [0, -50, 125, 2], [110, 0, 105, 4], [0, 60, 110, 5]]) puff(g, x, y, r, i); g.restore(); }
        if (bub > 0.9) { const sack = RS.wobble([[360, 500], [350, 420], [372, 380], [440, 372], [508, 380], [530, 420], [520, 500]], 3, 8); cut(g, sack, '#e7d3a5', [380, 520, 370, 500], 9); text(g, 'BERAS', 440, 455, { font: S, weight: 700, size: 26, align: 'center', color: C.ink });
          RS.arrow(g, 580, 380, 580, 380 + 90 * q, C.red, 10, 30); RS.arrow(g, 300, 470, 300, 470 - 90 * q, C.teal, 10, 30); }
        box(g, k, at(4, 1.0), 440, 440, 200, 150, `harga.beras -${Math.round(q * 70)}%`); box(g, k, at(4, 1.6), 300, 425, 60, 110, `gaji +${Math.round(q * 200)}%`, 'bottom'); box(g, k, at(4, 2.2), 200, 840, 260, 110, 'mimpi: true', 'bottom'); },
      // 6. but nobody harvests: an empty field and a ringing clock
      (g, k) => { g.drawImage(chart(13), 0, 0); g.drawImage(hills(8, 700), 0, 0); field(g, 760, 0); const ring = k.u > 0.6 ? k.u : 0; clock(g, 380, 440, 100, ring);
        person(g, 620, 900, 40, { col: C.red, sleep: 1, lie: 1 }); zz(g, 590, 820, k);
        box(g, k, at(5, 0.5), 360, 820, 640, 170, 'sawah.panen 0.00', 'top'); box(g, k, at(5, 1.0), 380, 410, 280, 300, `alarm.bunyi ${ring ? 'true' : 'false'}`); },
      // 7. moon off, everybody up, the field grows
      (g, k) => { g.drawImage(chart(15), 0, 0); const off = seg(k.u, 0.2, 1.2, 'io'), up = seg(k.u, 0.8, 1.8, 'back'), grow = seg(k.u, 1.6, 3.6, 'out3'); moon(g, 590, 300, 70, 1 - off, 1 - off); g.drawImage(hills(10, 720), 0, 0); field(g, 800, grow);
        crowd(g, k, 780, 5, 44, () => ({ mood: lerp(0, 0.9, up), arms: up, hoe: true }));
        box(g, k, at(6, 0.4), 590, 300, 170, 170, `bulan.aktif ${off > 0.5 ? 'false' : 'true'}`, 'bottom'); box(g, k, at(6, 1.4), 360, 660, 620, 220, `kerja.bareng ${Math.round(up * 5)}/5`); box(g, k, at(6, 2.2), 360, 870, 640, 130, `panen ${f2(grow)}`, 'top'); },
    ],
    transition: 'page', transDur: 0.5,
    caption: (g, k) => { growBox(g, k, CAP); RS.caption(g, k, CAP); },
    sound: { music: 'lofi', bpm: 92, ui: 'snap', cut: 'swish', bed: 0.22,
      extra: [...BX.map(([i, a]) => ({ t: STORY.beats[i].t + a, k: 'blip', f: 1320, dur: 0.05, vol: 0.16 })),
        { t: STORY.beats[2].t + 1.75, k: 'chime', notes: [72, 76, 79], vol: 0.3 }, { t: STORY.beats[4].t + 0.3, k: 'sparkle', vol: 0.3 },
        ...[0.6, 1.0, 1.4, 1.8, 2.2].map((a) => ({ t: STORY.beats[5].t + a, k: 'tick', vol: 0.45 })), { t: STORY.beats[6].t + 0.9, k: 'boing', vol: 0.3 }] },
  });
})();
