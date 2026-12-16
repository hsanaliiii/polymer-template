// Itachi dan UU Perampasan Aset: satire in the annotated collage look, 16:9 (1280 x 720). Engraved paper cut-outs on an old star chart.
// Palette, engraving, chart, box and caption follow the collage-annotated pack; every figure and building here is new and original.
// The shinobi is a generic cloaked figure with crows (no Naruto design: no eye pattern, no headband, no cloud cloak). Officials are faceless.
(() => {
  const { seg, lerp, clamp, rng, text, disc } = RS, S = 'Georgia, "Times New Roman", serif', M = 'Consolas, monospace', W = RS.W, H = RS.H, CX = W / 2;
  const C = { bg: '#efdcb4', ink: '#33261c', red: '#b8432c', ochre: '#c98f35', teal: '#3f6f6c', cream: '#f1e4c6', box: '#ef2b2d', green: '#5f7a4a', navy: '#2b3346', suit: '#3d3b46' };
  const SH = (g, a = 0.45) => { g.shadowColor = `rgba(40,24,10,${a})`; g.shadowOffsetX = 5; g.shadowOffsetY = 7; g.shadowBlur = 6; };

  /** engraving: parallel ink lines, closer and thicker towards the shadow side, clipped to the shape */
  const engrave = (g, path, x0, x1, y0, y1, step = 9) => { g.save(); g.clip(path); g.strokeStyle = C.ink; for (let x = x1; x > x0; ) { const q = (x - x0) / (x1 - x0); g.globalAlpha = 0.18 + q * 0.5; g.lineWidth = 0.7 + q * 2; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); x -= step * (0.45 + (1 - q) * 1.3); } g.restore(); };
  /** a cut-out: shadowed fill, engraving, ink outline */
  const cut = (g, path, fill, [x0, x1, y0, y1], step) => { g.save(); SH(g); g.fillStyle = fill; g.fill(path); g.restore(); engrave(g, path, x0, x1, y0, y1, step); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(path); };

  const chart = (seed) => RS.cache('chart' + seed, (g, w, h) => {
    g.fillStyle = C.bg; g.fillRect(0, 0, w, h); const r = rng(seed); g.strokeStyle = 'rgba(70,46,22,.3)'; g.lineWidth = 2; const cx = 640 + (r() - 0.5) * 300, cy = 980;
    for (let i = 1; i < 18; i++) { g.beginPath(); g.arc(cx, cy, i * 88, 0, 7); g.stroke(); }
    for (let i = 0; i < 40; i++) { const a = (i / 40) * RS.TAU; g.globalAlpha = 0.6; g.beginPath(); g.moveTo(cx + Math.cos(a) * 88, cy + Math.sin(a) * 88); g.lineTo(cx + Math.cos(a) * 1800, cy + Math.sin(a) * 1800); g.stroke(); } g.globalAlpha = 1;
    for (let i = 0; i < 70; i++) { const x = r() * w, y = 20 + r() * 520, s = 4 + r() * 7; g.fillStyle = 'rgba(70,46,22,.55)'; g.fill(RS.poly([0, 1, 2, 3, 4, 5, 6, 7].map((j) => [x + Math.cos(j * 0.785) * (j % 2 ? s * 0.35 : s), y + Math.sin(j * 0.785) * (j % 2 ? s * 0.35 : s)]))); }
    RS.grain(g, 0.18, 0, { blend: 'multiply', scale: 2 }); RS.vignette(g, 0.3, '90,50,14');
  });
  /** two engraved hills, a separate layer so things can sit behind them */
  const hills = (seed, top = 470) => RS.cache('hills' + seed + top, (g) => {
    for (const [y, c, a] of [[top, '#b99a64', 30], [top + 60, '#8f7c4c', 20]]) {
      const p = [[-20, H + 20], [-20, y]]; for (let i = 0; i <= 22; i++) p.push([i * 62, y + RS.noise(i * 0.9, y + seed) * a]); p.push([W + 20, H + 20]); const path = RS.wobble(p, 4, 3 + seed, true, 2);
      g.save(); g.shadowColor = 'rgba(40,24,10,.45)'; g.shadowBlur = 10; g.shadowOffsetY = -5; g.fillStyle = c; g.fill(path); g.restore();
      g.save(); g.clip(path); g.strokeStyle = 'rgba(51,38,28,.4)'; g.lineWidth = 2; for (let v = y - 50; v < H; v += 11) { g.beginPath(); for (let x = 0; x <= W; x += 24) g.lineTo(x, v + RS.noise(x * 0.01, v) * 14); g.stroke(); } g.restore();
    }
  });
  const sky = (g, seed) => g.drawImage(chart(seed % 12), 0, 0), land = (g, seed, top = 470) => g.drawImage(hills(seed % 8, top), 0, 0);
  const night = (g, a) => { g.fillStyle = `rgba(28,20,38,${a})`; g.fillRect(0, 0, W, H); };
  const redworld = (g, a) => { g.fillStyle = `rgba(150,30,24,${a})`; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; };

  /** the moon: engraved disc with craters. glow 0..1 */
  const moon = (g, x, y, r, glow = 0, col = C.cream) => {
    if (glow > 0) { const gr = g.createRadialGradient(x, y, r * 0.8, x, y, r * 2.6); gr.addColorStop(0, `rgba(240,200,120,${0.5 * glow})`); gr.addColorStop(1, 'rgba(240,200,120,0)'); g.fillStyle = gr; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
    const body = new Path2D(); body.arc(x, y, r, 0, 7); cut(g, body, col, [x - r * 0.2, x + r, y - r, y + r], r * 0.1);
    g.save(); g.clip(body); g.strokeStyle = C.ink; g.lineWidth = 2; for (const [a, b, c] of [[-0.45, -0.35, 0.16], [0.42, 0.32, 0.12], [-0.1, 0.58, 0.09], [0.55, -0.45, 0.07]]) { g.beginPath(); g.arc(x + a * r, y + b * r, c * r, 0, 7); g.fillStyle = 'rgba(201,143,53,.35)'; g.fill(); g.stroke(); } g.restore();
  };

  /** a paper person, feet at (x, y). mood -1 sad .. 1 happy, arms 0..1 raised, face false = faceless */
  const COLS = [C.teal, C.red, C.ochre, '#5b4a7a', C.green, C.red, C.ochre, C.teal];
  const person = (g, x, y, s, { col = C.teal, mood = 0, arms = 0, face = true, sign = null, turn = 0 } = {}) => {
    g.save(); g.translate(x, y);
    if (arms > 0 || sign) { g.strokeStyle = C.ink; g.lineWidth = s * 0.16; g.lineCap = 'round'; for (const d of [-1, 1]) { const a = lerp(0.35, 2.6, sign ? 1 : arms) * d; g.beginPath(); g.moveTo(d * 0.3 * s, -1.15 * s); g.lineTo(d * 0.3 * s + Math.sin(a) * 0.75 * s, -1.15 * s - Math.cos(a) * 0.75 * s * (arms > 0.5 || sign ? 1 : -1)); g.stroke(); } }
    if (sign) { g.strokeStyle = '#6b4a2c'; g.lineWidth = s * 0.1; g.beginPath(); g.moveTo(0, -1.6 * s); g.lineTo(0, -2.6 * s); g.stroke(); card(g, 0, -3.0 * s, s * 2.2, s * 0.9, C.cream, Math.sin(x) * 0.08); text(g, sign, 0, -2.86 * s, { font: S, weight: 700, size: s * 0.42, align: 'center', color: C.red }); }
    const torso = RS.poly([[-0.5 * s, 0], [0.5 * s, 0], [0.33 * s, -1.3 * s], [-0.33 * s, -1.3 * s]]); cut(g, torso, col, [-0.1 * s, 0.5 * s, -1.4 * s, 0], s * 0.13);
    const hy = -1.72 * s, head = new Path2D(); head.arc(0, hy, 0.4 * s, 0, 7); cut(g, head, C.cream, [0, 0.4 * s, hy - 0.4 * s, hy + 0.4 * s], s * 0.1);
    if (face) { g.strokeStyle = C.ink; g.lineWidth = Math.max(1.6, s * 0.07); g.lineCap = 'round'; for (const d of [-1, 1]) disc(g, d * 0.15 * s + turn * 0.1 * s, hy - 0.05 * s, 0.05 * s, C.ink);
      g.beginPath(); g.moveTo(-0.14 * s + turn * 0.1 * s, hy + 0.17 * s); g.quadraticCurveTo(turn * 0.1 * s, hy + 0.17 * s + mood * 0.16 * s, 0.14 * s + turn * 0.1 * s, hy + 0.17 * s); g.stroke(); }
    g.restore();
  };
  /** a faceless official: dark suit, cream shirt, red tie, blank head */
  const suit = (g, x, y, s, { arms = 0, nod = 0, col = C.suit, hold = null } = {}) => {
    g.save(); g.translate(x, y);
    g.strokeStyle = col; g.lineWidth = s * 0.2; g.lineCap = 'round'; for (const d of [-1, 1]) { const a = lerp(0.3, 2.4, d > 0 ? arms : 0) * d; g.beginPath(); g.moveTo(d * 0.36 * s, -1.15 * s); g.lineTo(d * 0.36 * s + Math.sin(a) * 0.75 * s, -1.15 * s - Math.cos(a) * 0.75 * s * (arms > 0.5 && d > 0 ? 1 : -1)); g.stroke(); }
    g.fillStyle = '#1e1712'; g.fillRect(-0.3 * s, -0.3 * s, 0.22 * s, 0.3 * s); g.fillRect(0.08 * s, -0.3 * s, 0.22 * s, 0.3 * s);
    const torso = RS.poly([[-0.48 * s, -0.25 * s], [0.48 * s, -0.25 * s], [0.4 * s, -1.35 * s], [-0.4 * s, -1.35 * s]]); cut(g, torso, col, [0, 0.48 * s, -1.4 * s, -0.25 * s], s * 0.12);
    g.fillStyle = C.cream; g.beginPath(); g.moveTo(-0.16 * s, -1.35 * s); g.lineTo(0.16 * s, -1.35 * s); g.lineTo(0, -0.95 * s); g.fill(); g.fillStyle = C.red; g.beginPath(); g.moveTo(-0.05 * s, -1.3 * s); g.lineTo(0.05 * s, -1.3 * s); g.lineTo(0.07 * s, -0.85 * s); g.lineTo(0, -0.78 * s); g.lineTo(-0.07 * s, -0.85 * s); g.fill();
    const hy = -1.78 * s + nod * 0.06 * s, head = new Path2D(); head.ellipse(0, hy, 0.34 * s, 0.4 * s, 0, 0, 7); cut(g, head, '#e4d2ad', [0, 0.34 * s, hy - 0.4 * s, hy + 0.4 * s], s * 0.1);
    g.fillStyle = '#2a211a'; g.beginPath(); g.ellipse(0, hy - 0.22 * s, 0.35 * s, 0.2 * s, 0, Math.PI, 0); g.fill();
    if (hold) { card(g, 0.85 * s, -1.4 * s, s * 0.9, s * 0.6, C.cream, 0.1); text(g, hold, 0.85 * s, -1.33 * s, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.ink }); }
    g.restore();
  };

  /** the shinobi: dark cloak with a high collar, dark hair, eyes closed unless `eyes` (0..1, two plain red dots) */
  const shinobi = (g, x, y, s, { dir = 1, eyes = 0, wave = 0, arm = 0, read = 0, crowOn = true, t = 0 } = {}) => {
    g.save(); g.translate(x, y); g.scale(dir, 1);
    const cloak = RS.poly([[-0.46 * s, -1.42 * s], [0.46 * s, -1.42 * s], [0.66 * s + wave * 0.12 * s, 0], [-0.7 * s - wave * 0.2 * s, 0]]); cut(g, cloak, C.navy, [-0.1 * s, 0.7 * s, -1.5 * s, 0], s * 0.12);
    g.strokeStyle = C.red; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(-0.2 * s, -1.0 * s); g.lineTo(0.2 * s, -1.0 * s); g.stroke();   // a red sash, nothing more
    if (arm > 0 || read > 0) { g.strokeStyle = C.navy; g.lineWidth = s * 0.2; g.lineCap = 'round'; const a = read > 0 ? 1.3 : lerp(0.3, 2.2, arm); g.beginPath(); g.moveTo(0.36 * s, -1.2 * s); g.lineTo(0.36 * s + Math.sin(a) * 0.7 * s, -1.2 * s - Math.cos(a) * 0.7 * s); g.stroke(); disc(g, 0.36 * s + Math.sin(a) * 0.72 * s, -1.2 * s - Math.cos(a) * 0.72 * s, s * 0.1, '#e4d2ad'); }
    const collar = RS.poly([[-0.42 * s, -1.38 * s], [0.42 * s, -1.38 * s], [0.34 * s, -1.75 * s], [-0.34 * s, -1.75 * s]]); cut(g, collar, '#3a4560', [0, 0.42 * s, -1.75 * s, -1.38 * s], s * 0.1);
    const hy = -1.95 * s, head = new Path2D(); head.ellipse(0.02 * s, hy, 0.3 * s, 0.36 * s, 0, 0, 7); cut(g, head, '#e4d2ad', [0.02 * s, 0.32 * s, hy - 0.36 * s, hy + 0.36 * s], s * 0.1);
    const hair = new Path2D(); hair.moveTo(-0.36 * s, hy + 0.3 * s); hair.quadraticCurveTo(-0.42 * s, hy - 0.5 * s, 0.05 * s, hy - 0.45 * s); hair.quadraticCurveTo(0.42 * s, hy - 0.42 * s, 0.36 * s, hy - 0.05 * s);
    hair.lineTo(0.22 * s, hy - 0.2 * s); hair.lineTo(0.12 * s, hy - 0.08 * s); hair.lineTo(0.02 * s, hy - 0.22 * s); hair.lineTo(-0.12 * s, hy - 0.06 * s); hair.lineTo(-0.2 * s, hy - 0.2 * s); hair.lineTo(-0.26 * s, hy + 0.3 * s); hair.closePath(); g.fillStyle = '#1e1a22'; g.fill(hair); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(hair);
    g.strokeStyle = C.ink; g.lineWidth = Math.max(1.6, s * 0.035); g.lineCap = 'round';
    for (const d of [-1, 1]) { const ex = 0.06 * s + d * 0.13 * s, ey = hy + 0.02 * s; if (eyes > 0.05) { g.save(); g.shadowColor = `rgba(230,40,30,${eyes})`; g.shadowBlur = s * 0.25 * eyes; disc(g, ex, ey, s * 0.055, '#d8261d'); g.restore(); } else { g.beginPath(); g.moveTo(ex - 0.06 * s, ey); g.lineTo(ex + 0.06 * s, ey); g.stroke(); } }
    if (read > 0) { g.save(); g.translate(0.95 * s, -1.25 * s); g.rotate(-0.1); const p = RS.poly([[-0.4 * s, -0.3 * s], [0.4 * s, -0.3 * s], [0.4 * s, 0.3 * s], [-0.4 * s, 0.3 * s]]); cut(g, p, C.cream, [-0.4 * s, 0.4 * s, -0.3 * s, 0.3 * s], 7); g.strokeStyle = 'rgba(51,38,28,.5)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-0.3 * s, -0.15 * s + i * 0.1 * s); g.lineTo(0.3 * s, -0.15 * s + i * 0.1 * s); g.stroke(); } g.restore(); }
    g.restore();
    if (crowOn) crow(g, x - dir * 0.5 * s, y - 1.5 * s, s * 0.32, t * 1.5, dir);
  };
  /** a paper crow. flap: time-ish value */
  const crow = (g, x, y, s, flap = 0, dir = 1, flying = false) => {
    g.save(); g.translate(x, y); g.scale(dir, 1); const w = flying ? Math.sin(flap * 9) : 0.15 * Math.sin(flap * 2);
    const body = new Path2D(); body.ellipse(0, 0, 0.6 * s, 0.34 * s, -0.2, 0, 7); g.fillStyle = '#1b1a20'; g.fill(body);
    g.beginPath(); g.moveTo(-0.5 * s, 0.05 * s); g.lineTo(-1.0 * s, 0.25 * s); g.lineTo(-0.9 * s, -0.05 * s); g.closePath(); g.fill();
    const hd = new Path2D(); hd.arc(0.55 * s, -0.25 * s, 0.24 * s, 0, 7); g.fill(hd); g.fillStyle = '#5a4a3a'; g.beginPath(); g.moveTo(0.75 * s, -0.3 * s); g.lineTo(1.05 * s, -0.2 * s); g.lineTo(0.75 * s, -0.15 * s); g.fill();
    disc(g, 0.6 * s, -0.3 * s, 0.05 * s, '#d9c79b');
    g.fillStyle = '#26242c'; g.beginPath(); g.moveTo(-0.2 * s, -0.1 * s); g.lineTo(0.3 * s, -0.15 * s); g.lineTo(-0.1 * s - 0.2 * s, -0.15 * s - w * 0.9 * s); g.closePath(); g.fill();
    if (!flying) { g.strokeStyle = '#1b1a20'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0.3 * s); g.lineTo(0, 0.55 * s); g.stroke(); }
    g.restore();
  };

  const card = (g, x, y, w, h, fill, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.wobble([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 2, 5, true, 6); cut(g, p, fill, [-w * 0.1, w / 2, -h / 2, h / 2], 11); g.restore(); };
  /** a card with a line of text, scaled in by q */
  const tag = (g, s, x, y, q = 1, { fill = C.cream, color = C.ink, size = 34, rot = 0, w = null, style = '', h = null } = {}) => { if (q <= 0) return; g.save(); g.translate(x, y); g.scale(lerp(0.4, 1, RS.E.back(clamp(q))), lerp(0.4, 1, RS.E.back(clamp(q)))); g.globalAlpha *= clamp(q * 3);
    g.font = `${style} 700 ${size}px ${S}`; const tw = w || g.measureText(s).width + size * 1.1; card(g, 0, 0, tw, h || size * 1.9, fill, rot); text(g, s, 0, size * 0.36, { font: S, weight: 700, style, size, align: 'center', color, rot }); g.restore(); };
  const cross = (g, x, y, r, q) => { if (q <= 0) return; g.save(); g.strokeStyle = C.red; g.lineWidth = Math.max(8, r * 0.18); g.lineCap = 'round'; const a = clamp(q * 2), b = clamp(q * 2 - 1); g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { g.moveTo(x + r, y - r); g.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } g.stroke(); g.restore(); };
  const check = (g, x, y, r, q, col = C.teal) => { if (q <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = r * 0.22; g.lineCap = 'round'; g.lineJoin = 'round'; const a = clamp(q * 2), b = clamp(q * 2 - 1); g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r + r * 0.6 * a, y + r * 0.6 * a); if (b > 0) g.lineTo(x - r * 0.4 + r * 1.4 * b, y + r * 0.6 - r * 1.4 * b); g.stroke(); g.restore(); };
  const stamp = (g, s, x, y, q, rot = -0.2, size = 52) => { if (q <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(lerp(1.6, 1, q), lerp(1.6, 1, q)); g.globalAlpha = clamp(q * 1.5); g.font = `700 ${size}px ${S}`; const w = g.measureText(s).width + size * 0.9; g.strokeStyle = C.red; g.lineWidth = 5; g.strokeRect(-w / 2, -size * 0.75, w, size * 1.5); text(g, s, 0, size * 0.36, { font: S, weight: 700, size, align: 'center', color: C.red, ls: 3 }); g.restore(); };
  const qmark = (g, x, y, size, alpha = 1, rot = 0) => { if (alpha <= 0) return; g.save(); SH(g, 0.35); text(g, '?', x, y, { font: S, weight: 700, size, align: 'center', color: C.red, alpha: clamp(alpha), rot }); g.restore(); };
  const puff = (g, x, y, r, i) => { const pts = RS.circlePts(x, y, r, 40).map(([a, b], j) => { const z = 1 + 0.16 * Math.abs(Math.sin(j * 0.55 + i)); return [x + (a - x) * z, y + (b - y) * z]; }), p = RS.wobble(pts, 2, i, true, 3); cut(g, p, i % 3 ? C.cream : '#dccaa4', [x - r * 0.1, x + r * 1.1, y - r * 1.2, y + r * 1.2], r * 0.16); };
  /** a document: title, ruled lines that write themselves (q), optional struck line index */
  const doc = (g, x, y, w, h, title, q = 1, { rot = 0, sub = null, n = 6, fill = C.cream, size = 30 } = {}) => { g.save(); g.translate(x, y); g.rotate(rot); card(g, 0, 0, w, h, fill); text(g, title, 0, -h / 2 + size * 1.5, { font: S, weight: 700, size, align: 'center', color: C.ink, ls: 2 });
    if (sub) text(g, sub, 0, -h / 2 + size * 2.5, { font: S, style: 'italic', size: size * 0.62, align: 'center', color: C.ink });
    const y0 = -h / 2 + size * (sub ? 3.3 : 2.6), dy = (h / 2 - 30 - y0) / Math.max(1, n - 1); g.strokeStyle = 'rgba(51,38,28,.45)'; g.lineWidth = 4; for (let i = 0; i < n; i++) { const a = clamp(q * n - i); if (a <= 0) break; g.beginPath(); g.moveTo(-w / 2 + 40, y0 + i * dy); g.lineTo(-w / 2 + 40 + (w - 80) * (i === n - 1 ? 0.6 : 1) * a, y0 + i * dy); g.stroke(); } g.restore(); };
  /** a gavel; swing 0 = raised, 1 = down */
  const gavel = (g, x, y, s, swing) => { g.save(); g.translate(x, y); const blk = new Path2D(); blk.roundRect(-0.9 * s, 0.05 * s, 1.8 * s, 0.35 * s, 6); cut(g, blk, '#7a5434', [-0.9 * s, 0.9 * s, 0, 0.4 * s], 8);
    g.save(); g.translate(0.9 * s, -0.4 * s); g.rotate(lerp(-0.9, 0.12, swing)); g.strokeStyle = '#6b4a2c'; g.lineWidth = s * 0.14; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-1.4 * s, 0); g.stroke(); const hd = new Path2D(); hd.roundRect(-1.7 * s, -0.35 * s, 0.6 * s, 0.7 * s, 8); cut(g, hd, '#8a5f3a', [-1.7 * s, -1.1 * s, -0.35 * s, 0.35 * s], 6); g.restore(); g.restore(); };
  /** scales of justice; tilt -1..1 (positive = right pan lower) */
  const scales = (g, x, y, s, tilt, L = '', R = '') => { g.save(); g.translate(x, y); g.strokeStyle = C.ink; g.lineWidth = s * 0.06; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -1.6 * s); g.moveTo(-0.5 * s, 0); g.lineTo(0.5 * s, 0); g.stroke(); disc(g, 0, -1.65 * s, s * 0.08, C.ochre);
    const a = tilt * 0.3, bx = Math.cos(a) * 1.3 * s, by = Math.sin(a) * 1.3 * s; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(-bx, -1.6 * s - by); g.lineTo(bx, -1.6 * s + by); g.stroke();
    for (const [d, lab] of [[-1, L], [1, R]]) { const px = d * bx, py = -1.6 * s + d * by; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py); g.lineTo(px - 0.4 * s, py + 0.8 * s); g.moveTo(px, py); g.lineTo(px + 0.4 * s, py + 0.8 * s); g.stroke(); const pan = new Path2D(); pan.ellipse(px, py + 0.82 * s, 0.48 * s, 0.13 * s, 0, 0, Math.PI); pan.closePath(); cut(g, pan, C.ochre, [px - 0.5 * s, px + 0.5 * s, py + 0.8 * s, py + 0.95 * s], 6); if (lab) tag(g, lab, px, py + 0.55 * s, 1, { size: s * 0.2, fill: d < 0 ? C.cream : '#e3cfa2' }); }
    g.restore(); };
  const magnifier = (g, x, y, r, rot = 0.7) => { g.save(); g.translate(x, y); g.strokeStyle = '#6b4a2c'; g.lineWidth = r * 0.22; g.lineCap = 'round'; g.beginPath(); g.moveTo(Math.cos(rot) * r, Math.sin(rot) * r); g.lineTo(Math.cos(rot) * r * 2.1, Math.sin(rot) * r * 2.1); g.stroke(); g.fillStyle = 'rgba(220,235,235,.35)'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = C.ink; g.lineWidth = r * 0.12; g.stroke(); g.restore(); };
  const house = (g, x, y, s, col = C.ochre) => { const b = RS.poly([[x - s, y], [x - s, y - s * 1.1], [x, y - s * 1.9], [x + s, y - s * 1.1], [x + s, y]]); cut(g, b, col, [x - s * 0.2, x + s, y - s * 1.9, y], s * 0.2); g.fillStyle = '#3d2f22'; g.fillRect(x - s * 0.25, y - s * 0.7, s * 0.5, s * 0.7); };
  const car = (g, x, y, s, col) => { g.save(); g.translate(x, y); g.scale(s, s); RS.rr(g, -40, -22, 80, 30, 8, col); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); RS.rr(g, -22, -38, 44, 20, 6, C.cream); g.stroke(); disc(g, -24, 10, 9, C.ink); disc(g, 24, 10, 9, C.ink); g.restore(); };
  const bag = (g, x, y, s, col = C.red) => { g.save(); g.translate(x, y); g.strokeStyle = C.ink; g.lineWidth = s * 0.08; g.beginPath(); g.arc(0, -0.55 * s, 0.32 * s, Math.PI, 0); g.stroke(); const b = RS.poly([[-0.6 * s, -0.55 * s], [0.6 * s, -0.55 * s], [0.7 * s, 0.3 * s], [-0.7 * s, 0.3 * s]]); cut(g, b, col, [-0.2 * s, 0.7 * s, -0.55 * s, 0.3 * s], 7); g.restore(); };
  const note = (g, x, y, s, rot = 0, label = '') => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.poly([[-s, -s * 0.45], [s, -s * 0.45], [s, s * 0.45], [-s, s * 0.45]]); cut(g, p, '#a7b98a', [-s, s, -s * 0.45, s * 0.45], 6); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.ellipse(0, 0, s * 0.28, s * 0.3, 0, 0, 7); g.stroke(); if (label) text(g, label, 0, s * 0.12, { font: S, weight: 700, size: s * 0.32, align: 'center', color: C.ink }); g.restore(); };
  const coin = (g, x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, 7); cut(g, p, C.ochre, [x - r * 0.2, x + r, y - r, y + r], 5); text(g, 'Rp', x, y + r * 0.3, { font: S, weight: 700, size: r * 0.8, align: 'center', color: C.ink }); };
  /** generic parliament: wide hall with columns and a green split dome */
  const parliament = (g, x, y, s, fire = 0) => { const base = RS.poly([[x - 2.6 * s, y], [x - 2.6 * s, y - 0.9 * s], [x + 2.6 * s, y - 0.9 * s], [x + 2.6 * s, y]]); cut(g, base, '#e3cfa2', [x - 0.5 * s, x + 2.6 * s, y - 0.9 * s, y], s * 0.14);
    g.strokeStyle = C.ink; g.lineWidth = 3; for (let i = -9; i <= 9; i++) { g.beginPath(); g.moveTo(x + i * 0.26 * s, y - 0.12 * s); g.lineTo(x + i * 0.26 * s, y - 0.78 * s); g.stroke(); }
    for (const d of [-1, 1]) { const h = new Path2D(); h.moveTo(x + d * 0.08 * s, y - 0.9 * s); h.quadraticCurveTo(x + d * 0.2 * s, y - 2.0 * s, x + d * 1.5 * s, y - 0.9 * s); h.closePath(); cut(g, h, C.green, [x + (d < 0 ? -1.5 : 0.08) * s, x + (d < 0 ? -0.08 : 1.5) * s, y - 2 * s, y - 0.9 * s], s * 0.12); } };
  /** generic court: pediment over columns */
  const court = (g, x, y, s, label = '') => { const step = RS.poly([[x - 1.7 * s, y], [x - 1.7 * s, y - 0.15 * s], [x + 1.7 * s, y - 0.15 * s], [x + 1.7 * s, y]]); cut(g, step, '#d4bd8b', [x, x + 1.7 * s, y - 0.2 * s, y], 8);
    for (let i = -3; i <= 3; i++) { const c = new Path2D(); c.rect(x + i * 0.46 * s - 0.11 * s, y - 1.25 * s, 0.22 * s, 1.1 * s); cut(g, c, C.cream, [x + i * 0.46 * s - 0.11 * s, x + i * 0.46 * s + 0.11 * s, y - 1.25 * s, y - 0.15 * s], 5); }
    const roof = RS.poly([[x - 1.75 * s, y - 1.25 * s], [x + 1.75 * s, y - 1.25 * s], [x, y - 1.95 * s]]); cut(g, roof, '#e3cfa2', [x, x + 1.75 * s, y - 1.95 * s, y - 1.25 * s], 9); if (label) text(g, label, x, y - 1.36 * s, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.ink, ls: 2 }); };
  /** an illusion: red and ink rings turning around (x, y) */
  const spiral = (g, x, y, R, t, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; for (let i = 10; i > 0; i--) { const r = (R * i) / 10, p = RS.wobble(RS.circlePts(x, y, r, 40).map(([px, py], j) => { const q = j / 40 * RS.TAU + t * (i % 2 ? 0.6 : -0.5); return [x + Math.cos(q) * r * (1 + 0.04 * Math.sin(q * 3 + i)), y + Math.sin(q) * r * 0.62]; }), 2, i, true, 2); g.fillStyle = i % 2 ? '#8e241c' : '#1e1712'; g.fill(p); } g.restore(); };
  const stopwatch = (g, x, y, r, ang) => { const f = new Path2D(); f.arc(x, y, r, 0, 7); cut(g, f, C.cream, [x - r * 0.2, x + r, y - r, y + r], 8); RS.rr(g, x - r * 0.15, y - r * 1.3, r * 0.3, r * 0.25, 4, C.ochre); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
    for (let i = 0; i < 12; i++) { const a = i * 0.5236; g.beginPath(); g.moveTo(x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8); g.lineTo(x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92); g.stroke(); } g.strokeStyle = C.red; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(ang) * r * 0.75, y - Math.cos(ang) * r * 0.75); g.stroke(); disc(g, x, y, 5, C.ink); };
  const flame = (g, x, y, s, t) => { for (const [c, k] of [['#c9471f', 1], ['#e88a2a', 0.66], ['#f5d36b', 0.36]]) { const w = Math.sin(t * 9 + k * 5) * 0.08 * s; g.fillStyle = c; g.beginPath(); g.moveTo(x - 0.5 * s * k, y); g.quadraticCurveTo(x - 0.6 * s * k, y - 0.7 * s * k, x + w, y - 1.4 * s * k); g.quadraticCurveTo(x + 0.6 * s * k, y - 0.7 * s * k, x + 0.5 * s * k, y); g.closePath(); g.fill(); } };
  const bubble = (g, x, y, w, h, s, q, { size = 30, color = C.ink, tail = -1 } = {}) => { if (q <= 0) return; g.save(); g.translate(x, y); const z = lerp(0.3, 1, RS.E.back(clamp(q))); g.scale(z, z); const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, 24); p.moveTo(tail * w * 0.2, h / 2 - 2); p.lineTo(tail * w * 0.32, h / 2 + 36); p.lineTo(tail * w * 0.05, h / 2 - 2); cut(g, p, C.cream, [-w * 0.1, w / 2, -h / 2, h / 2 + 30], 11);
    String(s).split('\n').forEach((l, i, a) => text(g, l, 0, size * 0.36 + (i - (a.length - 1) / 2) * size * 1.2, { font: S, style: 'italic', weight: 700, size, align: 'center', color })); g.restore(); };
  const scroll = (g, x, y, w, h, open, rows = 0, title = '') => { const ww = w * clamp(open); const p = RS.poly([[x - ww / 2, y - h / 2], [x + ww / 2, y - h / 2], [x + ww / 2, y + h / 2], [x - ww / 2, y + h / 2]]); if (ww > 4) cut(g, p, C.cream, [x - ww / 2, x + ww / 2, y - h / 2, y + h / 2], 12);
    for (const d of [-1, 1]) { const r = new Path2D(); r.roundRect(x + d * ww / 2 - 16, y - h / 2 - 16, 32, h + 32, 12); cut(g, r, '#d4bd8b', [x + d * ww / 2 - 16, x + d * ww / 2 + 16, y - h / 2 - 16, y + h / 2 + 16], 5); }
    if (open > 0.6 && title) text(g, title, x, y - h / 2 + 46, { font: S, weight: 700, size: 30, align: 'center', color: C.ink, ls: 2, alpha: clamp((open - 0.6) * 3) }); };
  const village = (g, seed, k, n = 7) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = 120 + i * (1040 / (n - 1)) + (r() - 0.5) * 40; house(g, x, 470 + r() * 20, 34 + r() * 14, [C.ochre, '#d4bd8b', C.teal, '#c9a36a'][i % 4]); } };
  const lantern = (g, x, y, s, on = 1) => { g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - s * 1.2); g.lineTo(x, y - s * 0.6); g.stroke(); if (on > 0) { const gr = g.createRadialGradient(x, y, 0, x, y, s * 2.5); gr.addColorStop(0, `rgba(255,200,110,${0.5 * on})`); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(x - s * 3, y - s * 3, s * 6, s * 6); } const p = new Path2D(); p.ellipse(x, y, s * 0.45, s * 0.6, 0, 0, 7); cut(g, p, C.red, [x - s * 0.1, x + s * 0.45, y - s * 0.6, y + s * 0.6], 5); };
  const eye = (g, x, y, r, open = 1) => { if (open <= 0) return; g.save(); g.translate(x, y); g.scale(1, open); const p = new Path2D(); p.moveTo(-r, 0); p.quadraticCurveTo(0, -r * 0.8, r, 0); p.quadraticCurveTo(0, r * 0.8, -r, 0); p.closePath(); cut(g, p, C.cream, [-r, r, -r, r], 6); disc(g, 0, 0, r * 0.34, C.ink); g.restore(); };
  const arrow = (g, x0, y0, x1, y1, q = 1, col = C.ink, w = 5) => { if (q <= 0) return; const x = lerp(x0, x1, clamp(q)), y = lerp(y0, y1, clamp(q)), a = Math.atan2(y1 - y0, x1 - x0); g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(x + Math.cos(a) * 16, y + Math.sin(a) * 16); g.lineTo(x + Math.cos(a + 2.4) * 16, y + Math.sin(a + 2.4) * 16); g.lineTo(x + Math.cos(a - 2.4) * 16, y + Math.sin(a - 2.4) * 16); g.fill(); g.restore(); };
  const big = (g, s, x, y, size, q = 1, col = C.ink, o = {}) => { if (q <= 0) return; g.save(); SH(g, 0.35); text(g, s, x, y, { font: S, weight: 700, size, align: 'center', color: col, ls: o.ls ?? 4, alpha: clamp(q * 2), style: o.style || '' }); g.restore(); };

  /** seconds into the beat (wAt) or into the video (wAbs) where the word starting with `w` is spoken (n = which occurrence) */
  const findW = (ws, w, n = 0) => ws.filter((q) => q.word.toLowerCase().replace(/[^0-9a-z-]/g, '').startsWith(w.toLowerCase()))[n];
  const miss = (window.__miss = window.__miss || {}), wAt = (k, w, n = 0) => { const x = findW(k.words, w, n); if (!x) miss[k.beat.id + ':' + w] = 1; return x ? x.start - k.beat.t : 1; }, wAbs = (i, w, n = 0) => { const x = findW(STORY.beats[i].words, w, n); if (!x) miss[i + ':' + w] = 1; return x ? x.start : STORY.beats[i].t + 1; };
  /** q from the moment word `w` is spoken, over d seconds */
  const on = (k, w, d = 0.35, pre = 0.05, n = 0) => seg(k.u, wAt(k, w, n) - pre, wAt(k, w, n) - pre + d, 'out3');

  /** caption card that grows with the spoken words. Same line layout as RS.caption, which then draws the words on top */
  const CAP = { font: S, style: 'italic', size: 36, weight: 700, y: 652, color: C.ink, hi: C.red, maxw: 1060 }, BOXC = { px: 22, py: 10, sw: 2, grow: 0.1, lead: 0.1 };
  const growBox = (g, k, o) => {
    const ws = k.words; if (!ws.length || k.t < ws[0].start - BOXC.lead) return; let size = o.size; while (size >= 34 && !RS.fits(g, k, { ...o, size })) size *= 0.94;
    g.save(); g.font = `${o.style} ${o.weight} ${size}px ${o.font}`; const sp = size * 0.27, lh = size * 1.18, maxw = o.maxw, lines = [[]]; let w = 0;
    for (const c of ws) { const m = g.measureText(c.word).width; if (w + m > maxw && lines[lines.length - 1].length) { lines.push([]); w = 0; } lines[lines.length - 1].push({ s: c.word, m, c }); w += m + sp; }
    if (lines.length === 2) { const all = lines.flat(), wide = (l) => l.reduce((n, q) => n + q.m + sp, -sp); let best = 1e9; for (let i = 1; i < all.length; i++) { const a = wide(all.slice(0, i)), b = wide(all.slice(i)), cost = Math.max(a, b) + (a > maxw || b > maxw ? 1e6 : 0) + (all[i].c.key && all[i - 1].c.key ? 400 : 0) + (/[.,?]$/.test(all[i - 1].s) ? -60 : 0); if (cost < best) { best = cost; lines[0] = all.slice(0, i); lines[1] = all.slice(i); } } }
    const top = o.y - ((lines.length - 1) * lh) / 2, { px, py } = BOXC, rects = [];
    lines.forEach((l, li) => { const lw = l.reduce((n, q) => n + q.m + sp, -sp), X0 = CX - lw / 2; let end = X0, X = X0;
      for (const q of l) { const f = clamp((k.t - q.c.start + BOXC.lead) / BOXC.grow); if (f > 0) end = X + q.m * RS.E.out3(f); X += q.m + sp; }
      if (end > X0) rects.push([X0 - px, top + li * lh - lh / 2 - py, end - X0 + px * 2, lh + py * 2 - (li < lines.length - 1 ? py * 2 - 6 : 0)]); });
    if (!rects.length) { g.restore(); return; }
    rects.forEach((r, i) => { if (i) { r[1] -= py - 6; r[3] += py - 6; } });
    g.save(); SH(g); g.fillStyle = C.cream; for (const r of rects) g.fillRect(...r); g.restore();
    g.strokeStyle = C.ink; g.lineWidth = BOXC.sw; for (const r of rects) g.strokeRect(...r);
    g.fillStyle = C.cream; for (const r of rects) g.fillRect(r[0] + 1.5, r[1] + 1.5, r[2] - 3, r[3] - 3);
    g.restore();
  };

  // ===== the cover (thumbnail): open the page with ?cover ===========================================================================
  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g, k) => { sky(g, 7); night(g, 0.35); moon(g, 1040, 150, 90, 0.9, '#e9b8a0'); land(g, 3, 500); parliament(g, 900, 520, 110);
    for (let i = 0; i < 5; i++) crow(g, 620 + i * 90, 120 + (i % 2) * 50, 26, i, -1, true);
    shinobi(g, 330, 610, 150, { eyes: 1, wave: 0.6, crowOn: true, t: 1 });
    g.save(); SH(g, 0.5); text(g, 'ITACHI', 330, 110, { font: S, weight: 700, size: 104, align: 'center', color: C.red, ls: 10 }); g.restore();
    tag(g, 'vs UU Perampasan Aset', 330, 190, 1, { size: 40, rot: -0.02 }); tag(g, 'pasal harta tak wajar dicoret', 900, 600, 1, { size: 34, fill: C.red, color: C.cream, rot: 0.03 }); stamp(g, 'SATIRE', 1120, 340, 1, 0.18, 34); };

  const B = (id) => STORY.beats.findIndex((b) => b.id === id);
  RS.define({
    open: 0.25, creep: 0.045,   // a slow push-in on every scene, so the pauses between sentences never sit still
    scenes: [
      // 0 buka: a cloaked shinobi over a quiet village at night reads a newspaper from Indonesia
      (g, k) => { sky(g, 1); night(g, 0.4); moon(g, 1050, 140, 70, 0.8); land(g, 1, 470); village(g, 4, k); const n = on(k, 'Itachi', 0.4); big(g, 'ITACHI', 640, 120, 92, n, C.red, { ls: 10 });
        shinobi(g, 640, 560, 150, { read: seg(k.u, wAt(k, 'membaca') - 0.2, wAt(k, 'membaca') + 0.3), wave: Math.sin(k.t * 2) * 0.5, t: k.t }); tag(g, 'BERITA: INDONESIA', 930, 330, on(k, 'Indonesia'), { size: 30, rot: 0.04 }); },
      // 1 judul: the headline lands, HAM stamped on it
      (g, k) => { sky(g, 2); doc(g, 640, 300, 820, 480, 'KABAR NUSANTARA', seg(k.u, 0.2, 2.5), { n: 5, size: 34, rot: -0.01 });
        tag(g, 'DPR coret aturan PEMISKINAN KORUPTOR', 640, 250, on(k, 'mencoret', 0.4), { size: 36, fill: '#e3cfa2' }); stamp(g, 'alasan: HAM', 800, 420, on(k, 'hak', 0.3), -0.12, 46); },
      // 2 tanya: the shinobi in profile, a question mark grows beside him
      (g, k) => { sky(g, 3); night(g, 0.25); land(g, 2, 480); shinobi(g, 470, 560, 170, { wave: Math.sin(k.t * 2) * 0.4, t: k.t }); qmark(g, 820, 420, lerp(80, 320, on(k, 'lakukan', 0.5)), on(k, 'apa'), Math.sin(k.t * 2) * 0.06); },
      // 3 satire: two cards, fiction and fact
      (g, k) => { sky(g, 4); tag(g, 'SATIRE', 380, 250, on(k, 'satire'), { size: 62, fill: C.teal, color: C.cream, rot: -0.05 }); tag(g, 'tokoh fiksi', 380, 360, on(k, 'tokoh'), { size: 32, style: 'italic' });
        tag(g, 'BERITA NYATA', 900, 250, on(k, 'nyata'), { size: 62, fill: C.red, color: C.cream, rot: 0.04 }); tag(g, '19 November 2026', 900, 360, on(k, 'nyata', 0.5, -0.3), { size: 32, style: 'italic' }); },
      // 4 luruskan: a crooked line is pulled straight, a magnifier sweeps over it
      (g, k) => { sky(g, 5); const q = on(k, 'luruskan', 1.4); g.strokeStyle = C.ink; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); for (let x = 200; x <= 1080; x += 10) g.lineTo(x, 300 + Math.sin(x * 0.03) * 70 * (1 - q)); g.stroke();
        magnifier(g, lerp(260, 1000, seg(k.u, 0.3, k.beat.d - 0.3, 'io')), 300, 70); tag(g, 'FAKTA DULU', 640, 470, on(k, 'faktanya'), { size: 44, fill: C.ochre, rot: -0.02 }); },
      // 5 jenius: scrolls orbit the shinobi
      (g, k) => { sky(g, 6); land(g, 3, 480); for (let i = 0; i < 6; i++) { const a = i * 1.047 + k.t * 0.5; scroll(g, 640 + Math.cos(a) * 340, 290 + Math.sin(a) * 120, 80, 50, 1); }
        shinobi(g, 640, 540, 150, { wave: Math.sin(k.t * 2) * 0.4, t: k.t }); tag(g, 'jenius', 640, 100, on(k, 'jenius'), { size: 44, fill: C.ochre }); },
      // 6 dibenci: villagers turn their backs, the village stays safe behind him
      (g, k) => { sky(g, 7); land(g, 4, 470); village(g, 2, k); const q = on(k, 'dibenci', 0.6); shinobi(g, 640, 560, 130, { wave: 0.3, t: k.t, crowOn: false }); crow(g, 520, 330, 30, k.t, 1, true);
        [[300, 1], [400, 1], [880, -1], [980, -1]].forEach(([x, d], i) => person(g, x + d * q * -20, 580, 50, { col: COLS[i], mood: lerp(0, -1, q), turn: d * lerp(0, -1, q) })); stamp(g, 'DIBENCI', 640, 160, q, -0.1, 42); },
      // 7 beban: power is a stone on his shoulders
      (g, k) => { sky(g, 8); land(g, 5, 480); const q = on(k, 'beban', 0.4); tag(g, 'hak istimewa', 300, 170, on(k, 'hak', 0.3), { size: 34, fill: '#e3cfa2' }); cross(g, 300, 170, 60, on(k, 'istimewa', 0.4, -0.2));
        const sy = lerp(-100, 270, q); const st = new Path2D(); st.roundRect(470, sy - 70, 340, 140, 18); cut(g, st, '#9a9082', [470, 810, sy - 70, sy + 70], 9); text(g, 'KEKUASAAN', 640, sy + 14, { font: S, weight: 700, size: 40, align: 'center', color: C.ink, ls: 4 });
        shinobi(g, 640, 560, 120, { t: k.t, crowOn: false, arm: q }); },
      // 8 melindungi: a wide cloak shelters the small ones
      (g, k) => { sky(g, 9); night(g, 0.2); land(g, 6, 480); const q = on(k, 'melindungi', 0.6); if (q > 0) { g.save(); g.globalAlpha = q; g.strokeStyle = C.ochre; g.lineWidth = 10; g.beginPath(); g.arc(640, 560, 300, Math.PI, 0); g.stroke(); g.restore(); }
        shinobi(g, 640, 560, 160, { arm: q, t: k.t }); for (let i = 0; i < 4; i++) person(g, 470 + i * 110 + (i > 1 ? 60 : 0), 570, 34, { col: COLS[i + 2], mood: lerp(-0.4, 0.8, q) });
        tag(g, 'yang kuat', 300, 150, on(k, 'kuat'), { size: 32 }); tag(g, 'yang lemah', 980, 150, on(k, 'lemah'), { size: 32 }); },
      // 9 simpan: the principle is rolled up and tucked away
      (g, k) => { sky(g, 10); const q = seg(k.u, wAt(k, 'Simpan'), wAt(k, 'Simpan') + 0.8, 'io'); scroll(g, 640, 300, 640, 200, 1 - q * 0.9, 0, 'yang kuat melindungi yang lemah'); tag(g, 'ingat ini', 640, 480, on(k, 'nanti'), { size: 36, fill: C.ochre, rot: 0.03 }); },
      // 10 ruu: the draft bill bounces between desks while the years count
      (g, k) => { sky(g, 11); land(g, 6, 500); parliament(g, 640, 500, 110); const y = Math.round(lerp(2008, 2026, seg(k.u, wAt(k, 'bergulir'), wAt(k, 'tahun') + 0.2, 'io')));
        const b = Math.abs(Math.sin(k.u * 3)); doc(g, lerp(300, 980, (Math.sin(k.u * 1.6) + 1) / 2), 220 - b * 60, 220, 150, 'RUU', 1, { sub: 'Perampasan Aset', n: 2, size: 26, rot: Math.sin(k.u * 3) * 0.2 });
        big(g, String(y), 640, 110, 84, on(k, 'bergulir'), C.red); },
      // 11 rahasia: a short bar for a ninja's secret, a long one for the bill
      (g, k) => { sky(g, 1); const a = on(k, 'Delapan', 1.2), b = on(k, 'rahasia', 0.6); text(g, 'RUU Perampasan Aset', 160, 200, { font: S, weight: 700, size: 34, color: C.ink }); RS.rr(g, 160, 220, 960 * a, 60, 8, C.red); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); text(g, '± 18 tahun', 160 + 960 * a, 205, { font: S, weight: 700, size: 30, color: C.red, alpha: a, align: 'right' });
        text(g, 'rahasia sang shinobi', 160, 380, { font: S, weight: 700, size: 34, color: C.ink, alpha: clamp(b * 3) }); RS.rr(g, 160, 400, 960 * 0.42 * b, 60, 8, C.navy); g.stroke(); text(g, 'lebih singkat', 180 + 960 * 0.42 * b, 445, { font: S, style: 'italic', size: 30, color: C.ink, alpha: b }); },
      // 12 sah: date card, then the gavel comes down
      (g, k) => { sky(g, 2); land(g, 7, 500); parliament(g, 960, 500, 80); tag(g, '19 NOVEMBER 2026', 420, 150, on(k, '19'), { size: 44, fill: C.cream, rot: -0.03 }); const sw = seg(k.u, wAt(k, 'mengesahkannya') - 0.25, wAt(k, 'mengesahkannya') + 0.05, 'in3');
        gavel(g, 440, 400, 110, sw); stamp(g, 'DISAHKAN', 960, 170, on(k, 'mengesahkannya', 0.3, -0.05), 0.12, 44); },
      // 13 dicoret: the law stays, one article is struck out
      (g, k) => { sky(g, 3); doc(g, 640, 300, 640, 500, 'UU PERAMPASAN ASET', 1, { n: 7, size: 34 }); check(g, 960, 110, 46, on(k, 'tidak', 0.5)); text(g, 'tidak dihapus', 1060, 200, { font: S, style: 'italic', weight: 700, size: 36, align: 'center', color: C.teal, alpha: on(k, 'dihapus') });
        const q = on(k, 'dicoret', 0.5); tag(g, 'pasal harta tak wajar', 640, 390, 1, { size: 30, fill: '#e3cfa2' }); if (q > 0) { g.strokeStyle = C.red; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(450, 392); g.lineTo(450 + 380 * q, 384); g.stroke(); } },
      // 14 illicit: the term and its plain meaning, a money bag swells
      (g, k) => { sky(g, 4); tag(g, 'ILLICIT ENRICHMENT', 640, 120, on(k, 'Namanya'), { size: 54, fill: C.cream, rot: -0.02 }); arrow(g, 640, 180, 640, 250, on(k, 'atau', 0.5)); tag(g, 'kekayaan yang tidak wajar', 640, 300, on(k, 'peningkatan'), { size: 40, fill: C.ochre, style: 'italic' });
        const z = lerp(0.6, 1.5, on(k, 'tidak', 0.6, 0.05, 0)); bag(g, 640, 540, 90 * z, C.green); },
      // 15 gampang: a pinned note
      (g, k) => { sky(g, 5); const q = on(k, 'Gampangnya', 0.5); tag(g, 'GAMPANGNYA:', 640, 280, q, { size: 64, fill: C.ochre, rot: -0.04 }); disc(g, 640, 220, 12 * clamp(q * 2), C.red); },
      // 16 gaji: an official and his payslip (a made-up example)
      (g, k) => { sky(g, 6); land(g, 8, 500); suit(g, 400, 560, 130, { nod: Math.sin(k.t * 2) }); doc(g, 840, 260, 380, 260, 'SLIP GAJI', 1, { n: 0, size: 32 });
        big(g, 'Rp 20 juta', 840, 300, 50, on(k, 'juta'), C.red, { ls: 1 }); text(g, '/ bulan', 840, 350, { font: S, style: 'italic', size: 30, align: 'center', color: C.ink, alpha: on(k, 'sebulan') }); tag(g, 'contoh saja', 840, 450, on(k, 'misalnya'), { size: 26, style: 'italic' }); },
      // 17 harta: five houses, ten cars, a bag that costs a motorbike
      (g, k) => { sky(g, 7); land(g, 1, 480); const h = on(k, 'lima', 0.6), c = on(k, 'sepuluh', 0.8), b = on(k, 'motor', 0.4);
        for (let i = 0; i < 5; i++) if (h * 5 > i) house(g, 120 + i * 105, 330, 40, [C.ochre, C.teal, '#d4bd8b', C.red, '#c9a36a'][i]); tag(g, '× 5', 340, 400, h, { size: 30 });
        for (let i = 0; i < 10; i++) if (c * 10 > i) car(g, 700 + (i % 5) * 110, 300 + Math.floor(i / 5) * 70, 0.9, COLS[i % 8]); tag(g, '× 10', 920, 460, c, { size: 30 });
        if (b > 0) { bag(g, 640, 560, 70 * b, C.red); tag(g, '= harga motor', 820, 540, b, { size: 28, style: 'italic' }); } suit(g, 160, 600, 60, {}); },
      // 18 darimana: the magnifier finds the pile, the state asks
      (g, k) => { sky(g, 8); land(g, 2, 500); for (let i = 0; i < 3; i++) house(g, 520 + i * 90, 470, 36); for (let i = 0; i < 4; i++) car(g, 520 + i * 70, 500, 0.7, COLS[i]); bag(g, 830, 500, 50);
        magnifier(g, lerp(1050, 650, seg(k.u, 0.2, 1.6, 'io')), 380, 110); tag(g, 'NEGARA', 220, 300, on(k, 'negara'), { size: 40, fill: C.teal, color: C.cream }); bubble(g, 300, 160, 400, 110, 'dari mana semua ini?', on(k, 'dari', 0.5), { size: 34, tail: -1 }); },
      // 19 dirampas: what cannot be explained slides into the state's box
      (g, k) => { sky(g, 9); land(g, 3, 500); const q = seg(k.u, wAt(k, 'dirampas') - 0.4, wAt(k, 'dirampas') + 0.6, 'io'); RS.rr(g, 860, 330, 300, 170, 10, '#7a6a55'); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke(); text(g, 'KAS NEGARA', 1010, 430, { font: S, weight: 700, size: 34, align: 'center', color: C.cream });
        for (let i = 0; i < 3; i++) house(g, lerp(250 + i * 90, 940 + i * 60, q), lerp(470, 380, q), 36 * (1 - q * 0.4)); bag(g, lerp(560, 1060, q), lerp(480, 380, q), 50 * (1 - q * 0.4)); tag(g, 'tak bisa dijelaskan?', 380, 170, on(k, 'tidak'), { size: 32, style: 'italic' }); },
      // 20 senjata: the rule as a paper blade against the coin pile
      (g, k) => { sky(g, 10); land(g, 4, 500); const q = on(k, 'memiskinkan', 1.2); const n = Math.round(lerp(14, 3, q)); for (let i = 0; i < n; i++) coin(g, 860 + (i % 5) * 46 - (Math.floor(i / 5) % 2) * 23, 470 - Math.floor(i / 5) * 40, 24);
        g.save(); g.translate(420, 330); g.rotate(-0.5 + on(k, 'senjata', 0.4) * 0.3); const bl = RS.poly([[-20, 120], [20, 120], [14, -160], [0, -190], [-14, -160]]); cut(g, bl, '#e7e2d4', [-20, 20, -190, 120], 6); RS.rr(g, -60, 110, 120, 20, 6, C.ochre); g.restore();
        tag(g, 'aturan harta tak wajar', 420, 520, on(k, 'Aturan'), { size: 28 }); },
      // 21 hilang: the blade slot in the law is empty
      (g, k) => { sky(g, 11); doc(g, 640, 300, 640, 500, 'UU PERAMPASAN ASET', 1, { n: 7, size: 34 }); const q = on(k, 'tidak', 0.7); g.save(); g.globalAlpha = 1 - q; tag(g, 'pasal harta tak wajar', 640, 390, 1, { size: 30, fill: '#e3cfa2' }); g.restore();
        if (q > 0) { g.save(); g.setLineDash([10, 8]); g.strokeStyle = C.red; g.lineWidth = 3; g.strokeRect(470, 360, 340, 60); g.restore(); tag(g, 'tidak masuk', 640, 470, q, { size: 34, fill: C.red, color: C.cream, rot: -0.04 }); } },
      // 22 alasan: why?
      (g, k) => { sky(g, 1); const q = on(k, 'alasannya', 0.5); qmark(g, 640, 360, lerp(80, 300, q), q, Math.sin(k.t * 3) * 0.06); tag(g, 'ALASANNYA?', 640, 470, q, { size: 46, fill: C.ochre }); },
      // 23 asing: a faceless chair at the podium points to two other countries
      (g, k) => { sky(g, 2); land(g, 5, 500); const p = new Path2D(); p.rect(160, 420, 200, 130); cut(g, p, '#7a5434', [160, 360, 420, 550], 8); suit(g, 260, 440, 70, { arms: on(k, 'menyebut', 0.6) }); tag(g, 'Ketua Komisi III', 260, 250, on(k, 'Ketua'), { size: 28 });
        tag(g, 'AMERIKA SERIKAT', 720, 200, on(k, 'Amerika'), { size: 34, fill: C.cream }); tag(g, 'INGGRIS', 1040, 200, on(k, 'Inggris'), { size: 34, fill: C.cream }); tag(g, 'tidak menerapkan', 880, 330, on(k, 'menerapkan'), { size: 34, fill: C.red, color: C.cream, rot: 0.03 }); },
      // 24 ham: the scales tip under "HAM"
      (g, k) => { sky(g, 3); const q = on(k, 'bertentangan', 0.8); scales(g, 640, 520, 180, lerp(0, 1, q), 'aturan', 'HAM'); tag(g, 'hak asasi manusia', 640, 110, on(k, 'hak'), { size: 38, fill: C.ochre }); },
      // 25 acara: procedure, not punishment
      (g, k) => { sky(g, 4); const a = on(k, 'acara', 0.4), b = on(k, 'hukuman', 0.4); doc(g, 420, 290, 360, 300, 'HUKUM ACARA', 1, { n: 4, size: 30, rot: -0.03 }); check(g, 420, 400, 40, a);
        doc(g, 880, 290, 360, 300, 'HUKUMAN', 1, { n: 4, size: 30, rot: 0.03, fill: '#e3cfa2' }); cross(g, 880, 290, 80, b); tag(g, 'alasan kedua', 640, 90, on(k, 'Alasan'), { size: 30 }); },
      // 26 jujur: to be fair, the debate is real
      (g, k) => { sky(g, 5); scales(g, 640, 520, 160, Math.sin(k.t * 1.5) * 0.4); bubble(g, 640, 130, 560, 110, 'bukan omong kosong', on(k, 'kosong', 0.5), { size: 40 }); tag(g, 'jujur saja', 300, 300, on(k, 'jujur'), { size: 32, style: 'italic' }); },
      // 27 praduga: innocent until the gavel says otherwise
      (g, k) => { sky(g, 6); land(g, 6, 500); person(g, 420, 560, 80, { col: C.teal, mood: 0.3 }); tag(g, 'TIDAK BERSALAH', 420, 230, on(k, 'tidak', 0.4), { size: 34, fill: C.teal, color: C.cream });
        gavel(g, 900, 420, 90, seg(k.u, wAt(k, 'terbukti') - 0.25, wAt(k, 'terbukti'), 'in3')); tag(g, '... sampai terbukti', 900, 200, on(k, 'sampai'), { size: 32, style: 'italic' }); },
      // 28 beban-bukti: the burden of proof slides from the state to the official
      (g, k) => { sky(g, 7); land(g, 7, 500); const q = seg(k.u, wAt(k, 'membalik') - 0.1, wAt(k, 'membalik') + 0.9, 'io'); tag(g, 'NEGARA', 250, 520, 1, { size: 30, fill: C.teal, color: C.cream }); suit(g, 1030, 560, 80);
        const x = lerp(250, 1030, q), st = new Path2D(); st.roundRect(x - 90, 300 - 50, 180, 100, 14); cut(g, st, '#9a9082', [x - 90, x + 90, 250, 350], 8); text(g, 'BEBAN BUKTI', x, 310, { font: S, weight: 700, size: 24, align: 'center', color: C.ink });
        arrow(g, 360, 200, 920, 200, q, C.red); tag(g, 'harta saya bersih', 1030, 140, on(k, 'bersih'), { size: 28, style: 'italic' }); },
      // 29 disalahgunakan: the tool turned on a rival
      (g, k) => { sky(g, 8); land(g, 8, 500); const q = on(k, 'disalahgunakan', 0.8); suit(g, 380, 560, 90, { col: '#4a3a2c' }); suit(g, 900, 560 + q * 30, 90, { col: '#3d4a5a' }); magnifier(g, lerp(380, 820, q), 300, 70, 2.4);
        if (q > 0.5) { g.save(); g.translate(900, 540); g.rotate((q - 0.5) * 0.5); g.restore(); } tag(g, 'lawan politik', 900, 190, on(k, 'lawan'), { size: 30 }); stamp(g, 'AWAS', 640, 140, on(k, 'Tanpa'), -0.08, 40); },
      // 30 pegiat: activists with placards
      (g, k) => { sky(g, 9); land(g, 1, 500); const q = on(k, 'terima', 0.6); for (let i = 0; i < 6; i++) person(g, 200 + i * 175, 570 - (i % 2) * 10, 52, { col: COLS[i], mood: -0.6, sign: q > 0 && i % 2 === 0 ? 'TOLAK' : null, arms: q });
        tag(g, 'pegiat antikorupsi', 640, 90, on(k, 'pegiat'), { size: 34, fill: C.ochre }); },
      // 31 icw: both reasons crossed out
      (g, k) => { sky(g, 10); tag(g, 'ICW', 640, 100, on(k, 'Indonesia'), { size: 56, fill: C.cream }); tag(g, 'Indonesia Corruption Watch', 640, 170, on(k, 'Corruption'), { size: 26, style: 'italic' });
        tag(g, '“dianggap melanggar HAM”', 400, 340, 1, { size: 30 }); tag(g, '“cuma hukum acara”', 880, 340, 1, { size: 30 }); cross(g, 400, 340, 60, on(k, 'menolak', 0.4)); cross(g, 880, 340, 60, on(k, 'menolak', 0.4, -0.25)); },
      // 32 selektif: scissors cut the one article that reaches officials
      (g, k) => { sky(g, 11); const q = on(k, 'selektif', 0.6), h = on(k, 'hilang', 0.6); ['pasal A', 'pasal B', 'pasal untuk pejabat', 'pasal C'].forEach((s, i) => { const y = 140 + i * 95, gone = i === 2 ? h : 0; g.save(); g.globalAlpha = 1 - gone; tag(g, s, 640 + gone * 160, y + gone * 40, 1, { size: 32, fill: i === 2 ? '#e3cfa2' : C.cream, w: 520 }); g.restore(); });
        if (q > 0) { g.save(); g.translate(lerp(300, 380, q), 330); g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(-60, -40); g.lineTo(50, 10); g.moveTo(-60, 40); g.lineTo(50, -10); g.stroke(); disc(g, -70, -46, 16, C.red); disc(g, -70, 46, 16, C.red); g.restore(); } tag(g, 'SELEKTIF?', 1080, 120, q, { size: 34, fill: C.red, color: C.cream, rot: 0.06 }); },
      // 33 tiga: three numbered cards
      (g, k) => { sky(g, 1); for (let i = 0; i < 3; i++) tag(g, String(i + 1), 360 + i * 280, 300, on(k, 'tiga', 0.4, 0.05 - i * 0.15), { size: 120, w: 200, h: 240, fill: [C.cream, '#e3cfa2', C.ochre][i], rot: (i - 1) * 0.06 }); tag(g, 'catatan ICW', 640, 90, on(k, 'ICW'), { size: 32 }); },
      // 34 surut: the law starts today; old cases sit behind a wall
      (g, k) => { sky(g, 2); g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(100, 380); g.lineTo(1180, 380); g.stroke(); const q = on(k, 'surut', 0.5);
        for (let i = 0; i < 4; i++) doc(g, 180 + i * 110, 290, 90, 110, 'kasus', 1, { n: 2, size: 18, rot: (i - 1.5) * 0.08, fill: '#d6c49c' }); const wy = lerp(-200, 380, q); const wall = new Path2D(); wall.rect(640, wy - 260, 40, 260); cut(g, wall, C.red, [640, 680, wy - 260, wy], 6);
        tag(g, 'UU berlaku', 900, 300, on(k, 'Pertama'), { size: 32, fill: C.teal, color: C.cream }); arrow(g, 760, 380, 1120, 380, on(k, 'Pertama', 0.8)); tag(g, 'kasus lama sulit disentuh', 380, 470, on(k, 'kasus'), { size: 30, style: 'italic' }); },
      // 35 miliar: the bar jumps from 100 million to 1 billion
      (g, k) => { sky(g, 3); const a = on(k, 'seratus', 0.5), b = on(k, 'satu', 0.9); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(200, 520); g.lineTo(1100, 520); g.stroke();
        RS.rr(g, 330, 520 - 40 * a, 160, 40 * a, 6, C.teal); g.stroke(); text(g, 'Rp100 juta', 410, 500 - 40 * a, { font: S, weight: 700, size: 30, align: 'center', color: C.ink, alpha: a }); RS.rr(g, 780, 520 - 330 * b, 160, 330 * b, 6, C.red); g.stroke(); text(g, 'Rp1 miliar', 860, 500 - 330 * b, { font: S, weight: 700, size: 34, align: 'center', color: C.red, alpha: b });
        tag(g, 'batas perampasan tanpa putusan pidana', 400, 140, on(k, 'batas'), { size: 28 }); arrow(g, 500, 470, 760, 300, b, C.red); },
      // 36 eksekutif: the asset office on puppet strings
      (g, k) => { sky(g, 4); land(g, 2, 500); court(g, 640, 500, 120, 'PENGELOLA ASET'); const q = on(k, 'eksekutif', 0.6); const hy = lerp(-120, 90, q); const hand = new Path2D(); hand.roundRect(520, hy - 40, 240, 70, 30); cut(g, hand, '#e4d2ad', [520, 760, hy - 40, hy + 30], 8); text(g, 'EKSEKUTIF', 640, hy + 8, { font: S, weight: 700, size: 26, align: 'center', color: C.ink, ls: 3 });
        g.strokeStyle = 'rgba(51,38,28,.7)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(560 + i * 55, hy + 30); g.lineTo(480 + i * 110, 300 + Math.sin(k.t * 3 + i) * 6); g.stroke(); } tag(g, 'kendali eksekutif?', 1000, 120, q, { size: 30, fill: C.red, color: C.cream }); },
      // 37 mk: papers fly to the Constitutional Court
      (g, k) => { sky(g, 5); land(g, 3, 500); court(g, 900, 500, 150, 'MAHKAMAH KONSTITUSI'); const q = seg(k.u, wAt(k, 'menggugatnya') - 0.3, wAt(k, 'Konstitusi') + 0.3, 'io');
        for (let i = 0; i < 4; i++) { const p = clamp(q * 1.4 - i * 0.12); g.save(); g.globalAlpha = 1 - seg(p, 0.85, 1); doc(g, lerp(220, 900, p), lerp(380, 440, p) - Math.sin(p * Math.PI) * 160 + i * 14, 110, 80, 'uji materi', 1, { n: 1, size: 14, rot: p * 0.5 }); g.restore(); } for (let i = 0; i < 4; i++) person(g, 140 + i * 80, 570, 40, { col: COLS[i], arms: q }); },
      // 38 bayangkan: back to the shinobi, reading all of it
      (g, k) => { sky(g, 6); night(g, 0.35); moon(g, 1060, 130, 60, 0.7); land(g, 4, 480); shinobi(g, 640, 560, 160, { read: 1, t: k.t, wave: Math.sin(k.t * 2) * 0.3 }); for (let i = 0; i < 3; i++) doc(g, 260 + i * 50, 260 + i * 40, 160, 120, 'BERITA', 1, { n: 2, size: 18, rot: -0.2 + i * 0.1 }); },
      // 39 diam: a long silence, three dots and a clock
      (g, k) => { sky(g, 7); night(g, 0.4); shinobi(g, 460, 560, 150, { t: k.t, crowOn: true, wave: 0.1 }); const d = Math.floor(seg(k.u, wAt(k, 'diam') - 0.1, wAt(k, 'diam') + 0.9) * 3); text(g, '.'.repeat(d), 820, 300, { font: S, weight: 700, size: 120, align: 'center', color: C.ink });
        stopwatch(g, 900, 430, 70, seg(k.u, wAt(k, 'Lama'), k.beat.d) * 12); },
      // 40 siapa: who is really protected? a shield hangs between a citizen and an official
      (g, k) => { sky(g, 8); land(g, 5, 500); person(g, 330, 560, 80, { col: C.teal, mood: -0.3 }); suit(g, 950, 560, 80); const q = on(k, 'dilindungi', 0.5);
        const sh = new Path2D(); sh.moveTo(640, 220); sh.lineTo(740, 250); sh.quadraticCurveTo(740, 400, 640, 450); sh.quadraticCurveTo(540, 400, 540, 250); sh.closePath(); g.save(); g.globalAlpha = clamp(q * 2); cut(g, sh, C.ochre, [540, 740, 220, 450], 8); g.restore(); qmark(g, 640, 380, 120, q); tag(g, 'siapa yang dilindungi?', 640, 110, on(k, 'siapa'), { size: 36 }); },
      // 41 diawasi: in his village, the strongest is watched the most
      (g, k) => { sky(g, 9); night(g, 0.3); land(g, 6, 470); village(g, 7, k, 5); const q = on(k, 'diawasi', 0.8); person(g, 640, 560, 100, { col: C.red, mood: 0 }); tag(g, 'paling kuat', 640, 300, on(k, 'kuat'), { size: 30 });
        for (let i = 0; i < 8; i++) { const a = Math.PI + (i / 7) * Math.PI; eye(g, 640 + Math.cos(a) * 380, 470 + Math.sin(a) * 300, 34, clamp(q * 8 - i)); } },
      // 42 gulungan: the scroll of officials' wealth, ticked row by row
      (g, k) => { sky(g, 10); shinobi(g, 170, 600, 110, { arm: 0.6, t: k.t, crowOn: false }); const o = seg(k.u, 0.1, 1.4, 'out3'); scroll(g, 700, 290, 760, 380, o, 0, 'CATATAN KEKAYAAN PEJABAT');
        const n = Math.floor(seg(k.u, wAt(k, 'satu') - 0.4, k.beat.d) * 6); for (let i = 0; i < 5; i++) { const y = 210 + i * 46; g.strokeStyle = 'rgba(51,38,28,.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(400, y); g.lineTo(400 + 480 * clamp(o * 2 - 1), y); g.stroke(); if (n > i) check(g, 960, y - 6, 14, 1, C.red); } },
      // 43 tatapan: the eyes go red, the illusion opens, a whip is crossed out
      (g, k) => { const s = on(k, 'ilusi', 1.0); sky(g, 11); redworld(g, 0.6 * s); spiral(g, 640, 300, 520, k.t, s * 0.9); shinobi(g, 640, 600, 220, { eyes: on(k, 'tatapan', 0.4), t: k.t, crowOn: false });
        tag(g, 'bukan untuk menyiksa', 1000, 140, on(k, 'bukan'), { size: 30, fill: C.cream }); },
      // 44 rupiah: inside the illusion, every coin is traced back to its source
      (g, k) => { sky(g, 1); redworld(g, 0.55); spiral(g, 640, 280, 560, k.t * 0.5, 0.5); for (let i = 0; i < 3; i++) suit(g, 220 + i * 140, 580, 60); const q = on(k, 'rupiah', 0.6);
        for (let i = 0; i < 6; i++) { const x = 700 + (i % 3) * 150, y = 200 + Math.floor(i / 3) * 150 + Math.sin(k.t * 2 + i) * 8; coin(g, x, y, 32 * clamp(q * 3 - i * 0.3)); } tag(g, 'asalnya?', 860, 480, on(k, 'asalnya'), { size: 30 }); tag(g, 'siapa yang bayar?', 1080, 540, on(k, 'siapa'), { size: 30 }); },
      // 45 detik: one second is three days
      (g, k) => { sky(g, 2); redworld(g, 0.45); stopwatch(g, 360, 300, 130, seg(k.u, 0.3, 1.2) * RS.TAU / 60); tag(g, '1 detik', 360, 500, on(k, 'satu'), { size: 40 }); const q = on(k, 'hari', 0.9);
        for (let i = 0; i < 3; i++) { const p = clamp(q * 3 - i); doc(g, 820 + i * 40, 300 + i * 10, 220, 260, 'HARI ' + (i + 1), 1, { n: 0, size: 34, rot: (i - 1) * 0.08 * p }); } text(g, '=', 600, 320, { font: S, weight: 700, size: 90, align: 'center', color: C.ink, alpha: on(k, 'terasa') }); },
      // 46 hitung: officials count all night, the stamp says unexplained
      (g, k) => { sky(g, 3); redworld(g, 0.4); const d = new Path2D(); d.rect(220, 440, 840, 40); cut(g, d, '#7a5434', [220, 1060, 440, 480], 8); for (let i = 0; i < 3; i++) suit(g, 380 + i * 260, 470, 62, { arms: Math.abs(Math.sin(k.t * 4 + i)) * 0.5, nod: Math.sin(k.t * 5 + i) });
        for (let i = 0; i < 12; i++) note(g, 300 + (i * 67) % 700, 410 - Math.floor(i / 6) * 16 - (k.u * 30 + i * 13) % 40, 30, i * 0.3); stamp(g, 'TAK BISA DIJELASKAN', 640, 150, on(k, 'dijelaskan', 0.3), -0.06, 40); },
      // 47 parlemen: he stands before the parliament and speaks
      (g, k) => { sky(g, 4); night(g, 0.2); land(g, 5, 520); parliament(g, 820, 520, 120); shinobi(g, 260, 600, 150, { t: k.t, wave: Math.sin(k.t * 2) * 0.5 }); const a = on(k, 'Hak', 0.5), b = on(k, 'Termasuk', 0.5);
        bubble(g, 640, 150, 620, 120, 'Hak asasi itu milik semua orang.', a, { size: 32, tail: -1 }); if (b > 0) tag(g, 'termasuk rakyat yang uangnya dicuri', 760, 300, b, { size: 30, fill: C.red, color: C.cream }); },
      // 48 pintas: no shortcuts
      (g, k) => { sky(g, 5); land(g, 6, 500); g.strokeStyle = '#6b4a2c'; g.lineWidth = 12; g.beginPath(); g.moveTo(640, 520); g.lineTo(640, 220); g.stroke(); tag(g, 'JALAN PINTAS  →', 640, 230, 1, { size: 40, fill: C.ochre, rot: -0.03 }); cross(g, 640, 230, 110, on(k, 'pintas', 0.5)); shinobi(g, 360, 580, 120, { dir: 1, t: k.t, crowOn: false }); },
      // 49 tirani: power without rules casts a giant shadow
      (g, k) => { sky(g, 6); land(g, 7, 500); const q = on(k, 'tirani', 1.0); g.save(); g.globalAlpha = 0.75 * q; g.fillStyle = '#1e1712'; g.translate(640, 520); g.scale(1, q); g.beginPath(); g.moveTo(-220, 0); g.lineTo(-160, -380); g.lineTo(-90, -300); g.lineTo(0, -420); g.lineTo(90, -300); g.lineTo(160, -380); g.lineTo(220, 0); g.fill(); g.restore();
        suit(g, 640, 560, 70); tag(g, 'kekuatan tanpa aturan', 640, 100, on(k, 'kekuatan'), { size: 30 }); tag(g, 'TIRANI BARU', 640, 200, q, { size: 44, fill: C.red, color: C.cream }); },
      // 50 bakar: a flame flickers up and is crossed out
      (g, k) => { sky(g, 7); land(g, 8, 520); parliament(g, 640, 520, 130); const f = on(k, 'membakar', 0.3), x = on(k, 'membakar', 0.4, -0.35); if (f > 0) flame(g, 640, 330, 150 * f * (1 - x * 0.3), k.t); cross(g, 640, 250, 110, x); tag(g, 'TIDAK', 1060, 160, on(k, 'tidak'), { size: 44, fill: C.teal, color: C.cream }); },
      // 51 ampuh: dull tools, which work
      (g, k) => { sky(g, 8); for (let i = 0; i < 5; i++) doc(g, 360 + i * 12, 330 - i * 12, 300, 360, i === 4 ? 'BERKAS' : '', 1, { n: 0, size: 30, rot: (i - 2) * 0.04 }); g.save(); g.translate(820, 380); g.rotate(-0.6); RS.rr(g, -12, -150, 24, 260, 6, C.ochre); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); g.restore();
        tag(g, 'membosankan', 900, 160, on(k, 'membosankan'), { size: 32, style: 'italic', fill: '#d6c49c' }); tag(g, 'AMPUH', 960, 270, on(k, 'ampuh', 0.4), { size: 56, fill: C.red, color: C.cream, rot: 0.05 }); },
      // 52 kawal: he walks the petition to the court
      (g, k) => { sky(g, 9); land(g, 1, 500); court(g, 1000, 500, 130, 'MAHKAMAH KONSTITUSI'); const w = seg(k.u, 0.2, k.beat.d, 'lin'); shinobi(g, lerp(200, 640, w), 580, 120, { read: 1, t: k.t, wave: Math.sin(k.t * 4) * 0.4 }); tag(g, 'mengawal gugatan', 400, 120, on(k, 'Mengawal'), { size: 34 }); },
      // 53 pasal: reading article by article
      (g, k) => { sky(g, 10); doc(g, 560, 310, 560, 520, 'UNDANG-UNDANG', 1, { n: 0, size: 32 }); const n = Math.floor(seg(k.u, 0.2, k.beat.d) * 12) + 1; for (let i = 0; i < 6; i++) { const p = Math.max(1, n - 5 + i); text(g, 'Pasal ' + p, 340, 170 + i * 62, { font: S, weight: 700, size: 30, color: C.ink, alpha: i === 5 ? 1 : 0.45 }); }
        magnifier(g, 560 + Math.sin(k.u * 2) * 60, 440, 70); tag(g, 'pasal demi pasal', 1000, 140, on(k, 'pasal'), { size: 32 }); },
      // 54 mengingatkan: a letter to the representatives
      (g, k) => { sky(g, 11); land(g, 2, 500); for (let i = 0; i < 4; i++) suit(g, 760 + i * 120, 580, 56, { nod: on(k, 'melindungi') * Math.sin(k.t * 6 + i) }); const q = seg(k.u, 0.2, 1.4, 'io'); doc(g, lerp(200, 640, q), 360 - Math.sin(q * Math.PI) * 80, 220, 150, 'SURAT', 1, { n: 2, size: 24, rot: q * 0.3 });
        tag(g, 'dipilih untuk MELINDUNGI', 400, 150, on(k, 'melindungi'), { size: 34, fill: C.teal, color: C.cream }); tag(g, 'bukan untuk dilindungi', 960, 160, on(k, 'bukan'), { size: 32, fill: C.red, color: C.cream, rot: 0.03 }); },
      // 55 pelajaran: not the red eyes, not the illusion
      (g, k) => { sky(g, 1); const a = on(k, 'mata', 0.4), b = on(k, 'ilusi', 0.4); g.save(); g.globalAlpha = a; disc(g, 330, 300, 40, '#d8261d'); disc(g, 450, 300, 40, '#d8261d'); g.restore(); tag(g, 'mata merah', 390, 420, a, { size: 32 }); cross(g, 390, 330, 110, on(k, 'mata', 0.4, -0.4));
        spiral(g, 900, 300, 150, k.t, b); tag(g, 'jurus ilusi', 900, 420, b, { size: 32 }); cross(g, 900, 300, 110, on(k, 'ilusi', 0.4, -0.4)); tag(g, 'pelajaran terbesar', 640, 90, on(k, 'pelajaran'), { size: 32, fill: C.ochre }); },
      // 56 pengorbanan: the powerful under the lantern, watched
      (g, k) => { sky(g, 2); night(g, 0.35); land(g, 3, 490); lantern(g, 640, 220, 50, 1); suit(g, 640, 560, 100); const q = on(k, 'diawasi', 0.8); for (let i = 0; i < 6; i++) { const a = Math.PI + 0.3 + (i / 5) * (Math.PI - 0.6); eye(g, 640 + Math.cos(a) * 420, 520 + Math.sin(a) * 300, 30, clamp(q * 6 - i)); }
        tag(g, 'pengorbanan', 260, 120, on(k, 'pengorbanan'), { size: 34, fill: C.ochre }); shinobi(g, 1080, 580, 90, { t: k.t, crowOn: false }); },
      // 57 pertanyaan: HAM of officials, or the people's rights?
      (g, k) => { sky(g, 3); const a = on(k, 'HAM', 0.6), b = on(k, 'rakyat', 0.6); scales(g, 640, 560, 180, lerp(0, -0.8, a) + lerp(0, 1.6, b), 'HAM pejabat', 'hak rakyat'); qmark(g, 640, 170, 140, on(k, 'Pertanyaannya'), Math.sin(k.t * 2) * 0.05); },
      // 58 komentar: write in the comments
      (g, k) => { sky(g, 4); bubble(g, 640, 300, 640, 180, 'tulis pendapatmu\ndi kolom komentar', on(k, 'Tulis', 0.5), { size: 44, color: C.red }); for (let i = 0; i < 5; i++) person(g, 260 + i * 190, 600, 40, { col: COLS[i], mood: 0.5, arms: on(k, 'komentar') * (i % 2) }); },
      // 59 jurus: which technique would you use? end card
      (g, k) => { sky(g, 5); night(g, 0.3); moon(g, 1060, 120, 60, 0.7); land(g, 4, 490); shinobi(g, 300, 580, 150, { t: k.t, wave: Math.sin(k.t * 2) * 0.4 }); for (let i = 0; i < 4; i++) crow(g, lerp(500, 1300, seg(k.u, 2 + i * 0.3, 6 + i * 0.3)) , 160 + i * 40, 22, k.t + i, 1, true);
        ['kawal MK', 'baca UU', 'awasi pejabat'].forEach((s, i) => tag(g, s, 700 + i * 160, 300 + (i % 2) * 70, on(k, 'jurus', 0.4, 0.05 - i * 0.2), { size: 28, rot: (i - 1) * 0.05 })); qmark(g, 1190, 480, 120, on(k, 'pakai'), 0.1); },
    ],
    transition: 'page', transDur: 0.5,
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 80, ui: 'snap', cut: 'swish', bed: 0.2,
      extra: [
        { t: wAbs(0, 'Itachi') - 0.1, k: 'stinger', vol: 0.35 }, { t: wAbs(1, 'hak'), k: 'thud', vol: 0.5 }, { t: wAbs(3, 'satire'), k: 'pop', vol: 0.3 }, { t: wAbs(3, 'nyata'), k: 'pop', vol: 0.3 },
        { t: wAbs(6, 'dibenci'), k: 'thud', vol: 0.45 }, { t: wAbs(7, 'beban') - 0.15, k: 'boom', size: 0.5, vol: 0.4 }, { t: wAbs(8, 'melindungi'), k: 'chime', notes: [67, 72, 76], vol: 0.3 },
        { t: wAbs(12, 'mengesahkannya'), k: 'thud', vol: 0.6 }, { t: wAbs(13, 'dicoret'), k: 'whoosh', dur: 0.3, up: true, vol: 0.35 }, { t: wAbs(17, 'lima'), k: 'sparkle', vol: 0.25 }, { t: wAbs(17, 'sepuluh'), k: 'sparkle', vol: 0.25 },
        { t: wAbs(19, 'dirampas'), k: 'whoosh', dur: 0.4, up: false, vol: 0.35 }, { t: wAbs(21, 'tidak'), k: 'bonk', vol: 0.3 }, { t: wAbs(24, 'bertentangan'), k: 'thud', vol: 0.35 },
        { t: wAbs(27, 'terbukti'), k: 'thud', vol: 0.55 }, { t: wAbs(31, 'menolak'), k: 'snap', vol: 0.4 }, { t: wAbs(32, 'hilang'), k: 'whoosh', dur: 0.3, up: true, vol: 0.35 }, { t: wAbs(34, 'surut'), k: 'thud', vol: 0.5 },
        { t: wAbs(35, 'satu'), k: 'riser', dur: 1.0, vol: 0.3 }, { t: wAbs(37, 'Konstitusi'), k: 'chime', notes: [64, 67, 72], vol: 0.3 },
        { t: STORY.beats[39].t + 0.2, k: 'rumble', dur: 2.6, vol: 0.18 }, { t: wAbs(43, 'tatapan') - 0.1, k: 'stinger', vol: 0.35 }, { t: wAbs(43, 'ilusi') - 0.2, k: 'riser', dur: 1.2, vol: 0.3 },
        { t: wAbs(45, 'hari'), k: 'boom', size: 0.5, vol: 0.35 }, { t: wAbs(46, 'dijelaskan'), k: 'thud', vol: 0.55 }, { t: wAbs(48, 'pintas'), k: 'bonk', vol: 0.3 }, { t: wAbs(49, 'tirani') - 0.2, k: 'rumble', dur: 1.8, vol: 0.3 },
        { t: wAbs(50, 'membakar'), k: 'fire', dur: 0.8, vol: 0.25 }, { t: wAbs(51, 'ampuh'), k: 'stinger', vol: 0.3 }, { t: wAbs(54, 'melindungi'), k: 'chime', notes: [67, 72, 79], vol: 0.3 },
        { t: wAbs(57, 'rakyat'), k: 'thud', vol: 0.45 }, { t: wAbs(58, 'Tulis') - 0.1, k: 'pop', vol: 0.35 }, { t: wAbs(59, 'pakai'), k: 'stinger', vol: 0.3 }] },
  });
})();
