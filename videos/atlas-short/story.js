// Atlas (Short) 9:16 (720 x 1280). Fan-made lore storytelling, gaya kolase beranotasi.
// Atlas memakai GAMBAR KIRIMAN PENGGUNA (assets/pose1..5, octo), ditempel apa adanya. Kaum Atlas, makhluk laut, reruntuhan: figur kertas orisinal.
(() => {
  const { seg, lerp, clamp, rng, text, disc } = RS, S = 'Georgia, "Times New Roman", serif', M = 'Consolas, monospace', W = RS.W, H = RS.H, CX = W / 2;
  const C = { bg: '#efdcb4', ink: '#33261c', red: '#b8432c', ochre: '#c98f35', teal: '#3f6f6c', cream: '#f1e4c6', box: '#ef2b2d', green: '#5f7a4a', navy: '#2b3346', suit: '#3d3b46' };
  const SH = (g, a = 0.45) => { g.shadowColor = `rgba(40,24,10,${a})`; g.shadowOffsetX = 5; g.shadowOffsetY = 7; g.shadowBlur = 6; };

  /** engraving: parallel ink lines, closer and thicker towards the shadow side, clipped to the shape */
  const engrave = (g, path, x0, x1, y0, y1, step = 9) => { g.save(); g.clip(path); g.strokeStyle = C.ink; const a0 = g.globalAlpha; for (let x = x1; x > x0; ) { const q = (x - x0) / (x1 - x0); g.globalAlpha = a0 * (0.18 + q * 0.5); g.lineWidth = 0.7 + q * 2; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); x -= step * (0.45 + (1 - q) * 1.3); } g.restore(); };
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
  const CAP = { font: S, style: 'italic', size: 40, weight: 700, y: 1010, color: C.ink, hi: C.red, maxw: 600 }, BOXC = { px: 22, py: 10, sw: 2, grow: 0.1, lead: 0.1 };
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
  const chair = (g, x, y, s, label = '', col = C.red) => { const back = RS.poly([[x - s * 0.5, y - s * 0.4], [x - s * 0.45, y - s * 1.5], [x + s * 0.45, y - s * 1.5], [x + s * 0.5, y - s * 0.4]]); cut(g, back, col, [x - s * 0.5, x + s * 0.5, y - s * 1.5, y - s * 0.4], 7);
    const seat = RS.poly([[x - s * 0.62, y - s * 0.4], [x + s * 0.62, y - s * 0.4], [x + s * 0.55, y - s * 0.22], [x - s * 0.55, y - s * 0.22]]); cut(g, seat, C.ochre, [x - s * 0.6, x + s * 0.6, y - s * 0.4, y - s * 0.2], 6);
    g.fillStyle = C.ink; g.fillRect(x - s * 0.52, y - s * 0.22, s * 0.08, s * 0.22); g.fillRect(x + s * 0.44, y - s * 0.22, s * 0.08, s * 0.22); if (label) text(g, label, x, y - s * 0.9, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.cream }); };
  /** mahkota besi polos (bukan desain tokoh mana pun) */
  const crown = (g, x, y, s, col = '#8c8a90') => { const p = RS.poly([[x - s, y], [x - s, y - s * 0.7], [x - s * 0.5, y - s * 0.3], [x, y - s * 0.9], [x + s * 0.5, y - s * 0.3], [x + s, y - s * 0.7], [x + s, y]]); cut(g, p, col, [x - s, x + s, y - s, y], 6); disc(g, x, y - s * 0.95, s * 0.1, C.red); };
  const king = (g, x, y, s, col = C.navy) => { const p = RS.poly([[x - s * 0.5, y], [x - s * 0.35, y - s * 0.3], [x - s * 0.22, y - s * 1.1], [x - s * 0.35, y - s * 1.25], [x + s * 0.35, y - s * 1.25], [x + s * 0.22, y - s * 1.1], [x + s * 0.35, y - s * 0.3], [x + s * 0.5, y]]); cut(g, p, col, [x - s * 0.5, x + s * 0.5, y - s * 1.3, y], 6);
    g.fillStyle = col; g.fillRect(x - s * 0.05, y - s * 1.65, s * 0.1, s * 0.4); g.fillRect(x - s * 0.18, y - s * 1.52, s * 0.36, s * 0.1); };
  const lock = (g, x, y, s) => { g.strokeStyle = C.ink; g.lineWidth = s * 0.12; g.beginPath(); g.arc(x, y - s * 0.4, s * 0.35, Math.PI, 0); g.stroke(); RS.rr(g, x - s * 0.5, y - s * 0.45, s, s * 0.8, 6, C.ochre); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(); disc(g, x, y - s * 0.1, s * 0.1, C.ink); };
  // ===== helper khusus video ini (semua orisinal) ==================================================================================
  // Thanos TIDAK digambar: ia hadir sebagai "raksasa siluet bintang" (siluet gelap tanpa wajah, tanpa kostum, berisi bintang)
  // dan tangan kertas polos untuk jentikan (tanpa batu, tanpa sarung tangan). Pejabat tanpa wajah. Tidak ada tokoh nyata yang digambar.
  const cold = (g, a) => { g.save(); g.fillStyle = `rgba(60,90,130,${a})`; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.restore(); };
  const dawn = (g, a) => { const gr = g.createLinearGradient(0, 0, 0, H * 0.8); gr.addColorStop(0, `rgba(240,150,120,${a})`); gr.addColorStop(1, 'rgba(240,200,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
  const fog = (g, y, a, t) => { for (let i = 0; i < 5; i++) { const x = ((t * 20 * (i % 2 ? 1 : -1) + i * 330) % (W + 500)) - 250; const gr = g.createRadialGradient(x, y + i * 20, 10, x, y + i * 20, 300); gr.addColorStop(0, `rgba(240,232,215,${a})`); gr.addColorStop(1, 'rgba(240,232,215,0)'); g.fillStyle = gr; g.fillRect(x - 300, y + i * 20 - 300, 600, 600); } };
  const flash = (g, q) => { if (q <= 0 || q >= 1) return; g.fillStyle = `rgba(255,250,230,${0.6 * (1 - q)})`; g.fillRect(0, 0, W, H); };
  const sunrise = (g, x, y, r, q = 1) => { const gr = g.createRadialGradient(x, y, r * 0.5, x, y, r * 3.2); gr.addColorStop(0, `rgba(250,200,120,${0.6 * q})`); gr.addColorStop(1, 'rgba(250,200,120,0)'); g.fillStyle = gr; g.fillRect(x - r * 3.5, y - r * 3.5, r * 7, r * 7); const p = new Path2D(); p.arc(x, y, r, 0, 7); cut(g, p, '#f0b860', [x - r, x + r, y - r, y + r], r * 0.12); };
  /** kotak deteksi ala annotated collage */
  const annot = () => {};   // label anotasi gaya kode dimatikan atas permintaan pengguna
  /** raksasa siluet bintang: x tengah, y = dasar bahu. a = muncul */
  const giant = (g, x, y, s, { a = 1, t = 0 } = {}) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a);
    const body = new Path2D(); body.moveTo(x - 1.5 * s, y); body.quadraticCurveTo(x - 1.4 * s, y - 1.15 * s, x - 0.35 * s, y - 1.3 * s); body.lineTo(x + 0.35 * s, y - 1.3 * s); body.quadraticCurveTo(x + 1.4 * s, y - 1.15 * s, x + 1.5 * s, y); body.closePath(); body.ellipse(x, y - 1.85 * s, 0.45 * s, 0.55 * s, 0, 0, 7);
    g.save(); g.shadowColor = 'rgba(140,150,230,.55)'; g.shadowBlur = 36; g.fillStyle = '#1b2030'; g.fill(body); g.restore();
    g.save(); g.clip(body); const r = rng(4); for (let i = 0; i < 160; i++) { const sx = x + (r() - 0.5) * 3 * s, sy = y - r() * 2.45 * s, tw = 0.5 + 0.5 * Math.sin(t * 2 + i); disc(g, sx, sy, 0.8 + r() * 2.2, `rgba(240,232,215,${0.35 + 0.6 * tw})`); }
    g.strokeStyle = 'rgba(180,170,230,.25)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 6; i++) { const a0 = r() * 6.28; g.moveTo(x + Math.cos(a0) * s, y - 1.2 * s + Math.sin(a0) * 0.8 * s); g.lineTo(x + Math.cos(a0 + 1) * 0.6 * s, y - 1.5 * s + Math.sin(a0 + 1) * 0.6 * s); } g.stroke(); g.restore();
    g.strokeStyle = 'rgba(200,210,240,.55)'; g.lineWidth = 2; g.stroke(body); g.restore(); };
  /** tangan kertas polos; snap 0..1 (0.5 = jentikan) */
  const hand = (g, x, y, s, snap = 0, rot = -0.12) => { g.save(); g.translate(x, y); g.rotate(rot); const fill = '#e9dcc0';
    let p = RS.poly([[-0.35 * s, 1.0 * s], [0.35 * s, 1.0 * s], [0.45 * s, 0], [-0.45 * s, 0]]); cut(g, p, fill, [-0.45 * s, 0.45 * s, 0, s], 8);
    p = new Path2D(); p.roundRect(-0.55 * s, -0.75 * s, 1.1 * s, 0.85 * s, 0.2 * s); cut(g, p, fill, [-0.55 * s, 0.55 * s, -0.75 * s, 0.1 * s], 8);
    const sn = snap > 0.5; [[-0.4, 0.55, sn ? 0.6 : 0.12], [-0.13, 0.72, sn ? 0.62 : 0.08], [0.14, 0.75, sn ? 0.62 : 0.08], [0.4, 0.62, sn ? 0.6 : 0.12]].forEach(([f, L, curl]) => { const h = L * s * (1 - curl); const q = new Path2D(); q.roundRect(f * s - 0.12 * s, -0.75 * s - h, 0.24 * s, h + 0.12 * s, 0.12 * s); cut(g, q, fill, [f * s - 0.12 * s, f * s + 0.12 * s, -0.75 * s - h, -0.6 * s], 6); });
    g.save(); g.translate(0.48 * s, -0.3 * s); g.rotate(sn ? -0.4 : -0.85); const th = new Path2D(); th.roundRect(-0.12 * s, -0.6 * s, 0.24 * s, 0.65 * s, 0.12 * s); cut(g, th, fill, [-0.12 * s, 0.12 * s, -0.6 * s, 0.05 * s], 6); g.restore();
    if (snap > 0.5 && snap < 1) { const e = (snap - 0.5) * 2; g.strokeStyle = C.red; g.lineWidth = 4; g.globalAlpha = 1 - e * 0.6; for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; g.beginPath(); g.moveTo(0.05 * s + Math.cos(a) * 0.35 * s * (0.5 + e), -1.25 * s + Math.sin(a) * 0.35 * s * (0.5 + e)); g.lineTo(0.05 * s + Math.cos(a) * 0.7 * s * (0.5 + e), -1.25 * s + Math.sin(a) * 0.7 * s * (0.5 + e)); g.stroke(); } }
    g.restore(); };
  /** kursi jabatan yang larut jadi debu kertas; q 0..1 */
  const vanish = (g, x, y, s, q, label = '', col = C.red) => { if (q < 1) { g.save(); g.globalAlpha *= 1 - q; chair(g, x, y, s, label, col); g.restore(); }
    if (q > 0 && q < 1) { const r = rng(Math.round(x)); for (let i = 0; i < 16; i++) { const dx = (r() * 1.4 - 0.2) * s * 2 * q, dy = -(r() * 1.6) * s * q, sz = 4 + r() * 8; g.save(); g.globalAlpha = (1 - q) * 0.9; g.translate(x + (r() - 0.5) * s + dx, y - r() * s * 1.4 + dy); g.rotate(q * 6 * r()); g.fillStyle = i % 2 ? col : C.ochre; g.fillRect(-sz / 2, -sz / 2, sz, sz); g.restore(); } } };
  /** gedung kaca dengan jendela menyala */
  const tower = (g, x, y, w, h, t = 0, lit = 1) => { const p = RS.poly([[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]]); cut(g, p, '#5e7f8f', [x, x + w / 2, y - h, y], 9);
    for (let j = 0; j < Math.floor(h / 34); j++) for (let i = 0; i < Math.floor(w / 26); i++) { const on = lit && ((i * 7 + j * 3 + Math.floor(t)) % 5) > 0; g.fillStyle = on ? '#f3d27a' : '#2b3346'; g.fillRect(x - w / 2 + 8 + i * 26, y - h + 12 + j * 34, 14, 18); } };
  /** paket bansos */
  const box = (g, x, y, s, rot = 0, label = 'BANSOS') => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.poly([[-s, -0.7 * s], [s, -0.7 * s], [s, 0.7 * s], [-s, 0.7 * s]]); cut(g, p, '#c9a36a', [-s, s, -0.7 * s, 0.7 * s], 8); g.fillStyle = C.red; g.fillRect(-0.12 * s, -0.7 * s, 0.24 * s, 1.4 * s); if (label) tag(g, label, 0, 0.1 * s, 1, { size: Math.max(14, s * 0.3), fill: C.cream }); g.restore(); };
  /** kail pancing dari atas yang mengait sesuatu */
  const hook = (g, x, y) => { g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, y); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(x - 14, y + 4, 14, 0, Math.PI * 0.9); g.stroke(); };
  /** kerumunan kecil */
  const crowd = (g, x0, x1, y, n, s, seed = 1, mood = 0) => { const r = rng(seed); for (let i = 0; i < n; i++) person(g, lerp(x0, x1, (i + r() * 0.5) / n), y + r() * 12, s * (0.8 + r() * 0.3), { col: COLS[i % COLS.length], mood, face: false }); };
  /** kartu angka bersumber */
  const stat = (g, x, y, num, label, src, q, { w = 420, col = C.red, rot = -0.02 } = {}) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); g.translate(x, y); g.rotate(rot); const z = lerp(0.6, 1, RS.E.back(clamp(q))); g.scale(z, z);
    card(g, 0, 0, w, 250, C.cream); big(g, num, 0, 10, 96, 1, col, { ls: 2 }); text(g, label, 0, 70, { font: S, weight: 700, size: 26, align: 'center', color: C.ink }); text(g, 'sumber: ' + src, 0, 106, { font: M, size: 17, align: 'center', color: C.teal }); g.restore(); };
  /** termometer kepercayaan */
  const meter = (g, x, y, h, v, label = '') => { RS.rr(g, x - 24, y - h, 48, h, 24, C.cream); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.beginPath(); g.roundRect(x - 24, y - h, 48, h, 24); g.stroke(); RS.rr(g, x - 14, y - (h - 20) * clamp(v) - 10, 28, (h - 20) * clamp(v), 14, C.red); disc(g, x, y + 10, 34, C.red); g.lineWidth = 2; g.beginPath(); g.arc(x, y + 10, 34, 0, 7); g.stroke();
    for (let i = 1; i < 10; i++) { g.beginPath(); g.moveTo(x + 24, y - 10 - (h - 20) * i / 10); g.lineTo(x + 38, y - 10 - (h - 20) * i / 10); g.stroke(); } if (label) text(g, label, x, y + 80, { font: S, weight: 700, size: 24, align: 'center', color: C.ink }); };
  /** grafik garis kecil di kartu */
  const linechart = (g, x, y, w, h, pts, q, labels = []) => { card(g, x, y, w, h, C.cream, 0.01); const x0 = x - w / 2 + 50, x1 = x + w / 2 - 50, y0 = y + h / 2 - 50, y1 = y - h / 2 + 50; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0); g.lineTo(x1, y0); g.stroke();
    const P = pts.map((v, i) => [lerp(x0 + 20, x1 - 20, i / (pts.length - 1)), lerp(y0 - 10, y1 + 10, v)]); const m = q * (P.length - 1); g.strokeStyle = C.red; g.lineWidth = 5; g.beginPath(); P.forEach(([a, b], i) => { if (i > m + 1) return; const f = clamp(m - i + 1); if (i === 0) g.moveTo(a, b); else { const [pa, pb] = P[i - 1]; g.lineTo(lerp(pa, a, f), lerp(pb, b, f)); } }); g.stroke();
    P.forEach(([a, b], i) => { if (i <= m) { disc(g, a, b, 8, C.red); if (labels[i]) text(g, labels[i], a, b - 18, { font: M, weight: 700, size: 20, align: 'center', color: C.ink }); } }); };
  /** papan catur kertas; gone = bidak yang hilang 0..1 */
  const chess = (g, x, y, cell, gone = 0) => { const n = 6; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#7a5434' : '#e3cfa2'; g.fillRect(x - (n * cell) / 2 + i * cell, y - (n * cell) / 2 + j * cell, cell, cell); }
    g.strokeStyle = C.ink; g.lineWidth = 3; g.strokeRect(x - (n * cell) / 2, y - (n * cell) / 2, n * cell, n * cell); const r = rng(7);
    for (let i = 0; i < 10; i++) { const cx = x - (n * cell) / 2 + (Math.floor(r() * n) + 0.5) * cell, cy = y - (n * cell) / 2 + ((i % 2 ? 0 : 4) + Math.floor(r() * 2) + 0.5) * cell; const a = 1 - clamp(gone * 10 - i * 0.6); if (a > 0) { g.save(); g.globalAlpha = a; king(g, cx, cy + cell * 0.35, cell * 0.55, i % 2 ? C.navy : C.cream); g.restore(); } } };
  const truck = (g, x, y, s, col = C.teal) => { const b = RS.poly([[x - 1.2 * s, y - 0.2 * s], [x - 1.2 * s, y - 1.1 * s], [x + 0.35 * s, y - 1.1 * s], [x + 0.35 * s, y - 0.2 * s]]); cut(g, b, C.cream, [x - 1.2 * s, x + 0.35 * s, y - 1.1 * s, y - 0.2 * s], 9); text(g, 'BANSOS', x - 0.42 * s, y - 0.55 * s, { font: S, weight: 700, size: s * 0.25, align: 'center', color: C.red });
    const c = RS.poly([[x + 0.35 * s, y - 0.2 * s], [x + 0.35 * s, y - 0.85 * s], [x + 0.8 * s, y - 0.85 * s], [x + 1.0 * s, y - 0.5 * s], [x + 1.0 * s, y - 0.2 * s]]); cut(g, c, col, [x + 0.35 * s, x + s, y - 0.85 * s, y - 0.2 * s], 6); g.fillStyle = '#9fc6d6'; g.fillRect(x + 0.48 * s, y - 0.75 * s, 0.25 * s, 0.22 * s); disc(g, x - 0.8 * s, y - 0.15 * s, 0.18 * s, C.ink); disc(g, x + 0.6 * s, y - 0.15 * s, 0.18 * s, C.ink); };
  const building = (g, x, y, w, h, col, label = '', sym = '') => { const p = RS.poly([[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]]); cut(g, p, col, [x, x + w / 2, y - h, y], 9); const roof = RS.poly([[x - w / 2 - 12, y - h], [x, y - h - h * 0.35], [x + w / 2 + 12, y - h]]); cut(g, roof, C.red, [x - w / 2, x + w / 2, y - h * 1.35, y - h], 7);
    g.fillStyle = C.navy; g.fillRect(x - w * 0.1, y - h * 0.45, w * 0.2, h * 0.45); if (sym === '+') { g.fillStyle = C.red; g.fillRect(x - 8, y - h * 0.85, 16, 44); g.fillRect(x - 22, y - h * 0.85 + 14, 44, 16); } if (label) tag(g, label, x, y - h - h * 0.35 - 40, 1, { size: 24, fill: C.cream }); };
  const bricks = (g, x, y, n, q, col = C.red) => { for (let i = 0; i < n; i++) { const f = clamp(q * n - i); if (f <= 0) break; const row = Math.floor(i / 5), c = i % 5, bx = x - 200 + c * 80 + (row % 2) * 40, by = y - row * 40 - (1 - f) * 80; g.save(); g.globalAlpha = f; const p = RS.poly([[bx, by], [bx + 76, by], [bx + 76, by - 36], [bx, by - 36]]); cut(g, p, col, [bx, bx + 76, by - 36, by], 6); g.restore(); } };
  const pile = (g, x, y, n, q) => { for (let i = 0; i < Math.round(n * q); i++) { g.save(); g.translate(x + Math.sin(i * 2.3) * 14, y - i * 14); g.rotate(Math.sin(i * 1.7) * 0.08); card(g, 0, 0, 170, 22, i % 3 ? C.cream : '#e3cfa2'); g.restore(); } };
  const shadowMan = (g, x, y, s, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha = 0.85 * clamp(a); g.fillStyle = '#1e1712'; g.beginPath(); g.ellipse(x, y - 1.8 * s, 0.32 * s, 0.38 * s, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 0.5 * s, y); g.lineTo(x - 0.4 * s, y - 1.4 * s); g.lineTo(x + 0.4 * s, y - 1.4 * s); g.lineTo(x + 0.5 * s, y); g.fill(); g.fillStyle = '#2a211a'; g.fillRect(x - 0.42 * s, y - 2.15 * s, 0.84 * s, 0.12 * s); g.fillRect(x - 0.26 * s, y - 2.45 * s, 0.52 * s, 0.32 * s); g.restore(); };
  const door = (g, x, y, w, h, open = 0.3) => { RS.rr(g, x - w / 2 - 10, y - h - 10, w + 20, h + 10, 4, '#5a3b26'); g.fillStyle = '#1e1712'; g.fillRect(x - w / 2, y - h, w, h); const dw = w * (1 - open); const p = RS.poly([[x - w / 2, y], [x - w / 2, y - h], [x - w / 2 + dw, y - h + 10], [x - w / 2 + dw, y - 6]]); cut(g, p, '#7a5434', [x - w / 2, x - w / 2 + dw, y - h, y], 9); };


  // ===== helper khusus video Sukuna (semua orisinal) ==============================================================================
  // Sosok Sukuna memakai GAMBAR KIRIMAN PENGGUNA (assets/sukuna-sheet-user.png), dipotong per pose dan ditempel apa adanya sebagai stiker kolase.
  // Tidak ada desain tokoh yang digambar ulang dengan kode. Jari terkutuk hanya kotak segel bernomor.
  const IMG = (n) => { const im = window.SUK && window.SUK[n]; return im && im.complete && im.naturalWidth ? im : null; };
  /** tempel pose kiriman pengguna: kaki di (x, y), tinggi h */
  const fig = (g, n, x, y, h, { a = 1, t = 0, flip = 0 } = {}) => { const im = IMG(n); if (!im || a <= 0 || h < 2) return; const w = (h * im.naturalWidth) / im.naturalHeight;
    g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(Math.sin(t * 0.9) * 0.01); if (flip) g.scale(-1, 1); SH(g, 0.45); g.drawImage(im, -w / 2, -h, w, h); g.restore(); };
  /** cetakan foto close-up (wajah dari gambar pengguna) dengan bingkai kertas dan selotip */
  const portrait = (g, n, x, y, size, q = 1, { rot = -0.03, red = 0 } = {}) => { const im = IMG(n); if (!im || q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); g.translate(x, y); g.rotate(rot); const z = lerp(0.8, 1, RS.E.out3(clamp(q))); g.scale(z, z);
    card(g, 0, 0, size + 28, size + 28, C.cream); g.drawImage(im, -size / 2, -size / 2, size, size);
    if (red) { g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(200,60,50,${0.35 * red})`; g.fillRect(-size / 2, -size / 2, size, size); g.globalCompositeOperation = 'source-over'; }
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(-size / 2, -size / 2, size, size);
    for (const d of [-1, 1]) { g.save(); g.translate(d * size * 0.36, -size / 2 - 8); g.rotate(d * 0.3); g.fillStyle = 'rgba(232,220,180,.85)'; g.fillRect(-34, -11, 68, 22); g.restore(); } g.restore(); };
  const FLOOR = 900;
  const dark = (g, seed, a = 0.45, r = 0.06) => { sky(g, seed); night(g, a); if (r) redworld(g, r); };
  /** aula gelap: pilar kertas di kiri-kanan, lantai batu dengan garis perspektif */
  const hall = (g, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = '#3a2a24'; g.fillRect(0, FLOOR, W, H - FLOOR);
    g.strokeStyle = 'rgba(240,220,190,.12)'; g.lineWidth = 2; for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(CX + i * 30, FLOOR); g.lineTo(CX + i * 220, H); g.stroke(); }
    for (const yy of [940, 1000, 1080, 1180]) { g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke(); }
    for (const x of [40, 680]) { const p = RS.poly([[x - 34, FLOOR], [x - 34, 40], [x + 34, 40], [x + 34, FLOOR]]); cut(g, p, '#6b5a4c', [x - 34, x + 34, 40, FLOOR], 8); RS.rr(g, x - 46, 26, 92, 24, 3, '#7d6a58'); RS.rr(g, x - 46, FLOOR - 16, 92, 18, 3, '#7d6a58'); }
    g.restore(); };
  /** singgasana kertas + raja bayangan tanpa wajah + mahkota kertas merah */
  const throne = (g, x, y, s, { king = 1, crownOn = 1, glow = 0, shadow = 1, who = 'pose5' } = {}) => { const useImg = who && IMG(who);
    if (shadow) { g.save(); g.globalAlpha *= 0.45 * shadow; g.fillStyle = '#0d0a0c'; g.beginPath(); g.ellipse(x, y + 0.08 * s, 1.6 * s, 0.14 * s, 0, 0, 7); g.fill(); g.restore(); }
    const back = RS.poly([[x - 0.75 * s, y], [x - 0.7 * s, y - 2.3 * s], [x - 0.45 * s, y - 2.7 * s], [x - 0.25 * s, y - 2.35 * s], [x, y - 2.95 * s], [x + 0.25 * s, y - 2.35 * s], [x + 0.45 * s, y - 2.7 * s], [x + 0.7 * s, y - 2.3 * s], [x + 0.75 * s, y]]);
    cut(g, back, '#6e2320', [x - 0.75 * s, x + 0.75 * s, y - 2.95 * s, y], 8);
    if (glow > 0) { g.save(); g.globalAlpha *= glow; const gr = g.createRadialGradient(x, y - 1.6 * s, 10, x, y - 1.6 * s, 1.6 * s); gr.addColorStop(0, 'rgba(220,60,40,.5)'); gr.addColorStop(1, 'rgba(220,60,40,0)'); g.fillStyle = gr; g.fillRect(x - 2 * s, y - 3.4 * s, 4 * s, 3.4 * s); g.restore(); }
    if (king > 0 && !useImg) { g.save(); g.globalAlpha *= clamp(king); g.fillStyle = '#141016';
      g.beginPath(); g.moveTo(x - 0.5 * s, y - 0.75 * s); g.quadraticCurveTo(x - 0.52 * s, y - 1.55 * s, x - 0.18 * s, y - 1.62 * s); g.lineTo(x + 0.18 * s, y - 1.62 * s); g.quadraticCurveTo(x + 0.52 * s, y - 1.55 * s, x + 0.5 * s, y - 0.75 * s); g.closePath(); g.fill();
      g.beginPath(); g.ellipse(x, y - 1.9 * s, 0.22 * s, 0.27 * s, 0, 0, 7); g.fill(); g.fillRect(x - 0.32 * s, y - 0.8 * s, 0.22 * s, 0.8 * s); g.fillRect(x + 0.1 * s, y - 0.8 * s, 0.22 * s, 0.8 * s); g.restore(); }
    const seat = RS.poly([[x - 0.85 * s, y - 0.75 * s], [x + 0.85 * s, y - 0.75 * s], [x + 0.8 * s, y - 0.55 * s], [x - 0.8 * s, y - 0.55 * s]]); cut(g, seat, C.ochre, [x - 0.8 * s, x + 0.8 * s, y - 0.75 * s, y - 0.55 * s], 6);
    for (const d of [-1, 1]) { const arm = RS.poly([[x + d * 0.62 * s, y - 0.55 * s], [x + d * 0.62 * s, y - 1.15 * s], [x + d * 0.92 * s, y - 1.15 * s], [x + d * 0.92 * s, y - 0.55 * s]]); cut(g, arm, '#5a1c1a', [x + 0.6 * s, x + 0.92 * s, y - 1.15 * s, y], 6); }
    if (useImg) fig(g, who, x, y + 0.02 * s, 2.0 * s, { a: king });
    else if (crownOn > 0) { g.save(); g.globalAlpha *= clamp(crownOn); crown(g, x, y - 2.12 * s, 0.24 * s, C.red); g.restore(); } };
  /** figur kertas tanpa wajah yang bisa menunduk (bow 0 = tegak, 1 = menunduk dalam, 1.6 = rebah) */
  const bower = (g, x, y, s, bow = 0.6, col = C.teal, dir = 1) => { g.save(); g.translate(x, y); g.fillStyle = C.ink; g.fillRect(-0.18 * s, -0.6 * s, 0.12 * s, 0.6 * s); g.fillRect(0.06 * s, -0.6 * s, 0.12 * s, 0.6 * s);
    g.translate(0, -0.6 * s); g.rotate(bow * 0.9 * dir); const torso = RS.poly([[-0.32 * s, 0], [0.32 * s, 0], [0.24 * s, -0.85 * s], [-0.24 * s, -0.85 * s]]); cut(g, torso, col, [-0.3 * s, 0.3 * s, -0.85 * s, 0], s * 0.12);
    g.save(); SH(g, 0.3); disc(g, 0, -1.08 * s, 0.22 * s, '#e9dfc8'); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(0, -1.08 * s, 0.22 * s, 0, 7); g.stroke(); g.restore(); };
  const headOf = (x, y, s, bow, dir = 1) => { const a = bow * 0.9 * dir; return [x + Math.sin(a) * 1.08 * s, y - 0.6 * s - Math.cos(a) * 1.08 * s]; };
  const bows = (g, x0, x1, y, n, s, bow = 0.6, seed = 1, tx = CX) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = lerp(x0, x1, n > 1 ? i / (n - 1) : 0.5); bower(g, x, y + r() * 6, s * (0.9 + r() * 0.2), typeof bow === 'function' ? bow(i) : bow, COLS[i % COLS.length], x < tx ? 1 : -1); } };
  /** 20 kotak segel bernomor (pengganti jari terkutuk; tidak ada jari yang digambar) */
  const seals = (g, x, y, q, cell = 58) => { for (let i = 0; i < 20; i++) { const f = seg(q, i * 0.04, i * 0.04 + 0.2, 'out3'); if (f <= 0) continue; const cx = x + ((i % 5) - 2) * cell * 1.25, cy = y + (Math.floor(i / 5) - 1.5) * cell * 1.1;
    g.save(); g.translate(cx, cy); g.scale(f, f); g.save(); SH(g, 0.35); RS.rr(g, -cell / 2, -cell * 0.42, cell, cell * 0.84, 4, '#d9c59a'); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(-cell / 2, -cell * 0.42, cell, cell * 0.84);
    g.fillStyle = C.red; g.fillRect(cell * 0.12, -cell * 0.42, cell * 0.14, cell * 0.84); text(g, String(i + 1), -cell * 0.16, 2, { font: M, weight: 700, size: cell * 0.32, align: 'center', color: C.ink }); g.restore(); } };
  /** cermin oval; inner() menggambar pantulan di dalamnya */
  const mirror = (g, x, y, w, h, crack = 0, inner = null) => { const o = new Path2D(); o.ellipse(x, y, w / 2 + 16, h / 2 + 16, 0, 0, 7); cut(g, o, C.ochre, [x - w / 2, x + w / 2, y - h / 2, y + h / 2], 7);
    const m = new Path2D(); m.ellipse(x, y, w / 2, h / 2, 0, 0, 7); const gr = g.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2); gr.addColorStop(0, '#cfd8dc'); gr.addColorStop(0.5, '#9fb0b8'); gr.addColorStop(1, '#6f8088'); g.fillStyle = gr; g.fill(m);
    g.save(); g.clip(m); if (inner) inner(); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 8; g.beginPath(); g.moveTo(x - w * 0.32, y - h * 0.1); g.lineTo(x - w * 0.1, y - h * 0.38); g.stroke();
    if (crack > 0) { const r = rng(3); g.strokeStyle = C.ink; g.lineWidth = 2; for (let j = 0; j < 7; j++) { const a = r() * 6.28; let px = x, py = y; g.beginPath(); g.moveTo(px, py); for (let s2 = 1; s2 <= 4; s2++) { px += Math.cos(a + (r() - 0.5) * 0.6) * w * 0.14 * crack; py += Math.sin(a + (r() - 0.5) * 0.6) * h * 0.14 * crack; g.lineTo(px, py); } g.stroke(); } }
    g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(m); };
  /** retakan zig-zag dari satu titik */
  const crackAt = (g, x, y, len, q, seed = 5, col = '#1e1712', lw = 4) => { if (q <= 0) return; const r = rng(seed); g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; for (const d of [-1, 1]) { let px = x, py = y; g.beginPath(); g.moveTo(px, py); const n = Math.ceil(8 * q); for (let i = 0; i < n; i++) { px += d * (6 + r() * len * 0.08); py += (r() - 0.35) * len * 0.12; g.lineTo(px, py); } g.stroke(); } g.restore(); };
  /** dinding bata dengan label; retak dari tengah (dari dalam) */
  const wall = (g, x, y, w, h, crack = 0, label = '') => { const p = RS.poly([[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]]); cut(g, p, '#c9a27a', [x - w / 2, x + w / 2, y - h, y], 14);
    g.strokeStyle = 'rgba(51,38,28,.55)'; g.lineWidth = 2; const bh = 30; for (let j = 1; j * bh < h; j++) { g.beginPath(); g.moveTo(x - w / 2, y - j * bh); g.lineTo(x + w / 2, y - j * bh); g.stroke(); }
    for (let j = 0; j * bh < h; j++) for (let i = 0; i <= w / 60; i++) { const bx = x - w / 2 + i * 60 + (j % 2 ? 30 : 0); if (bx <= x - w / 2 || bx >= x + w / 2) continue; g.beginPath(); g.moveTo(bx, y - j * bh); g.lineTo(bx, y - Math.min(h, (j + 1) * bh)); g.stroke(); }
    if (label) tag(g, label, x, y - h / 2, 1, { size: 32, fill: C.cream }); crackAt(g, x, y - h / 2 + 30, h * 2.2, crack, 7, '#1e1712', 5); };
  const ladder = (g, x, y, h, label, col = C.ochre) => { g.strokeStyle = '#6b4a2c'; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 36, y); g.lineTo(x - 36, y - h); g.moveTo(x + 36, y); g.lineTo(x + 36, y - h); g.stroke(); g.lineWidth = 6; for (let v = 30; v < h; v += 40) { g.beginPath(); g.moveTo(x - 36, y - v); g.lineTo(x + 36, y - v); g.stroke(); } tag(g, label, x, y - h - 30, 1, { size: 28, fill: col, color: C.cream }); };
  const megaphone = (g, x, y, s, rot = -0.2) => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.poly([[-s, -0.25 * s], [0.6 * s, -0.6 * s], [0.6 * s, 0.6 * s], [-s, 0.25 * s]]); cut(g, p, C.cream, [-s, 0.6 * s, -0.6 * s, 0.6 * s], 7); RS.rr(g, -1.2 * s, -0.22 * s, 0.24 * s, 0.44 * s, 4, C.red);
    g.strokeStyle = C.ink; g.lineWidth = 3; for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(0.7 * s, 0, 0.3 * s * i, -0.6, 0.6); g.stroke(); } g.restore(); };
  /** kartu kutipan bersumber */
  const quote = (g, x, y, w, lines, src, q, { size = 34, rot = -0.01 } = {}) => { if (q <= 0) return; const hh = lines.length * size * 1.4 + 130; g.save(); g.globalAlpha *= clamp(q * 2); g.translate(x, y); g.rotate(rot); const z = lerp(0.85, 1, RS.E.out3(clamp(q))); g.scale(z, z); card(g, 0, 0, w, hh, C.cream);
    text(g, '\u201C', -w / 2 + 46, -hh / 2 + 60, { font: S, weight: 700, size: 96, color: C.red }); lines.forEach((l, i) => text(g, l, 0, -hh / 2 + 80 + i * size * 1.4, { font: S, style: 'italic', weight: 700, size, align: 'center', color: C.ink }));
    text(g, src, 0, hh / 2 - 34, { font: M, size: 19, align: 'center', color: C.teal }); g.restore(); };
  const compass = (g, x, y, r, ang) => { g.save(); SH(g, 0.35); disc(g, x, y, r, C.cream); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r * 0.82, 0, 7); g.stroke();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.28; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82); g.lineTo(x + Math.cos(a) * r * (i % 4 ? 0.76 : 0.68), y + Math.sin(a) * r * (i % 4 ? 0.76 : 0.68)); g.stroke(); }
    g.save(); g.translate(x, y); g.rotate(ang); const n = RS.poly([[0, -r * 0.72], [r * 0.1, 0], [0, r * 0.72], [-r * 0.1, 0]]); g.fillStyle = C.red; g.fill(n); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(n); g.restore(); disc(g, x, y, 7, C.ink); };
  const sand = (g, y, t = 0) => { const p = new Path2D(); p.moveTo(0, H); p.lineTo(0, y); for (let x = 0; x <= W; x += 40) p.lineTo(x, y + Math.sin(x * 0.02 + t) * 8); p.lineTo(W, H); p.closePath(); cut(g, p, '#d6b77e', [0, W, y, H], 10); };
  /** lingkaran kekuasaan: cincin merah di lantai dengan beberapa kursi */
  const circleRoom = (g, x, y) => { g.save(); g.strokeStyle = C.red; g.lineWidth = 5; g.setLineDash([16, 10]); g.beginPath(); g.ellipse(x, y, 230, 64, 0, 0, 7); g.stroke(); g.restore(); [-40, 40, 120].forEach((d) => chair(g, x + d, y + 10, 52, '', C.navy)); chair(g, x - 120, y + 10, 52, '', C.red); fig(g, 'pose5', x - 120, y + 12, 120); };

  // ===== helper khusus video Argus (semua orisinal) ===============================================================================
  const violet = (g, a) => { g.save(); g.fillStyle = `rgba(80,40,130,${a})`; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.restore(); };
  const dk = (g, seed, a = 0.45, v = 0.3) => { sky(g, seed); night(g, a); if (v) violet(g, v); };
  const warm = (g, seed, a = 0.25) => { sky(g, seed); dawn(g, a); };
  const glowAt = (g, x, y, r, a = 1, rgb = '120,255,90') => { if (a <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${rgb},${0.55 * a})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const goldGlow = (g, x, y, r, a = 1) => glowAt(g, x, y, r, a, '255,205,110');
  /** Argus: pose dari gambar pengguna, dengan glow hijau opsional */
  const argus = (g, n, x, y, h, { a = 1, t = 0, flip = 0, glow = 0 } = {}) => { if (glow > 0) glowAt(g, x, y - h * 0.55, h * 0.75, glow * a * (0.8 + 0.2 * Math.sin(t * 4))); fig(g, n, x, y, h, { a, t, flip }); };
  /** Rafaela: malaikat kertas orisinal tanpa wajah. Kaki di (x, y). droop 0..1 = sayap terkulai, wcol = warna sayap */
  const angel = (g, x, y, s, { a = 1, t = 0, droop = 0, glow = 1, wcol = '#f6f1e4', lamp = 0, dir = 1 } = {}) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a);
    if (glow > 0) goldGlow(g, x, y - 1.3 * s, 1.9 * s, glow * (0.85 + 0.15 * Math.sin(t * 2)));
    const WP = [[0, 0], [0.45, -0.5], [1.05, -0.88], [1.55, -0.8], [1.38, -0.55], [1.5, -0.4], [1.22, -0.25], [1.3, -0.08], [1.0, -0.02], [0.98, 0.18], [0.62, 0.16], [0.45, 0.32]];
    for (const d of [-1, 1]) { g.save(); g.translate(x + d * 0.18 * s, y - 1.2 * s); g.scale(d, 1); g.rotate(lerp(-0.12, 0.75, droop) + Math.sin(t * 1.8 + d) * 0.04); const p = RS.poly(WP.map(([u, v]) => [u * s, v * s])); cut(g, p, wcol, [0, 1.5 * s, -0.9 * s, 0.3 * s], s * 0.12);
      g.strokeStyle = 'rgba(51,38,28,.45)'; g.lineWidth = 1.5; for (const f of [0.5, 0.8, 1.1]) { g.beginPath(); g.moveTo(0.1 * s, 0); g.lineTo(f * s, (-0.5 + f * 0.25) * s); g.stroke(); } g.restore(); }
    const robe = RS.poly([[x - 0.28 * s, y - 1.38 * s], [x + 0.28 * s, y - 1.38 * s], [x + 0.55 * s, y], [x - 0.55 * s, y]]); cut(g, robe, '#f1e8d6', [x - 0.1 * s, x + 0.55 * s, y - 1.4 * s, y], s * 0.14);
    g.fillStyle = C.ochre; g.fillRect(x - 0.36 * s, y - 0.9 * s, 0.72 * s, 0.08 * s);
    const hy = y - 1.66 * s, head = new Path2D(); head.arc(x, hy, 0.25 * s, 0, 7); cut(g, head, '#ecdcbd', [x, x + 0.25 * s, hy - 0.25 * s, hy + 0.25 * s], s * 0.08);
    g.fillStyle = '#e3b65a'; g.beginPath(); g.arc(x, hy - 0.04 * s, 0.27 * s, Math.PI * 1.05, Math.PI * 1.95); g.fill();
    g.strokeStyle = '#e8b84a'; g.lineWidth = Math.max(2, s * 0.05); g.beginPath(); g.ellipse(x, hy - 0.42 * s, 0.24 * s, 0.07 * s, 0, 0, 7); g.stroke();
    if (lamp) lantern(g, x + dir * 0.62 * s, y - 0.75 * s, 0.24 * s, lamp);
    g.restore(); };
  /** kastil kertas Moniyan (orisinal) */
  const castle = (g, x, y, s) => { const tw = (tx, th, tw2) => { const b = RS.poly([[tx - tw2, y], [tx - tw2, y - th], [tx + tw2, y - th], [tx + tw2, y]]); cut(g, b, '#e3cfa2', [tx, tx + tw2, y - th, y], 8); const r = RS.poly([[tx - tw2 * 1.25, y - th], [tx, y - th - tw2 * 2.2], [tx + tw2 * 1.25, y - th]]); cut(g, r, C.teal, [tx, tx + tw2, y - th - tw2 * 2.2, y - th], 7);
      g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(tx, y - th - tw2 * 2.2); g.lineTo(tx, y - th - tw2 * 2.2 - 30); g.stroke(); g.fillStyle = C.ochre; g.beginPath(); g.moveTo(tx, y - th - tw2 * 2.2 - 30); g.lineTo(tx + 22, y - th - tw2 * 2.2 - 23); g.lineTo(tx, y - th - tw2 * 2.2 - 16); g.fill(); };
    tw(x - 1.2 * s, 1.1 * s, 0.22 * s); tw(x + 1.2 * s, 1.1 * s, 0.22 * s); const wl = RS.poly([[x - s, y], [x - s, y - 0.7 * s], [x + s, y - 0.7 * s], [x + s, y]]); cut(g, wl, '#d4bd8b', [x, x + s, y - 0.7 * s, y], 9); tw(x, 1.5 * s, 0.32 * s);
    g.fillStyle = '#3d2f22'; g.beginPath(); g.arc(x, y - 0.25 * s, 0.18 * s, Math.PI, 0); g.lineTo(x + 0.18 * s, y); g.lineTo(x - 0.18 * s, y); g.fill(); };
  const rays = (g, x, y, n, len, a, t = 0, rgb = '255,215,130') => { if (a <= 0) return; g.save(); g.globalAlpha *= a; for (let i = 0; i < n; i++) { const q = (i / n) * Math.PI + t * 0.05; g.fillStyle = `rgba(${rgb},${i % 2 ? 0.16 : 0.28})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(q - 0.06) * len, y + Math.sin(q - 0.06) * len); g.lineTo(x + Math.cos(q + 0.06) * len, y + Math.sin(q + 0.06) * len); g.fill(); } g.restore(); };
  /** jurang Abyss: lubang gelap dengan dua mata ungu (abstrak, orisinal) */
  const abyss = (g, x, y, rx, ry, open = 1, t = 0) => { glowAt(g, x, y, rx * 1.5, 0.8, '150,70,220'); const p = new Path2D(); p.ellipse(x, y, rx, ry, 0, 0, 7); g.fillStyle = '#0d0714'; g.fill(p); g.strokeStyle = '#7a4bb0'; g.lineWidth = 4; g.stroke(p);
    g.save(); g.clip(p); g.strokeStyle = 'rgba(150,90,220,.35)'; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(x, y, rx * (1 - i * 0.16) * (1 + 0.03 * Math.sin(t * 2 + i)), ry * (1 - i * 0.16), 0, 0, 7); g.stroke(); } g.restore();
    if (open > 0) for (const d of [-1, 1]) { g.save(); g.translate(x + d * rx * 0.28, y - ry * 0.1); g.scale(1, clamp(open)); g.shadowColor = 'rgba(190,110,255,.9)'; g.shadowBlur = 24; g.fillStyle = '#c58cff'; g.beginPath(); g.ellipse(0, 0, rx * 0.13, ry * 0.12, 0, 0, 7); g.fill(); g.fillStyle = '#1a0d24'; g.beginPath(); g.ellipse(0, 0, rx * 0.03, ry * 0.1, 0, 0, 7); g.fill(); g.restore(); } };
  /** segel kuno: lingkaran rune yang berputar */
  const sealRing = (g, x, y, r, t = 0, glow = 1, rgb = '120,255,90') => { glowAt(g, x, y, r * 1.6, glow, rgb); g.save(); g.translate(x, y); g.rotate(t * 0.4); g.strokeStyle = C.cream; g.lineWidth = 3; for (const k of [1, 0.78, 0.5]) { g.beginPath(); g.arc(0, 0, r * k, 0, 7); g.stroke(); }
    g.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = (i / 12) * RS.TAU; g.save(); g.rotate(a); g.translate(r * 0.89, 0); g.beginPath(); g.moveTo(-6, -6); g.lineTo(6, 0); g.lineTo(-6, 6); i % 2 ? g.moveTo(0, -8) : g.moveTo(-8, 0); i % 2 ? g.lineTo(0, 8) : g.lineTo(8, 0); g.stroke(); g.restore(); }
    g.rotate(-t * 0.8); g.beginPath(); for (let i = 0; i < 6; i++) { const a = (i / 6) * RS.TAU; g.lineTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5); } g.closePath(); g.stroke(); g.beginPath(); for (let i = 0; i < 3; i++) { const a = (i / 3) * RS.TAU; g.lineTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5); } g.closePath(); g.stroke(); g.restore(); };
  /** benang merah melengkung */
  const string = (g, x0, y0, x1, y1, q = 1, col = C.red, w = 3) => { if (q <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); const n = 30; for (let i = 0; i <= n * clamp(q); i++) { const f = i / n; g.lineTo(lerp(x0, x1, f), lerp(y0, y1, f) + Math.sin(f * Math.PI) * 40); } g.stroke(); disc(g, x0, y0, 7, col); g.restore(); };
  const globe = (g, x, y, r, t = 0) => { const p = new Path2D(); p.arc(x, y, r, 0, 7); cut(g, p, '#8fb2a5', [x - r * 0.2, x + r, y - r, y + r], 10); g.save(); g.clip(p); g.strokeStyle = 'rgba(51,38,28,.55)'; g.lineWidth = 2; for (let i = -3; i <= 3; i++) { const k = Math.sin((i / 3) * 1.3 + t * 0.4); g.beginPath(); g.ellipse(x, y, Math.abs(k) * r, r, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - r, y + i * r * 0.28); g.lineTo(x + r, y + i * r * 0.28); g.stroke(); }
    g.fillStyle = 'rgba(201,143,53,.7)'; for (let i = 0; i < 5; i++) { const cx = x + Math.sin(t * 0.4 + i * 1.7) * r * 0.6, cy = y + (i - 2) * r * 0.3; g.beginPath(); g.ellipse(cx, cy, r * 0.22, r * 0.12, i, 0, 7); g.fill(); } g.restore(); };
  /** rantai kertas melingkar di sekitar (x, y) */
  const chains = (g, x, y, w, q, t = 0) => { const n = Math.round(14 * clamp(q)); for (let i = 0; i < n; i++) { const f = i / 13, cx = x - w / 2 + f * w, cy = y + Math.sin(f * 9 + t) * 26; g.save(); g.translate(cx, cy); g.rotate(i % 2 ? 0.2 : Math.PI / 2 - 0.2); g.strokeStyle = '#2a2530'; g.lineWidth = 8; g.beginPath(); g.ellipse(0, 0, 22, 12, 0, 0, 7); g.stroke(); g.strokeStyle = '#8c8a90'; g.lineWidth = 4; g.stroke(); g.restore(); } };
  /** siklus tiga label dengan panah melingkar */
  const loop3 = (g, x, y, r, labels, t, q = 1) => { g.save(); g.strokeStyle = C.red; g.lineWidth = 5; for (let i = 0; i < 3; i++) { const f = seg(q, i * 0.25, i * 0.25 + 0.4); if (f <= 0) continue; const a0 = (i / 3) * RS.TAU - Math.PI / 2 + 0.45 + t * 0.6, a1 = a0 + (RS.TAU / 3 - 0.9) * f; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); g.fillStyle = C.red; g.beginPath(); g.moveTo(x + Math.cos(a1 + 0.12) * r, y + Math.sin(a1 + 0.12) * r); g.lineTo(x + Math.cos(a1) * (r - 16), y + Math.sin(a1) * (r - 16)); g.lineTo(x + Math.cos(a1) * (r + 16), y + Math.sin(a1) * (r + 16)); g.fill(); }
    g.restore(); labels.forEach((l, i) => { const a = (i / 3) * RS.TAU - Math.PI / 2 + t * 0.6; tag(g, l, x + Math.cos(a) * r, y + Math.sin(a) * r, seg(q, i * 0.25, i * 0.25 + 0.3), { size: 32, fill: [C.cream, C.red, '#4a2f6e'][i], color: i ? C.cream : C.ink }); }); };
  /** bar HP ala game (anotasi, bukan UI resmi) */
  const hpbar = (g, x, y, w, v, label = 'HP') => { RS.rr(g, x - w / 2, y - 16, w, 32, 6, '#1e1712'); RS.rr(g, x - w / 2 + 4, y - 12, (w - 8) * clamp(v), 24, 4, v < 0.2 ? C.red : '#5fbf4a'); g.strokeStyle = C.cream; g.lineWidth = 2; g.strokeRect(x - w / 2, y - 16, w, 32); text(g, label, x - w / 2 - 14, y + 9, { font: M, weight: 700, size: 22, align: 'right', color: C.cream }); };
  const trophy = (g, x, y, s, crack = 0) => { const cup = new Path2D(); cup.moveTo(x - 0.7 * s, y - 1.6 * s); cup.lineTo(x + 0.7 * s, y - 1.6 * s); cup.quadraticCurveTo(x + 0.7 * s, y - 0.7 * s, x + 0.12 * s, y - 0.6 * s); cup.lineTo(x + 0.12 * s, y - 0.3 * s); cup.lineTo(x + 0.45 * s, y - 0.15 * s); cup.lineTo(x + 0.45 * s, y); cup.lineTo(x - 0.45 * s, y); cup.lineTo(x - 0.45 * s, y - 0.15 * s); cup.lineTo(x - 0.12 * s, y - 0.3 * s); cup.lineTo(x - 0.12 * s, y - 0.6 * s); cup.quadraticCurveTo(x - 0.7 * s, y - 0.7 * s, x - 0.7 * s, y - 1.6 * s); cup.closePath();
    cut(g, cup, '#d9a73e', [x - 0.7 * s, x + 0.7 * s, y - 1.6 * s, y], 8); g.strokeStyle = C.ink; g.lineWidth = s * 0.08; for (const d of [-1, 1]) { g.beginPath(); g.arc(x + d * 0.78 * s, y - 1.25 * s, 0.25 * s, d < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, d < 0 ? Math.PI * 1.5 : Math.PI * 0.5); g.stroke(); } crackAt(g, x, y - 1.2 * s, s * 2, crack, 4, C.ink, 3); };
  const hourglass = (g, x, y, s, t = 0) => { for (const d of [-1, 1]) RS.rr(g, x - 0.7 * s, y + d * 1.1 * s - 0.08 * s, 1.4 * s, 0.16 * s, 4, '#7a5434'); const gl = new Path2D(); gl.moveTo(x - 0.55 * s, y - s); gl.lineTo(x + 0.55 * s, y - s); gl.lineTo(x + 0.06 * s, y); gl.lineTo(x + 0.55 * s, y + s); gl.lineTo(x - 0.55 * s, y + s); gl.lineTo(x - 0.06 * s, y); gl.closePath(); g.fillStyle = 'rgba(220,235,235,.35)'; g.fill(gl);
    g.fillStyle = '#d6b77e'; g.beginPath(); g.moveTo(x - 0.35 * s, y - 0.62 * s); g.lineTo(x + 0.35 * s, y - 0.62 * s); g.lineTo(x, y - 0.05 * s); g.fill(); g.beginPath(); g.moveTo(x - 0.5 * s, y + s); g.lineTo(x + 0.5 * s, y + s); g.lineTo(x, y + 0.5 * s); g.fill(); g.strokeStyle = '#d6b77e'; g.lineWidth = 3; g.setLineDash([6, 6]); g.lineDashOffset = -t * 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + s); g.stroke(); g.setLineDash([]); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(gl); };
  const candle = (g, x, y, s, lit = 1, t = 0) => { const b = RS.poly([[x - 0.25 * s, y], [x - 0.25 * s, y - 1.3 * s], [x + 0.25 * s, y - 1.3 * s], [x + 0.25 * s, y]]); cut(g, b, C.cream, [x - 0.25 * s, x + 0.25 * s, y - 1.3 * s, y], 6); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 1.3 * s); g.lineTo(x, y - 1.45 * s); g.stroke();
    if (lit > 0) { g.save(); g.globalAlpha *= lit; goldGlow(g, x, y - 1.7 * s, 1.6 * s, 0.8); flame(g, x, y - 1.42 * s, 0.6 * s, t); g.restore(); } else { g.save(); g.globalAlpha = 0.5; g.strokeStyle = '#9a8f88'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 20; i++) g.lineTo(x + Math.sin(i * 0.6 + t * 3) * 8, y - 1.45 * s - i * 6); g.stroke(); g.restore(); } };
  const toolbox = (g, x, y, s, lid = 0) => { const b = RS.poly([[x - 1.3 * s, y], [x - 1.3 * s, y - 0.8 * s], [x + 1.3 * s, y - 0.8 * s], [x + 1.3 * s, y]]); cut(g, b, C.red, [x - 1.3 * s, x + 1.3 * s, y - 0.8 * s, y], 9); g.save(); g.translate(x - 1.3 * s, y - 0.8 * s); g.rotate(-lerp(1.2, 0, lid)); const l = RS.poly([[0, 0], [0, -0.25 * s], [2.6 * s, -0.25 * s], [2.6 * s, 0]]); cut(g, l, '#9a3424', [0, 2.6 * s, -0.25 * s, 0], 6); g.restore(); };
  const filmstrip = (g, y, h, off, poses) => { g.save(); g.fillStyle = '#1b1820'; g.fillRect(0, y - h / 2, W, h); g.fillStyle = C.cream; for (let x = -40 + (off % 40); x < W; x += 40) { g.fillRect(x, y - h / 2 + 8, 20, 12); g.fillRect(x, y + h / 2 - 20, 20, 12); }
    const fw = h * 0.95; for (let i = -1; i < W / (fw + 20) + 1; i++) { const x = i * (fw + 20) + (off % (fw + 20)); g.fillStyle = '#3a2f4a'; g.fillRect(x, y - h / 2 + 28, fw, h - 56); fig(g, poses[(i + 10) % poses.length], x + fw / 2, y + h / 2 - 32, h - 70); } g.restore(); };
  /** benang marionet dari atas ke titik-titik */
  const puppet = (g, pts, q = 1, t = 0) => { g.save(); g.strokeStyle = 'rgba(240,232,215,.8)'; g.lineWidth = 1.6; pts.forEach(([x, y], i) => { const yy = lerp(0, y, clamp(q)); g.beginPath(); g.moveTo(x + Math.sin(t + i) * 4, 0); g.lineTo(x, yy); g.stroke(); }); g.restore(); const bar = RS.poly([[pts[0][0] - 40, 30], [pts[pts.length - 1][0] + 40, 30], [pts[pts.length - 1][0] + 40, 48], [pts[0][0] - 40, 48]]); if (q > 0.3) cut(g, bar, '#7a5434', [0, W, 30, 48], 6); };
  const label = (g, s, x, y, q, o = {}) => tag(g, s, x, y, q, { size: 30, fill: '#2a1f36', color: '#c9f5a8', ...o });
  const tags3 = (g, k, list) => list.forEach(([s, x, y, w, o]) => tag(g, s, x, y, on(k, w), { size: 32, ...o }));


  // ===== helper khusus video Aizen x Bakom (semua orisinal) =======================================================================
  const aiz = (g, n, x, y, h, o = {}) => fig(g, n, x, y, h, o);
  const PURPLE = '#6b4a9a';
  const fstamp = (g, s, x, y, q, col = C.teal, rot = -0.12, size = 40) => { if (q <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(lerp(1.6, 1, q), lerp(1.6, 1, q)); g.globalAlpha = clamp(q * 1.5); g.font = `700 ${size}px ${S}`; const w = g.measureText(s).width + size * 0.9; g.strokeStyle = col; g.lineWidth = 5; g.strokeRect(-w / 2, -size * 0.75, w, size * 1.5); text(g, s, 0, size * 0.36, { font: S, weight: 700, size, align: 'center', color: col, ls: 3 }); g.restore(); };
  const FAKTA = (g, x, y, q, src = '') => { fstamp(g, 'FAKTA', x, y, q, C.teal, -0.1, 36); if (src) text(g, src, x, y + 46, { font: M, size: 16, align: 'center', color: C.teal, alpha: clamp(q * 2) }); };
  const LORE = (g, x, y, q) => fstamp(g, 'LORE', x, y, q, PURPLE, -0.12, 38), SAT = (g, x, y, q) => fstamp(g, 'SATIRE', x, y, q, C.red, -0.1, 38);
  /** kabut asap: lapisan abu dengan gumpalan yang bergerak */
  const haze = (g, a, t = 0, y0 = 0) => { if (a <= 0) return; g.save(); g.fillStyle = `rgba(120,108,96,${0.45 * a})`; g.fillRect(0, y0, W, H - y0); for (let i = 0; i < 9; i++) { const x = ((t * 18 * (i % 2 ? 1 : -0.7) + i * 170) % (W + 400)) - 200, y = y0 + 80 + ((i * 97) % 420); const gr = g.createRadialGradient(x, y, 10, x, y, 260); gr.addColorStop(0, `rgba(150,138,124,${0.55 * a})`); gr.addColorStop(1, 'rgba(150,138,124,0)'); g.fillStyle = gr; g.fillRect(x - 260, y - 260, 520, 520); } g.restore(); };
  /** cincin ilusi ungu */
  const rings = (g, x, y, R, t = 0, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); for (let i = 1; i <= 6; i++) { const r = (R * ((i + (t * 0.4) % 1) / 6)); g.strokeStyle = `rgba(150,110,210,${0.55 * (1 - i / 7)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, r, r * 0.42, 0, 0, 7); g.stroke(); } g.restore(); };
  /** pecahan kaca di seluruh layar */
  const shards = (g, q, seed = 3) => { if (q <= 0) return; const r = rng(seed); g.save(); g.strokeStyle = `rgba(240,236,250,${0.85 * clamp(q * 2)})`; g.lineWidth = 2.2; const cx = CX + (r() - 0.5) * 200, cy = 300; for (let j = 0; j < 14; j++) { const a = (j / 14) * RS.TAU + r() * 0.3; let px = cx, py = cy; g.beginPath(); g.moveTo(px, py); for (let s2 = 0; s2 < 5; s2++) { px += Math.cos(a + (r() - 0.5) * 0.5) * 120 * clamp(q * 1.5); py += Math.sin(a + (r() - 0.5) * 0.5) * 90 * clamp(q * 1.5); g.lineTo(px, py); } g.stroke(); } for (let k = 1; k <= 3; k++) { g.beginPath(); g.ellipse(cx, cy, 90 * k * q, 60 * k * q, 0, 0, 7); g.stroke(); } g.restore(); };
  /** podium kertas dengan mikrofon dan sorot lampu */
  const podium = (g, x, y, s, spot = 1, label = '') => { if (spot > 0) { g.save(); g.globalAlpha = 0.35 * spot; g.fillStyle = '#fff3cf'; g.beginPath(); g.moveTo(x - 40, 0); g.lineTo(x + 40, 0); g.lineTo(x + s * 1.3, y); g.lineTo(x - s * 1.3, y); g.fill(); g.restore(); }
    const p = RS.poly([[x - 0.7 * s, y], [x - 0.55 * s, y - 1.1 * s], [x + 0.55 * s, y - 1.1 * s], [x + 0.7 * s, y]]); cut(g, p, '#7a5434', [x - 0.7 * s, x + 0.7 * s, y - 1.1 * s, y], 9); if (label) text(g, label, x, y - 0.55 * s, { font: S, weight: 700, size: s * 0.16, align: 'center', color: C.cream });
    g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 0.2 * s, y - 1.1 * s); g.lineTo(x + 0.05 * s, y - 1.45 * s); g.stroke(); disc(g, x + 0.03 * s, y - 1.5 * s, s * 0.07, '#2b2b2b'); };
  const mic = (g, x, y, s) => { g.strokeStyle = C.ink; g.lineWidth = s * 0.08; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - s * 1.2); g.stroke(); const h = new Path2D(); h.roundRect(x - s * 0.25, y - s * 1.75, s * 0.5, s * 0.6, s * 0.25); cut(g, h, '#5a5a66', [x - s * 0.25, x + s * 0.25, y - s * 1.75, y - s * 1.15], 5); RS.rr(g, x - s * 0.4, y - 6, s * 0.8, 12, 4, C.ink); };
  /** peta kertas selat: Sumatera, Semenanjung, Singapura */
  const strait = (g, hz = 0, t = 0, pins = 0) => { g.save(); g.fillStyle = '#9fc2c6'; g.fillRect(0, 0, W, 600); g.restore();
    const sum = RS.wobble([[80, 600], [120, 470], [300, 300], [520, 170], [700, 90], [760, 130], [620, 300], [430, 470], [330, 600]], 4, 2, true, 3); cut(g, sum, '#c9b27c', [80, 760, 90, 600], 14);
    const pen = RS.wobble([[700, 0], [900, 0], [1010, 150], [1040, 290], [980, 330], [900, 270], [820, 140]], 4, 5, true, 3); cut(g, pen, '#c9b27c', [700, 1040, 0, 330], 14); const sg = new Path2D(); sg.ellipse(1015, 352, 30, 14, 0, 0, 7); cut(g, sg, '#e3cfa2', [985, 1045, 338, 366], 5);
    text(g, 'SUMATERA', 330, 420, { font: S, weight: 700, size: 26, align: 'center', color: C.ink, ls: 3, alpha: 0.7 }); text(g, 'SEMENANJUNG', 930, 110, { font: S, weight: 700, size: 22, align: 'center', color: C.ink, ls: 2, alpha: 0.7 });
    if (hz > 0) { g.save(); for (let i = 0; i < 12; i++) { const f = clamp(hz * 1.4 - i * 0.06), x = lerp(420, 1080, (i % 6) / 5) + Math.sin(t + i) * 14, y = lerp(360, 160, (i % 6) / 5) + (i > 5 ? 90 : 0); const gr = g.createRadialGradient(x, y, 5, x, y, 150 * f + 1); gr.addColorStop(0, `rgba(110,100,90,${0.55 * f})`); gr.addColorStop(1, 'rgba(110,100,90,0)'); g.fillStyle = gr; g.fillRect(x - 160, y - 160, 320, 320); } g.restore(); }
    [['Riau', 470, 330], ['Johor', 960, 300], ['Singapura', 1060, 400]].forEach(([s, x, y], i) => { const q = seg(pins, i * 0.25, i * 0.25 + 0.35); if (q <= 0) return; disc(g, x, y - 30 * (1 - q), 11, C.red); tag(g, s, x, y - 50, q, { size: 22 }); }); };
  const tank = (g, x, y, s) => { const b = new Path2D(); b.roundRect(x - 0.45 * s, y - 2 * s, 0.9 * s, 2 * s, 0.4 * s); cut(g, b, '#7fb3a8', [x - 0.45 * s, x + 0.45 * s, y - 2 * s, y], 8); RS.rr(g, x - 0.15 * s, y - 2.3 * s, 0.3 * s, 0.32 * s, 4, '#8c8a90'); text(g, 'O\u2082', x, y - 0.85 * s, { font: S, weight: 700, size: s * 0.55, align: 'center', color: C.cream }); };
  /** jendela kertas; open 0..1, inner() menggambar isi; poster menutup */
  const windowP = (g, x, y, w, h, inner, poster = 0, posterText = '') => { const fr = RS.poly([[x - w / 2 - 16, y - h / 2 - 16], [x + w / 2 + 16, y - h / 2 - 16], [x + w / 2 + 16, y + h / 2 + 16], [x - w / 2 - 16, y + h / 2 + 16]]); cut(g, fr, '#7a5434', [x - w / 2, x + w / 2, y - h / 2, y + h / 2], 9);
    g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); inner(g); g.restore(); g.strokeStyle = "#7a5434"; g.lineWidth = 8; g.beginPath(); g.moveTo(x, y - h / 2); g.lineTo(x, y + h / 2); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke();
    if (poster > 0) { g.save(); g.translate(x, y - (1 - RS.E.out3(clamp(poster))) * 400); card(g, 0, 0, w + 40, h + 40, '#f3e7c4', 0.02); const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, '#9fd0e6'); gr.addColorStop(1, '#f3e7c4'); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h * 0.7); disc(g, w * 0.25, -h * 0.2, 40, '#f5c95a'); if (posterText) text(g, posterText, 0, h * 0.38, { font: S, weight: 700, size: 34, align: 'center', color: C.ink }); g.restore(); } };
  const landscape = (x, y, w, h, smoke = 0, t = 0) => (g) => { g.fillStyle = '#b9c7c2'; g.fillRect(x - w / 2, y - h / 2, w, h); g.fillStyle = '#6f7d4a'; g.beginPath(); g.moveTo(x - w / 2, y + h / 2); for (let i = 0; i <= 10; i++) g.lineTo(x - w / 2 + (i / 10) * w, y + h * 0.1 + Math.sin(i * 1.3) * 18); g.lineTo(x + w / 2, y + h / 2); g.fill(); for (let i = 0; i < 5; i++) flame(g, x - w / 2 + 40 + i * (w - 80) / 4, y + h * 0.2, 26, t + i); if (smoke) { g.save(); g.fillStyle = `rgba(110,100,90,${0.5 * smoke})`; g.fillRect(x - w / 2, y - h / 2, w, h); g.restore(); } };
  const calendar = (g, x, y, s, label, flip = 0) => { card(g, x, y, s * 1.6, s * 1.8, C.cream, -0.02); g.fillStyle = C.red; g.fillRect(x - s * 0.8, y - s * 0.9, s * 1.6, s * 0.45); text(g, label, x, y - s * 0.58, { font: S, weight: 700, size: s * 0.28, align: 'center', color: C.cream }); g.strokeStyle = 'rgba(51,38,28,.4)'; g.lineWidth = 1.5; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) g.strokeRect(x - s * 0.7 + j * s * 0.28, y - s * 0.3 + i * s * 0.28, s * 0.26, s * 0.26);
    if (flip > 0 && flip < 1) { g.save(); g.translate(x, y - s * 0.9); g.scale(1, 1 - flip); card(g, 0, s * 0.9, s * 1.6, s * 1.8, '#efe3c4'); g.restore(); } };
  const lungs = (g, x, y, s, grey = 0, t = 0) => { const br = 1 + 0.04 * Math.sin(t * 2); g.save(); g.translate(x, y); g.scale(br, br); for (const d of [-1, 1]) { const p = new Path2D(); p.moveTo(d * 0.12 * s, -0.9 * s); p.quadraticCurveTo(d * 0.95 * s, -0.8 * s, d * 0.85 * s, 0.4 * s); p.quadraticCurveTo(d * 0.5 * s, 0.75 * s, d * 0.15 * s, 0.35 * s); p.closePath(); cut(g, p, `rgb(${Math.round(lerp(220, 140, grey))},${Math.round(lerp(140, 132, grey))},${Math.round(lerp(140, 128, grey))})`, [-s, s, -s, s], 9); }
    g.strokeStyle = C.ink; g.lineWidth = s * 0.08; g.beginPath(); g.moveTo(0, -1.3 * s); g.lineTo(0, -0.6 * s); g.moveTo(0, -0.6 * s); g.lineTo(-0.3 * s, -0.3 * s); g.moveTo(0, -0.6 * s); g.lineTo(0.3 * s, -0.3 * s); g.stroke(); g.restore(); };
  const tape = (g, x, y, w, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(232,220,180,.9)'; g.fillRect(-w / 2, -16, w, 32); g.strokeStyle = 'rgba(120,100,70,.4)'; g.lineWidth = 1; g.strokeRect(-w / 2, -16, w, 32); g.restore(); };
  const sign2 = (g, x, y, label, q, rot = 0) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); g.translate(x, y); g.rotate(rot); g.strokeStyle = '#6b4a2c'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 40); g.lineTo(0, 200); g.stroke(); card(g, 0, 0, 280, 110, C.cream); text(g, label, 0, 12, { font: S, weight: 700, size: 34, align: 'center', color: C.ink, ls: 2 }); g.restore(); };
  const room = (g, seed, a = 0.3) => { sky(g, seed); night(g, a); violet(g, 0.18); };

  const mapV = (g, hz, t, pins, y = 220) => { g.fillStyle = '#9fc2c6'; g.fillRect(0, y, W, 600 * 0.5625); g.save(); g.translate(0, y); g.scale(0.5625, 0.5625); strait(g, hz, t, pins); g.restore(); };
  // ===== helper khusus video Ueki x sawit (semua orisinal) ========================================================================
  // Ueki = gambar kiriman pengguna. Robert hanya siluet gelap tanpa wajah. Pemilik konsesi dan warga figur kertas tanpa wajah.
  const bars = (g, x, y, vals, q, labels = [], cols = [C.teal, C.ochre, C.red, C.green]) => vals.forEach((v, i) => { const h = v * seg(q, i * 0.15, i * 0.15 + 0.5, 'out3'); if (h <= 1) return; const p = RS.poly([[x + i * 110, y], [x + i * 110, y - h], [x + i * 110 + 80, y - h], [x + i * 110 + 80, y]]); cut(g, p, cols[i % cols.length], [x + i * 110, x + i * 110 + 80, y - h, y], 7); if (labels[i]) text(g, labels[i], x + i * 110 + 40, y + 34, { font: S, weight: 700, size: 24, align: 'center', color: C.ink }); });
  const uek = (g, n, x, y, h, o = {}) => fig(g, n, x, y, h, o);
  const GREEN = '#4f8a3c', LEAF = '#79b04f', ASH = '#8a847c', PALM = '#3f6b2c';
  const ground = (g, y, col = '#c9b27c') => { const p = new Path2D(); p.moveTo(0, H); p.lineTo(0, y); for (let x = 0; x <= W; x += 64) p.lineTo(x, y + Math.sin(x * 0.013) * 6); p.lineTo(W, H); p.closePath(); cut(g, p, col, [0, W, y, H], 14); };
  /** pohon hutan berdaun (orisinal) */
  const leafy = (g, x, y, s, { q = 1, t = 0, col = LEAF } = {}) => { if (q <= 0) return; g.save(); g.translate(x, y); g.scale(clamp(q), clamp(q));
    const tr = RS.poly([[-0.12 * s, 0], [0.12 * s, 0], [0.08 * s, -1.1 * s], [-0.08 * s, -1.1 * s]]); cut(g, tr, '#7a5434', [-0.12 * s, 0.12 * s, -1.1 * s, 0], 6);
    [[-0.42, -1.2, 0.42], [0.42, -1.2, 0.42], [0, -1.6, 0.55], [0, -1.08, 0.38]].forEach(([u, v, r], i) => { const p = new Path2D(); p.arc(u * s + Math.sin(t * 1.3 + i) * 2, v * s, r * s, 0, 7); cut(g, p, i % 2 ? col : GREEN, [u * s - r * s, u * s + r * s, v * s - r * s, v * s + r * s], 8); }); g.restore(); };
  /** pohon sawit kertas (orisinal): batang bersisik, pelepah melengkung, tandan buah */
  const palm = (g, x, y, s, { q = 1, t = 0 } = {}) => { if (q <= 0) return; g.save(); g.translate(x, y); g.scale(clamp(q), clamp(q)); const top = -1.3 * s;
    const tr = RS.poly([[-0.14 * s, 0], [0.14 * s, 0], [0.1 * s, top], [-0.1 * s, top]]); cut(g, tr, '#8a6a3c', [-0.14 * s, 0.14 * s, top, 0], 5);
    g.strokeStyle = 'rgba(51,38,28,.6)'; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(-0.12 * s, -i * 0.22 * s); g.lineTo(0, -i * 0.22 * s - 0.08 * s); g.lineTo(0.12 * s, -i * 0.22 * s); g.stroke(); }
    for (let i = 0; i < 10; i++) { const a = Math.PI + (i / 9) * Math.PI + Math.sin(t * 1.4 + i) * 0.03, L = (0.85 + (i % 2) * 0.15) * s, ex = Math.cos(a) * L, ey = top + Math.sin(a) * L * 0.55 + 0.45 * L * Math.abs(Math.cos(a)), cx = Math.cos(a) * L * 0.5, cy = top + Math.sin(a) * L * 0.75;
      g.strokeStyle = PALM; g.lineWidth = Math.max(2, s * 0.05); g.lineCap = 'round'; g.beginPath(); g.moveTo(0, top); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke();
      g.strokeStyle = i % 2 ? GREEN : '#5f9440'; g.lineWidth = Math.max(1.5, s * 0.025); for (let j = 2; j < 9; j++) { const f = j / 9, px = (1 - f) * (1 - f) * 0 + 2 * (1 - f) * f * cx + f * f * ex, py = (1 - f) * (1 - f) * top + 2 * (1 - f) * f * cy + f * f * ey; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 0.14 * s * (1 - f * 0.5), py + 0.12 * s); g.moveTo(px, py); g.lineTo(px - 0.14 * s * (1 - f * 0.5), py + 0.12 * s); g.stroke(); } }
    for (const [u, v] of [[-0.08, 0.05], [0.07, 0.07], [0, 0.12]]) disc(g, u * s, top + v * s, 0.09 * s, '#c4532a'); g.restore(); };
  /** tunggul hangus */
  const stump = (g, x, y, s, ember = 0, t = 0) => { const p = RS.poly([[x - 0.18 * s, y], [x - 0.15 * s, y - 0.7 * s], [x - 0.05 * s, y - 0.85 * s], [x + 0.02 * s, y - 0.62 * s], [x + 0.1 * s, y - 0.9 * s], [x + 0.16 * s, y - 0.6 * s], [x + 0.18 * s, y]]); cut(g, p, '#2a2420', [x - 0.18 * s, x + 0.18 * s, y - 0.9 * s, y], 5);
    if (ember > 0) { g.save(); g.globalAlpha = clamp(ember) * (0.6 + 0.4 * Math.sin(t * 6 + x)); disc(g, x - 0.04 * s, y - 0.5 * s, 0.05 * s, '#f08a2a'); disc(g, x + 0.08 * s, y - 0.3 * s, 0.035 * s, '#f5c95a'); g.restore(); } };
  /** sederet hutan: burn 0..1 membakar dari kiri, palmQ 0..1 menumbuhkan sawit di bekasnya */
  const forest = (g, y, n, s, seed, { burn = 0, palmQ = 0, t = 0, x0 = 60, x1 = W - 60 } = {}) => { const r = rng(seed);
    for (let i = 0; i < n; i++) { const x = lerp(x0, x1, n > 1 ? i / (n - 1) : 0.5) + (r() - 0.5) * 24, sc = s * (0.85 + r() * 0.3), b = clamp(burn * 1.6 - (i / n) * 0.6), p = clamp(palmQ * 1.5 - (i / n) * 0.5);
      if (b < 1) { g.save(); g.globalAlpha *= 1 - b; leafy(g, x, y, sc, { t: t + i }); g.restore(); }
      if (b > 0 && b < 1) flame(g, x, y - sc * 0.3, sc * 0.55 * Math.sin(b * Math.PI) + 2, t + i);
      if (b >= 0.5 && p < 1) { g.save(); g.globalAlpha *= clamp((b - 0.5) * 2) * (1 - p); stump(g, x, y, sc * 0.7, 1 - palmQ, t); g.restore(); }
      if (p > 0) palm(g, x, y, sc * 0.95, { q: RS.E.back(p), t: t + i }); } };
  /** petak-petak kebun dilihat dari depan, diisi sawit berurutan */
  const plots = (g, x, y, cols, rows, cw, ch, q, t = 0) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const cx = x + (i - (cols - 1) / 2) * cw * (1 + j * 0.12), cy = y + (j - (rows - 1)) * ch * 0.9, sc = 1 + j * 0.12;
      g.save(); g.strokeStyle = 'rgba(51,38,28,.5)'; g.lineWidth = 2; g.fillStyle = j % 2 ? '#6e5a48' : '#7a6450'; g.fillRect(cx - cw * sc / 2, cy - ch * 0.35, cw * sc, ch * 0.4); g.strokeRect(cx - cw * sc / 2, cy - ch * 0.35, cw * sc, ch * 0.4); g.restore(); }
    let idx = 0; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const cx = x + (i - (cols - 1) / 2) * cw * (1 + j * 0.12), cy = y + (j - (rows - 1)) * ch * 0.9, f = clamp(q * cols * rows - idx); idx++; if (f > 0) palm(g, cx, cy, ch * 0.75 * (1 + j * 0.12), { q: RS.E.back(f), t: t + idx }); } };
  /** pita segel kuning-hitam yang ditarik dari (x0,y0) ke (x1,y1) */
  const segel = (g, x0, y0, x1, y1, q, label = 'DISEGEL') => { if (q <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0) * clamp(q); g.save(); g.translate(x0, y0); g.rotate(a); SH(g, 0.3); g.fillStyle = '#f2c230'; g.fillRect(0, -20, L, 40); g.restore();
    g.save(); g.translate(x0, y0); g.rotate(a); g.beginPath(); g.rect(0, -20, L, 40); g.clip(); g.fillStyle = '#1e1712'; for (let i = -40; i < L; i += 70) { g.beginPath(); g.moveTo(i, 20); g.lineTo(i + 24, -20); g.lineTo(i + 46, -20); g.lineTo(i + 22, 20); g.fill(); }
    for (let i = 60; i < L - 150; i += 360) { g.fillStyle = '#f2c230'; g.fillRect(i - 8, -15, 200, 30); text(g, label, i + 92, 9, { font: S, weight: 700, size: 22, align: 'center', color: C.ink, ls: 3 }); } g.restore(); };
  /** kartu-kartu bakat; lost[i] 0..1 membuat kartu jatuh, pucat dan dicoret */
  const talents = (g, x, y, list, lost = [], q = 1, gap = 240) => list.forEach((s, i) => { const f = typeof q === 'number' ? seg(q, i * 0.15, i * 0.15 + 0.4) : q[i]; if (f <= 0) return; const l = clamp(lost[i] || 0), cx = x + (i - (list.length - 1) / 2) * gap, cy = y + l * 70;
    g.save(); g.globalAlpha *= 1 - l * 0.6; g.translate(cx, cy); g.rotate(l * 0.35 * (i % 2 ? 1 : -1)); tag(g, s, 0, 0, f, { size: 28, fill: l > 0.3 ? '#a49d93' : C.cream, w: 210, h: 110 }); text(g, 'BAKAT', 0, -34, { font: M, weight: 700, size: 15, align: 'center', color: C.teal, alpha: clamp(f * 2) }); g.restore(); if (l > 0.2) cross(g, cx, cy, 56, clamp((l - 0.2) * 2)); });
  /** siluet lawan tanpa wajah dengan cahaya merah (pengganti Robert; desain tokoh tidak digambar) */
  const rival = (g, x, y, s, a = 1, t = 0) => { if (a <= 0) return; glowAt(g, x, y - s * 1.3, s * 1.8, a * (0.8 + 0.2 * Math.sin(t * 3)), '220,60,40'); shadowMan(g, x, y, s, a); };
  const kas = (g, x, y, s, label = 'KAS NEGARA') => { const b = RS.poly([[x - s, y], [x - s, y - 1.2 * s], [x + s, y - 1.2 * s], [x + s, y]]); cut(g, b, '#6f7b80', [x - s, x + s, y - 1.2 * s, y], 9); disc(g, x + 0.45 * s, y - 0.6 * s, 0.2 * s, '#c9c3b6'); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(x + 0.45 * s, y - 0.6 * s, 0.2 * s, 0, 7); g.stroke(); text(g, label, x - 0.2 * s, y - 0.5 * s, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.cream }); };
  const ashland = (g, seed, a = 0.35, t = 0) => { sky(g, seed); g.save(); g.fillStyle = `rgba(110,100,92,${a})`; g.fillRect(0, 0, W, H); g.restore(); ground(g, 560, '#6d655d'); };
  const smoky = (g, seed, a = 0.6, t = 0) => { sky(g, seed); g.save(); g.fillStyle = 'rgba(200,120,60,.18)'; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.restore(); haze(g, a, t); };
  const green = (g, seed, a = 0.25) => { sky(g, seed); g.save(); g.fillStyle = `rgba(150,200,130,${a})`; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.restore(); };
  const ring = (g, x, y, r, v, q, label = '') => { g.save(); g.strokeStyle = 'rgba(51,38,28,.25)'; g.lineWidth = r * 0.28; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.strokeStyle = C.red; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + RS.TAU * v * clamp(q)); g.stroke(); g.restore(); if (label) big(g, label, x, y + 22, r * 0.6, clamp(q * 2), C.ink); };
  const fire = (g, y, n, s, t, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); for (let i = 0; i < n; i++) flame(g, 40 + i * ((W - 80) / (n - 1)), y + Math.sin(i * 2.1) * 8, s * (0.8 + 0.3 * Math.sin(i * 1.7 + t)), t + i); g.restore(); };

  const grey = (g, seed, a = 0.35) => { sky(g, seed); cold(g, a); };
  const cozy = (g, seed, a = 0.35) => { sky(g, seed); dawn(g, a); g.save(); g.fillStyle = `rgba(240,170,90,${a * 0.35})`; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.restore(); };
  const heart = (g, x, y, s, crack = 0, col = C.red) => { const p = new Path2D(); p.moveTo(x, y + s * 0.9); p.bezierCurveTo(x - s * 1.4, y - s * 0.1, x - s * 0.6, y - s * 1.1, x, y - s * 0.4); p.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.4, y - s * 0.1, x, y + s * 0.9); cut(g, p, col, [x - s, x + s, y - s, y + s], 8); if (crack > 0) { g.save(); g.strokeStyle = C.cream; g.lineWidth = 5; g.beginPath(); const n = Math.ceil(6 * clamp(crack)); g.moveTo(x, y - s * 0.4); for (let i = 1; i <= n; i++) g.lineTo(x + (i % 2 ? 0.18 : -0.12) * s, y - s * 0.4 + (i / 6) * s * 1.3); g.stroke(); g.restore(); } };
  const rain = (g, t, a = 0.5) => { g.save(); g.strokeStyle = `rgba(200,210,225,${a})`; g.lineWidth = 1.5; const r = rng(9); for (let i = 0; i < 90; i++) { const x = (r() * W + t * 40) % W, y = (r() * H + t * 520 * (0.8 + r() * 0.4)) % H; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + 22); g.stroke(); } g.restore(); };
  const commentBox = (g, x, y, w, h, q, t = 0) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); card(g, x, y, w, h, C.cream, -0.01); text(g, 'Komentar', x - w / 2 + 30, y - h / 2 + 46, { font: S, weight: 700, size: 30, color: C.ink }); RS.rr(g, x - w / 2 + 30, y - 10, w - 60, 70, 12, '#fff8e6'); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x - w / 2 + 30, y - 10, w - 60, 70); const typed = 'Menurutku...'.slice(0, Math.floor(clamp(q * 1.4) * 12)); text(g, typed + (Math.floor(t * 2) % 2 ? '|' : ''), x - w / 2 + 48, y + 36, { font: S, style: 'italic', size: 26, color: '#6f6258' }); g.restore(); };

  // ===== helper khusus video Atlas (semua orisinal; Atlas = gambar kiriman pengguna) =================================================
  // Pose Atlas (pose1..5) dan tubuh asli (octo) dipotong dari gambar kiriman pengguna, ditempel apa adanya.
  // Kaum Atlas, makhluk laut kuno, Iceland Golem, reruntuhan, Injunction, dunia permukaan: figur kertas orisinal. Tidak menyalin artwork resmi.
  const atl = (g, n, x, y, h, o = {}) => fig(g, n, x, y, h, o);
  /** pose yang diredupkan (mesin yang tertidur). dim 0..1 */
  const dimFig = (g, n, x, y, h, dim, o = {}) => { g.save(); if (dim > 0) g.filter = `brightness(${lerp(1, 0.3, dim)}) saturate(${lerp(1, 0.25, dim)})`; fig(g, n, x, y, h, o); g.restore(); };
  const CYAN = '90,230,240', GOLD = '255,205,110', SEA = '#2f6f86', TEAL2 = '#2d8a8a';
  const LORE3 = (g, x, y, q, src = 'MLBB · lore Atlas') => { fstamp(g, 'LORE', x, y, q, PURPLE, -0.12, 34); if (src) text(g, src, x, y + 44, { font: M, size: 15, align: 'center', color: '#e8dcff', alpha: clamp(q * 2) }); };
  const LORE4 = (g, x, y, q, src = 'MLBB · lore Atlas') => { fstamp(g, 'LORE', x, y, q, PURPLE, -0.12, 34); if (src) text(g, src, x, y + 44, { font: M, size: 15, align: 'center', color: PURPLE, alpha: clamp(q * 2) }); };
  const TAFSIR = (g, x, y, q) => fstamp(g, 'TAFSIR', x, y, q, C.ochre, -0.1, 34);
  const REFL = (g, x, y, q) => fstamp(g, 'REFLEKSI', x, y, q, C.teal, -0.08, 30);
  const ILUS = (g, x, y, q) => fstamp(g, 'ILUSTRASI', x, y, q, '#8fa3aa', -0.08, 26);
  /** partikel salju laut */
  const snow = (g, t, a = 0.5) => { const r = rng(31); for (let i = 0; i < 80; i++) { const x = (r() * W + Math.sin(t * 0.4 + i) * 14 + W) % W, y = (r() * H + t * 10 * (0.4 + r())) % H; disc(g, x, y, 0.8 + r() * 2, `rgba(205,240,240,${a * (0.3 + 0.7 * r())})`); } };
  /** sinar cahaya dari atas (permukaan yang jauh) */
  const shafts = (g, a, t = 0) => { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { const x = 120 + i * 210 + Math.sin(t * 0.3 + i) * 30; const gr = g.createLinearGradient(0, 0, 0, H * 0.8); gr.addColorStop(0, `rgba(160,230,235,${0.22 * a})`); gr.addColorStop(1, 'rgba(160,230,235,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 30, 0); g.lineTo(x + 30, 0); g.lineTo(x + 120, H * 0.8); g.lineTo(x - 20, H * 0.8); g.fill(); } g.restore(); };
  /** latar laut. depth 0 = dangkal & terang, 1 = Abyssal paling gelap */
  const deep = (g, seed, depth = 0.7, t = 0, { rays = 0, flakes = 0.5 } = {}) => { sky(g, seed); g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(${Math.round(lerp(110, 30, depth))},${Math.round(lerp(190, 80, depth))},${Math.round(lerp(200, 110, depth))},1)`); gr.addColorStop(1, `rgba(${Math.round(lerp(40, 8, depth))},${Math.round(lerp(110, 24, depth))},${Math.round(lerp(140, 50, depth))},1)`); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
    shafts(g, rays, t); if (flakes) snow(g, t, flakes); };
  /** dasar laut gelap dengan batu-batu */
  const seabed = (g, y = 560, col = '#22404a', seed = 2) => { ground(g, y, col); const r = rng(seed); for (let i = 0; i < 7; i++) { const x = r() * W, s = 20 + r() * 34, p = RS.wobble(RS.circlePts(x, y + 6, s, 10).map(([a, b]) => [a, Math.min(b, y + 10)]), 3, i + seed, true, 3); cut(g, p, '#2f5560', [x - s, x + s, y - s, y + 10], 6); } };
  const glowC = (g, x, y, r, a = 1) => glowAt(g, x, y, r, a, CYAN);
  /** kaum Atlas: gurita kertas generik (orisinal), mata bercahaya */
  const kin = (g, x, y, s, { t = 0, col = '#4f86a8', a = 1, eyes = 1, sad = 0 } = {}) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y + Math.sin(t * 1.3 + x) * 4); g.strokeStyle = col; g.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const d = (i - 2.5) / 2.5; g.lineWidth = s * 0.15; g.beginPath(); g.moveTo(d * 0.4 * s, -0.25 * s); g.quadraticCurveTo(d * 0.75 * s + Math.sin(t * 2 + i) * 0.15 * s, 0.35 * s, d * 0.95 * s + Math.sin(t * 2.4 + i) * 0.22 * s, 0.75 * s); g.stroke(); }
    const head = new Path2D(); head.ellipse(0, -0.6 * s, 0.58 * s, 0.66 * s, 0, 0, 7); cut(g, head, col, [-0.58 * s, 0.58 * s, -1.26 * s, 0.06 * s], s * 0.14);
    if (eyes > 0) for (const d of [-1, 1]) { glowC(g, d * 0.2 * s, -0.5 * s, s * 0.22, eyes * 0.6); disc(g, d * 0.2 * s, -0.5 * s + sad * 0.04 * s, s * 0.075, '#d6fbf6'); }
    g.restore(); };
  const kins = (g, x0, x1, y, n, s, t = 0, o = {}) => { const r = rng(n + Math.round(x0)); for (let i = 0; i < n; i++) kin(g, lerp(x0, x1, n > 1 ? i / (n - 1) : 0.5), y + (r() - 0.5) * 50, s * (0.75 + r() * 0.4), { t: t + i, col: ['#4f86a8', '#3f7593', '#5a92a0', '#46708f'][i % 4], ...o }); };
  /** tubuh asli Atlas: gurita biru dari gambar pengguna */
  const octo = (g, x, y, h, o = {}) => fig(g, 'octo', x, y, h, o);
  /** makhluk kuno: belut raksasa (siluet orisinal) */
  const eel = (g, x, y, L, t, { a = 1, dir = 1, col = '#163039' } = {}) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.scale(dir, 1); g.strokeStyle = col; g.lineCap = 'round'; let px = 0, py = 0; const n = 26;
    for (let i = 1; i <= n; i++) { const f = i / n, nx = -f * L, ny = Math.sin(t * 1.4 - f * 6) * L * 0.06; g.lineWidth = L * 0.085 * (1 - f * 0.85); g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke(); px = nx; py = ny; }
    glowC(g, L * 0.015, -L * 0.012, L * 0.07, 0.9); disc(g, L * 0.015, -L * 0.012, L * 0.011, '#d6fbf6'); g.restore(); };
  /** ubur-ubur bercahaya */
  const jelly = (g, x, y, s, t, a = 1) => { if (a <= 0) return; const yy = y + Math.sin(t * 1.2 + x) * 10; glowAt(g, x, yy, s * 1.8, 0.45 * a, '150,220,255'); g.save(); g.globalAlpha *= a; const p = new Path2D(); p.arc(x, yy, s, Math.PI, 0); p.closePath(); g.fillStyle = 'rgba(170,225,240,.55)'; g.fill(p); g.strokeStyle = 'rgba(225,250,255,.85)'; g.lineWidth = 2; g.stroke(p);
    for (let i = 0; i < 5; i++) { const xx = x - s * 0.7 + i * s * 0.35; g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + Math.sin(t * 2 + i) * 8, yy + s * 0.8, xx + Math.sin(t * 2.2 + i) * 10, yy + s * 1.6); g.stroke(); } g.restore(); };
  /** ikan pemancing kuno (siluet orisinal) */
  const angler = (g, x, y, s, t, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); const b = new Path2D(); b.ellipse(0, 0, s, s * 0.65, 0, 0, 7); g.fillStyle = '#132a33'; g.fill(b); g.fill(RS.poly([[s * 0.8, 0], [s * 1.5, -s * 0.5], [s * 1.5, s * 0.5]]));
    g.strokeStyle = '#132a33'; g.lineWidth = s * 0.06; g.beginPath(); g.moveTo(-s * 0.3, -s * 0.6); g.quadraticCurveTo(-s * 0.6, -s * 1.3, -s * 1.1, -s * 1.0 + Math.sin(t * 2) * 6); g.stroke(); glowAt(g, -s * 1.1, -s * 1.0 + Math.sin(t * 2) * 6, s * 0.6, 0.9, GOLD); disc(g, -s * 1.1, -s * 1.0 + Math.sin(t * 2) * 6, s * 0.1, '#ffe7a8');
    g.fillStyle = '#e8f0ec'; for (let i = 0; i < 6; i++) g.fill(RS.poly([[-s * 0.85 + i * s * 0.1, s * 0.1], [-s * 0.8 + i * s * 0.1, s * 0.3], [-s * 0.75 + i * s * 0.1, s * 0.1]])); disc(g, -s * 0.45, -s * 0.2, s * 0.08, '#d6fbf6'); g.restore(); };
  /** Injunction: penghalang bercahaya melintang di (y). crack 0..1, open 0..1 = lubang di cx */
  const barrier = (g, y, t, { a = 1, crack = 0, cx = CX, open = 0, label = '' } = {}) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const pulse = 0.85 + 0.15 * Math.sin(t * 2.4);
    const gr = g.createLinearGradient(0, y - 70, 0, y + 70); gr.addColorStop(0, 'rgba(120,230,240,0)'); gr.addColorStop(0.5, `rgba(150,238,245,${0.5 * pulse})`); gr.addColorStop(1, 'rgba(120,230,240,0)'); g.fillStyle = gr; g.fillRect(0, y - 70, W, 140);
    if (open > 0) { g.beginPath(); g.rect(0, 0, W, H); g.ellipse(cx, y, 170 * open, 90 * open, 0, 0, 7); g.clip('evenodd'); }
    g.strokeStyle = `rgba(230,252,252,${0.8 * pulse})`; g.lineWidth = 2; const s = 36, off = (t * 10) % s;
    for (let x = -s; x < W + s; x += s) { g.beginPath(); g.moveTo(x + off, y - 20); g.lineTo(x + off + s / 2, y); g.lineTo(x + off, y + 20); g.stroke(); }
    g.lineWidth = 3; g.beginPath(); g.moveTo(0, y - 22); g.lineTo(W, y - 22); g.moveTo(0, y + 22); g.lineTo(W, y + 22); g.stroke();
    for (let i = 0; i < 14; i++) { const x = (i + 0.5) * W / 14; disc(g, x, y, 3.5 + Math.sin(t * 3 + i) * 1.5, '#f3cf7f'); }
    g.restore(); if (crack > 0) { g.save(); g.globalAlpha *= clamp(a); crackAt(g, cx, y, 560, crack, 5, '#fff6dc', 4); glowAt(g, cx, y, 260 * crack, crack, '255,244,210'); g.restore(); }
    if (label) tag(g, label, 1080, y - 80, clamp(a), { size: 28, fill: '#163a48', color: '#bff6f2', rot: -0.02 }); };
  /** garis tekanan: panah-panah yang menekan dari atas */
  const press2 = (g, q, t, y0 = 80, y1 = 300) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q); for (let i = 0; i < 9; i++) { const x = 90 + i * 137, o = ((t * 60 + i * 23) % 60); arrow(g, x, y0 + o * 0.4, x, y1 + o * 0.4, 1, 'rgba(200,240,245,.7)', 3); } g.restore(); };
  /** riak distorsi melingkar */
  const ripple = (g, x, y, r, t, a = 0.6) => { g.save(); g.strokeStyle = `rgba(210,245,250,${a})`; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const rr = ((t * 50 + i * r / 4) % r); g.globalAlpha = 1 - rr / r; g.beginPath(); g.ellipse(x, y, rr, rr * 0.45, 0, 0, 7); g.stroke(); } g.restore(); };
  /** reruntuhan: pilar patah */
  const pillar = (g, x, y, h, w = 44, rot = 0, col = '#5d7a82') => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.poly([[-w / 2, 0], [-w / 2, -h], [-w * 0.15, -h - 16], [w * 0.1, -h + 4], [w / 2, -h - 10], [w / 2, 0]]); cut(g, p, col, [-w / 2, w / 2, -h - 16, 0], 8);
    g.strokeStyle = 'rgba(20,40,46,.45)'; g.lineWidth = 2; for (const f of [-0.25, 0, 0.25]) { g.beginPath(); g.moveTo(f * w, -6); g.lineTo(f * w, -h + 6); g.stroke(); } RS.rr(g, -w / 2 - 8, -12, w + 16, 12, 2, '#4d6870'); g.restore(); };
  /** menara patah yang miring */
  const ruinTower = (g, x, y, w, h, rot = 0.12) => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.poly([[-w / 2, 0], [-w / 2, -h], [-w * 0.1, -h - 30], [w * 0.2, -h + 10], [w / 2, -h - 14], [w / 2, 0]]); cut(g, p, '#4f6d76', [-w / 2, w / 2, -h, 0], 10);
    for (let j = 0; j < Math.floor(h / 46); j++) { g.fillStyle = '#16262c'; g.beginPath(); g.ellipse(0, -30 - j * 46, w * 0.12, 14, 0, Math.PI, 0); g.lineTo(w * 0.12, -16 - j * 46); g.lineTo(-w * 0.12, -16 - j * 46); g.fill(); } g.restore(); };
  /** gerbang batu yang setengah tertelan pasir */
  const gate = (g, x, y, s, sink = 0.35) => { g.save(); g.beginPath(); g.rect(x - 2 * s, y - 3 * s, 4 * s, 3 * s); g.clip(); const yy = y + sink * s * 1.6;
    for (const d of [-1, 1]) { const p = RS.poly([[x + d * 0.7 * s - 0.2 * s, yy], [x + d * 0.7 * s - 0.2 * s, yy - 1.6 * s], [x + d * 0.7 * s + 0.2 * s, yy - 1.6 * s], [x + d * 0.7 * s + 0.2 * s, yy]]); cut(g, p, '#5d7a82', [x + d * 0.7 * s - 0.2 * s, x + d * 0.7 * s + 0.2 * s, yy - 1.6 * s, yy], 8); }
    const ar = new Path2D(); ar.moveTo(x - 0.95 * s, yy - 1.55 * s); ar.quadraticCurveTo(x, yy - 2.5 * s, x + 0.95 * s, yy - 1.55 * s); ar.lineTo(x + 0.6 * s, yy - 1.55 * s); ar.quadraticCurveTo(x, yy - 2.1 * s, x - 0.6 * s, yy - 1.55 * s); ar.closePath(); cut(g, ar, '#6a8890', [x - s, x + s, yy - 2.4 * s, yy - 1.5 * s], 8); g.restore(); };
  const ruins = (g, y, seed = 1, t = 0) => { const r = rng(seed); ruinTower(g, 150, y + 4, 90, 300, -0.08); ruinTower(g, 1130, y + 4, 80, 260, 0.14); pillar(g, 330, y, 180, 44, 0.04); pillar(g, 420, y, 110, 40, -0.06); pillar(g, 900, y, 150, 44, -0.05); pillar(g, 990, y, 90, 40, 0.3); for (let i = 0; i < 5; i++) { const x = 200 + r() * 880; const p = RS.poly([[x, y + 4], [x + 40 + r() * 30, y + 4], [x + 30, y - 18 - r() * 12]]); cut(g, p, '#4d6870', [x, x + 60, y - 30, y], 6); } };
  /** Iceland Golem: raksasa balok es (siluet orisinal) */
  const golem = (g, x, y, s, a = 1, t = 0) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const B = (x0, y0, w, h) => { const p = RS.wobble([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], 2, x0 + y0, true, 3); cut(g, p, '#bfe0ea', [x0, x0 + w, y0, y0 + h], 9); };
    B(x - 0.6 * s, y - 0.9 * s, 0.45 * s, 0.9 * s); B(x + 0.15 * s, y - 0.9 * s, 0.45 * s, 0.9 * s); B(x - 0.85 * s, y - 2.3 * s, 1.7 * s, 1.45 * s); B(x - 1.4 * s, y - 2.25 * s, 0.5 * s, 1.3 * s); B(x + 0.9 * s, y - 2.25 * s, 0.5 * s, 1.3 * s); B(x - 0.35 * s, y - 2.85 * s, 0.7 * s, 0.55 * s);
    for (const d of [-1, 1]) { glowC(g, x + d * 0.15 * s, y - 2.6 * s, 0.2 * s, 0.8); disc(g, x + d * 0.15 * s, y - 2.6 * s, 0.05 * s, '#e6fdff'); } g.restore(); };
  const iceberg = (g, x, y, s) => { const p = RS.wobble([[x - s, y], [x - 0.55 * s, y - 0.9 * s], [x - 0.1 * s, y - 1.3 * s], [x + 0.4 * s, y - 0.8 * s], [x + s, y]], 3, Math.round(x), true, 3); cut(g, p, '#e3f3f6', [x - s, x + s, y - 1.3 * s, y], 9); };
  /** tentakel dari (x0,y0) meraih (x1,y1); q 0..1 */
  const tentacle = (g, x0, y0, x1, y1, w, q, t = 0, col = '#3f9ad6') => { if (q <= 0) return; const ex = lerp(x0, x1, q), ey = lerp(y0, y1, q), mx = (x0 + ex) / 2 + Math.sin(t * 2 + x0) * 30, my = Math.min(y0, ey) - 60; g.save(); g.lineCap = 'round';
    g.strokeStyle = '#1e3c5a'; g.lineWidth = w + 5; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    for (let i = 1; i < 8; i++) { const f = i / 8, px = (1 - f) * (1 - f) * x0 + 2 * (1 - f) * f * mx + f * f * ex, py = (1 - f) * (1 - f) * y0 + 2 * (1 - f) * f * my + f * f * ey; disc(g, px, py + w * 0.25, w * 0.16 * (1 - f * 0.5), '#bfe6ff'); } g.restore(); };
  /** tuas / sendi mesin sebagai roda gigi kertas */
  const gear = (g, x, y, r, t = 0, col = '#8c96a0') => { g.save(); g.translate(x, y); g.rotate(t); const p = new Path2D(); for (let i = 0; i < 20; i++) { const a = (i / 20) * RS.TAU, rr = i % 2 ? r : r * 1.18; p.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } p.closePath(); cut(g, p, col, [-r, r, -r, r], 6); disc(g, 0, 0, r * 0.35, '#3a434c'); g.restore(); };
  const lever = (g, x, y, s, q = 0) => { RS.rr(g, x - 0.5 * s, y - 0.12 * s, s, 0.24 * s, 4, '#5a636c'); g.save(); g.translate(x, y); g.rotate(lerp(-0.7, 0.7, q)); g.strokeStyle = '#2a2f36'; g.lineWidth = s * 0.12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s); g.stroke(); disc(g, 0, -s, s * 0.16, C.red); g.restore(); };
  /** dunia permukaan */
  const surfaceSky = (g, seed, t = 0, a = 0.3) => { sky(g, seed); dawn(g, a); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(170,215,225,.45)'; g.fillRect(0, 0, W, 470); g.restore(); };
  const sea = (g, y, t, col = '74,140,160', a = 0.9) => { g.save(); g.fillStyle = `rgba(${col},${a})`; g.beginPath(); g.moveTo(0, H); g.lineTo(0, y); for (let x = 0; x <= W; x += 20) g.lineTo(x, y + Math.sin(x * 0.025 + t * 1.6) * 7); g.lineTo(W, H); g.fill();
    g.strokeStyle = 'rgba(245,245,235,.6)'; g.lineWidth = 2.4; for (let i = 0; i < 9; i++) { const xx = ((i * 157 + t * 26) % (W + 100)) - 50, yy = y + 26 + (i % 4) * 26; g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + 25, yy - 8, xx + 50, yy); g.stroke(); } g.restore(); };
  const gulls = (g, t, n = 4, x0 = 200, y0 = 130) => { g.save(); g.strokeStyle = C.ink; g.lineWidth = 3; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = (x0 + i * 140 + t * 30) % (W + 100), y = y0 + (i % 3) * 40, f = Math.sin(t * 6 + i) * 6; g.beginPath(); g.moveTo(x - 16, y - f); g.quadraticCurveTo(x - 6, y - 10, x, y); g.quadraticCurveTo(x + 6, y - 10, x + 16, y - f); g.stroke(); } g.restore(); };
  const ship = (g, x, y, s, t = 0, col = '#b8664a') => { const yy = y + Math.sin(t * 1.5 + x) * 4; const hull = RS.poly([[x - s, yy - 0.25 * s], [x + s, yy - 0.25 * s], [x + 0.75 * s, yy + 0.15 * s], [x - 0.75 * s, yy + 0.15 * s]]); cut(g, hull, col, [x - s, x + s, yy - 0.25 * s, yy + 0.15 * s], 7);
    g.strokeStyle = '#5a3b26'; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(x, yy - 0.25 * s); g.lineTo(x, yy - 1.3 * s); g.stroke(); const sl = RS.poly([[x + 0.04 * s, yy - 1.25 * s], [x + 0.75 * s, yy - 0.4 * s], [x + 0.04 * s, yy - 0.4 * s]]); cut(g, sl, C.cream, [x, x + 0.75 * s, yy - 1.25 * s, yy - 0.4 * s], 7); };
  const lighthouse = (g, x, y, s, t = 0) => { const p = RS.poly([[x - 0.3 * s, y], [x - 0.18 * s, y - 1.6 * s], [x + 0.18 * s, y - 1.6 * s], [x + 0.3 * s, y]]); cut(g, p, C.cream, [x - 0.3 * s, x + 0.3 * s, y - 1.6 * s, y], 7); g.fillStyle = C.red; g.fillRect(x - 0.24 * s, y - 0.9 * s, 0.48 * s, 0.18 * s); RS.rr(g, x - 0.22 * s, y - 1.9 * s, 0.44 * s, 0.3 * s, 4, '#f3d27a'); goldGlow(g, x, y - 1.75 * s, s * 0.8, 0.6 + 0.3 * Math.sin(t * 3)); };
  const coastTown = (g, y, seed = 3) => { const r = rng(seed); for (let i = 0; i < 6; i++) house(g, 70 + i * 60 + r() * 10, y - r() * 12, 26 + r() * 10, [C.ochre, '#d4bd8b', C.teal, '#c9a36a', C.red][i % 5]); };
  /** peti harta bercahaya */
  const chest = (g, x, y, s, open = 0, t = 0) => { goldGlow(g, x, y - 0.6 * s, s * 2.2 * (0.4 + open), 0.5 + 0.5 * open); glowC(g, x, y - 0.6 * s, s * 1.6 * open, 0.5 * open); const b = RS.poly([[x - s, y], [x - s, y - 0.7 * s], [x + s, y - 0.7 * s], [x + s, y]]); cut(g, b, '#8a5f3a', [x - s, x + s, y - 0.7 * s, y], 7); g.fillStyle = '#d8a84a'; g.fillRect(x - s, y - 0.45 * s, 2 * s, 0.1 * s); g.fillRect(x - 0.12 * s, y - 0.7 * s, 0.24 * s, 0.7 * s);
    g.save(); g.translate(x - s, y - 0.7 * s); g.rotate(-1.1 * open); const lid = new Path2D(); lid.moveTo(0, 0); lid.lineTo(2 * s, 0); lid.quadraticCurveTo(s, -0.7 * s, 0, 0); cut(g, lid, '#9b6c43', [0, 2 * s, -0.5 * s, 0], 7); g.restore(); };
  /** peta laut kertas: Abyssal Sea (bawah) dan Northern Vale (atas) */
  const seaMap = (g, x, y, w, h, q, t = 0) => { card(g, x, y, w, h, '#e8d8b4', -0.012); g.save(); g.beginPath(); g.rect(x - w / 2 + 20, y - h / 2 + 20, w - 40, h - 40); g.clip(); g.fillStyle = '#9cc3c8'; g.fillRect(x - w / 2, y - h / 2, w, h);
    const land = (pts) => { const p = RS.wobble(pts, 5, pts.length, true, 3); cut(g, p, '#d9c08c', [x - w / 2, x + w / 2, y - h / 2, y + h / 2], 10); }; land([[x - w / 2, y - h * 0.1], [x - w * 0.3, y - h * 0.2], [x - w * 0.2, y + h * 0.15], [x - w / 2, y + h * 0.3]]); land([[x + w * 0.2, y + h / 2], [x + w * 0.3, y + h * 0.1], [x + w / 2, y], [x + w / 2, y + h / 2]]);
    g.fillStyle = '#e9f4f6'; for (let i = 0; i < 4; i++) { const p = RS.poly([[x - w * 0.1 + i * 40, y - h * 0.32], [x - w * 0.08 + i * 40, y - h * 0.42], [x - w * 0.05 + i * 40, y - h * 0.32]]); g.fill(p); }
    g.fillStyle = 'rgba(20,40,60,.55)'; g.beginPath(); g.ellipse(x, y + h * 0.28, w * 0.18, h * 0.1, 0, 0, 7); g.fill(); g.restore();
    text(g, 'Northern Vale', x, y - h * 0.22, { font: S, weight: 700, size: 24, align: 'center', color: C.ink }); text(g, 'Abyssal Sea', x, y + h * 0.4, { font: S, weight: 700, size: 22, align: 'center', color: C.cream });
    string(g, x, y + h * 0.24, x - 10, y - h * 0.3, q, C.red, 3); if (q > 0.95) cross(g, x - 10, y - h * 0.34, 14, 1); };
  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g) => { deep(g, 2, 0.75, 1, { rays: 0.8, flakes: 0.6 }); barrier(g, 560, 1, { crack: 1, open: 0.9, cx: CX }); glowC(g, CX, 640, 360, 0.6); atl(g, 'pose3', CX, 1060, 600); kins(g, 90, 630, 1130, 4, 44, 1, { a: 0.9 });
    g.save(); SH(g, 0.5); text(g, 'ATLAS', CX, 200, { font: S, weight: 700, size: 150, align: 'center', color: '#e8fbfb', ls: 18 }); g.restore();
    tag(g, 'Ketika Kebebasan Hanya', CX, 300, 1, { size: 38, rot: -0.02 }); tag(g, 'Milik Satu Orang', CX, 380, 1, { size: 46, fill: C.red, color: C.cream, rot: 0.015 }); };

  const SC = {
    s0: (g, k) => { const q = on(k, 'cahaya', 2); deep(g, 1, lerp(0.4, 0.92, on(k, 'dunia', 4, 0.5)), k.t, { rays: 1 - q * 0.7 }); sunrise(g, CX, 240 - q * 400, 70, 1 - q); seabed(g, 900); tag(g, 'di bawah lautan', CX, 420, on(k, 'bawah'), { size: 36 }); tag(g, 'tak tersentuh cahaya', CX, 520, on(k, 'cahaya'), { size: 34, fill: '#163a48', color: '#bff6f2' }); },
    s1: (g, k) => { deep(g, 2, 0.85, k.t); seabed(g, 920); kins(g, 90, 630, 820, 5, 52, k.t); barrier(g, 420, k.t, { a: on(k, 'terkurung', 1.2) }); tag(g, 'Atlas & kaumnya', CX, 180, on(k, 'Atlas'), { size: 36, fill: TEAL2, color: C.cream }); tag(g, 'Injunction', CX, 300, on(k, 'Injunction'), { size: 38, fill: '#163a48', color: '#bff6f2' }); LORE3(g, 580, 560, on(k, 'Injunction', 0.5, -0.3)); },
    s2: (g, k) => { deep(g, 3, 0.88, k.t); seabed(g, 920); barrier(g, 380, k.t); g.save(); g.globalAlpha = 1 - on(k, 'jeruji', 1) * 0.85; for (let i = 0; i < 7; i++) RS.rr(g, 120 + i * 80, 480, 14, 300, 6, '#5a636c'); g.restore(); kins(g, 150, 570, 860, 3, 48, k.t, { sad: 1 }); arrow(g, CX, 560, CX, 300, on(k, 'pergi', 0.8), '#e8fbfb', 5); cross(g, CX, 380, 60, on(k, 'pergi', 0.6, -0.4)); tag(g, 'tanpa jeruji', CX, 160, on(k, 'jeruji'), { size: 36 }); tag(g, 'tidak ada yang bisa pergi', CX, 660, on(k, 'pergi'), { size: 32, fill: C.red, color: C.cream }); },
    s3: (g, k) => { deep(g, 4, 0.85, k.t); const q = on(k, 'cukup', 1); barrier(g, 360, k.t); press2(g, on(k, 'menembus', 1), k.t, 80, 260); octo(g, CX, 720 - q * 220 + Math.sin(k.t * 8) * q * 4, 240, { t: k.t }); tag(g, 'tubuh asli', CX, 820, on(k, 'Tubuh'), { size: 34 }); tag(g, 'tidak cukup kuat', CX, 160, on(k, 'cukup'), { size: 36, fill: C.red, color: C.cream }); LORE3(g, 590, 470, on(k, 'asli')); },
    s4: (g, k) => { deep(g, 5, 0.85, k.t); seabed(g, 920); pillar(g, 80, 924, 200, 44, -0.1); pillar(g, 650, 924, 160, 44, 0.12); glowC(g, CX, 680, 300, on(k, 'Sentry', 1.5) * 0.6); dimFig(g, 'pose1', CX, 940, 480, 1 - 0.7 * on(k, 'Sentry', 1.5)); tag(g, 'Mecha Sentry', CX, 150, on(k, 'Mecha'), { size: 40, fill: '#163a48', color: '#bff6f2' }); tag(g, 'buatan Iceland Golem', CX, 250, on(k, 'Iceland'), { size: 32 }); LORE3(g, 590, 360, on(k, 'kuno')); },
    s5: (g, k) => { deep(g, 6, 0.75, k.t, { rays: 0.4 }); glowC(g, CX, 640, 320, 0.7); atl(g, 'pose4', CX, 950, 540, { t: k.t }); tag(g, 'makhluk hidup', 190, 280, on(k, 'hidup'), { size: 30, fill: '#3f9ad6', color: C.cream }); tag(g, 'mesin mati', 540, 280, on(k, 'mesin'), { size: 30, fill: '#6d7880', color: C.cream }); tag(g, 'satu tubuh', CX, 160, on(k, 'tubuh'), { size: 40 }); },
    s6: (g, k) => { const q = on(k, 'tertembus', 0.6); deep(g, 7, lerp(0.8, 0.45, q), k.t, { rays: 0.4 + q }); barrier(g, 330, k.t, { crack: Math.max(on(k, 'batas', 1.5) * 0.6, q), open: q, cx: CX }); shards(g, q > 0 && q < 1 ? q : 0, 4); flash(g, on(k, 'tertembus', 1.2)); atl(g, 'pose3', CX, 940 - q * 150, 500, { t: k.t }); tag(g, 'setiap sendi', CX, 160, on(k, 'sendi'), { size: 34 }); tag(g, 'tertembus', CX, 870, on(k, 'tertembus'), { size: 40, fill: C.red, color: C.cream }); },
    s7: (g, k) => { g.save(); g.beginPath(); g.rect(0, 0, W, 560); g.clip(); surfaceSky(g, 3, k.t, 0.35); sunrise(g, 560, 150, 60, 1); rays(g, 560, 150, 14, 600, on(k, 'cahaya', 1.5), k.t); sea(g, 470, k.t); atl(g, 'pose5', 240, 560, 360, { t: k.t }); g.restore(); g.save(); g.beginPath(); g.rect(0, 560, W, H); g.clip(); deep(g, 8, 0.92, k.t); barrier(g, 680, k.t); kins(g, 110, 610, 860, 4, 46, k.t, { sad: 1 }); g.restore(); g.fillStyle = 'rgba(140,235,245,.7)'; g.fillRect(0, 556, W, 8); tag(g, 'cahaya', 560, 300, on(k, 'cahaya'), { size: 38, fill: '#f3d27a' }); tag(g, 'kaumnya masih di bawah', CX, 770, on(k, 'bawah'), { size: 32, fill: C.red, color: C.cream }); },
    s8: (g, k) => { deep(g, 9, 0.5, k.t, { rays: 0.5 }); g.save(); g.fillStyle = 'rgba(225,242,246,.25)'; g.fillRect(0, 0, W, H); g.restore(); iceberg(g, 150, 620, 140); iceberg(g, 590, 640, 160); sea(g, 620, k.t, '90,150,175', 0.55); chest(g, CX, 900, 110, on(k, 'harta', 1.5), k.t); tag(g, 'harta rahasia', CX, 160, on(k, 'harta'), { size: 38, fill: '#f3d27a' }); tag(g, 'laut Northern Vale', CX, 260, on(k, 'Northern'), { size: 32, fill: '#163a48', color: '#bff6f2' }); tag(g, 'mengubah ekologi samudra', CX, 360, on(k, 'ekologi'), { size: 30, fill: TEAL2, color: C.cream }); LORE3(g, 590, 480, on(k, 'samudra')); },
    s9: (g, k) => { cozy(g, 8, 0.15); doc(g, CX, 460, 480, 460, 'KISAH ATLAS', 1, { sub: 'bab berikutnya: ?', n: 6, size: 34 }); qmark(g, CX, 580, 160, on(k, 'berhasil', 1), 0.1); tag(g, 'belum diceritakan', CX, 150, on(k, 'menceritakan'), { size: 34 }); tag(g, 'berhasil?', CX, 800, on(k, 'berhasil'), { size: 38, fill: C.cream }); LORE4(g, 590, 220, on(k, 'Kisahnya')); },
    s10: (g, k) => { const q = on(k, 'bebas', 1.5); deep(g, 10, lerp(0.85, 0.5, q), k.t, { rays: q }); barrier(g, 330, k.t, { a: 1 - q * 0.6 }); atl(g, 'pose3', 190, 930, 330, { t: k.t }); kins(g, 360, 660, 860, 4, 44, k.t, { eyes: 0.4 + q }); glowAt(g, 500, 620, 340, 0.5 * q, GOLD); tag(g, 'keluar dari penjara', CX, 160, on(k, 'penjara'), { size: 34 }); tag(g, 'yang tertinggal juga bebas', CX, 470, on(k, 'tertinggal'), { size: 32, fill: C.cream }); },
    s11: (g, k) => { cozy(g, 8, 0.2); sea(g, 760, k.t); atl(g, 'pose4', 230, 930, 400, { t: k.t }); qmark(g, 540, 560, 170, on(k, 'jemput', 1), 0.1); tag(g, '"lautmu"', CX, 160, on(k, 'lautmu'), { size: 36 }); tag(g, 'siapa yang ingin kamu jemput?', CX, 270, on(k, 'jemput'), { size: 30, fill: C.ochre }); },
    s12: (g, k) => { cozy(g, 9, 0.2); commentBox(g, CX, 380, 600, 250, on(k, 'Tulis', 1.2), k.t); tag(g, 'tulis di kolom komentar', CX, 590, on(k, 'komentar'), { size: 36, fill: C.ochre }); atl(g, 'pose4', CX, 950, 300, { t: k.t }); },
  };
  const wL = (i, w, n = 0) => wAbs(STORY.beats.findIndex((b) => b.id === 's' + i), w, n);

  RS.define({
    open: 0.25, creep: 0.03,
    scenes: STORY.beats.map((b) => SC[b.id]),
    transition: 'fade', transDur: 0.3,
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'epic', bpm: 58, ui: 'snap', cut: 'swish', bed: 0.2,
      extra: [
        { t: wL(0, 'bawah'), k: 'rumble', dur: 2, vol: 0.24 }, { t: wL(1, 'Injunction'), k: 'rumble', dur: 1.5, vol: 0.24 }, { t: wL(2, 'pergi'), k: 'thud', vol: 0.26 }, { t: wL(3, 'cukup'), k: 'thud', vol: 0.26 },
        { t: wL(4, 'Mecha'), k: 'chime', notes: [57, 64, 69], vol: 0.16 }, { t: wL(6, 'sendi'), k: 'tick', vol: 0.24 }, { t: wL(6, 'tertembus'), k: 'boom', size: 0.7, vol: 0.32 }, { t: wL(7, 'cahaya'), k: 'chime', notes: [67, 72, 76, 79], vol: 0.18 },
        { t: wL(8, 'harta'), k: 'chime', notes: [72, 76, 79], vol: 0.15 }, { t: wL(9, 'berhasil'), k: 'thud', vol: 0.22 }, { t: wL(10, 'bebas'), k: 'chime', notes: [64, 67, 72], vol: 0.16 }] },
  });
})();
