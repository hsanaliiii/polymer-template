// Sukuna: Raja Tanpa Belas Kasih. Satire filosofis tentang kekuasaan tanpa kontrol, gaya annotated collage, 16:9 (1280 x 720).
// Palet, ukiran, kotak deteksi dan caption mengikuti pack collage-annotated; semua figur orisinal, tanpa aset atau desain resmi Jujutsu Kaisen.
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
  const CAP = { font: S, style: 'italic', size: 36, weight: 700, y: 652, color: C.ink, hi: C.red, maxw: 1150 }, BOXC = { px: 22, py: 10, sw: 2, grow: 0.1, lead: 0.1 };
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

  // ===== helper baru untuk video ini ===============================================================================================
  /** label sisi: L (teal, bukti) dan LIGHT (merah, vonis sendiri). Hanya teks ketik, bukan logo. */
  const sideL = (g, x, y, q, size = 40) => tag(g, 'cara L', x, y, q, { size, fill: C.teal, color: C.cream, rot: -0.03 });
  const sideK = (g, x, y, q, size = 40) => tag(g, 'cara LIGHT', x, y, q, { size, fill: C.red, color: C.cream, rot: 0.03 });
  /** papan bukti: kartu dengan paku dan benang merah yang tersambung pelan */
  const board = (g, x, y, w, h, q, labels = ['harta', 'gaji', 'proyek', 'rekening']) => { card(g, x, y, w, h, '#b88a55', -0.01); const r = rng(9), pts = labels.map((s, i) => [x - w / 2 + w * (0.2 + 0.6 * ((i * 0.37 + 0.1) % 1)), y - h / 2 + h * (0.22 + 0.56 * (i / Math.max(1, labels.length - 1)))]);
    pts.forEach(([px, py], i) => tag(g, labels[i], px, py, seg(q, i * 0.12, i * 0.12 + 0.3), { size: 22, rot: (r() - 0.5) * 0.12 }));
    g.strokeStyle = C.red; g.lineWidth = 2.5; for (let i = 1; i < pts.length; i++) { const f = seg(q, 0.3 + i * 0.15, 0.55 + i * 0.15); if (f <= 0) continue; const [a, b] = [pts[i - 1], pts[i]]; g.beginPath(); g.moveTo(a[0], a[1] - 18); g.lineTo(lerp(a[0], b[0], f), lerp(a[1] - 18, b[1] - 18, f)); g.stroke(); }
    pts.forEach(([px, py], i) => seg(q, i * 0.12, i * 0.12 + 0.2) > 0 && disc(g, px, py - 18, 6, C.red)); };
  /** piring makan dari kertas */
  const plate = (g, x, y, s) => { g.save(); SH(g); disc(g, x, y, s, C.cream); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.beginPath(); g.arc(x, y, s, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, s * 0.72, 0, 7); g.stroke();
    disc(g, x - s * 0.25, y - s * 0.1, s * 0.3, '#f3efe2'); disc(g, x + s * 0.28, y - s * 0.15, s * 0.2, C.ochre); disc(g, x + s * 0.1, y + s * 0.3, s * 0.22, C.green); };
  /** warung koperasi desa */
  const shop = (g, x, y, s, label = 'KOPERASI') => { const body = RS.poly([[x - s, y], [x - s, y - s * 0.9], [x + s, y - s * 0.9], [x + s, y]]); cut(g, body, C.cream, [x - s, x + s, y - s, y]); const roof = RS.poly([[x - s * 1.15, y - s * 0.9], [x, y - s * 1.45], [x + s * 1.15, y - s * 0.9]]); cut(g, roof, C.red, [x - s, x + s, y - s * 1.5, y - s * 0.9], 7);
    g.save(); g.fillStyle = C.teal; g.fillRect(x - s * 0.8, y - s * 0.82, s * 1.6, s * 0.26); g.restore(); text(g, label, x, y - s * 0.63, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.cream }); g.fillStyle = C.navy; g.fillRect(x - s * 0.22, y - s * 0.45, s * 0.44, s * 0.45); };
  /** laptop dengan baris data */
  const laptop = (g, x, y, s, q = 1, rows = 5) => { g.save(); SH(g); g.fillStyle = C.navy; g.fillRect(x - s, y - s * 1.2, s * 2, s * 1.25); g.restore(); g.fillStyle = '#1c2230'; g.fillRect(x - s * 0.9, y - s * 1.1, s * 1.8, s * 1.05);
    for (let i = 0; i < rows; i++) { const f = seg(q, i / rows, (i + 1) / rows); g.fillStyle = i % 2 ? C.teal : '#9fd0c4'; g.fillRect(x - s * 0.8, y - s * 1.0 + i * s * 0.18, s * 1.5 * f * (0.5 + 0.5 * ((i * 7) % 5) / 4), s * 0.08); }
    const base = RS.poly([[x - s * 1.25, y + s * 0.08], [x + s * 1.25, y + s * 0.08], [x + s * 1.1, y + s * 0.2], [x - s * 1.1, y + s * 0.2]]); cut(g, base, '#8c8a90', [x - s, x + s, y, y + s * 0.2], 6); };
  /** diagram batang kertas */
  const bars = (g, x, y, vals, q, labels = [], cols = [C.teal, C.ochre, C.red, C.green]) => vals.forEach((v, i) => { const h = v * seg(q, i * 0.15, i * 0.15 + 0.5, 'out3'); if (h <= 1) return; const p = RS.poly([[x + i * 110, y], [x + i * 110, y - h], [x + i * 110 + 80, y - h], [x + i * 110 + 80, y]]); cut(g, p, cols[i % cols.length], [x + i * 110, x + i * 110 + 80, y - h, y], 7); if (labels[i]) text(g, labels[i], x + i * 110 + 40, y + 34, { font: S, weight: 700, size: 24, align: 'center', color: C.ink }); });
  /** kartu bab */
  const chapterCard = (g, k) => { const c = k.beat.card, n = STORY.chapters.indexOf(STORY.chapters.find((x) => x[1] === c[1])) + 1, q = seg(k.u, 0.1, 0.7, 'out3'); sky(g, n + 3); night(g, 0.42); redworld(g, 0.07);
    card(g, 640, 360, 1120 * q + 1, 300, C.cream, -0.015); if (q < 0.6) return; tag(g, 'BAB ' + n, 640, 270, seg(k.u, 0.5, 0.9), { size: 34, fill: C.red, color: C.cream });
    big(g, c[1], 640, 390, Math.min(64, 1000 / (c[1].length * 0.8)), seg(k.u, 0.7, 1.2)); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(640 - 420 * seg(k.u, 1, 1.8, 'out3'), 440); g.lineTo(640 + 420 * seg(k.u, 1, 1.8, 'out3'), 440); g.stroke(); };
  const pct = (g, s, x, y, q, size = 120, col = C.red) => big(g, s, x, y, size * (0.6 + 0.4 * RS.E.back(clamp(q))), q, col);

  // ===== helper khusus video ini (semua orisinal) ==================================================================================
  /** kursi jabatan dari kertas, dengan label di sandaran */
  const chair = (g, x, y, s, label = '', col = C.red) => { const back = RS.poly([[x - s * 0.5, y - s * 0.4], [x - s * 0.45, y - s * 1.5], [x + s * 0.45, y - s * 1.5], [x + s * 0.5, y - s * 0.4]]); cut(g, back, col, [x - s * 0.5, x + s * 0.5, y - s * 1.5, y - s * 0.4], 7);
    const seat = RS.poly([[x - s * 0.62, y - s * 0.4], [x + s * 0.62, y - s * 0.4], [x + s * 0.55, y - s * 0.22], [x - s * 0.55, y - s * 0.22]]); cut(g, seat, C.ochre, [x - s * 0.6, x + s * 0.6, y - s * 0.4, y - s * 0.2], 6);
    g.fillStyle = C.ink; g.fillRect(x - s * 0.52, y - s * 0.22, s * 0.08, s * 0.22); g.fillRect(x + s * 0.44, y - s * 0.22, s * 0.08, s * 0.22); if (label) text(g, label, x, y - s * 0.9, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.cream }); };
  /** mahkota besi polos (bukan desain tokoh mana pun) */
  const crown = (g, x, y, s, col = '#8c8a90') => { const p = RS.poly([[x - s, y], [x - s, y - s * 0.7], [x - s * 0.5, y - s * 0.3], [x, y - s * 0.9], [x + s * 0.5, y - s * 0.3], [x + s, y - s * 0.7], [x + s, y]]); cut(g, p, col, [x - s, x + s, y - s, y], 6); disc(g, x, y - s * 0.95, s * 0.1, C.red); };
  /** singgasana kayu gelap berbantal hijau, dengan sosok raja-tiran orisinal yang duduk di atasnya:
   *  jubah merah marun, selempang hijau zamrud, kepala siluet gelap tanpa wajah, mahkota emas berbatu hijau, tongkat berbatu hijau.
   *  Tanpa tudung, tanpa topeng, tanpa baju zirah. who = 0..1 (muncul), t = waktu untuk gerak kecil */
  const king = (g, x, y, s, col = C.navy) => { const p = RS.poly([[x - s * 0.5, y], [x - s * 0.35, y - s * 0.3], [x - s * 0.22, y - s * 1.1], [x - s * 0.35, y - s * 1.25], [x + s * 0.35, y - s * 1.25], [x + s * 0.22, y - s * 1.1], [x + s * 0.35, y - s * 0.3], [x + s * 0.5, y]]); cut(g, p, col, [x - s * 0.5, x + s * 0.5, y - s * 1.3, y], 6);
    g.fillStyle = col; g.fillRect(x - s * 0.05, y - s * 1.65, s * 0.1, s * 0.4); g.fillRect(x - s * 0.18, y - s * 1.52, s * 0.36, s * 0.1); };
  /** bagan silsilah: satu kepala keluarga, garis turun ke kursi-kursi */
  const tree = (g, x, y, n, q, labels) => { const w = 220; disc(g, x, y, 26, C.red); g.strokeStyle = C.ink; g.lineWidth = 3; for (let i = 0; i < n; i++) { const f = seg(q, i * 0.15, i * 0.15 + 0.4, 'out3'); if (f <= 0) continue; const tx = x + (i - (n - 1) / 2) * w, ty = y + 170;
      g.beginPath(); g.moveTo(x, y + 26); g.lineTo(x, y + 80); g.lineTo(lerp(x, tx, f), y + 80); if (f > 0.99) g.lineTo(tx, ty - 90); g.stroke(); if (f > 0.99) chair(g, tx, ty + 40, 90, labels[i] || '', [C.red, C.teal, C.ochre, C.green][i % 4]); } };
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
  const annot = (g, x, y, w, h, label, q = 1) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); const z = lerp(1.25, 1, RS.E.out3(clamp(q))); g.translate(x, y); g.scale(z, z);
    g.strokeStyle = C.box; g.lineWidth = 3; g.strokeRect(-w / 2, -h / 2, w, h); g.font = `700 20px ${M}`; const lw = g.measureText(label).width + 14; g.fillStyle = C.box; g.fillRect(-w / 2 - 1.5, -h / 2 - 28, lw, 28); text(g, label, -w / 2 + 6, -h / 2 - 7, { font: M, weight: 700, size: 20, color: '#fff' }); g.restore(); };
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
  const FLOOR = 560;
  const dark = (g, seed, a = 0.45, r = 0.06) => { sky(g, seed); night(g, a); if (r) redworld(g, r); };
  /** aula gelap: pilar kertas di kiri-kanan, lantai batu dengan garis perspektif */
  const hall = (g, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = '#3a2a24'; g.fillRect(0, FLOOR, W, H - FLOOR);
    g.strokeStyle = 'rgba(240,220,190,.12)'; g.lineWidth = 2; for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(CX + i * 30, FLOOR); g.lineTo(CX + i * 220, H); g.stroke(); }
    for (const yy of [590, 640, 700]) { g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke(); }
    for (const x of [70, 230, 1050, 1210]) { const p = RS.poly([[x - 34, FLOOR], [x - 34, 40], [x + 34, 40], [x + 34, FLOOR]]); cut(g, p, '#6b5a4c', [x - 34, x + 34, 40, FLOOR], 8); RS.rr(g, x - 46, 26, 92, 24, 3, '#7d6a58'); RS.rr(g, x - 46, FLOOR - 16, 92, 18, 3, '#7d6a58'); }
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
  /** kaisar tanpa jubah (dongeng H.C. Andersen, domain publik) */
  const emperor = (g, k, child) => { dark(g, 11, 0.35, 0); hall(g, 0.6); g.save(); g.globalAlpha *= 0.45; bower(g, CX, FLOOR, 95, 0, '#e9dfc8'); g.restore(); crown(g, CX, FLOOR - 0.6 * 95 - 1.08 * 95 - 0.18 * 95, 26, C.red);
    annot(g, CX, FLOOR - 90, 110, 180, 'jubah: ???', child ? 1 : on(k, 'pakaian'));
    [300, 420, 540, 760, 880, 1000].forEach((x, i) => person(g, x, FLOOR, 40, { col: COLS[i], arms: 0.55 + 0.45 * Math.abs(Math.sin(k.t * 7 + i)), face: false }));
    if (!child) { tag(g, 'Pakaian Baru Sang Kaisar · H.C. Andersen, 1837', CX, 90, on(k, 'dongeng'), { size: 28 }); tag(g, '"jubahnya indah!"', 360, 230, on(k, 'memuji'), { size: 28 }); tag(g, '"luar biasa!"', 940, 230, on(k, 'jubahnya'), { size: 28 }); }
    else { person(g, 1120, FLOOR, 26, { col: C.ochre, arms: 1, face: false }); bubble(g, 1000, 300, 330, 90, 'Ia tidak berjubah!', on(k, 'anak'), { size: 28 }); tag(g, 'jujur', 1120, 450, on(k, 'jujur'), { size: 34, fill: C.teal, color: C.cream }); } };

  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g) => { dark(g, 7, 0.5, 0.12); hall(g); throne(g, 920, FLOOR, 150, { who: null, king: 0, crownOn: 0, glow: 0.8 }); fig(g, 'pose1', 920, FLOOR + 6, 470); bows(g, 640, 710, FLOOR, 2, 62, 0.8, 3, 920); bows(g, 1130, 1200, FLOOR, 2, 62, 0.8, 4, 920);
    g.save(); SH(g, 0.5); text(g, 'SUKUNA', 330, 200, { font: S, weight: 700, size: 120, align: 'center', color: C.red, ls: 12 }); g.restore();
    tag(g, 'Raja Tanpa Belas Kasih', 330, 300, 1, { size: 46, rot: -0.02 }); stamp(g, 'FAN-MADE', 330, 420, 1, -0.12, 40); };

  const SC = {
    // PEMBUKA
    s0: (g, k) => { dark(g, 1, 0.5); hall(g); throne(g, CX, FLOOR, 100, { king: on(k, 'satu', 1.2), glow: 0.4 }); tag(g, 'izin', 360, 200, on(k, 'izin'), { size: 42 }); cross(g, 360, 200, 60, on(k, 'izin', 0.6, -0.4)); },
    s1: (g, k) => { dark(g, 2, 0.5); hall(g); throne(g, CX, FLOOR, 100); bubble(g, 380, 220, 240, 100, 'kritik', on(k, 'kritik'), { size: 40 }); cross(g, 380, 215, 64, on(k, 'kritik', 0.6, -0.5)); },
    s2: (g, k) => { dark(g, 3, 0.45); hall(g); throne(g, 1000, FLOOR, 90); const q = on(k, 'menghancurkan', 1.6); [150, 270, 390, 510, 630].forEach((x, i) => { g.save(); g.globalAlpha *= 1 - 0.45 * clamp(q * 1.5 - i * 0.12); house(g, x, FLOOR, 42, COLS[i]); g.restore(); crackAt(g, x, FLOOR - 50, 120, clamp(q * 1.5 - i * 0.12), i + 2, C.ink, 2.5); });
      tag(g, 'kehidupan orang lain', 390, 200, on(k, 'kehidupan'), { size: 34 }); arrow(g, 880, 380, 680, 470, on(k, 'keputusannya', 0.8), C.red); },
    s3: (g, k) => { dark(g, 4, 0.5); hall(g); throne(g, CX, FLOOR, 100); const b = 0.15 + 0.65 * on(k, 'menunduk', 1); bows(g, 150, 470, FLOOR, 4, 58, b, 2); bows(g, 810, 1130, FLOOR, 4, 58, b, 3);
      annot(g, 470, FLOOR - 75, 110, 150, 'kepala: menunduk', on(k, 'menunduk')); tag(g, 'hormat', 330, 150, on(k, 'hormat'), { size: 36 }); cross(g, 330, 150, 56, on(k, 'hormat', 0.6, -0.4)); tag(g, 'takut', 950, 150, on(k, 'takut'), { size: 46, fill: C.red, color: C.cream }); },
    s4: (g, k) => { dark(g, 5, 0.62); hall(g); throne(g, CX, FLOOR, 100); bows(g, 150, 470, FLOOR, 4, 58, 0.8, 2); bows(g, 810, 1130, FLOOR, 4, 58, 0.8, 3);
      [[300, 'bertanya'], [980, 'membantah']].forEach(([x, w]) => { bubble(g, x, 230, 170, 80, '...', on(k, w), { size: 36 }); cross(g, x, 225, 46, on(k, w, 0.6, -0.4)); }); big(g, 'sunyi', CX, 120, 70, on(k, 'sunyi'), C.cream, { style: 'italic' }); },
    s5: (g, k) => { dark(g, 6, 0.42, 0.12); hall(g); throne(g, CX, FLOOR, 115, { glow: on(k, 'Sukuna', 1.5) }); tag(g, 'Jujutsu Kaisen · fiksi', 330, 150, on(k, 'Jujutsu'), { size: 32 });
      tag(g, 'Ryomen Sukuna', 960, 150, on(k, 'Ryomen'), { size: 44, fill: C.red, color: C.cream }); portrait(g, 'face1', 1000, 370, 190, on(k, 'Sukuna', 0.6), { rot: 0.04 }); annot(g, 1000, 370, 210, 210, 'Raja Kutukan', on(k, 'Sukuna', 0.5, -0.4)); },
    s6: (g, k) => { dark(g, 7, 0.35); mirror(g, 860, 320, 300, 400, 0, () => { sky(g, 2); night(g, 0.4); throne(g, 860, 470, 62, { shadow: 0 }); }); stamp(g, 'FAN-MADE', 340, 160, on(k, 'komentar'), -0.15, 50);
      tag(g, 'cermin', 340, 320, on(k, 'cermin'), { size: 40, fill: C.teal, color: C.cream }); check(g, 460, 320, 26, on(k, 'cermin', 0.6, -0.3)); tag(g, 'idola', 340, 440, on(k, 'idola'), { size: 40 }); cross(g, 340, 440, 60, on(k, 'idola', 0.6, -0.4)); },
    // BAB 1 — KEKUASAAN MUTLAK [LORE]
    s7: (g, k) => { dark(g, 8, 0.3, 0.04); scroll(g, CX, 290, 620, 300, on(k, 'Menurut', 1.5), 0, 'ERA HEIAN'); tag(g, '± 1000 tahun lalu', CX, 330, on(k, 'seribu'), { size: 40, fill: C.ochre }); tag(g, 'penyihir', CX, 400, on(k, 'penyihir'), { size: 30 }); stamp(g, 'LORE', 1080, 120, on(k, 'Menurut'), -0.15, 46); },
    s8: (g, k) => { dark(g, 9, 0.45); hall(g, 0.7); fig(g, 'pose4', CX, FLOOR + 4, 360, { a: on(k, 'Ia', 0.8), t: k.t }); tag(g, 'Raja Kutukan', 1000, 120, on(k, 'Raja'), { size: 46, fill: C.navy, color: C.cream });
      [330, 430, 530, 750, 850, 950].forEach((x, i) => bower(g, x, FLOOR, 52, lerp(0.05, 1.6, on(k, 'mengalahkannya', 1.4, 0.1 - i * 0.12)), COLS[i], i < 3 ? -1 : 1)); tag(g, 'penyihir masa itu', 320, 120, on(k, 'penyihir'), { size: 30 }); stamp(g, 'LORE', 1130, 210, 1, -0.15, 34); },
    s9: (g, k) => { dark(g, 10, 0.4); seals(g, CX, 300, on(k, 'dua', 2.5), 62); tag(g, '20 benda terkutuk', CX, 90, on(k, 'jarinya'), { size: 36 }); stamp(g, 'TIDAK BISA DIHANCURKAN', CX, 500, on(k, 'dihancurkan'), -0.05, 36); stamp(g, 'LORE', 1080, 120, 1, -0.15, 40); },
    s10: (g, k) => { dark(g, 11, 0.32); hall(g, 0.7); seals(g, 330, 300, 1, 30); tag(g, 'masa kini', 330, 170, on(k, 'masa'), { size: 36 }); arrow(g, 440, 320, 690, 400, on(k, 'bangkit', 1), C.red);
      shadowMan(g, 780, FLOOR, 85, 1); annot(g, 780, FLOOR - 95, 120, 210, 'wadah: Yuji Itadori', on(k, 'Itadori')); tag(g, 'remaja', 780, 200, on(k, 'remaja'), { size: 30 }); },
    s11: (g, k) => { dark(g, 0, 0.35); portrait(g, 'face2', 880, 300, 280, on(k, 'menakutkan', 1), { rot: 0.03 }); annot(g, 880, 300, 300, 300, 'tatapan', on(k, 'cara')); tag(g, 'kekuatan', 340, 230, on(k, 'kekuatannya'), { size: 38 }); tag(g, 'cara memandang dunia', 340, 380, on(k, 'memandang'), { size: 38, fill: C.red, color: C.cream }); arrow(g, 340, 270, 340, 340, on(k, 'Tapi', 0.6), C.ink); },
    s12: (g, k) => { dark(g, 1, 0.3); compass(g, 560, 320, 170, lerp(2.3, 0, on(k, 'kehendak', 1.5)) + Math.sin(k.t * 3) * 0.03); tag(g, 'AKU', 560, 110, on(k, 'kehendak', 0.4, -0.6), { size: 36, fill: C.red, color: C.cream });
      tag(g, 'aturan', 330, 320, 0.6, { size: 26 }); tag(g, 'orang lain', 560, 525, 0.6, { size: 26 }); tag(g, 'kehendak sendiri', 1000, 230, on(k, 'kehendak'), { size: 36 }); tag(g, 'kesenangan', 1000, 360, on(k, 'kesenangannya'), { size: 36, fill: C.ochre }); },
    s13: (g, k) => { dark(g, 2, 0.35); scales(g, 560, FLOOR, 150, lerp(0, 0.7, on(k, 'kuat', 1)), 'kuat', 'lemah'); qmark(g, 1010, 250, 120, on(k, 'bertanya', 0.6)); cross(g, 1010, 250, 70, on(k, 'bertanya', 0.6, -0.4)); tag(g, 'berbuat sesukanya', 330, 130, on(k, 'sesukanya'), { size: 32 }); },
    s14: (g, k) => { dark(g, 3, 0.35); hall(g, 0.6); fig(g, 'pose1', 640, FLOOR + 4, 360, { t: k.t }); [[220, 'alat'], [420, 'hiburan'], [1060, 'penghalang']].forEach(([x, w], i) => { bower(g, x, FLOOR, 58, 0.4, COLS[i + 1]); annot(g, x, FLOOR - 75, 110, 150, 'orang lain', on(k, 'Orang')); tag(g, w, x, 330, on(k, w), { size: 38, fill: i === 2 ? C.red : C.cream, color: i === 2 ? C.cream : C.ink }); }); },
    s15: (g, k) => { dark(g, 4, 0.4); doc(g, 400, 310, 260, 300, 'ATURAN', on(k, 'aturan', 1), { rot: lerp(-0.05, -0.45, on(k, 'merasa', 1.2)), n: 5 }); tag(g, 'tidak tunduk', 400, 100, on(k, 'tunduk'), { size: 34 });
      arrow(g, 560, 360, 830, 450, on(k, 'lemah', 1), C.red); bows(g, 880, 1120, FLOOR, 3, 50, 0.7, 4, 0); tag(g, 'untuk yang lemah', 1000, 280, on(k, 'lemah'), { size: 34, fill: C.red, color: C.cream }); },
    s16: (g, k) => { dark(g, 5, 0.3, 0); stamp(g, 'LORE', 380, 330, on(k, 'lore'), -0.15, 80); arrow(g, 560, 330, 720, 330, on(k, 'Mulai', 1), C.ink, 6); stamp(g, 'TAFSIR', 900, 330, on(k, 'tafsir'), 0.12, 80); },
    // BAB 2 — LINGKARAN KEKUASAAN [TAFSIR]
    s17: (g, k) => { dark(g, 6, 0.35); tag(g, 'kutukan', 330, 230, on(k, 'kutukan'), { size: 40 }); cross(g, 330, 230, 64, on(k, 'kutukan', 0.6, -0.4)); tag(g, 'dunia manusia', 330, 380, on(k, 'manusia'), { size: 34 });
      chair(g, 880, FLOOR, 130, 'JABATAN'); crown(g, 880, FLOOR - 130 * 1.5 - 6, 40 * on(k, 'jabatan', 0.8) + 0.01, C.red); tag(g, 'jabatan', 880, 130, on(k, 'jabatan'), { size: 44, fill: C.red, color: C.cream }); stamp(g, 'TAFSIR', 1130, 80, 1, 0.12, 30); },
    s18: (g, k) => { dark(g, 7, 0.4); circleRoom(g, 560, 470); door(g, 1060, FLOOR, 110, 200, lerp(0.7, 0, on(k, 'tertutup', 1.2))); tag(g, 'segelintir', 560, 140, on(k, 'segelintir'), { size: 40 }); tag(g, 'pintu tertutup', 1060, 310, on(k, 'tertutup'), { size: 30 }); },
    s19: (g, k) => { dark(g, 8, 0.4); circleRoom(g, 820, 470); const m = on(k, 'berlomba', 2); for (let i = 0; i < 5; i++) bower(g, lerp(60 + i * 70, 330 + i * 60, m), FLOOR + 10, 48, 0.3, COLS[i], 1);
      tag(g, 'masukan', 300, 160, on(k, 'masukan'), { size: 38 }); cross(g, 300, 160, 60, on(k, 'masukan', 0.6, -0.4)); tag(g, 'tempat', 820, 160, on(k, 'tempat'), { size: 42, fill: C.red, color: C.cream }); check(g, 920, 160, 24, on(k, 'tempat', 0.6, -0.3)); },
    s20: (g, k) => { dark(g, 9, 0.35); ladder(g, 420, FLOOR, 380, 'memuji', C.red); ladder(g, 860, FLOOR, 380, 'bekerja', C.teal); const m = on(k, 'naik', 2.2);
      bower(g, 420, FLOOR - lerp(0, 320, m), 44, 0, C.ochre); bower(g, 860, FLOOR - lerp(0, 100, m), 44, 0, C.green); tag(g, 'budaya menjilat', CX, 70, on(k, 'menjilat'), { size: 38, fill: C.red, color: C.cream }); },
    s21: (g, k) => { dark(g, 10, 0.4); megaphone(g, 340, 330, 110); tag(g, 'kritik', 340, 180, on(k, 'Kritik'), { size: 40 }); stamp(g, 'ANCAMAN', 340, 480, on(k, 'serangan'), -0.15, 50);
      tag(g, 'musuh', 900, 250, on(k, 'musuh'), { size: 44, fill: C.red, color: C.cream }); tag(g, 'pengingat', 900, 400, on(k, 'pengingat'), { size: 44, fill: C.teal, color: C.cream }); cross(g, 900, 400, 80, on(k, 'pengingat', 0.6, -0.3)); },
    s22: (g, k) => { dark(g, 11, 0.4); chair(g, CX, FLOOR, 140, 'JABATAN'); lock(g, CX, FLOOR - 70, 60 * on(k, 'pengaruh', 0.6) + 0.01); tag(g, 'melayani', 300, 220, on(k, 'melayani'), { size: 40, fill: C.teal, color: C.cream }); cross(g, 300, 220, 70, on(k, 'melayani', 0.6, -0.4)); tag(g, 'menjaga pengaruh', 990, 220, on(k, 'pengaruh'), { size: 40, fill: C.red, color: C.cream }); },
    s23: (g, k) => { dark(g, 0, 0.4); door(g, 940, FLOOR, 140, 260, 0); bows(g, 130, 760, FLOOR, 7, 50, 0.15, 5, 2000); tag(g, 'di luar lingkaran', 420, 190, on(k, 'luar'), { size: 36 });
      for (let j = 0; j < 4; j++) tag(g, 'tok tok', 1110, 250 + j * 70, on(k, j < 2 ? 'mengetuk' : 'berkali-kali', 0.3, -(j % 2) * 0.6), { size: 28, rot: (j % 2 ? 0.08 : -0.08) }); },
    s24: (g, k) => { dark(g, 1, 0.45); box(g, 480, 500, 90, 0, 'PENGADUAN'); pile(g, 480, 420, 14, on(k, 'penuh', 2)); eye(g, 960, 300, 70, 1 - on(k, 'membacanya', 0.8)); tag(g, 'tidak dibaca', 960, 430, on(k, 'membacanya'), { size: 34, fill: C.red, color: C.cream }); },
    s25: (g, k) => { dark(g, 2, 0.3, 0); [[290, 150, 170, C.teal, 'KANTOR', 'kantor'], [640, 180, 210, C.ochre, 'ORGANISASI', 'lembaga'], [990, 200, 240, C.navy, 'NEGARA', 'negara']].forEach(([x, w, h, c, l, wd]) => { const q = on(k, wd, 0.6); if (q <= 0) return; g.save(); g.globalAlpha *= q; building(g, x, FLOOR, w, h, c, l); g.restore(); });
      stamp(g, 'POLA, BUKAN TUDUHAN', CX, 100, on(k, 'tuduhan'), -0.04, 40); },
    // BAB 3 — SAAT KEKUASAAN MENJADI HUKUM
    s26: (g, k) => { dark(g, 3, 0.5); hall(g, 0.6); portrait(g, 'face1', CX, 300, 330, on(k, 'Apa', 0.8), { red: 1 }); annot(g, CX, 300, 350, 350, 'salah: 0%', on(k, 'salah')); qmark(g, 980, 250, 150, on(k, 'salah', 0.6)); tag(g, 'tidak mungkin salah', 250, 150, on(k, 'mungkin'), { size: 32 }); },
    s27: (g, k) => { dark(g, 4, 0.4); doc(g, CX, 320, 420, 400, 'PERINTAH', on(k, 'Keputusannya', 1), { n: 4, size: 40 }); tag(g, 'alasan: —', CX, 430, on(k, 'alasan'), { size: 32 }); cross(g, CX, 430, 80, on(k, 'alasan', 0.6, -0.4)); stamp(g, 'CUKUP', 930, 470, on(k, 'Cukup'), -0.2, 50); },
    s28: (g, k) => { dark(g, 5, 0.45); hall(g, 0.6); for (let i = 0; i < 7; i++) { const x = 300 + i * 113; if (i === 3) { chair(g, x, 440, 66, '', C.red); crown(g, x, 440 - 66 * 1.5 - 4, 18, C.red); } else vanish(g, x, 440, 60, on(k, 'hilang', 0.7, -[0, 0.5, 1, 0, 1.5, 2, 2.5][i]), '', C.navy); }
      RS.rr(g, 260, 440, 760, 36, 6, '#6b4a2c'); tag(g, 'berbeda pendapat', CX, 130, on(k, 'berbeda'), { size: 36 }); tag(g, 'satu per satu', CX, 220, on(k, 'satu'), { size: 30, fill: C.red, color: C.cream }); },
    s29: (g, k) => { dark(g, 6, 0.3, 0); quote(g, CX, 300, 980, ['Setiap orang berhak atas kebebasan berserikat,', 'berkumpul, dan mengeluarkan pendapat.'], 'UUD 1945 · Pasal 28E ayat (3)', on(k, 'konstitusi', 1), { size: 36 }); tag(g, 'dijamin', 1060, 110, on(k, 'menjamin'), { size: 34, fill: C.teal, color: C.cream }); },
    s30: (g, k) => { dark(g, 7, 0.3, 0); quote(g, CX, 300, 980, ['Segala warga negara bersamaan kedudukannya', 'di dalam hukum dan pemerintahan ...'], 'UUD 1945 · Pasal 27 ayat (1)', on(k, 'setiap', 1), { size: 36 }); tag(g, 'setara', 1060, 110, on(k, 'bersamaan'), { size: 34, fill: C.teal, color: C.cream }); },
    s31: (g, k) => { dark(g, 8, 0.45); hall(g, 0.6); bows(g, 300, 500, FLOOR, 3, 46, 0.6, 6, 2000); arrow(g, 400, 170, 400, 420, on(k, 'tajam', 0.8), C.red, 9); tag(g, 'tajam ke bawah', 400, 110, on(k, 'tajam'), { size: 34, fill: C.red, color: C.cream });
      throne(g, 900, FLOOR, 70); g.save(); g.setLineDash([14, 10]); arrow(g, 900, 170, 900, 320, on(k, 'tumpul', 0.8), '#8c8a90', 9); g.restore(); tag(g, 'tumpul ke atas', 900, 110, on(k, 'tumpul'), { size: 34 }); },
    s32: (g, k) => { dark(g, 9, 0.35); scales(g, CX, FLOOR, 160, lerp(0, 0.6, on(k, 'Loyalitas', 1.2)), 'loyalitas', 'kemampuan'); tag(g, 'lebih dihargai', CX, 110, on(k, 'dihargai'), { size: 36 }); },
    s33: (g, k) => { dark(g, 10, 0.5); hall(g); throne(g, CX, FLOOR, 100); bows(g, 170, 450, FLOOR, 3, 56, 0.55, 2); bows(g, 830, 1110, FLOOR, 3, 56, 0.55, 3);
      [[300, 300], [980, 300], [420, 180]].forEach(([x, y], i) => bubble(g, x, y, 210, 76, 'ya, Paduka', on(k, 'mengatakan', 0.5, -i * 0.5), { size: 28 })); tag(g, 'yang ingin ia dengar', CX, 80, on(k, 'dengar'), { size: 32, fill: C.red, color: C.cream }); },
    s34: (g, k) => { dark(g, 11, 0.55, 0.12); const m = on(k, 'hukumnya', 1.2); g.save(); g.globalAlpha *= 1 - m; doc(g, CX, 320, 300, 340, 'HUKUM', 1, { n: 5, size: 40 }); g.restore(); if (m > 0) { g.save(); g.globalAlpha *= m; crown(g, CX, 430, 140, C.red); g.restore(); }
      tag(g, 'tunduk pada hukum', 280, 140, on(k, 'tunduk'), { size: 32 }); cross(g, 280, 140, 70, on(k, 'tunduk', 0.6, -0.3)); tag(g, 'hukumnya sendiri', CX, 520, on(k, 'sendiri'), { size: 40, fill: C.red, color: C.cream }); },
    // BAB 4 — HARGA DARI RASA TAKUT
    s35: (g, k) => { dark(g, 0, 0.45); hall(g, 0.6); fig(g, 'pose3', 960, FLOOR + 4, 420, { t: k.t }); bows(g, 740, 790, FLOOR, 2, 38, 0.85, 4, 960); bows(g, 1150, 1210, FLOOR, 2, 38, 0.85, 5, 960); stopwatch(g, 400, 330, 110, k.t * 0.8); tag(g, 'takut: bekerja', 400, 150, on(k, 'bekerja'), { size: 34 }); tag(g, 'sementara', 400, 490, on(k, 'sementara'), { size: 38, fill: C.red, color: C.cream }); },
    s36: (g, k) => { dark(g, 1, 0.45); hall(g, 0.6); for (let i = 0; i < 5; i++) { const x = 300 + i * 170; bower(g, x, FLOOR, 58, 0.35, COLS[i]); const [hx, hy] = headOf(x, FLOOR, 58, 0.35); lock(g, hx, hy + 10, 30 * on(k, 'berhenti', 0.5, -i * 0.25) + 0.01); }
      tag(g, 'masalah selesai', 330, 140, on(k, 'selesai'), { size: 32 }); cross(g, 330, 140, 64, on(k, 'selesai', 0.6, -0.4)); tag(g, 'bicara: terlalu mahal', 920, 140, on(k, 'mahal'), { size: 36, fill: C.ochre }); },
    s37: (g, k) => { dark(g, 2, 0.4); crowd(g, 180, 1100, FLOOR, 9, 46, 7); const f = on(k, 'Kebijakan', 1.8); if (f > 0) doc(g, CX, lerp(-160, 300, RS.E.out3(f)), 380, 220, 'KEBIJAKAN', 1, { rot: 0.05, n: 3, size: 36 }); tag(g, 'tanpa bertanya', 1050, 110, on(k, 'bertanya'), { size: 34, fill: C.red, color: C.cream }); },
    s38: (g, k) => { dark(g, 3, 0.4, 0); const q = on(k, 'laporan', 1); doc(g, 400, 310, 380, 420, 'LAPORAN', q, { n: 0, size: 34 }); if (q > 0.5) ['12.450', '3.870', '980', '…'].forEach((s, i) => big(g, s, 400, 230 + i * 70, 44, seg(q, 0.5 + i * 0.1, 0.8 + i * 0.1), C.ink, { ls: 2 }));
      [840, 960, 1080].forEach((x, i) => { person(g, x, FLOOR, 48, { col: COLS[i], face: false }); tag(g, '#' + (1023 + i), x, FLOOR - 130, on(k, 'angka'), { size: 24 }); }); tag(g, 'angka tidak bisa menangis', 960, 150, on(k, 'menangis'), { size: 32, fill: C.red, color: C.cream }); },
    s39: (g, k) => { dark(g, 4, 0.4, 0); wall(g, CX, FLOOR, 640, 360, on(k, 'retak', 2), 'KEPERCAYAAN PUBLIK'); tag(g, 'pelan-pelan', 220, 140, on(k, 'pelan-pelan'), { size: 32 }); tag(g, 'dari dalam', 1060, 140, on(k, 'dalam'), { size: 34, fill: C.red, color: C.cream }); },
    s40: (g, k) => { dark(g, 5, 0.5); hall(g); throne(g, CX, FLOOR, 90); bows(g, 150, 470, FLOOR, 4, 54, 0.75, 2); bows(g, 810, 960, FLOOR, 2, 54, 0.75, 3); meter(g, 1130, 460, 220, lerp(0.85, 0.04, on(k, 'kejujuran', 1.2)), 'kejujuran');
      tag(g, 'kepatuhan: penuh', 330, 140, on(k, 'kepatuhan'), { size: 34, fill: C.navy, color: C.cream }); },
    s41: (g, k) => { dark(g, 6, 0.45, 0); court(g, CX, FLOOR, 150, 'RUANG SIDANG'); tag(g, 'kejujuran', 250, 150, on(k, 'kejujuran'), { size: 34 }); cross(g, 250, 150, 64, on(k, 'kejujuran', 0.6, -0.4)); tag(g, 'koreksi: macet', 1030, 150, on(k, 'memperbaiki'), { size: 34, fill: C.red, color: C.cream }); },
    s42: (g, k) => { dark(g, 7, 0.35, 0); tag(g, 'takut', 220, 320, on(k, 'takut'), { size: 46, fill: C.navy, color: C.cream }); arrow(g, 310, 320, 430, 320, on(k, 'menghasilkan', 0.7), C.ink); tag(g, 'patuh', 540, 320, on(k, 'kepatuhan'), { size: 46 }); check(g, 540, 410, 26, on(k, 'kepatuhan', 0.6, -0.3));
      big(g, '≠', 720, 345, 80, on(k, 'bukan'), C.red); tag(g, 'percaya', 900, 320, on(k, 'kepercayaan'), { size: 46, fill: C.teal, color: C.cream }); cross(g, 900, 320, 80, on(k, 'kepercayaan', 0.6, -0.4)); },
    s43: (g, k) => { dark(g, 8, 0.45); const sk = on(k, 'pasir', 2.2, 0.6); throne(g, CX, FLOOR + 170 * sk, 100, { shadow: 0 }); sand(g, FLOOR - 10, k.t * 0.5); tag(g, 'tanpa kepercayaan', 300, 150, on(k, 'kepercayaan'), { size: 34 }); big(g, 'pasir', 990, 160, 64, on(k, 'pasir'), C.cream, { style: 'italic' }); },
    // BAB 5 — RAJA YANG TAK TERSENTUH
    s44: (g, k) => { dark(g, 9, 0.4); hall(g, 0.6); fig(g, 'pose2', 980, FLOOR + 4, 400, { t: k.t }); crown(g, 450, 440, 140, C.red); crackAt(g, 450, 340, 160, on(k, 'ironi', 1.2), 9, C.ink, 3); big(g, 'ironi', 450, 150, 80, on(k, 'ironi'), C.cream, { style: 'italic' }); tag(g, 'tanpa batas', 450, 520, on(k, 'batas'), { size: 34 }); },
    s45: (g, k) => { dark(g, 10, 0.5); hall(g, 0.6); portrait(g, 'face2', CX, 300, 300, 1, { red: 0.5 }); annot(g, CX, 300, 320, 320, 'kritik: 0', on(k, 'dikritik')); eye(g, 250, 230, 60, 1 - on(k, 'sadar', 1)); tag(g, 'salah? tidak terlihat', 980, 200, on(k, 'salah'), { size: 32 }); },
    s46: (g, k) => { dark(g, 11, 0.5); hall(g, 0.7); throne(g, CX, FLOOR, 100); const r = rng(11); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.28, x = CX + Math.cos(a) * (330 + r() * 120), y = 300 + Math.sin(a) * 200; tag(g, 'setuju', x, y, on(k, 'setuju', 0.5, -i * 0.25), { size: 22 + r() * 10, rot: (r() - 0.5) * 0.3 }); }
      const fade = on(k, 'kenyataan', 1.5); g.save(); g.globalAlpha *= 1 - 0.85 * fade; tag(g, 'kenyataan', CX, 80, on(k, 'kemampuan'), { size: 40, fill: C.teal, color: C.cream }); g.restore(); },
    s47: (g, k) => emperor(g, k, false),
    s48: (g, k) => emperor(g, k, true),
    s49: (g, k) => { dark(g, 0, 0.45); hall(g, 0.6); g.save(); g.strokeStyle = C.red; g.lineWidth = 5; g.setLineDash([18, 12]); g.beginPath(); g.moveTo(80, 430); g.lineTo(1200, 430); g.stroke(); g.restore(); tag(g, 'ATURAN', 190, 470, 1, { size: 30, fill: C.red, color: C.cream });
      throne(g, CX, lerp(FLOOR, 400, on(k, 'atas', 1.5)), 75); tag(g, 'tanggung jawab', 1010, 150, on(k, 'bertanggung'), { size: 34 }); cross(g, 1010, 150, 80, on(k, 'bertanggung', 0.6, -0.4)); },
    s50: (g, k) => { dark(g, 1, 0.3, 0); quote(g, CX, 300, 1000, ['Kekuasaan cenderung korup,', 'dan kekuasaan mutlak korup secara mutlak.'], 'Lord Acton · surat kepada Mandell Creighton, 1887 · terjemahan bebas', on(k, 'menulis', 1), { size: 40 }); },
    s51: (g, k) => { dark(g, 2, 0.45); crown(g, CX, 450, 150, C.red); crackAt(g, CX, 340, 220, on(k, 'rapuh', 1.5), 13, C.ink, 4); tag(g, 'kekuatan?', 280, 220, on(k, 'kekuatan'), { size: 42, fill: C.teal, color: C.cream }); tag(g, 'rapuh?', 1000, 220, on(k, 'rapuh'), { size: 42, fill: C.red, color: C.cream }); },
    // PENUTUP — SIAPA YANG MENGENDALIKAN SANG RAJA?
    s52: (g, k) => { dark(g, 3, 0.55, 0.1); hall(g); throne(g, CX, FLOOR, 105, { glow: 0.45 }); tag(g, 'memerintah dengan takut', CX, 80, on(k, 'takut'), { size: 34 }); },
    s53: (g, k) => { dark(g, 4, 0.55); hall(g); throne(g, CX, FLOOR, 100); const b = 0.2 + 0.7 * on(k, 'menundukkan', 1.2); bows(g, 150, 470, FLOOR, 4, 58, b, 2); bows(g, 810, 1130, FLOOR, 4, 58, b, 3); },
    s54: (g, k) => { dark(g, 5, 0.5); hall(g); throne(g, CX, FLOOR, 100); const up = on(k, 'berani', 1.2); bows(g, 150, 470, FLOOR, 4, 58, (i) => (i === 2 ? lerp(0.85, 0, up) : 0.85), 2); bows(g, 810, 1130, FLOOR, 4, 58, 0.85, 3);
      tag(g, '"Anda salah."', 363, 300, on(k, 'salah'), { size: 30, fill: C.teal, color: C.cream }); qmark(g, 980, 230, 120, on(k, 'siapa', 0.6)); tag(g, 'siapa yang menghentikannya?', CX, 80, on(k, 'menghentikannya'), { size: 32, fill: C.red, color: C.cream }); },
    s55: (g, k) => { dark(g, 6, 0.35, 0); RS.rr(g, CX - 170, 440, 340, 60, 26, '#7a2a2a'); crown(g, CX, 450, 110, C.red); tag(g, 'memiliki kekuasaan', CX, 140, on(k, 'memiliki'), { size: 40 }); tag(g, 'bukan masalah terbesar', CX, 560, on(k, 'kekuasaan', 0.4, -0.3), { size: 32, fill: C.teal, color: C.cream }); },
    s56: (g, k) => { dark(g, 7, 0.5, 0.1); crown(g, 400, 430, 110, C.red); arrow(g, 530, 340, 720, 340, on(k, 'kekuasaan', 0.8), C.red); doc(g, 900, 330, 320, 300, 'TANGGUNG JAWAB', on(k, 'percaya', 1), { n: 4, size: 28 }); cross(g, 900, 330, 130, on(k, 'tidak', 0.7)); },
    s57: (g, k) => { dark(g, 8, 0.35, 0); dawn(g, 0.2); hall(g, 0.5); portrait(g, 'face2', 1040, 320, 300, on(k, 'pemimpin', 1), { rot: 0.02 }); bows(g, 120, 720, FLOOR, 6, 55, (i) => lerp(0.75, 0, clamp(on(k, 'Menurutmu', 2) * 1.4 - i * 0.08)), 9, 2000);
      bubble(g, 450, 250, 360, 90, 'siapa yang mengingatkan?', on(k, 'mengingatkan'), { size: 26 }); tag(g, 'tulis di komentar', CX, 90, on(k, 'komentar'), { size: 44, fill: C.ochre }); },
  };
  for (let i = 1; i <= 6; i++) SC['bab' + i] = chapterCard;
  const wL = (i, w, n = 0) => wAbs(STORY.beats.findIndex((b) => b.id === 's' + i), w, n);

  // BGM: orkestra gelap (epic, nada rendah) dan ambient (lofi pelan), dengan jeda hening dramatis (dipasang saat mixing). SFX hanya aksen.
  RS.define({
    open: 0.25, creep: 0.03,
    scenes: STORY.beats.map((b) => SC[b.id]),
    transition: 'fade', transDur: 0.3,   // fade pendek tanpa bunyi
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 64, ui: 'snap', cut: 'swish', bed: 0.2,   // snap dan swish dibuang saat mixing; yang dipakai hanya extra
      extra: [
        { t: wL(0, 'Bayangkan') - 0.3, k: 'rumble', dur: 2.5, vol: 0.25 }, { t: wL(3, 'takut'), k: 'thud', vol: 0.35 }, { t: wL(5, 'Ryomen') - 0.4, k: 'rumble', dur: 1.8, vol: 0.3 }, { t: wL(5, 'Sukuna'), k: 'stinger', vol: 0.25 },
        { t: wL(6, 'komentar'), k: 'thud', vol: 0.3 }, { t: wL(7, 'Menurut'), k: 'thud', vol: 0.3 }, { t: wL(9, 'dua'), k: 'tick', vol: 0.25 }, { t: wL(16, 'tafsir'), k: 'thud', vol: 0.4 },
        { t: wL(18, 'tertutup'), k: 'thud', vol: 0.4 }, { t: wL(21, 'serangan'), k: 'thud', vol: 0.35 }, { t: wL(31, 'tajam'), k: 'thud', vol: 0.4 }, { t: wL(34, 'sendiri'), k: 'boom', size: 0.7, vol: 0.35 },
        { t: wL(36, 'berhenti'), k: 'tick', vol: 0.3 }, { t: wL(39, 'retak'), k: 'rumble', dur: 1.6, vol: 0.3 }, { t: wL(43, 'pasir'), k: 'rumble', dur: 2.2, vol: 0.3 }, { t: wL(48, 'jujur'), k: 'chime', notes: [67, 72, 76], vol: 0.25 },
        { t: wL(50, 'menulis'), k: 'thud', vol: 0.25 }, { t: wL(51, 'rapuh'), k: 'thud', vol: 0.3 }, { t: wL(54, 'menghentikannya'), k: 'stinger', vol: 0.22 }, { t: wL(56, 'jawab'), k: 'boom', size: 0.6, vol: 0.3 },
        { t: wL(57, 'komentar'), k: 'pop', vol: 0.3 }] },
  });
})();
