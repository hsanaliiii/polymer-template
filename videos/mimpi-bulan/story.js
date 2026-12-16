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
  const SHOW_BOXES = false;   // the red detector boxes and their labels; off at the owner's request
  const box = (g, k, at, x, y, w, h, label, side = 'top') => {
    if (!SHOW_BOXES) return; const q = seg(k.u, at, at + 0.22, 'out3'); if (q <= 0) return; w *= lerp(1.25, 1, q); h *= lerp(1.25, 1, q);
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

  const BX = [[0, 0.5], [0, 1.3], [1, 0.6], [1, 1.7], [2, 0.4], [3, 0.4], [3, 0.9], [4, 0.5], [4, 1.9], [5, 0.7], [5, 1.4], [6, 0.3], [6, 2.2], [7, 1.0], [7, 1.8], [7, 2.4], [8, 0.4], [8, 1.2], [9, 0.6], [9, 1.2], [10, 0.6], [10, 1.6], [12, 0.3], [12, 0.9], [12, 1.6], [13, 0.5], [14, 0.3], [14, 1.2], [15, 0.6], [15, 1.6], [16, 0.5], [16, 1.2], [16, 2.4]];   // [scene, at] of every box, for the blip as it locks
  const at = (i, a) => a;
  /** seconds into the beat (wAt) or into the video (wAbs) where the word starting with `w` is spoken */
  const findW = (ws, w) => ws.find((q) => q.word.toLowerCase().startsWith(w.toLowerCase()));
  const wAt = (k, w) => { const x = findW(k.words, w); return x ? x.start - k.beat.t : 1; }, wAbs = (i, w) => { const x = findW(STORY.beats[i].words, w); return x ? x.start : STORY.beats[i].t + 1; };

  // ===== more cut-outs for the long version ======================================================================================
  const dream = (g, x, y, sc, burst = 0) => { if (sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc);
    [[-110, 0, 105, 1], [0, -50, 125, 2], [110, 0, 105, 4], [0, 60, 110, 5]].forEach(([dx, dy, r, i], j) => { const a = j * 1.7 + 0.6, d = burst * 260; g.save(); g.globalAlpha = clamp(1 - burst * 1.4); puff(g, dx + Math.cos(a) * d, dy + Math.sin(a) * d, r * (1 - burst * 0.5), i); g.restore(); }); g.restore(); };
  const sleeper = (g, k, x, y, s = 60, col = C.teal) => { person(g, x, y, s, { col, sleep: 1, lie: 1, mood: 0.8 }); zz(g, x - 120 * (s / 60), y - 120 * (s / 60), k); };
  const card = (g, x, y, w, h, fill, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.wobble([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 2, 5, true, 6); cut(g, p, fill, [-w * 0.1, w / 2, -h / 2, h / 2], 11); g.restore(); };
  const island = (g, x, y, w, h, seed) => { const p = RS.wobble(RS.circlePts(x, y, w, 30).map(([a, b]) => [a, y + (b - y) * (h / w)]), 4, seed, true, 3); cut(g, p, seed % 2 ? '#b99a64' : '#a3925e', [x - w * 0.2, x + w, y - h, y + h], 8); };
  const cross = (g, x, y, r, q) => { if (q <= 0) return; g.save(); g.strokeStyle = C.red; g.lineWidth = 14; g.lineCap = 'round'; const a = clamp(q * 2), b = clamp(q * 2 - 1); g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { g.moveTo(x + r, y - r); g.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } g.stroke(); g.restore(); };
  const sheaf = (g, x, y) => { g.strokeStyle = '#6f7a3a'; g.lineWidth = 5; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x + i * 4, y + 70); g.quadraticCurveTo(x + i * 8, y, x + i * 18, y - 60); g.stroke(); disc(g, x + i * 18, y - 62, 7, C.ochre); } const band = new Path2D(); band.rect(x - 26, y + 18, 52, 16); cut(g, band, C.red, [x - 26, x + 26, y + 18, y + 34], 6); };
  const pot = (g, x, y) => { const p = new Path2D(); p.roundRect(x - 70, y - 30, 140, 90, 18); cut(g, p, '#7a6a55', [x - 50, x + 70, y - 30, y + 60], 9); const lid = new Path2D(); lid.ellipse(x, y - 34, 80, 16, 0, 0, 7); cut(g, lid, '#9b8a70', [x - 60, x + 80, y - 50, y - 18], 8); disc(g, x, y - 52, 10, C.ink); };
  const hoe = (g, x, y) => { g.strokeStyle = '#6b4a2c'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 50, y + 70); g.lineTo(x + 40, y - 60); g.stroke(); const b = RS.poly([[x + 20, y - 80], [x + 80, y - 50], [x + 70, y - 30], [x + 26, y - 52]]); cut(g, b, '#8a8a80', [x + 20, x + 80, y - 80, y - 30], 6); };
  const bowl = (g, x, y, steam) => { const b = new Path2D(); b.moveTo(x - 110, y); b.quadraticCurveTo(x - 100, y + 110, x, y + 110); b.quadraticCurveTo(x + 100, y + 110, x + 110, y); b.closePath(); cut(g, b, C.cream, [x - 30, x + 110, y, y + 110], 9); const rim = new Path2D(); rim.ellipse(x, y, 110, 22, 0, 0, 7); g.fillStyle = '#3d2f22'; g.fill(rim); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(rim); };
  const car = (g, x, y, col) => { RS.rr(g, x - 40, y - 22, 80, 30, 8, col); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); RS.rr(g, x - 22, y - 38, 44, 20, 6, C.cream); g.stroke(); disc(g, x - 24, y + 10, 9, C.ink); disc(g, x + 24, y + 10, 9, C.ink); };
  const stamp = (g, s, x, y, q, rot = -0.2) => { if (q <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(lerp(1.6, 1, q), lerp(1.6, 1, q)); g.globalAlpha = clamp(q * 1.5); g.strokeStyle = C.red; g.lineWidth = 5; g.strokeRect(-110, -38, 220, 76); text(g, s, 0, 18, { font: S, weight: 700, size: 52, align: 'center', color: C.red, ls: 4 }); g.restore(); };
  const sky = (g, seed) => g.drawImage(chart(seed), 0, 0), land = (g, seed, top) => g.drawImage(hills(seed, top), 0, 0);

  /** the cover (thumbnail): open the page with ?cover. Title, the hook on a card, the moon rising behind the hills, everybody asleep */
  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g, k) => {
    sky(g, 35); moon(g, 360, 730, 165, 1, 1); land(g, 24, 850);
    crowd(g, k, 990, 5, 50, () => ({ sleep: 1, slump: 0.7, mood: 0.9 })); zz(g, 250, 860, { t: 0.35 }); zz(g, 520, 850, { t: 0.8 });
    g.save(); SH(g, 0.35); text(g, 'MUGEN', 360, 268, { font: S, weight: 700, size: 104, align: 'center', color: C.red, ls: 10 }); text(g, 'TSUKUYOMI', 360, 344, { font: S, weight: 700, size: 66, align: 'center', color: C.ink, ls: 8 }); g.restore();
    card(g, 360, 462, 520, 132, C.cream, -0.025);
    text(g, 'Akhiri derita rakyat', 360, 452, { font: S, style: 'italic', weight: 700, size: 44, align: 'center', color: C.ink, rot: -0.025 });
    text(g, 'dalam semalam?', 360, 504, { font: S, style: 'italic', weight: 700, size: 44, align: 'center', color: C.red, rot: -0.025 });
  };

  RS.define({
    open: 0.3,
    scenes: [
      // 1. derita: tired people under grey clouds
      (g, k) => { sky(g, 3); land(g, 1, 760); for (let i = 0; i < 3; i++) puff(g, 180 + i * 170, 330 + (i % 2) * 30 + Math.sin(k.t + i) * 4, 62, i + 1); crowd(g, k, 820, 5, 46, () => ({ mood: -0.9, slump: 1 }));
        box(g, k, at(0, 0.5), 360, 730, 600, 210, `rakyat.derita ${f2(0.95 + Math.sin(k.t * 7) * 0.02)}`); box(g, k, at(0, 1.3), 360, 340, 520, 170, 'langit.cerah false', 'bottom'); },
      // 2. Mugen Tsukuyomi: the moon rises, the name lands as a title
      (g, k) => { sky(g, 5); const q = seg(k.u, 0.2, 2.4, 'io'), y = lerp(860, 470, q); moon(g, 360, y, 130, 1, q); land(g, 2, 760); crowd(g, k, 830, 5, 40, () => ({ mood: lerp(-0.9, 0, q), slump: 1 - q }));
        const n = seg(k.u, wAt(k, 'Mugen') - 0.1, wAt(k, 'Mugen') + 0.3, 'back'); if (n > 0) { g.save(); SH(g, 0.35); text(g, 'MUGEN', 360, 282, { font: S, weight: 700, size: 76, align: 'center', color: C.red, ls: 8, alpha: clamp(n) }); text(g, 'TSUKUYOMI', 360, 346, { font: S, weight: 700, size: 52, align: 'center', color: C.ink, ls: 6, alpha: clamp(n) }); g.restore(); }
        box(g, k, at(1, 0.6), 360, y, 290, 290, `bulan.y -${Math.round(q * 390)}`, 'bottom'); box(g, k, at(1, 1.7), 360, 298, 460, 136, 'jurus: "mugen tsukuyomi"'); },
      // 3. panduan: a paper guide with three steps
      (g, k) => { sky(g, 17); card(g, 360, 540, 470, 560, C.cream, -0.03); text(g, 'PANDUAN', 360, 340, { font: S, weight: 700, size: 54, align: 'center', color: C.red, ls: 6 }); text(g, 'versi kita', 360, 382, { font: S, style: 'italic', weight: 400, size: 30, align: 'center', color: C.ink });
        const items = ['1. tunggu purnama', '2. naikkan bulan', '3. sinari semua'], n = Math.min(3, Math.floor(seg(k.u, 0.6, 2.4) * 3.999));
        items.forEach((s, i) => { const q = seg(k.u, 0.6 + i * 0.6, 0.9 + i * 0.6, 'out3'); if (q > 0) { g.strokeStyle = C.ink; g.lineWidth = 3; g.strokeRect(170, 450 + i * 90, 34, 34); text(g, s, 226, 478 + i * 90, { font: S, style: 'italic', size: 38, color: C.ink, alpha: q }); } });
        box(g, k, at(2, 0.4), 360, 540, 490, 580, `panduan.langkah ${n}/3`); },
      // 4. purnama: the phase fills to full
      (g, k) => { sky(g, 7); const p = seg(k.u, 0.2, 1.7, 'io'); moon(g, 360, 520, 190, p, p); const full = seg(k.u, 1.75, 2.05, 'back'); if (full > 0) text(g, 'PURNAMA', 360, 822, { font: S, weight: 700, size: 58, align: 'center', color: C.red, alpha: clamp(full), ls: 6 });
        box(g, k, at(3, 0.4), 360, 520, 420, 420, `bulan.phase ${f2(p)}`); box(g, k, at(3, 0.9), 360, 802, 330, 72, `purnama: ${p >= 0.999 ? 'true' : 'false'}`, 'bottom'); },
      // 5. naikkan: the moon climbs until one beam covers Sabang to Merauke
      (g, k) => { sky(g, 19); const q = seg(k.u, 0.3, 2.6, 'io'), y = lerp(700, 300, q) + Math.sin(k.t * 1.6) * 8 * q, cov = seg(k.u, 1.8, 3.2, 'out3');
        if (cov > 0) { g.save(); g.globalAlpha = 0.5 * cov; g.fillStyle = 'rgba(240,200,120,1)'; g.beginPath(); g.moveTo(330, y + 60); g.lineTo(390, y + 60); g.lineTo(lerp(390, 700, cov), 860); g.lineTo(lerp(330, 20, cov), 860); g.closePath(); g.fill(); g.restore(); }
        moon(g, 360, y, 80, 1, 0.6 + q * 0.4);
        [[80, 810, 46, 22], [190, 840, 70, 26], [300, 800, 44, 30], [390, 845, 60, 20], [480, 815, 38, 18], [560, 830, 30, 14], [640, 815, 62, 30]].forEach(([x, yy, w, h], i) => island(g, x, yy, w, h, i + 1));
        text(g, 'Sabang', 60, 900, { font: S, style: 'italic', size: 30, color: C.ink, alpha: seg(k.u, wAt(k, 'Sabang'), wAt(k, 'Sabang') + 0.4) }); text(g, 'Merauke', 660, 900, { font: S, style: 'italic', size: 30, color: C.ink, align: 'right', alpha: seg(k.u, wAt(k, 'Merauke'), wAt(k, 'Merauke') + 0.4) });
        box(g, k, at(4, 0.5), 360, y, 200, 200, `bulan.y -${Math.round(q * 400)}`); box(g, k, at(4, 1.9), 360, 830, 660, 110, `jangkauan ${Math.round(cov * 100)}%`, 'top'); },
      // 6. sinari: one beam over everybody, the counter runs to 280 juta
      (g, k) => { sky(g, 9); const b = seg(k.u, 0.3, 1.2, 'out3'), c = seg(k.u, 0.6, 3.2, 'out3'), n = Math.round(280e6 * c);
        if (b > 0) { const gr = g.createLinearGradient(0, 330, 0, 900); gr.addColorStop(0, `rgba(240,200,120,${0.55 * b})`); gr.addColorStop(1, `rgba(240,200,120,${0.15 * b})`); g.fillStyle = gr; g.beginPath(); g.moveTo(300, 330); g.lineTo(420, 330); g.lineTo(700, 900); g.lineTo(20, 900); g.closePath(); g.fill(); }
        moon(g, 360, 300, 90, 1, 1); land(g, 4, 800);
        for (let row = 0; row < 2; row++) for (let i = 0; i < 9; i++) { const j = row * 9 + i; person(g, 70 + i * 72 + row * 36, 830 + row * 50, 22, { col: COLS[j % 7], mood: 0.2 }); }
        text(g, dots(n), 360, 560, { font: S, size: 78, align: 'center', color: C.red, alpha: seg(k.u, 0.5, 0.8) });
        box(g, k, at(5, 0.7), 360, 534, 470, 104, `orang.disinari ${dots(n)}`); box(g, k, at(5, 1.4), 360, 850, 650, 130, `sinar.lebar ${f2(b)}`, 'top'); },
      // 7. tertidur: five people nod off one by one
      (g, k) => { sky(g, 21); moon(g, 590, 280, 70, 1, 0.8); land(g, 12, 740); let n = 0;
        for (let i = 0; i < 5; i++) { const s = seg(k.u, 0.4 + i * 0.4, 0.7 + i * 0.4); if (s > 0.5) n++; person(g, 110 + i * 125, 880, 52, { col: COLS[i], sleep: s, slump: s, mood: 0.5 * s }); if (s > 0.5) zz(g, 90 + i * 125, 720, k, 0.8); }
        box(g, k, at(6, 0.3), 360, 800, 660, 220, `orang.tidur ${n}/5`); box(g, k, at(6, 2.2), 590, 280, 170, 170, 'bulan.sinar 1.00', 'bottom'); },
      // 8. beras: asleep, dreaming of cheap rice and a raise
      (g, k) => { sky(g, 11); land(g, 6, 820); sleeper(g, k, 270, 880); const q = seg(k.u, 0.5, 2.8, 'out3'); for (const [x, y, r] of [[230, 720, 16], [280, 650, 24]]) puff(g, x, y, r, 4);
        const bub = seg(k.u, 0.2, 0.7, 'back'); dream(g, 440, 430, bub);
        if (bub > 0.9) { const sack = RS.wobble([[360, 500], [350, 420], [372, 380], [440, 372], [508, 380], [530, 420], [520, 500]], 3, 8); cut(g, sack, '#e7d3a5', [380, 520, 370, 500], 9); text(g, 'BERAS', 440, 455, { font: S, weight: 700, size: 26, align: 'center', color: C.ink });
          RS.arrow(g, 580, 380, 580, 380 + 90 * q, C.red, 10, 30); RS.arrow(g, 300, 470, 300, 470 - 90 * q, C.teal, 10, 30); }
        box(g, k, at(7, 1.0), 440, 440, 200, 150, `harga.beras -${Math.round(q * 70)}%`); box(g, k, at(7, 1.8), 300, 425, 60, 110, `gaji +${Math.round(q * 200)}%`, 'bottom'); box(g, k, at(7, 2.4), 200, 840, 260, 110, 'mimpi: true', 'bottom'); },
      // 9. macet: cars glide on an empty road, the loan gets stamped LUNAS
      (g, k) => { sky(g, 23); land(g, 14, 820); sleeper(g, k, 270, 880, 60, C.red); dream(g, 400, 470, seg(k.u, 0.1, 0.5, 'back')); const go = seg(k.u, 0.3, 3.4), left = Math.round(lerp(25e6, 0, seg(k.u, 1.2, 2.4, 'io')));
        g.fillStyle = '#5a4a3a'; g.fillRect(290, 390, 240, 44); g.strokeStyle = C.cream; g.lineWidth = 3; g.setLineDash([16, 14]); g.beginPath(); g.moveTo(290, 412); g.lineTo(530, 412); g.stroke(); g.setLineDash([]);
        g.save(); g.beginPath(); g.rect(290, 330, 240, 110); g.clip(); for (const [i, c] of [C.teal, C.ochre, C.red].entries()) car(g, 290 + ((go * 520 + i * 90) % 330) - 40, 404, c); g.restore();
        card(g, 400, 530, 200, 76, C.cream, 0.05); text(g, 'CICILAN', 400, 542, { font: S, weight: 700, size: 34, align: 'center', color: C.ink }); stamp(g, 'LUNAS', 410, 534, seg(k.u, wAt(k, 'lunas'), wAt(k, 'lunas') + 0.25, 'out3'), -0.18);
        box(g, k, at(8, 0.4), 410, 400, 270, 110, 'jalan.macet 0.00'); box(g, k, at(8, 1.2), 400, 530, 240, 110, `cicilan.sisa Rp${dots(left)}`, 'bottom'); },
      // 10. senyum: everybody asleep and smiling, derita counts down to zero
      (g, k) => { sky(g, 25); moon(g, 590, 270, 64, 1, 0.8); land(g, 16, 760); crowd(g, k, 840, 5, 46, () => ({ sleep: 1, mood: 0.95, slump: 0.6 })); zz(g, 300, 690, k);
        const d = lerp(0.97, 0, seg(k.u, 0.8, wAt(k, 'nol'), 'io')); g.save(); SH(g); text(g, f2(d), 330, 500, { font: S, size: 150, align: 'center', color: C.red }); g.restore();
        box(g, k, at(9, 0.6), 330, 455, 360, 170, `rakyat.derita ${f2(d)}`); box(g, k, at(9, 1.2), 360, 790, 640, 170, 'rakyat.senyum 5/5', 'top'); },
      // 11. tunggu: the page jolts, a TAPI... sticker slaps on
      (g, k) => { const j = seg(k.u, 0.15, 0.6), sh = (1 - j) * (k.u > 0.15 ? 1 : 0); g.save(); g.translate(360, 640); g.rotate(Math.sin(k.u * 50) * 0.02 * sh); g.translate(-360, -640);
        sky(g, 25); moon(g, 590, 270, 64, 1, 0.8); land(g, 16, 760); crowd(g, k, 840, 5, 46, () => ({ sleep: 1, mood: 0.95, slump: 0.6 })); g.restore();
        const t = seg(k.u, 0.2, 0.45, 'back'); if (t > 0) { g.save(); g.translate(360, 460); g.rotate(-0.08); g.scale(t, t); card(g, 0, 0, 420, 170, C.cream, 0); text(g, 'TAPI...', 0, 30, { font: S, weight: 700, size: 92, align: 'center', color: C.ink }); g.restore(); }
        box(g, k, at(10, 0.6), 360, 460, 460, 220, 'plot.twist true'); box(g, k, at(10, 1.6), 360, 800, 640, 160, 'masalah.kecil 1', 'top'); },
      // 12. nggak bisa: panen, masak, kerja, each crossed out as it is said
      (g, k) => { sky(g, 27); land(g, 18, 800); sleeper(g, k, 330, 900, 48, C.ochre); const X = ['panen', 'masak', 'kerja'].map((w) => wAt(k, w));
        sheaf(g, 140, 520); pot(g, 360, 540); hoe(g, 580, 530); [140, 360, 580].forEach((x, i) => cross(g, x, 530, 80, seg(k.u, X[i], X[i] + 0.3)));
        ['panen', 'masak', 'kerja'].forEach((s, i) => box(g, k, X[i] - 0.2, [140, 360, 580][i], 530, 190, 230, `${s}: ${k.u > X[i] + 0.15 ? 'false' : 'true'}`, i % 2 ? 'top' : 'bottom')); },
      // 13. lapar: empty field, empty bowl, the hunger meter rises
      (g, k) => { sky(g, 13); land(g, 8, 700); field(g, 760, 0); bowl(g, 360 + Math.sin(k.t * 31) * 3 * seg(k.u, 2.0, 2.3), 450); const h = seg(k.u, 1.4, 3.6, 'in2'), kr = seg(k.u, 2.0, 2.4, 'back'); if (kr > 0) text(g, 'kruuuk...', 360 + Math.sin(k.t * 23) * 5, 320, { font: S, style: 'italic', weight: 700, size: 54, align: 'center', color: C.red, alpha: clamp(kr), rot: -0.06 + Math.sin(k.t * 3) * 0.04 });
        box(g, k, at(12, 0.3), 360, 820, 640, 170, 'sawah.panen 0.00', 'top'); box(g, k, at(12, 0.9), 360, 500, 260, 150, 'mangkuk.isi 0.00'); box(g, k, at(12, 1.6), 360, 500, 300, 190, `perut.lapar ${f2(h)}`, 'bottom'); },
      // 14. kenyang: the dream bubble bursts
      (g, k) => { sky(g, 29); land(g, 20, 820); sleeper(g, k, 270, 880); const kn = wAt(k, 'kenyang'), sw = seg(k.u, 0.2, kn, 'in2'), br = seg(k.u, kn, kn + 0.7, 'out3'); dream(g, 420, 460, 1 + sw * 0.15, br);
        if (br < 0.2) { const sack = RS.wobble([[360, 520], [350, 440], [372, 400], [440, 392], [508, 400], [530, 440], [520, 520]], 3, 8); cut(g, sack, '#e7d3a5', [380, 520, 390, 520], 9); text(g, 'BERAS', 440, 475, { font: S, weight: 700, size: 26, align: 'center', color: C.ink }); }
        if (br > 0.5) text(g, 'pop!', 420, 480, { font: S, style: 'italic', weight: 700, size: 70, align: 'center', color: C.red, alpha: seg(k.u, kn + 0.15, kn + 0.45) });
        box(g, k, at(13, 0.5), 420, 460, 380, 300, `mimpi.kenyang ${f2(0)}`); },
      // 15. bangun: the moon goes out, the alarm rings
      (g, k) => { sky(g, 31); land(g, 22, 760); const off = seg(k.u, 0.2, 1.1, 'io'), ring = k.u > wAt(k, 'Bangun') - 0.1 ? k.u : 0; moon(g, 580, 290, 76, 1 - off, 1 - off); clock(g, 330, 540, 100, ring); crowd(g, k, 860, 5, 36, () => ({ sleep: k.u > wAt(k, 'Bangun') + 0.4 ? 0 : 1, mood: 0.2 }));
        box(g, k, at(14, 0.3), 580, 290, 180, 180, `bulan.aktif ${off > 0.5 ? 'false' : 'true'}`, 'bottom'); box(g, k, at(14, 1.2), 330, 510, 280, 300, `alarm.bunyi ${ring ? 'true' : 'false'}`); },
      // 16. bareng: everybody up, the field grows
      (g, k) => { sky(g, 15); const up = seg(k.u, 0.3, 1.3, 'back'), grow = seg(k.u, 1.2, 3.6, 'out3'); land(g, 10, 720); field(g, 800, grow);
        crowd(g, k, 780, 5, 44, () => ({ mood: lerp(0, 0.9, up), arms: up, hoe: true }));
        box(g, k, at(15, 0.6), 360, 660, 620, 220, `kerja.bareng ${Math.round(up * 5)}/5`); box(g, k, at(15, 1.6), 360, 870, 640, 130, `panen ${f2(grow)}`, 'top'); },
      // 17. komentar: pick one, tell us below
      (g, k) => { sky(g, 33); const a = seg(k.u, wAt(k, 'bangun') - 0.1, wAt(k, 'bangun') + 0.2, 'back'), b = seg(k.u, wAt(k, 'tidur') - 0.1, wAt(k, 'tidur') + 0.2, 'back'), c = seg(k.u, wAt(k, 'Tulis') - 0.1, wAt(k, 'Tulis') + 0.3, 'back');
        if (a > 0) { g.save(); g.translate(200, 480); g.scale(a, a); card(g, 0, 0, 250, 150, C.teal, -0.04); text(g, 'BANGUN', 0, 16, { font: S, weight: 700, size: 44, align: 'center', color: C.cream }); g.restore(); }
        if (b > 0) { g.save(); g.translate(520, 480); g.scale(b, b); card(g, 0, 0, 250, 150, C.ochre, 0.05); text(g, 'TIDUR', 0, 16, { font: S, weight: 700, size: 44, align: 'center', color: C.ink }); g.restore(); }
        text(g, 'atau', 360, 495, { font: S, style: 'italic', size: 36, align: 'center', color: C.ink, alpha: seg(k.u, 0.8, 1.0) });
        if (c > 0) { g.save(); g.translate(360, 720); g.scale(c, c); const p = new Path2D(); p.roundRect(-170, -60, 340, 110, 26); p.moveTo(-40, 50); p.lineTo(-80, 100); p.lineTo(0, 50); cut(g, p, C.cream, [-60, 170, -60, 100], 11); text(g, 'tulis di komentar', 0, 8, { font: S, style: 'italic', weight: 700, size: 34, align: 'center', color: C.red }); g.restore(); }
        box(g, k, at(16, 0.5), 200, 480, 270, 170, 'pilihan[0] "bangun"'); box(g, k, at(16, 1.2), 520, 480, 270, 170, 'pilihan[1] "tidur"', 'bottom'); box(g, k, at(16, 2.4), 360, 730, 380, 170, 'komentar.kamu ?', 'bottom'); },
    ],
    transition: 'page', transDur: 0.5,
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 92, ui: 'snap', cut: 'swish', bed: 0.22,
      extra: [...BX.filter(() => SHOW_BOXES).map(([i, a]) => ({ t: STORY.beats[i].t + a, k: 'blip', f: 1320, dur: 0.05, vol: 0.16 })),
        { t: wAbs(1, 'Mugen') - 0.1, k: 'stinger', vol: 0.35 }, { t: STORY.beats[3].t + 1.75, k: 'chime', notes: [72, 76, 79], vol: 0.3 },
        { t: STORY.beats[4].t + 0.3, k: 'riser', dur: 2.2, vol: 0.25 }, { t: STORY.beats[7].t + 0.3, k: 'sparkle', vol: 0.3 }, { t: wAbs(8, 'lunas'), k: 'thud', vol: 0.5 },
        { t: wAbs(9, 'nol'), k: 'coin', vol: 0.3 }, { t: STORY.beats[10].t + 0.15, k: 'bonk', vol: 0.45 },
        ...['panen', 'masak', 'kerja'].map((w) => ({ t: wAbs(11, w), k: 'snap', pitch: 0.8, vol: 0.45 })), { t: STORY.beats[12].t + 2.0, k: 'rumble', dur: 1.2, vol: 0.35 },
        { t: wAbs(13, 'kenyang'), k: 'pop', vol: 0.55 }, ...[0, 0.3, 0.6, 0.9, 1.2].map((a) => ({ t: wAbs(14, 'Bangun') - 0.1 + a, k: 'tick', vol: 0.45 })),
        { t: STORY.beats[15].t + 0.4, k: 'boing', vol: 0.3 }, { t: wAbs(16, 'Tulis') - 0.1, k: 'pop', vol: 0.35 }] },
  });
})();
