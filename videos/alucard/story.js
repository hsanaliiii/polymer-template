// Kisah Alucard, in the annotated collage look: engraved paper cut-outs on an old star chart. Palette, engraving, chart, box and
// caption come from the collage-annotated pack; the hunter, knight, demons, monastery and portal are new and original.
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
  const findW = (ws, w) => ws.find((q) => q.word.toLowerCase().startsWith(w.toLowerCase()));
  const wAt = (k, w) => { const x = findW(k.words, w); return x ? x.start - k.beat.t : 1; }, wAbs = (i, w) => { const x = findW(STORY.beats[i].words, w); return x ? x.start : STORY.beats[i].t + 1; };
  const card = (g, x, y, w, h, fill, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.wobble([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 2, 5, true, 6); cut(g, p, fill, [-w * 0.1, w / 2, -h / 2, h / 2], 11); g.restore(); };
  const cross = (g, x, y, r, q) => { if (q <= 0) return; g.save(); g.strokeStyle = C.red; g.lineWidth = 14; g.lineCap = 'round'; const a = clamp(q * 2), b = clamp(q * 2 - 1); g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { g.moveTo(x + r, y - r); g.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } g.stroke(); g.restore(); };
  const stamp = (g, s, x, y, q, rot = -0.2) => { if (q <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(lerp(1.6, 1, q), lerp(1.6, 1, q)); g.globalAlpha = clamp(q * 1.5); g.strokeStyle = C.red; g.lineWidth = 5; g.strokeRect(-110, -38, 220, 76); text(g, s, 0, 18, { font: S, weight: 700, size: 52, align: 'center', color: C.red, ls: 4 }); g.restore(); };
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

  // ===== more cut-outs for the long version ======================================================================================
  const dream = (g, x, y, sc, burst = 0) => { if (sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc);
    [[-110, 0, 105, 1], [0, -50, 125, 2], [110, 0, 105, 4], [0, 60, 110, 5]].forEach(([dx, dy, r, i], j) => { const a = j * 1.7 + 0.6, d = burst * 260; g.save(); g.globalAlpha = clamp(1 - burst * 1.4); puff(g, dx + Math.cos(a) * d, dy + Math.sin(a) * d, r * (1 - burst * 0.5), i); g.restore(); }); g.restore(); };
  const sleeper = (g, k, x, y, s = 60, col = C.teal) => { person(g, x, y, s, { col, sleep: 1, lie: 1, mood: 0.8 }); zz(g, x - 120 * (s / 60), y - 120 * (s / 60), k); };
  const island = (g, x, y, w, h, seed) => { const p = RS.wobble(RS.circlePts(x, y, w, 30).map(([a, b]) => [a, y + (b - y) * (h / w)]), 4, seed, true, 3); cut(g, p, seed % 2 ? '#b99a64' : '#a3925e', [x - w * 0.2, x + w, y - h, y + h], 8); };
  const sheaf = (g, x, y) => { g.strokeStyle = '#6f7a3a'; g.lineWidth = 5; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x + i * 4, y + 70); g.quadraticCurveTo(x + i * 8, y, x + i * 18, y - 60); g.stroke(); disc(g, x + i * 18, y - 62, 7, C.ochre); } const band = new Path2D(); band.rect(x - 26, y + 18, 52, 16); cut(g, band, C.red, [x - 26, x + 26, y + 18, y + 34], 6); };
  const pot = (g, x, y) => { const p = new Path2D(); p.roundRect(x - 70, y - 30, 140, 90, 18); cut(g, p, '#7a6a55', [x - 50, x + 70, y - 30, y + 60], 9); const lid = new Path2D(); lid.ellipse(x, y - 34, 80, 16, 0, 0, 7); cut(g, lid, '#9b8a70', [x - 60, x + 80, y - 50, y - 18], 8); disc(g, x, y - 52, 10, C.ink); };
  const hoe = (g, x, y) => { g.strokeStyle = '#6b4a2c'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 50, y + 70); g.lineTo(x + 40, y - 60); g.stroke(); const b = RS.poly([[x + 20, y - 80], [x + 80, y - 50], [x + 70, y - 30], [x + 26, y - 52]]); cut(g, b, '#8a8a80', [x + 20, x + 80, y - 80, y - 30], 6); };
  const bowl = (g, x, y, steam) => { const b = new Path2D(); b.moveTo(x - 110, y); b.quadraticCurveTo(x - 100, y + 110, x, y + 110); b.quadraticCurveTo(x + 100, y + 110, x + 110, y); b.closePath(); cut(g, b, C.cream, [x - 30, x + 110, y, y + 110], 9); const rim = new Path2D(); rim.ellipse(x, y, 110, 22, 0, 0, 7); g.fillStyle = '#3d2f22'; g.fill(rim); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(rim); };
  const car = (g, x, y, col) => { RS.rr(g, x - 40, y - 22, 80, 30, 8, col); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); RS.rr(g, x - 22, y - 38, 44, 20, 6, C.cream); g.stroke(); disc(g, x - 24, y + 10, 9, C.ink); disc(g, x + 24, y + 10, 9, C.ink); };
  const sky = (g, seed) => g.drawImage(chart(seed), 0, 0), land = (g, seed, top) => g.drawImage(hills(seed, top), 0, 0);


  // ===== cut-outs for this story (all original) ===================================================================================
  const INK2 = '#1e1712', CLOAK = '#2f4a47', STEEL = '#cfd3cf', DEMON = '#4b3557';
  const night = (g, a) => { g.fillStyle = `rgba(28,20,38,${a})`; g.fillRect(0, 0, 720, 1280); };
  /** a sword from the hand (x, y) at angle a (0 = straight up), length L */
  const sword = (g, x, y, a, L, glow = 0) => { g.save(); g.translate(x, y); g.rotate(a); if (glow > 0) { g.shadowColor = `rgba(255,240,200,${glow})`; g.shadowBlur = 24; }
    const b = RS.poly([[-L * 0.045, -L * 0.12], [L * 0.045, -L * 0.12], [L * 0.03, -L * 0.95], [0, -L], [-L * 0.03, -L * 0.95]]); g.fillStyle = STEEL; g.fill(b); g.shadowBlur = 0; g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(b);
    g.beginPath(); g.moveTo(0, -L * 0.14); g.lineTo(0, -L * 0.9); g.lineWidth = 1.2; g.stroke(); RS.rr(g, -L * 0.13, -L * 0.14, L * 0.26, L * 0.04, 3, C.ochre); g.lineWidth = 2; g.stroke(); RS.rr(g, -L * 0.025, -L * 0.1, L * 0.05, L * 0.14, 2, '#5a3d24'); g.stroke(); g.restore(); };
  /** the hooded hunter, feet at (x, y). dir 1 faces right. sw = sword angle, wave = cape motion, kid = small, no hood */
  const hunter = (g, x, y, s, { dir = 1, sw = 0.5, wave = 0, swordOn = true, glow = 0, back = false } = {}) => {
    g.save(); g.translate(x, y); g.scale(dir, 1);
    const cape = RS.poly([[-0.42 * s, -1.5 * s], [0.42 * s, -1.5 * s], [0.62 * s + wave * 0.2 * s, 0], [0.1 * s, -0.08 * s], [-0.75 * s - wave * 0.35 * s, 0.02 * s]]);
    cut(g, cape, CLOAK, [-0.2 * s, 0.7 * s, -1.5 * s, 0], s * 0.12);
    g.fillStyle = INK2; g.fillRect(-0.24 * s, -0.25 * s, 0.16 * s, 0.25 * s); g.fillRect(0.06 * s, -0.25 * s, 0.16 * s, 0.25 * s);
    const torso = RS.poly([[-0.34 * s, -0.25 * s], [0.34 * s, -0.25 * s], [0.28 * s, -1.4 * s], [-0.28 * s, -1.4 * s]]); cut(g, torso, '#4a3a2c', [0, 0.34 * s, -1.4 * s, -0.25 * s], s * 0.1);
    g.strokeStyle = C.ochre; g.lineWidth = s * 0.06; g.beginPath(); g.moveTo(-0.3 * s, -0.7 * s); g.lineTo(0.3 * s, -0.7 * s); g.stroke();
    const hood = new Path2D(); hood.moveTo(-0.42 * s, -1.35 * s); hood.quadraticCurveTo(-0.5 * s, -2.25 * s, 0.05 * s, -2.32 * s); hood.quadraticCurveTo(0.5 * s, -2.2 * s, 0.42 * s, -1.35 * s); hood.closePath(); cut(g, hood, CLOAK, [-0.1 * s, 0.5 * s, -2.3 * s, -1.35 * s], s * 0.1);
    if (!back) { const face = new Path2D(); face.ellipse(0.06 * s, -1.68 * s, 0.24 * s, 0.27 * s, 0, 0, 7); g.fillStyle = INK2; g.fill(face); disc(g, 0.13 * s, -1.72 * s, 0.035 * s, C.ochre); disc(g, -0.03 * s, -1.72 * s, 0.035 * s, C.ochre); }
    if (swordOn) sword(g, 0.34 * s, -0.8 * s, sw, 1.7 * s, glow);
    g.restore();
  };
  /** the father: a knight with helmet, round shield and spear */
  const helmet = (g, x, y, r, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); const h = new Path2D(); h.arc(0, 0, r, Math.PI, 0); h.lineTo(r, r * 0.35); h.lineTo(-r, r * 0.35); h.closePath(); cut(g, h, '#8a8a80', [-r * 0.2, r, -r, r * 0.35], r * 0.16); g.fillStyle = INK2; g.fillRect(-r * 0.7, -r * 0.05, r * 1.4, r * 0.14); g.fillStyle = C.red; g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(r * 0.9, -r * 1.6, r * 1.3, -r * 0.6); g.quadraticCurveTo(r * 0.6, -r * 1.05, 0, -r * 0.85); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); g.restore(); };
  const knight = (g, x, y, s, { spear = 0.25, alpha = 1 } = {}) => { g.save(); g.globalAlpha *= alpha; person(g, x, y, s, { col: '#6e6455', mood: -0.2 }); helmet(g, x, y - 1.78 * s, 0.46 * s);
    g.strokeStyle = '#6b4a2c'; g.lineWidth = s * 0.1; g.lineCap = 'round'; const tx = x + 0.5 * s + Math.sin(spear) * 2.4 * s, ty = y - 0.4 * s - Math.cos(spear) * 2.4 * s; g.beginPath(); g.moveTo(x + 0.5 * s, y - 0.4 * s); g.lineTo(tx, ty); g.stroke(); g.save(); g.translate(tx, ty); g.rotate(spear); const tip = RS.poly([[-0.12 * s, 0], [0.12 * s, 0], [0, -0.45 * s]]); g.fillStyle = STEEL; g.fill(tip); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(tip); g.restore();
    const sh = new Path2D(); sh.arc(x - 0.45 * s, y - 0.8 * s, 0.48 * s, 0, 7); cut(g, sh, C.ochre, [x - 0.6 * s, x, y - 1.3 * s, y - 0.3 * s], s * 0.1); g.strokeStyle = C.red; g.lineWidth = s * 0.08; g.beginPath(); g.moveTo(x - 0.45 * s, y - 1.15 * s); g.lineTo(x - 0.45 * s, y - 0.45 * s); g.moveTo(x - 0.75 * s, y - 0.8 * s); g.lineTo(x - 0.15 * s, y - 0.8 * s); g.stroke(); g.restore(); };
  /** a paper demon: lumpy body, horns, glowing eyes, zigzag teeth */
  const demon = (g, x, y, r, seed, t = 0, { alpha = 1 } = {}) => { g.save(); g.globalAlpha *= alpha; y += Math.sin(t * 2 + seed) * r * 0.06;
    for (const d of [-1, 1]) { const h = RS.poly([[x + d * r * 0.35, y - r * 0.7], [x + d * r * 0.75, y - r * 1.45], [x + d * r * 0.6, y - r * 0.55]]); cut(g, h, '#d8c8a0', [x - r, x + r, y - r * 1.5, y - r * 0.5], 6); }
    const b = RS.wobble(RS.circlePts(x, y, r, 18).map(([a, c], i) => i > 9 && i < 17 ? [a, c + (i % 2 ? r * 0.25 : 0)] : [a, c]), r * 0.06, seed, true, 3); cut(g, b, DEMON, [x - r * 0.2, x + r, y - r, y + r * 1.2], r * 0.1);
    for (const d of [-1, 1]) { g.save(); g.shadowColor = 'rgba(255,170,60,.9)'; g.shadowBlur = r * 0.3; g.fillStyle = '#f2b14a'; g.beginPath(); g.ellipse(x + d * r * 0.32, y - r * 0.18, r * 0.17, r * 0.09, d * 0.4, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = C.cream; g.beginPath(); g.moveTo(x - r * 0.42, y + r * 0.25); for (let i = 0; i <= 6; i++) g.lineTo(x - r * 0.42 + i * r * 0.14, y + r * (i % 2 ? 0.42 : 0.25)); g.lineTo(x + r * 0.42, y + r * 0.25); g.closePath(); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); g.restore(); };
  const monastery = (g, x, y, s, light = 0) => { const body = RS.poly([[x - 1.6 * s, y], [x - 1.6 * s, y - 1.6 * s], [x, y - 2.5 * s], [x + 1.6 * s, y - 1.6 * s], [x + 1.6 * s, y]]); cut(g, body, '#e3cfa2', [x - 0.4 * s, x + 1.6 * s, y - 2.5 * s, y], s * 0.12);
    const tower = RS.poly([[x - 0.42 * s, y - 2.0 * s], [x - 0.42 * s, y - 3.4 * s], [x, y - 4.3 * s], [x + 0.42 * s, y - 3.4 * s], [x + 0.42 * s, y - 2.0 * s]]); cut(g, tower, '#d4bd8b', [x, x + 0.42 * s, y - 4.3 * s, y - 2 * s], s * 0.1);
    if (light > 0) { const gr = g.createRadialGradient(x, y - 1.55 * s, 0, x, y - 1.55 * s, s * 2.2); gr.addColorStop(0, `rgba(255,226,150,${0.8 * light})`); gr.addColorStop(1, 'rgba(255,226,150,0)'); g.fillStyle = gr; g.fillRect(x - 3 * s, y - 4 * s, 6 * s, 5 * s); }
    const rose = new Path2D(); rose.arc(x, y - 1.55 * s, 0.42 * s, 0, 7); g.fillStyle = light > 0.3 ? '#ffe39a' : C.ochre; g.fill(rose); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(rose); for (let i = 0; i < 8; i++) { const a = i * 0.785; g.beginPath(); g.moveTo(x, y - 1.55 * s); g.lineTo(x + Math.cos(a) * 0.42 * s, y - 1.55 * s + Math.sin(a) * 0.42 * s); g.lineWidth = 1.5; g.stroke(); }
    const door = new Path2D(); door.moveTo(x - 0.35 * s, y); door.lineTo(x - 0.35 * s, y - 0.7 * s); door.arc(x, y - 0.7 * s, 0.35 * s, Math.PI, 0); door.lineTo(x + 0.35 * s, y); door.closePath(); g.fillStyle = '#3d2f22'; g.fill(door); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(door); };
  const portal = (g, x, y, r, open, t) => { if (open <= 0) return; g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, r * 1.6 * open); gr.addColorStop(0, 'rgba(200,40,40,.55)'); gr.addColorStop(1, 'rgba(200,40,40,0)'); g.fillStyle = gr; g.fillRect(x - r * 2, y - r * 2, r * 4, r * 4);
    for (let i = 0; i < 5; i++) { const rr = r * open * (1 - i * 0.18); const p = RS.wobble(RS.circlePts(x, y, rr, 26).map(([a, b]) => [a, y + (b - y) * 0.42]), rr * 0.05, i + Math.floor(t * 6), true, 2); g.fillStyle = ['#3b2a46', '#2c1f36', '#21172a', '#170f1e', '#0e0912'][i]; g.fill(p); g.strokeStyle = 'rgba(184,67,44,.6)'; g.lineWidth = 2; g.stroke(p); }
    for (const d of [-1, 1]) { g.fillStyle = `rgba(239,43,45,${0.9 * open})`; g.beginPath(); g.ellipse(x + d * r * 0.16, y - r * 0.05, r * 0.07, r * 0.03, d * 0.4, 0, 7); g.fill(); } g.restore(); };
  const slash = (g, x, y, R, a0, a1, q) => { if (q <= 0 || q >= 1) return; g.save(); g.strokeStyle = `rgba(255,250,235,${1 - q})`; g.lineWidth = 10 * (1 - q) + 2; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, R, a0, lerp(a0, a1, Math.min(1, q * 2))); g.stroke(); g.restore(); };
  const dummy = (g, x, y, hit) => { const w = Math.sin(hit * 40) * 0.12 * Math.max(0, 1 - hit * 3); g.save(); g.translate(x, y); g.rotate(w); g.strokeStyle = '#6b4a2c'; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -230); g.moveTo(-80, -150); g.lineTo(80, -150); g.stroke();
    const b = RS.wobble(RS.circlePts(0, -170, 62, 18), 5, 3, true, 3); cut(g, b, '#d9b46a', [-20, 62, -232, -108], 8); g.strokeStyle = C.red; g.lineWidth = 5; g.beginPath(); g.moveTo(-30, -195); g.lineTo(-10, -182); g.moveTo(30, -195); g.lineTo(10, -182); g.moveTo(-22, -150); g.lineTo(22, -150); g.stroke(); g.restore(); };
  const qmark = (g, x, y, size, alpha = 1, rot = 0) => { g.save(); SH(g, 0.35); text(g, '?', x, y, { font: S, weight: 700, size, align: 'center', color: C.red, alpha, rot }); g.restore(); };
  const rain = (g, k, a = 1) => { const r = rng(9); g.save(); g.strokeStyle = `rgba(51,38,28,${0.35 * a})`; g.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = r() * 760, sp = 500 + r() * 300, y = ((r() * 1280 + k.t * sp) % 1300) - 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y + 26); g.stroke(); } g.restore(); };
  const steps = (g, pts, n) => { pts.slice(0, n).forEach(([x, y], i) => { g.fillStyle = 'rgba(51,38,28,.55)'; g.beginPath(); g.ellipse(x + (i % 2 ? 9 : -9), y, 8, 13, 0.2, 0, 7); g.fill(); }); };
  const kid = (g, x, y, s, o = {}) => { person(g, x, y, s, { col: CLOAK, ...o }); if (o.wood) { g.strokeStyle = '#8a6a44'; g.lineWidth = s * 0.12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 0.45 * s, y - 0.8 * s); g.lineTo(x + 0.45 * s + Math.sin(o.wood) * 1.3 * s, y - 0.8 * s - Math.cos(o.wood) * 1.3 * s); g.stroke(); } };

  /** the cover (thumbnail): open the page with ?cover */
  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g, k) => { sky(g, 41); night(g, 0.42); moon(g, 520, 470, 120, 1, 0.9); land(g, 30, 900); portal(g, 360, 1010, 300, 1, 0);
    demon(g, 140, 690, 70, 3, 0.4, { alpha: 0.85 }); demon(g, 600, 740, 54, 5, 1.2, { alpha: 0.75 }); hunter(g, 360, 1000, 150, { sw: 0.35, wave: 0.6, glow: 0.8 });
    g.save(); SH(g, 0.45); text(g, 'ALUCARD', 360, 280, { font: S, weight: 700, size: 112, align: 'center', color: C.red, ls: 8 }); g.restore();
    card(g, 360, 380, 520, 96, C.cream, -0.02); text(g, 'Kenapa ia benci iblis?', 360, 395, { font: S, style: 'italic', weight: 700, size: 42, align: 'center', color: C.ink, rot: -0.02 }); };

  RS.define({
    open: 0.25,
    scenes: [
      // 1. tanya: a hooded hunter faces a demon, the name lands as a title
      (g, k) => { sky(g, 3); night(g, 0.4); land(g, 1, 860); demon(g, 520, 620, 120, 2, k.t); hunter(g, 220, 900, 120, { sw: lerp(-0.2, 0.6, seg(k.u, 0.3, 1.0, 'back')), wave: Math.sin(k.t * 3) * 0.5, glow: 0.4 });
        const n = seg(k.u, wAt(k, 'Alucard') - 0.1, wAt(k, 'Alucard') + 0.3, 'back'); if (n > 0) { g.save(); SH(g, 0.45); text(g, 'ALUCARD', 360, 290, { font: S, weight: 700, size: 104, align: 'center', color: C.red, ls: 8, alpha: clamp(n) }); g.restore(); } },
      // 2. biara: the Monastery of Light, its window lights up on "Light"
      (g, k) => { sky(g, 5); const l = seg(k.u, wAt(k, 'Light') - 0.2, wAt(k, 'Light') + 0.4, 'out3'); g.save(); g.globalAlpha = 0.4 * l; g.strokeStyle = C.ochre; g.lineWidth = 6; for (let i = 0; i < 14; i++) { const a = i * 0.45 + k.t * 0.15; g.beginPath(); g.moveTo(360, 560); g.lineTo(360 + Math.cos(a) * 700, 560 + Math.sin(a) * 700); g.stroke(); } g.restore();
        land(g, 6, 840); monastery(g, 360, 860, 125, l); text(g, 'MONIYAN', 360, 250, { font: S, weight: 700, size: 52, align: 'center', color: C.ink, ls: 14, alpha: seg(k.u, wAt(k, 'Moniyan') - 0.1, wAt(k, 'Moniyan') + 0.3) }); },
      // 3. ayah: the father holds the line, demons pour out of a crack in the ground
      (g, k) => { sky(g, 7); night(g, 0.25); land(g, 8, 820); const ab = seg(k.u, wAt(k, 'Abyss') - 0.3, wAt(k, 'Abyss') + 0.4, 'out3'); portal(g, 560, 860, 150, 0.4 + 0.6 * ab, k.t);
        demon(g, 520, 600, 70, 4, k.t, { alpha: seg(k.u, 0.4, 0.9) }); demon(g, 610, 470, 56, 7, k.t, { alpha: seg(k.u, 1.2, 1.7) }); demon(g, 470, 380, 44, 9, k.t, { alpha: ab });
        knight(g, 230, 900, 78, { spear: 0.6 + Math.sin(k.t * 4) * 0.08 }); for (let i = 0; i < 5; i++) { const q = (k.t * 1.6 + i * 0.2) % 1; disc(g, 380 + i * 14, 560 - q * 60 + i * 9, 5 * (1 - q), C.ochre); } },
      // 4. pergi: the boy at the door, the father walks off and is gone by "kembali"
      (g, k) => { sky(g, 9); land(g, 10, 860); monastery(g, 130, 880, 52); const go = seg(k.u, 0.3, wAt(k, 'kembali'), 'io'); g.save(); g.setLineDash([8, 14]); g.strokeStyle = 'rgba(51,38,28,.45)'; g.lineWidth = 4; g.beginPath(); g.moveTo(230, 900); g.quadraticCurveTo(480, 880, 640, 790); g.stroke(); g.restore();
        const fx = lerp(280, 640, go), fy = lerp(900, 790, go), fs = lerp(60, 18, go); knight(g, fx, fy, fs, { spear: 0.15, alpha: 1 - seg(k.u, wAt(k, 'kembali'), wAt(k, 'kembali') + 0.4) }); kid(g, 200, 905, 34, { mood: -0.5 + 0.4 * (1 - go) }); },
      // 5. gugur: the order's notice, stamped
      (g, k) => { sky(g, 11); card(g, 360, 540, 470, 520, C.cream, 0.02); text(g, 'MAKLUMAT', 360, 370, { font: S, weight: 700, size: 50, align: 'center', color: C.ink, ls: 6 }); text(g, 'Ordo Cahaya', 360, 412, { font: S, style: 'italic', size: 30, align: 'center', color: C.ink });
        g.strokeStyle = 'rgba(51,38,28,.45)'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { const w = seg(k.u, 0.2 + i * 0.12, 0.5 + i * 0.12); g.beginPath(); g.moveTo(180, 470 + i * 42); g.lineTo(180 + (i === 4 ? 220 : 360) * w, 470 + i * 42); g.stroke(); } helmet(g, 470, 720, 40, -0.2);
        stamp(g, 'GUGUR', 330, 700, seg(k.u, wAt(k, 'gugur'), wAt(k, 'gugur') + 0.25, 'out3'), -0.15); },
      // 6. dendam: the boy alone in the rain; on "balas dendam" his face hardens and the red rises
      (g, k) => { sky(g, 13); night(g, 0.35); land(g, 12, 860); const d = seg(k.u, wAt(k, 'balas') - 0.2, wAt(k, 'dendam') + 0.3, 'out3');
        if (d > 0) { const gr = g.createRadialGradient(360, 760, 10, 360, 760, 330); gr.addColorStop(0, `rgba(184,67,44,${0.55 * d})`); gr.addColorStop(1, 'rgba(184,67,44,0)'); g.fillStyle = gr; g.fillRect(0, 380, 720, 600); }
        kid(g, 360, 905, 62, { mood: lerp(-0.6, -1, d), wood: lerp(0.1, 0.5, d) }); rain(g, k, 1 - d * 0.4); for (let i = 0; i < 3; i++) puff(g, 160 + i * 200, 260 + (i % 2) * 30, 64, i + 3); },
      // 7. latihan: sun on "siang", moon on "malam", the post shakes on every hit
      (g, k) => { sky(g, 15); const m = seg(k.u, wAt(k, 'malam') - 0.3, wAt(k, 'malam') + 0.2, 'io'); night(g, 0.4 * m); const sx = lerp(560, 780, m), mx = lerp(-80, 160, m);
        disc(g, sx, 300, 70, C.ochre); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.stroke(); moon(g, mx, 300, 62, 1, m); land(g, 14, 860);
        const hit = (k.u * 3.2) % 1; dummy(g, 470, 900, hit); kid(g, 280, 905, 70, { mood: -0.7, wood: lerp(-0.4, 1.4, Math.abs(Math.sin(k.u * Math.PI * 1.6))) }); },
      // 8. ayunan: the grown hunter slashes paper demons in two
      (g, k) => { sky(g, 17); night(g, 0.2); land(g, 16, 860); const H = [0.8, 1.8, 2.8], X = [470, 560, 640], Y = [560, 690, 470];
        H.forEach((h, i) => { const q = seg(k.u, h, h + 0.5); if (q < 1) { const off = q * 60; g.save(); g.globalAlpha = 1 - q; g.beginPath(); g.rect(0, 0, 720, Y[i]); g.clip(); demon(g, X[i] - off, Y[i] - off * 0.5, 52, i + 3, k.t); g.restore(); g.save(); g.globalAlpha = 1 - q; g.beginPath(); g.rect(0, Y[i], 720, 600); g.clip(); demon(g, X[i] + off, Y[i] + off * 0.5, 52, i + 3, k.t); g.restore(); } slash(g, X[i], Y[i], 90, -2.4, 0.6, seg(k.u, h - 0.1, h + 0.3)); });
        const sw = Math.sin(k.u * 2.4) > 0 ? 1.4 : -0.3; hunter(g, 230, 905, 100, { sw: lerp(-0.3, 1.5, (Math.sin(k.u * Math.PI * 1.0) + 1) / 2), wave: Math.sin(k.t * 3) * 0.6 }); },
      // 9. pemburu: the hunter stands tall, the demons back away
      (g, k) => { sky(g, 19); night(g, 0.45); moon(g, 360, 380, 150, 1, 0.8); land(g, 18, 860); const back = seg(k.u, 0.4, 3.0, 'out3');
        [[110, 620, 60, 2], [610, 600, 66, 4], [80, 420, 40, 6], [650, 420, 44, 8]].forEach(([x, y, r, s], i) => demon(g, x + (x < 360 ? -1 : 1) * back * 90, y - back * 20, r * (1 - back * 0.3), s, k.t, { alpha: 1 - back * 0.7 }));
        hunter(g, 360, 920, 150, { sw: 0.15, wave: Math.sin(k.t * 2.5) * 0.8, glow: 0.7 }); },
      // 10. tanyabesar: tally marks pile up, a question mark grows
      (g, k) => { sky(g, 21); card(g, 260, 520, 360, 420, '#e3cfa2', -0.03); const n = Math.floor(seg(k.u, 0.2, 2.6) * 26); g.strokeStyle = C.ink; g.lineWidth = 6; g.lineCap = 'round';
        for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), j = i % 5, gx = 120 + (grp % 3) * 95, gy = 380 + Math.floor(grp / 3) * 120; g.beginPath(); if (j < 4) { g.moveTo(gx + j * 16, gy); g.lineTo(gx + j * 16, gy + 80); } else { g.moveTo(gx - 8, gy + 70); g.lineTo(gx + 64, gy + 10); } g.stroke(); }
        const q = seg(k.u, wAt(k, 'makin') , wAt(k, 'pertanyaannya') + 0.4, 'out3'); qmark(g, 560, 700, lerp(60, 330, q), clamp(q * 3), 0.08); },
      // 11. mati: the father's helmet and a broken spear on the ground
      (g, k) => { sky(g, 23); night(g, 0.3); land(g, 20, 800); g.strokeStyle = '#6b4a2c'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(230, 870); g.lineTo(350, 840); g.moveTo(380, 850); g.lineTo(520, 880); g.stroke();
        helmet(g, 380, 810, 70, 0.25); qmark(g, 380, 610, 200, seg(k.u, wAt(k, 'mati') - 0.2, wAt(k, 'mati') + 0.2), Math.sin(k.t * 2) * 0.06); },
      // 12. rahasia: the order's records, blacked out, stamped RAHASIA
      (g, k) => { sky(g, 25); monastery(g, 590, 880, 40); card(g, 340, 540, 470, 520, C.cream, -0.02); text(g, 'CATATAN ORDO', 340, 360, { font: S, weight: 700, size: 40, align: 'center', color: C.ink, ls: 4 });
        for (let i = 0; i < 7; i++) { const y = 420 + i * 46, w = [330, 280, 350, 300, 340, 260, 310][i]; g.strokeStyle = 'rgba(51,38,28,.45)'; g.lineWidth = 4; g.beginPath(); g.moveTo(170, y); g.lineTo(170 + w, y); g.stroke(); const b = seg(k.u, 0.6 + i * 0.15, 0.8 + i * 0.15); if (i % 2 === 0 && b > 0) { g.fillStyle = INK2; g.fillRect(180, y - 14, (w - 20) * b, 26); } }
        stamp(g, 'RAHASIA', 360, 720, seg(k.u, wAt(k, 'rahasia'), wAt(k, 'rahasia') + 0.25, 'out3'), -0.12); },
      // 13. sendiri: he walks away from the monastery, alone
      (g, k) => { sky(g, 27); land(g, 22, 840); const w = seg(k.u, 0.2, 3.0, 'lin'), mon = lerp(70, 40, w); monastery(g, lerp(150, 90, w), 870, mon);
        const P = Array.from({ length: 10 }, (_, i) => [260 + i * 40, 905 - i * 6]); steps(g, P, Math.floor(w * 10)); hunter(g, lerp(270, 600, w), 905 - w * 50, lerp(80, 62, w), { sw: -0.6, wave: Math.sin(k.t * 3) * 0.5, back: true }); },
      // 14. jawaban: question marks circle him, one lights up on "jawaban"
      (g, k) => { sky(g, 29); night(g, 0.3); land(g, 24, 860); const j = seg(k.u, wAt(k, 'jawaban') - 0.1, wAt(k, 'jawaban') + 0.4, 'out3');
        for (let i = 0; i < 6; i++) { const a = i * 1.047 + k.t * 0.5, x = 360 + Math.cos(a) * 250, y = 560 + Math.sin(a) * 160; card(g, x, y, 80, 100, i === 2 && j > 0 ? '#ffe39a' : C.cream, Math.sin(a) * 0.15); qmark(g, x, y + 30, 72, 1); }
        hunter(g, 360, 905, 110, { sw: 0.1, glow: j, wave: Math.sin(k.t * 3) * 0.5 }); demon(g, 600, 820, 40, 5, k.t, { alpha: 0.6 }); },
      // 15. abyss: footprints lead to the portal, which opens on "Abyss"
      (g, k) => { sky(g, 31); night(g, 0.55); land(g, 26, 800); const o = seg(k.u, wAt(k, 'Abyss') - 0.3, wAt(k, 'Abyss') + 0.4, 'out3'); portal(g, 440, 760, 220, 0.3 + 0.7 * o, k.t);
        const P = Array.from({ length: 12 }, (_, i) => [90 + i * 26, 930 - i * 14]); steps(g, P, Math.floor(seg(k.u, 0.2, 2.0) * 12)); hunter(g, 150, 940, 70, { sw: -0.4, back: true, wave: Math.sin(k.t * 3) * 0.4 }); },
      // 16. komentar: hidup atau gugur? tell us below
      (g, k) => { sky(g, 33); helmet(g, 360, 420, 80, 0); const a = seg(k.u, wAt(k, 'hidup') - 0.1, wAt(k, 'hidup') + 0.2, 'back'), c = seg(k.u, wAt(k, 'Tulis') - 0.1, wAt(k, 'Tulis') + 0.3, 'back');
        if (a > 0) { g.save(); g.translate(200, 600); g.scale(a, a); card(g, 0, 0, 230, 120, C.teal, -0.04); text(g, 'HIDUP', 0, 16, { font: S, weight: 700, size: 46, align: 'center', color: C.cream }); g.restore(); g.save(); g.translate(520, 600); g.scale(a, a); card(g, 0, 0, 230, 120, C.red, 0.05); text(g, 'GUGUR', 0, 16, { font: S, weight: 700, size: 46, align: 'center', color: C.cream }); g.restore(); text(g, 'atau', 360, 615, { font: S, style: 'italic', size: 34, align: 'center', color: C.ink, alpha: clamp(a) }); }
        if (c > 0) { g.save(); g.translate(360, 800); g.scale(c, c); const p = new Path2D(); p.roundRect(-170, -60, 340, 110, 26); p.moveTo(-40, 50); p.lineTo(-80, 100); p.lineTo(0, 50); cut(g, p, C.cream, [-60, 170, -60, 100], 11); text(g, 'tulis di komentar', 0, 8, { font: S, style: 'italic', weight: 700, size: 34, align: 'center', color: C.red }); g.restore(); } },
    ],
    transition: 'page', transDur: 0.5,
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'epic', bpm: 84, ui: 'snap', cut: 'swish', bed: 0.2,
      extra: [{ t: wAbs(0, 'Alucard') - 0.1, k: 'stinger', vol: 0.35 }, { t: wAbs(1, 'Light') - 0.1, k: 'chime', notes: [67, 72, 76], vol: 0.3 }, { t: wAbs(2, 'Abyss') - 0.2, k: 'boom', size: 0.8, vol: 0.4 },
        { t: wAbs(4, 'gugur'), k: 'thud', vol: 0.55 }, { t: STORY.beats[5].t + 0.2, k: 'rumble', dur: 2.5, vol: 0.25 },
        ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: STORY.beats[6].t + i / 3.2, k: 'snap', pitch: 0.7, vol: 0.3 })).filter((c) => c.t < STORY.beats[7].t),
        ...[0.8, 1.8, 2.8].map((h) => ({ t: STORY.beats[7].t + h - 0.1, k: 'whoosh', dur: 0.3, up: true, vol: 0.4 })),
        { t: STORY.beats[8].t + 0.3, k: 'riser', dur: 2.4, vol: 0.25 }, { t: wAbs(10, 'mati'), k: 'bonk', vol: 0.35 }, { t: wAbs(11, 'rahasia'), k: 'thud', vol: 0.55 },
        { t: wAbs(13, 'jawaban'), k: 'sparkle', vol: 0.3 }, { t: wAbs(14, 'Abyss') - 0.2, k: 'boom', size: 1, vol: 0.45 }, { t: wAbs(15, 'Tulis') - 0.1, k: 'pop', vol: 0.35 }] },
  });
})();
