// Doflamingo: Benang di Balik Uang Rakyat. Satire politik + dokumenter investigasi, gaya kolase beranotasi, 16:9 (1280 x 720).
// Doflamingo memakai GAMBAR KIRIMAN PENGGUNA (assets/pose1..5), ditempel apa adanya, sebagai tokoh fiksi/metafora. Terdakwa tidak dinamai dan tidak digambar. Tanpa kotak deteksi atau label gaya kode.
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
  const chapterCard = (g, k) => { const c = k.beat.card, n = STORY.chapters.indexOf(STORY.chapters.find((x) => x[1] === c[1])), q = seg(k.u, 0.1, 0.7, 'out3'); sky(g, n + 3); night(g, 0.42); redworld(g, 0.07);
    card(g, 640, 360, 1120 * q + 1, 300, C.cream, -0.015); if (q < 0.6) return; tag(g, c[1] === 'PENUTUP' ? 'AKHIR' : 'BAB ' + n, 640, 270, seg(k.u, 0.5, 0.9), { size: 34, fill: C.red, color: C.cream });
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

  // ===== helper gambar pengguna =====
  // Pose dan close-up Argus = gambar kiriman pengguna (assets/argus-sheet-user.webp), dipotong per pose dan ditempel apa adanya.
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

  // ===== helper khusus video Ueki x sawit (semua orisinal) ========================================================================
  // Ueki = gambar kiriman pengguna. Robert hanya siluet gelap tanpa wajah. Pemilik konsesi dan warga figur kertas tanpa wajah.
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
  // ===== helper khusus video Akira (semua orisinal; Akira = gambar kiriman pengguna) =================================================
  // Pose Akira (pose1..5) dipotong dari gambar kiriman pengguna, ditempel apa adanya. Atasan, pekerja, zombie, teman-teman Akira: figur kertas
  // orisinal tanpa wajah (desain tokoh resmi tidak digambar). Pejabat nyata tidak digambar: diwakili jam, ruang rapat, telepon dan dokumen.
  const aki = (g, n, x, y, h, o = {}) => fig(g, 'pose' + n, x, y, h, o);
  const LORE2 = (g, x, y, q, src = 'Zom 100 · manga & anime') => { fstamp(g, 'LORE', x, y, q, PURPLE, -0.12, 32); if (src) text(g, src, x, y + 42, { font: M, size: 15, align: 'center', color: PURPLE, alpha: clamp(q * 2) }); };
  const PERNYATAAN = (g, x, y, q, src = '') => { fstamp(g, 'PERNYATAAN', x, y, q, C.navy, -0.08, 26); if (src) text(g, src, x, y + 40, { font: M, size: 15, align: 'center', color: C.navy, alpha: clamp(q * 2) }); };
  const TAFSIR = (g, x, y, q) => fstamp(g, 'TAFSIR', x, y, q, C.ochre, -0.1, 30);
  const SATIRE = (g, x, y, q) => fstamp(g, 'SATIRE', x, y, q, C.red, -0.1, 30);
  const ILUS = (g, x, y, q) => fstamp(g, 'ILUSTRASI', x, y, q, '#7f8790', -0.08, 22);
  /** kantor: dinding abu-biru, jendela kota, lantai berperspektif. dark 0..1 = malam */
  const office = (g, seed, dark = 0, { win = 1 } = {}) => { grey(g, seed, 0.42);
    if (win) { const x0 = 840, y0 = 60, w = 360, h = 290, nt = dark > 0.5; g.fillStyle = nt ? '#1f2638' : '#cbd7de'; g.fillRect(x0, y0, w, h); const r = rng(seed + 3);
      for (let i = 0; i < 9; i++) { const bw = 28 + r() * 26, bh = 70 + r() * 170, bx = x0 + i * 42; g.fillStyle = nt ? '#2d3550' : '#97a7b1'; g.fillRect(bx, y0 + h - bh, bw, bh); if (nt) for (let j = 0; j < bh / 24 - 1; j++) if (r() > 0.55) { g.fillStyle = '#f3d27a'; g.fillRect(bx + 6, y0 + h - bh + 8 + j * 24, 8, 10); } }
      g.strokeStyle = '#59636e'; g.lineWidth = 12; g.strokeRect(x0, y0, w, h); g.lineWidth = 5; g.beginPath(); g.moveTo(x0 + w / 2, y0); g.lineTo(x0 + w / 2, y0 + h); g.moveTo(x0, y0 + h / 2); g.lineTo(x0 + w, y0 + h / 2); g.stroke(); }
    g.fillStyle = '#7d8790'; g.fillRect(0, 560, W, H - 560); g.strokeStyle = 'rgba(40,50,60,.35)'; g.lineWidth = 2; for (let x = -500; x < W + 500; x += 120) { g.beginPath(); g.moveTo(CX + (x - CX) * 0.45, 560); g.lineTo(x, H); g.stroke(); }
    g.fillStyle = '#5f6973'; g.fillRect(0, 556, W, 8); if (dark > 0) night(g, dark * 0.55); };
  /** tumpukan kertas, n lembar */
  const papers = (g, x, y, s, n) => { for (let i = 0; i < Math.round(n); i++) { const yy = y - (i + 1) * s * 0.08, dx = Math.sin(i * 3.3) * 5; const p = RS.poly([[x - s * 0.45 + dx, yy], [x + s * 0.45 + dx, yy], [x + s * 0.45 + dx, yy + s * 0.075], [x - s * 0.45 + dx, yy + s * 0.075]]); g.fillStyle = i % 2 ? C.cream : '#e4d6b6'; g.fill(p); g.strokeStyle = 'rgba(51,38,28,.6)'; g.lineWidth = 1; g.stroke(p); } };
  /** meja kerja dengan monitor; y = permukaan meja */
  const desk = (g, x, y, s, { pile = 0, glow = 1, t = 0 } = {}) => { const top = RS.poly([[x - 1.3 * s, y], [x + 1.3 * s, y], [x + 1.3 * s, y + 0.12 * s], [x - 1.3 * s, y + 0.12 * s]]); cut(g, top, '#8a6a4a', [x - 1.3 * s, x + 1.3 * s, y, y + 0.12 * s], 7);
    g.fillStyle = '#5a4532'; g.fillRect(x - 1.2 * s, y + 0.12 * s, 0.1 * s, 0.7 * s); g.fillRect(x + 1.1 * s, y + 0.12 * s, 0.1 * s, 0.7 * s);
    RS.rr(g, x - 0.55 * s, y - 0.78 * s, 1.1 * s, 0.66 * s, 6, '#2b3346'); g.fillStyle = glow ? '#bcdbe8' : '#1c2230'; g.fillRect(x - 0.5 * s, y - 0.73 * s, s, 0.56 * s);
    if (glow) { g.fillStyle = 'rgba(40,60,80,.45)'; for (let i = 0; i < 4; i++) g.fillRect(x - 0.44 * s, y - 0.65 * s + i * 0.12 * s, (0.4 + ((i * 37 + Math.floor(t * 2)) % 5) / 10) * s * 0.85, 0.05 * s); }
    g.fillStyle = '#2b3346'; g.fillRect(x - 0.05 * s, y - 0.12 * s, 0.1 * s, 0.12 * s); if (pile > 0) papers(g, x - 0.95 * s, y, s * 0.55, pile); };
  /** jam digital LED */
  const dclock = (g, x, y, s, str, { q = 1, rot = -0.02 } = {}) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); g.translate(x, y); g.rotate(rot); const z = lerp(0.6, 1, RS.E.back(clamp(q))); g.scale(z, z); const w = Math.max(2.8, str.length * 0.62) * s;
    const p = new Path2D(); p.roundRect(-w / 2, -0.6 * s, w, 1.2 * s, 0.18 * s); cut(g, p, '#22262c', [-w / 2, w / 2, -0.6 * s, 0.6 * s], 8); glowAt(g, 0, 0, s * 1.3, 0.3, '255,90,60'); text(g, str, 0, 0.27 * s, { font: M, weight: 700, size: 0.78 * s, align: 'center', color: '#ff6a46', ls: 3 }); g.restore(); };
  /** jam dinding; hours = jam (desimal) */
  const wclock = (g, x, y, r, hours) => { const f = new Path2D(); f.arc(x, y, r, 0, 7); cut(g, f, C.cream, [x - r, x + r, y - r, y + r], 8); g.strokeStyle = C.ink; for (let i = 0; i < 12; i++) { const a = (i / 12) * RS.TAU; g.lineWidth = i % 3 ? 2 : 4; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); g.lineTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9); g.stroke(); }
    const hand = (a, l, w) => { g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l); g.stroke(); }; hand((hours / 12) * RS.TAU, r * 0.5, 7); hand(hours * RS.TAU, r * 0.76, 3.5); disc(g, x, y, 6, C.red); };
  /** zombie kertas orisinal (tanpa wajah, mata kosong), tangan ke depan */
  const zombie = (g, x, y, s, { t = 0, col = '#5d6a5a', skin = '#a8b596', a = 1, dir = 1 } = {}) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.scale(dir, 1); g.rotate(Math.sin(t * 1.6 + x * 0.01) * 0.04 + 0.05);
    const st = Math.sin(t * 2.2 + x * 0.02) * 0.14 * s; g.strokeStyle = '#2b2f36'; g.lineWidth = s * 0.17; g.lineCap = 'round'; g.beginPath(); g.moveTo(-0.15 * s, -0.95 * s); g.lineTo(-0.2 * s + st, 0); g.moveTo(0.15 * s, -0.95 * s); g.lineTo(0.2 * s - st, 0); g.stroke();
    g.strokeStyle = col; g.lineWidth = s * 0.16; const ar = Math.sin(t * 2 + x) * 0.05 * s; g.beginPath(); g.moveTo(0.2 * s, -1.65 * s); g.lineTo(0.95 * s, -1.6 * s + ar); g.moveTo(-0.05 * s, -1.6 * s); g.lineTo(0.8 * s, -1.45 * s - ar); g.stroke(); disc(g, 0.98 * s, -1.6 * s + ar, 0.09 * s, skin); disc(g, 0.84 * s, -1.45 * s - ar, 0.09 * s, skin);
    const torso = RS.poly([[-0.4 * s, -0.9 * s], [0.4 * s, -0.9 * s], [0.34 * s, -1.85 * s], [-0.34 * s, -1.85 * s]]); cut(g, torso, col, [0, 0.4 * s, -1.85 * s, -0.9 * s], s * 0.12);
    g.fillStyle = '#d9d3c2'; g.beginPath(); g.moveTo(-0.12 * s, -1.85 * s); g.lineTo(0.12 * s, -1.85 * s); g.lineTo(0, -1.55 * s); g.fill(); g.fillStyle = '#6b2a24'; g.fillRect(-0.035 * s, -1.82 * s, 0.07 * s, 0.32 * s);
    const hy = -2.2 * s, head = new Path2D(); head.ellipse(0.05 * s, hy, 0.3 * s, 0.34 * s, 0.25, 0, 7); cut(g, head, skin, [0, 0.35 * s, hy - 0.34 * s, hy + 0.34 * s], s * 0.1);
    g.fillStyle = '#2a2a24'; g.beginPath(); g.ellipse(0.05 * s, hy - 0.2 * s, 0.31 * s, 0.17 * s, 0.25, Math.PI, 0); g.fill(); disc(g, 0.0, hy, 0.05 * s, '#1e1e1a'); disc(g, 0.2 * s, hy + 0.04 * s, 0.05 * s, '#1e1e1a');
    g.strokeStyle = '#3a2a24'; g.lineWidth = Math.max(1.5, s * 0.04); g.beginPath(); g.moveTo(0.02 * s, hy + 0.17 * s); g.lineTo(0.2 * s, hy + 0.2 * s); g.stroke(); g.restore(); };
  /** telepon genggam; ring 0..1 bergetar */
  const phone = (g, x, y, s, ring = 0, t = 0, label = '') => { g.save(); g.translate(x + (ring ? Math.sin(t * 50) * 3 * ring : 0), y); const p = new Path2D(); p.roundRect(-0.5 * s, -0.95 * s, s, 1.9 * s, 0.15 * s); cut(g, p, '#2b3346', [-0.5 * s, 0.5 * s, -0.95 * s, 0.95 * s], 7);
    g.fillStyle = ring ? '#cfe7f1' : '#1c2230'; g.fillRect(-0.42 * s, -0.8 * s, 0.84 * s, 1.55 * s); if (ring) { text(g, label || 'MEMANGGIL…', 0, -0.25 * s, { font: M, weight: 700, size: 0.15 * s, align: 'center', color: C.ink }); disc(g, -0.2 * s, 0.5 * s, 0.12 * s, '#5fbf4a'); disc(g, 0.2 * s, 0.5 * s, 0.12 * s, C.red);
      g.strokeStyle = `rgba(51,38,28,${0.5 + 0.5 * Math.sin(t * 8)})`; g.lineWidth = 3; for (const d of [-1, 1]) for (let i = 1; i <= 2; i++) { g.beginPath(); g.arc(0, 0, 0.6 * s + i * 0.18 * s, d > 0 ? -0.5 : Math.PI - 0.5, d > 0 ? 0.5 : Math.PI + 0.5); g.stroke(); } } g.restore(); };
  /** cangkir kopi */
  const mug = (g, x, y, s, t = 0) => { const b = RS.poly([[x - 0.5 * s, y - 0.9 * s], [x + 0.5 * s, y - 0.9 * s], [x + 0.42 * s, y], [x - 0.42 * s, y]]); cut(g, b, C.cream, [x - 0.5 * s, x + 0.5 * s, y - 0.9 * s, y], 7); g.strokeStyle = C.ink; g.lineWidth = 0.1 * s; g.beginPath(); g.arc(x + 0.55 * s, y - 0.5 * s, 0.22 * s, -1.4, 1.4); g.stroke();
    g.fillStyle = '#4a2e1c'; g.beginPath(); g.ellipse(x, y - 0.9 * s, 0.48 * s, 0.1 * s, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,110,100,.6)'; g.lineWidth = 3; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x + i * 0.2 * s, y - s); g.bezierCurveTo(x + i * 0.2 * s + 12 * Math.sin(t * 2 + i), y - 1.3 * s, x + i * 0.2 * s - 12 * Math.sin(t * 2 + i), y - 1.5 * s, x + i * 0.2 * s, y - 1.8 * s); g.stroke(); } };
  /** gerbong kereta penuh sesak (kepala-kepala tanpa wajah) */
  const trainBox = (g, x, y, w, h, t = 0) => { RS.rr(g, x - w / 2, y - h / 2, w, h, 14, '#5e7f8f'); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.strokeRect(x - w / 2, y - h / 2, w, h); const n = 3, ww = (w - 40) / n;
    for (let i = 0; i < n; i++) { const wx = x - w / 2 + 20 + i * ww; g.fillStyle = '#d9e6ea'; g.fillRect(wx + 6, y - h / 2 + 16, ww - 12, h * 0.5); g.save(); g.beginPath(); g.rect(wx + 6, y - h / 2 + 16, ww - 12, h * 0.5); g.clip(); for (let j = 0; j < 5; j++) { const hx = wx + 14 + j * (ww - 20) / 4, hy = y - h / 2 + 16 + h * 0.32 + Math.sin(t * 3 + i + j) * 2; disc(g, hx, hy + h * 0.12, h * 0.12, COLS[(i + j) % 8]); disc(g, hx, hy, h * 0.08, '#e8d6b6'); g.fillStyle = '#2a211a'; g.beginPath(); g.arc(hx, hy - h * 0.02, h * 0.08, Math.PI, 0); g.fill(); } g.restore(); }
    g.fillStyle = '#c9a36a'; g.fillRect(x - w / 2, y + h * 0.2, w, 8); disc(g, x - w * 0.3, y + h / 2, h * 0.1, '#2a2f36'); disc(g, x + w * 0.3, y + h / 2, h * 0.1, '#2a2f36'); };
  /** kasur; y = permukaan kasur. kid = anak tidur */
  const bed = (g, x, y, s, { kid = 1, t = 0, adult = 0 } = {}) => { RS.rr(g, x - 1.12 * s, y - 0.55 * s, 0.16 * s, 0.95 * s, 4, '#7a5434'); RS.rr(g, x - 1.0 * s, y, 2.0 * s, 0.3 * s, 6, '#8a6a4a'); RS.rr(g, x - 0.95 * s, y - 0.2 * s, 0.45 * s, 0.22 * s, 10, C.cream);
    if (kid || adult) { const hx = x - 0.72 * s, hy = y - 0.24 * s, hr = (adult ? 0.2 : 0.16) * s; disc(g, hx, hy, hr, '#ecd0ad'); g.fillStyle = '#2a211a'; g.beginPath(); g.arc(hx, hy - 0.02 * s, hr * 1.02, Math.PI * 1.05, Math.PI * 1.95); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(hx + hr * 0.3, hy + hr * 0.1, hr * 0.25, 0.2, Math.PI - 0.2); g.stroke(); }
    const bl = new Path2D(); bl.moveTo(x - 0.55 * s, y + 0.02 * s); bl.quadraticCurveTo(x - 0.45 * s, y - 0.32 * s, x, y - 0.22 * s); bl.quadraticCurveTo(x + 0.6 * s, y - 0.2 * s, x + 0.98 * s, y - 0.05 * s); bl.lineTo(x + 0.98 * s, y + 0.1 * s); bl.lineTo(x - 0.55 * s, y + 0.1 * s); bl.closePath(); cut(g, bl, kid ? '#c98f35' : '#6f8fa0', [x - 0.55 * s, x + s, y - 0.32 * s, y + 0.1 * s], 8);
    if (kid || adult) for (let i = 0; i < 3; i++) { const f = (t * 0.6 + i / 3) % 1; text(g, 'z', x - 0.6 * s + f * 0.4 * s, y - 0.5 * s - f * 0.6 * s, { font: S, weight: 700, size: 18 + f * 16, color: C.cream, alpha: 1 - f }); } };
  /** gedung kantor hitam dengan beberapa jendela yang masih menyala */
  const blackCo = (g, x, y, w, h, t = 0) => { const p = RS.poly([[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]]); cut(g, p, '#26282e', [x, x + w / 2, y - h, y], 12);
    for (let j = 0; j < Math.floor(h / 40) - 1; j++) for (let i = 0; i < Math.floor(w / 36); i++) { const lit = ((i * 7 + j * 5 + Math.floor(t * 0.7)) % 4) > 0; g.fillStyle = lit ? '#f3d27a' : '#3a3d45'; g.fillRect(x - w / 2 + 14 + i * 36, y - h + 18 + j * 40, 18, 22); } };
  /** daftar keinginan di kertas; items muncul berdasarkan q; checks[i] 0..1 */
  const blist = (g, x, y, w, h, items, q, { checks = [], title = 'DAFTAR 100 HAL', rot = -0.015, size = 24 } = {}) => { if (q <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); card(g, 0, 0, w, h, '#fbf3df'); text(g, title, 0, -h / 2 + 46, { font: S, weight: 700, size: 30, align: 'center', color: C.red, ls: 2 });
    g.strokeStyle = 'rgba(184,67,44,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 48, -h / 2 + 64); g.lineTo(-w / 2 + 48, h / 2 - 10); g.stroke(); const lh = (h - 90) / Math.max(items.length, 1);
    items.forEach((s, i) => { const f = clamp(q * items.length - i); if (f <= 0) return; const yy = -h / 2 + 82 + i * lh + lh * 0.5; g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(-w / 2 + 62, yy - 14, 22, 22); text(g, s, -w / 2 + 98, yy + 4, { font: S, style: 'italic', weight: 700, size, color: C.ink, alpha: f }); if (checks[i]) check(g, -w / 2 + 72, yy - 2, 14, checks[i], C.green); }); g.restore(); };
  /** lingkaran 24 jam; wedge merah dari `from` sampai from + (to-from)*q */
  const day24 = (g, x, y, r, q, { from = 5, to = 23 } = {}) => { const A = (h) => (h / 24) * RS.TAU - Math.PI / 2; g.save(); SH(g); disc(g, x, y, r + 14, '#2b3346'); g.restore(); disc(g, x, y, r, C.cream);
    if (q > 0) { g.fillStyle = 'rgba(184,67,44,.85)'; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r - 6, A(from), A(from + (to - from) * clamp(q))); g.closePath(); g.fill(); }
    g.strokeStyle = C.ink; g.lineWidth = 2; for (let h = 0; h < 24; h++) { const a = A(h); g.beginPath(); g.moveTo(x + Math.cos(a) * r * (h % 6 ? 0.9 : 0.82), y + Math.sin(a) * r * (h % 6 ? 0.9 : 0.82)); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.stroke(); }
    for (const h of [0, 6, 12, 18]) text(g, String(h).padStart(2, '0'), x + Math.cos(A(h)) * r * 0.68, y + Math.sin(A(h)) * r * 0.68 + 8, { font: M, weight: 700, size: 22, align: 'center', color: C.ink });
    disc(g, x, y, r * 0.3, C.cream); text(g, '24 JAM', x, y + 8, { font: S, weight: 700, size: 22, align: 'center', color: C.ink }); };
  /** bilah hari 0..24 jam: jam resmi 07.30–16.00 (official), rentang 05.00–23.00 (long) */
  const dayBar = (g, x0, y, w, { official = 0, long = 0, mark5 = 0 } = {}) => { card(g, x0 + w / 2, y, w + 70, 190, C.cream, -0.008); const X = (h) => x0 + (h / 24) * w; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(X(0), y); g.lineTo(X(24), y); g.stroke();
    for (let h = 0; h <= 24; h += 3) { g.lineWidth = 2; g.beginPath(); g.moveTo(X(h), y - 10); g.lineTo(X(h), y + 10); g.stroke(); text(g, String(h).padStart(2, '0') + '.00', X(h), y + 44, { font: M, size: 17, align: 'center', color: C.ink }); }
    if (official > 0) { g.fillStyle = `rgba(63,111,108,${0.85 * clamp(official)})`; g.fillRect(X(7.5), y - 16, (X(7.5 + 8.5 * clamp(official)) - X(7.5)), 32); text(g, '07.30 – 16.00 jam kerja resmi', X(11.75), y - 34, { font: S, weight: 700, size: 22, align: 'center', color: C.teal, alpha: clamp(official * 2) }); }
    if (long > 0) { g.strokeStyle = `rgba(184,67,44,${clamp(long)})`; g.lineWidth = 4; g.setLineDash([10, 7]); g.strokeRect(X(5), y - 24, (X(5 + 18 * clamp(long)) - X(5)), 48); g.setLineDash([]); }
    if (mark5 > 0) { disc(g, X(5), y, 11 * clamp(mark5 * 2), C.red); text(g, 'rapat 05.00', X(5), y - 34, { font: S, weight: 700, size: 22, align: 'center', color: C.red, alpha: clamp(mark5 * 2) }); } };
  /** baterai; v 0..1 */
  const battery = (g, x, y, s, v) => { RS.rr(g, x - s, y - 0.45 * s, 2 * s, 0.9 * s, 10, C.cream); g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.roundRect(x - s, y - 0.45 * s, 2 * s, 0.9 * s, 10); g.stroke(); RS.rr(g, x + s, y - 0.18 * s, 0.16 * s, 0.36 * s, 3, C.ink);
    RS.rr(g, x - s + 8, y - 0.45 * s + 8, (2 * s - 16) * clamp(v), 0.9 * s - 16, 6, v < 0.25 ? C.red : v < 0.5 ? C.ochre : '#5fbf4a'); text(g, Math.round(v * 100) + '%', x, y + 0.15 * s, { font: M, weight: 700, size: 0.42 * s, align: 'center', color: C.ink }); };
  /** semangkuk makanan hangat dengan sumpit */
  const bowl = (g, x, y, s, t = 0) => { const b = new Path2D(); b.moveTo(x - s, y - 0.5 * s); b.quadraticCurveTo(x - s, y + 0.5 * s, x, y + 0.5 * s); b.quadraticCurveTo(x + s, y + 0.5 * s, x + s, y - 0.5 * s); b.closePath(); cut(g, b, C.red, [x - s, x + s, y - 0.5 * s, y + 0.5 * s], 8);
    g.fillStyle = '#f0d9a0'; g.beginPath(); g.ellipse(x, y - 0.5 * s, s * 0.96, 0.16 * s, 0, 0, 7); g.fill(); disc(g, x - 0.3 * s, y - 0.55 * s, 0.14 * s, '#7ba05b'); disc(g, x + 0.25 * s, y - 0.56 * s, 0.16 * s, '#f6f0e0'); disc(g, x + 0.25 * s, y - 0.56 * s, 0.07 * s, '#e9b23c');
    g.strokeStyle = '#7a5434'; g.lineWidth = 0.07 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 0.2 * s, y - 0.6 * s); g.lineTo(x + 1.2 * s, y - 1.4 * s); g.moveTo(x + 0.35 * s, y - 0.55 * s); g.lineTo(x + 1.3 * s, y - 1.25 * s); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x + i * 0.3 * s, y - 0.7 * s); g.bezierCurveTo(x + i * 0.3 * s + 12 * Math.sin(t * 2 + i), y - s, x + i * 0.3 * s - 12 * Math.sin(t * 2 + i), y - 1.2 * s, x + i * 0.3 * s, y - 1.5 * s); g.stroke(); } };
  /** layar kecil (kartu) dengan judul */
  const screenCard = (g, x, y, w, h, title, sub, q) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); g.translate(x, y); g.rotate(0.02); const z = lerp(0.7, 1, RS.E.back(clamp(q))); g.scale(z, z); const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, 14); cut(g, p, '#2b3346', [-w / 2, w / 2, -h / 2, h / 2], 8);
    g.fillStyle = '#3f6f6c'; g.fillRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32); text(g, title, 0, -6, { font: S, weight: 700, size: 40, align: 'center', color: C.cream, ls: 4 }); text(g, sub, 0, 36, { font: M, size: 18, align: 'center', color: '#d8efe9' }); g.restore(); };
  /** kota pagi kertas */
  const cityDay = (g, seed, t = 0, y = 560) => { sky(g, seed); dawn(g, 0.2); const r = rng(seed); for (let i = 0; i < 8; i++) tower(g, 60 + i * 165 + r() * 30, y, 100 + r() * 40, 150 + r() * 220, t, 0); ground(g, y, '#8e959b'); };
  /** kota kacau (merah, asap) */
  const cityChaos = (g, seed, t = 0, a = 1) => { sky(g, seed); redworld(g, 0.3 * a); const r = rng(seed); for (let i = 0; i < 8; i++) tower(g, 60 + i * 165 + r() * 30, 560, 100 + r() * 40, 150 + r() * 220, t, 0); haze(g, 0.6 * a, t, 60); ground(g, 560, '#6b5a52'); for (let i = 0; i < 3; i++) flame(g, 200 + i * 430, 560, 40, t + i); };
  /** sahabat/teman: figur kertas tanpa wajah dengan papan nama (desain tokoh resmi tidak digambar) */
  const pal = (g, x, y, s, name, col, q, t = 0) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); person(g, x, y - Math.abs(Math.sin(t * 3 + x)) * 6, s, { col, mood: 1, arms: 0.3, face: false }); tag(g, name, x, y - s * 2.7, 1, { size: 24, fill: col, color: C.cream }); g.restore(); };
  // ===== helper khusus video Doflamingo × pengadaan motor listrik BGN (Doflamingo = lembar 5 pose kiriman pengguna, ditempel apa adanya) =====
  // Doflamingo = tokoh fiksi sebagai METAFORA. Terdakwa tidak dinamai dan tidak digambar; orang = figur kertas tanpa wajah. Tanpa kotak deteksi atau label gaya kode.
  const PINK = '#c98a95', BURG = '#5e1f2d', CRMS = '#9b3540', BEI = '#e9dcc4', CHR = '#2b2628', MGD = '#b8994a', SILK = 'rgba(240,222,228,.78)', RED = 'rgba(196,58,70,.92)';
  const PZ = { s2: 5, s3: 2, s4: 4, s6: 3, s12: 2, s13: 3, s20: 4, s21: 2, s34: 3, s38: 3, s42: 1, s44: 4, s46: 1, s49: 3, s50: 1, cover: 4 };
  let CUR = '';
  /** Doflamingo: kaki di (x, y), tinggi h. pose 1 salam tangan · 2 melompat, benang dari jari · 3 tertawa, tangan di saku · 4 menunjuk penonton · 5 tangan terbuka */
  const DF = (g, x, y, h, { pose = 0, t = 0, flip = 0, a = 1 } = {}) => fig(g, 'pose' + (pose || PZ[CUR] || 1), x, y, h, { t, flip, a });
  const stampB = (g, s, x, y, q, col, rot, size) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2) * 0.9; g.translate(x, y); g.rotate(rot); g.font = `700 ${size}px ${S}`; const w = g.measureText(s).width + 3 * s.length + size * 1.1; g.scale(lerp(1.6, 1, q), lerp(1.6, 1, q)); RS.rr(g, -w / 2 - 6, -size * 0.75 - 6, w + 12, size * 1.5 + 12, 6, '#f6eedb'); g.globalAlpha = clamp(q * 1.5); g.strokeStyle = col; g.lineWidth = 5; g.strokeRect(-w / 2, -size * 0.75, w, size * 1.5); text(g, s, 1.5, size * 0.36, { font: S, weight: 700, size, align: 'center', color: col, ls: 3 }); g.restore(); };
  const DK = (g, x, y, q) => stampB(g, 'DAKWAAN', x, y, q, CRMS, -0.08, 26);
  const FK = (g, x, y, q, src = '') => { stampB(g, 'FAKTA', x, y, q, C.teal, -0.08, 26); if (src) tag(g, src, x, y + 48, q, { size: 17, style: 'italic', color: C.teal }); };
  const BT = (g, x, y, q) => stampB(g, 'BANTAHAN', x, y, q, '#6b7f99', -0.08, 24);
  const TF = (g, x, y, q) => stampB(g, 'TAFSIR', x, y, q, C.ochre, -0.08, 26);
  const MT = (g, x, y, q) => { stampB(g, 'METAFORA', x, y, q, PURPLE, -0.1, 26); tag(g, 'tokoh fiksi One Piece', x, y + 48, q, { size: 16, style: 'italic', color: PURPLE }); };

  /** kota malam dari kertas: gedung arang/burgundi, jendela emas redup */
  const cityD = (g, seed, { dark = 0.45, t = 0, win = 1 } = {}) => { cozy(g, seed, 0.12); violet(g, 0.2); night(g, dark); const r = rng(seed + 7);
    for (let i = 0; i < 17; i++) { const w = 58 + r() * 64, x = i * 80 - 24 + r() * 18, h = 80 + r() * 190; g.fillStyle = i % 3 ? 'rgba(43,38,40,.86)' : 'rgba(94,31,45,.78)'; g.fillRect(x, 560 - h, w, h);
      if (win) { g.fillStyle = 'rgba(184,153,74,.42)'; for (let yy = 560 - h + 14; yy < 540; yy += 22) for (let xx = x + 8; xx < x + w - 10; xx += 16) if (r() < 0.35) g.fillRect(xx, yy, 6, 9); } }
    g.fillStyle = 'rgba(43,38,40,.96)'; g.fillRect(0, 558, W, H - 558); g.fillStyle = 'rgba(201,138,149,.3)'; g.fillRect(0, 556, W, 3); haze(g, 0.1, t, 400); };
  /** ruangan hangat (beige + bayangan burgundi) */
  const roomD = (g, seed, { dark = 0.2, tone = 0.16 } = {}) => { cozy(g, seed, 0.14); g.fillStyle = 'rgba(94,31,45,.2)'; g.fillRect(0, 560, W, H - 560); g.fillStyle = 'rgba(43,38,40,.35)'; g.fillRect(0, 558, W, 3); if (tone) violet(g, tone); if (dark) night(g, dark); };

  /** benang tipis yang bergoyang; q = seberapa jauh benang sudah turun */
  const thr = (g, x0, y0, x1, y1, q = 1, t = 0, col = SILK, w = 1.6) => { if (q <= 0) return; const sw = Math.sin(t * 1.3 + x1 * 0.013) * 6, xe = lerp(x0, x1 + sw, q), ye = lerp(y0, y1, q); g.save(); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + xe) / 2 + sw, (y0 + ye) / 2, xe, ye); g.stroke(); g.restore(); };
  const rainT = (g, n, q, t, seed = 1, col = SILK, y0 = 120, y1 = 540) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = r() * W, y = y0 + r() * (y1 - y0), dx = (r() - 0.5) * 90; thr(g, x + dx, 0, x, y, seg(q, (i / n) * 0.6, (i / n) * 0.6 + 0.4), t + i, col); g.fillStyle = col; if (q > 0.98) { g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); } } };
  /** benang yang putus: p 0 utuh → 1 putus (atas tertarik naik, bawah jatuh & memudar) */
  const snapT = (g, x0, y0, x1, y1, p, t = 0, col = RED, w = 2.4) => { if (p <= 0) return thr(g, x0, y0, x1, y1, 1, t, col, w); const e = clamp(p), mx = lerp(x0, x1, 0.5), my = lerp(y0, y1, 0.5);
    thr(g, x0, y0, lerp(mx, x0, e * 0.45), lerp(my, y0, e * 0.55), 1, t, col, w); g.save(); g.globalAlpha *= 1 - e * 0.75; thr(g, lerp(mx, x1, e * 0.3) + e * 24, lerp(my, y1, e * 0.4), x1, y1 + e * 30, 1, t, col, w); g.restore();
    if (e < 0.5) { g.save(); g.globalAlpha *= 1 - e * 2; g.fillStyle = '#f6d9a0'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(mx + Math.cos(i * 1.3) * e * 60, my + Math.sin(i * 1.3) * e * 60, 3, 0, 7); g.fill(); } g.restore(); } };

  /** motor listrik kertas; ghost = garis putus-putus (hanya ada di atas kertas) */
  const motor = (g, x, y, s, { col = PINK, a = 1, ghost = 0, rider = 0 } = {}) => { if (a <= 0 || s <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s / 100, s / 100);
    if (ghost) { g.setLineDash([6, 5]); g.strokeStyle = 'rgba(240,222,228,.85)'; g.lineWidth = 3; }
    const wheel = (wx) => { g.beginPath(); g.arc(wx, -18, 18, 0, 7); if (ghost) g.stroke(); else { g.fillStyle = CHR; g.fill(); g.fillStyle = '#8c8a90'; g.beginPath(); g.arc(wx, -18, 7, 0, 7); g.fill(); } };
    wheel(-38); wheel(40);
    const body = RS.poly([[-56, -24], [-50, -34], [-18, -36], [8, -28], [26, -32], [38, -70], [48, -72], [54, -32], [32, -18], [-30, -18]]);
    if (ghost) g.stroke(body); else { g.fillStyle = col; g.fill(body); g.strokeStyle = 'rgba(43,38,40,.55)'; g.lineWidth = 2; g.stroke(body); }
    const seat = RS.poly([[-48, -38], [-8, -40], [-6, -48], [-46, -48]]); if (ghost) g.stroke(seat); else { g.fillStyle = CHR; g.fill(seat); }
    if (!ghost) { g.strokeStyle = CHR; g.lineWidth = 4; } g.beginPath(); g.moveTo(44, -72); g.lineTo(34, -86); g.lineTo(56, -88); g.stroke();
    if (!ghost) { g.fillStyle = MGD; g.beginPath(); g.arc(55, -58, 5, 0, 7); g.fill(); }
    if (rider && !ghost) { g.fillStyle = '#3f6f8a'; g.fill(RS.poly([[-34, -46], [-12, -46], [4, -80], [-16, -100], [-34, -92]])); g.fillStyle = '#d8b08a'; g.beginPath(); g.arc(-14, -114, 13, 0, 7); g.fill(); g.strokeStyle = '#3f6f8a'; g.lineWidth = 7; g.beginPath(); g.moveTo(-8, -88); g.lineTo(36, -82); g.stroke(); }
    g.restore(); };
  /** barisan motor: cols × rows; q = berapa yang sudah muncul; ghostFrom = indeks mulai motor bayangan */
  const motorRows = (g, x0, y0, cols, rows, dx, dy, s, q, { ghostFrom = 1e9, fade = 0, t = 0 } = {}) => { const n = cols * rows; for (let i = 0; i < n; i++) { const a = seg(q, (i / n) * 0.7, (i / n) * 0.7 + 0.3); if (a <= 0) continue; const r = Math.floor(i / cols), c = i % cols, gh = i >= ghostFrom;
      motor(g, x0 + c * dx + (r % 2) * dx * 0.5, y0 + r * dy, s, { a: a * (gh ? 1 - fade * 0.55 : 1), ghost: gh && fade > 0.2 ? 1 : 0, col: [PINK, '#b67a86', '#d39aa3'][i % 3] }); if (gh && fade > 0.5) text(g, '#' + (1000 + ((i * 7919) % 9000)), x0 + c * dx + (r % 2) * dx * 0.5, y0 + r * dy - s * 0.5, { font: S, style: 'italic', size: 15, align: 'center', color: '#f6eedb', alpha: (fade - 0.5) * 2 }); } };

  /** tumpukan uang kertas */
  const uang = (g, x, y, n, q = 1, s = 1) => { for (let i = 0; i < n; i++) { const a = seg(q, (i / n) * 0.7, (i / n) * 0.7 + 0.3); if (a <= 0) continue; g.save(); g.globalAlpha *= a; g.translate(x + ((i * 37) % 23) - 11, y - i * 9 * s); g.scale(s, s); RS.rr(g, -46, -8, 92, 16, 3, i % 2 ? '#d9c6a0' : '#cdb88e'); g.fillStyle = CRMS; g.fillRect(-8, -8, 16, 16); g.restore(); } };
  /** figur pejabat/pekerja tanpa wajah */
  const orang = (g, x, y, s, a = 1, col = 'rgba(30,28,36,.92)') => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.fillStyle = col; g.beginPath(); g.arc(x, y - s * 1.55, s * 0.22, 0, 7); g.fill(); g.fill(RS.poly([[x - s * 0.42, y], [x - s * 0.36, y - s * 1.28], [x + s * 0.36, y - s * 1.28], [x + s * 0.42, y]])); g.fillStyle = CRMS; g.fill(RS.poly([[x - 4, y - s * 1.26], [x + 4, y - s * 1.26], [x + 7, y - s * 0.8], [x, y - s * 0.72], [x - 7, y - s * 0.8]])); g.restore(); };
  /** boneka tali: figur tanpa wajah digantung tiga benang; fall 0..1 = benang putus & figur miring */
  const boneka = (g, x, y, s, { t = 0, q = 1, fall = 0, col = SILK, label = '', lq = 1, lcol = C.cream } = {}) => { if (q <= 0) return; const sw = Math.sin(t * 1.6 + x * 0.01) * 4 * (1 - fall); g.save(); g.globalAlpha *= clamp(q * 2);
    if (fall < 1) [[-s * 0.42, -s * 1.0], [0, -s * 1.78], [s * 0.42, -s * 1.0]].forEach(([dx, dy]) => thr(g, x + dx * 1.3, 0, x + dx + sw, y + dy, 1, t, col));
    g.translate(x + sw, y); g.rotate(fall * 0.35); orang(g, 0, 0, s, 1); g.restore(); if (label) tag(g, label, x, y + 28, lq, { size: 22, fill: lcol }); };

  /** kotak unit: setiap kotak = sejumlah motor; fill = fraksi yang benar-benar ada */
  const grid = (g, x, y, cols, rows, cell, fill, q, col = CRMS) => { const n = cols * rows, f = Math.round(n * fill * clamp(q)); for (let i = 0; i < n; i++) { g.fillStyle = i < f ? col : 'rgba(233,220,196,.16)'; g.fillRect(x + (i % cols) * cell, y + Math.floor(i / cols) * cell, cell - 4, cell - 4); } };
  /** berita acara bercap */
  const baDoc = (g, x, y, q, num, { stamp = 0, w = 330, h = 380, sub = 'penerimaan barang', rot = -0.02 } = {}) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); doc(g, x, y, w, h, 'BERITA ACARA', 1, { rot, sub, n: 5, size: 26 }); g.restore(); if (num) big(g, num, x, y + 70, 52, seg(q, 0.4, 1), CRMS);
    if (stamp > 0) stampB(g, 'DITERIMA', x + 70, y + 130, stamp, C.teal, -0.18, 26); };
  /** palu sidang */
  const palu = (g, x, y, s, hit = 0) => { g.save(); g.translate(x, y); RS.rr(g, -s * 0.7, s * 0.25, s * 1.4, s * 0.22, 4, '#5a3b26'); g.rotate(-0.6 + hit * 0.6); RS.rr(g, -s * 0.06, -s * 0.9, s * 0.12, s * 0.9, 3, '#7a5434'); RS.rr(g, -s * 0.38, -s * 1.12, s * 0.76, s * 0.3, 6, '#4a2f1f'); g.restore(); };
  /** delapan meja alur pengadaan */
  const MEJA = ['PERENCANAAN', 'SPESIFIKASI & HARGA', 'PEMILIHAN PENYEDIA', 'KONTRAK', 'PRODUKSI', 'PENGIRIMAN', 'PENERIMAAN BARANG', 'PEMBAYARAN'];
  const mejaRow = (g, k, { show = 8, lit = -1, labels = 8, thread = 1, spot = -1, dim = 0 } = {}) => { const xs = (i) => 110 + i * 151, y = 430;
    if (thread > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 2.4; g.beginPath(); const m = Math.min(show, 8); for (let i = 0; i < m; i++) { const x = xs(i), yy = y - 52 + Math.sin(k.t * 1.5 + i) * 3; if (!i) g.moveTo(x, yy); else g.quadraticCurveTo(x - 75, yy + 26, x, yy); } g.globalAlpha *= thread; g.stroke(); g.restore(); }
    for (let i = 0; i < Math.min(show, 8); i++) { const x = xs(i), a = spot >= 0 ? (i === spot ? 1 : 0.35) : dim ? 0.45 : 1; g.save(); g.globalAlpha *= a;
      if (spot === i) { g.save(); g.globalAlpha = 0.28; g.fillStyle = '#fff3cf'; g.beginPath(); g.moveTo(x - 30, 0); g.lineTo(x + 30, 0); g.lineTo(x + 90, y + 60); g.lineTo(x - 90, y + 60); g.fill(); g.restore(); }
      const p = RS.poly([[x - 58, y - 40], [x + 58, y - 40], [x + 58, y - 26], [x - 58, y - 26]]); cut(g, p, i === lit ? CRMS : '#6e4f3a', [x - 58, x + 58, y - 40, y - 26], 7); g.fillStyle = '#4f382a'; g.fillRect(x - 50, y - 26, 10, 70); g.fillRect(x + 40, y - 26, 10, 70);
      RS.rr(g, x - 22, y - 58, 44, 18, 2, '#f3ead6'); g.restore();
      if (i < labels) { const L = MEJA[i].split(' '), two = L.length > 1 ? [L.slice(0, Math.ceil(L.length / 2)).join(' '), L.slice(Math.ceil(L.length / 2)).join(' ')] : [L[0]];
        two.forEach((l, j) => text(g, l, x, y + 72 + j * 20, { font: S, weight: 700, size: 17, align: 'center', color: i === lit || i === spot ? '#f6d9a0' : '#e9dcc4', alpha: a })); } } };
  /** singgasana merah muda */
  const tahta = (g, x, y, s) => { const back = RS.poly([[x - s * 0.62, y - s * 0.4], [x - s * 0.55, y - s * 1.7], [x - s * 0.2, y - s * 1.95], [x + s * 0.2, y - s * 1.95], [x + s * 0.55, y - s * 1.7], [x + s * 0.62, y - s * 0.4]]); cut(g, back, BURG, [x - s * 0.6, x + s * 0.6, y - s * 1.9, y - s * 0.4], 8);
    const seat = RS.poly([[x - s * 0.75, y - s * 0.45], [x + s * 0.75, y - s * 0.45], [x + s * 0.7, y], [x - s * 0.7, y]]); cut(g, seat, CRMS, [x - s * 0.7, x + s * 0.7, y - s * 0.45, y], 8); g.fillStyle = MGD; g.beginPath(); g.arc(x, y - s * 1.75, s * 0.08, 0, 7); g.fill(); };
  const piring = (g, x, y, r, full = 0) => { g.save(); g.fillStyle = '#f3ead6'; g.beginPath(); g.ellipse(x, y, r, r * 0.32, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(43,38,40,.5)'; g.lineWidth = 2; g.stroke(); g.beginPath(); g.ellipse(x, y, r * 0.6, r * 0.18, 0, 0, 7); g.stroke();
    if (full > 0) { g.globalAlpha *= full; g.fillStyle = '#e8d9b0'; g.beginPath(); g.ellipse(x - r * 0.2, y - 4, r * 0.32, r * 0.14, 0, 0, 7); g.fill(); g.fillStyle = '#7d8a55'; g.beginPath(); g.arc(x + r * 0.25, y - 4, r * 0.13, 0, 7); g.fill(); g.fillStyle = '#c0662f'; g.beginPath(); g.arc(x + r * 0.05, y - 8, r * 0.11, 0, 7); g.fill(); } g.restore(); };
  /** gunting emas; open 0..1 */
  const gunting = (g, x, y, s, open = 0.5, rot = -0.3) => { g.save(); g.translate(x, y); g.rotate(rot); const a = 0.1 + open * 0.28;
    [-1, 1].forEach((sd) => { g.save(); g.rotate(sd * a); g.fillStyle = '#e3ddd0'; g.strokeStyle = 'rgba(43,38,40,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -s * 0.06); g.lineTo(s * 1.1, -s * 0.005); g.lineTo(s * 1.1, s * 0.01); g.lineTo(0, s * 0.06); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = MGD; g.lineWidth = s * 0.06; g.beginPath(); g.moveTo(0, 0); g.lineTo(-s * 0.34, 0); g.stroke(); g.beginPath(); g.ellipse(-s * 0.55, 0, s * 0.2, s * 0.13, 0, 0, 7); g.stroke(); g.restore(); });
    g.fillStyle = CHR; g.beginPath(); g.arc(0, 0, s * 0.04, 0, 7); g.fill(); g.restore(); };
  /** koin besar "UANG RAKYAT" */
  const koinR = (g, x, y, r, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; const p = new Path2D(); p.arc(x, y, r, 0, 7); cut(g, p, MGD, [x - r, x + r, y - r, y + r], 6); g.strokeStyle = 'rgba(43,38,40,.5)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r * 0.82, 0, 7); g.stroke();
    text(g, 'UANG', x, y - r * 0.08, { font: S, weight: 700, size: r * 0.3, align: 'center', color: CHR, ls: 2 }); text(g, 'RAKYAT', x, y + r * 0.3, { font: S, weight: 700, size: r * 0.3, align: 'center', color: CHR, ls: 2 }); g.restore(); };
  /** kartu pernyataan */
  const noteCard = (g, x, y, q, title, sub, { w = 760, col = PURPLE } = {}) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); card(g, x, y, w, 190, '#fbf3df', -0.012); text(g, title, x, y - 16, { font: S, weight: 700, size: 46, align: 'center', color: col, ls: 5 }); text(g, sub, x, y + 42, { font: S, style: 'italic', size: 26, align: 'center', color: C.ink, alpha: seg(q, 0.4, 1) }); g.restore(); };
  /** checklist sederhana */
  const cekList = (g, x, y, items, marks, q) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); card(g, x, y, 440, 70 + items.length * 62, '#fbf3df', -0.012); items.forEach((s, i) => { const yy = y - (items.length - 1) * 31 + i * 62; g.strokeStyle = C.ink; g.lineWidth = 2.5; g.strokeRect(x - 190, yy - 18, 34, 34); text(g, s, x - 140, yy + 10, { font: S, weight: 700, size: 28, color: C.ink }); check(g, x - 173, yy - 2, 22, marks[i] || 0, C.teal); }); g.restore(); };
  const coinsL = (g, x, y, n, q) => { for (let i = 0; i < n; i++) { const a = seg(q, i * 0.06, i * 0.06 + 0.2); if (a <= 0) continue; g.save(); g.globalAlpha *= a; coin(g, x + (i % 4) * 34 - 50, y - Math.floor(i / 4) * 16, 18); g.restore(); } };
  const fmt = (v) => Math.round(v).toLocaleString('id-ID');

  const babCard = (g, k) => { const c = k.beat.card, n = STORY.chapters.indexOf(STORY.chapters.find((x) => x[1] === c[1])), q = seg(k.u, 0.1, 0.7, 'out3'); cityD(g, 30 + n, { dark: 0.5, t: k.t }); rainT(g, 26, 1, k.t, 40 + n);
    card(g, 640, 330, 1140 * q + 1, 290, C.cream, -0.015); if (q < 0.6) return; tag(g, 'BAB ' + n, 640, 240, seg(k.u, 0.5, 0.9), { size: 32, fill: CRMS, color: C.cream });
    const fs = Math.min(56, 960 / (c[1].length * 0.8)); big(g, c[1], 640, 360, fs, seg(k.u, 0.7, 1.2));
    g.strokeStyle = RED; g.lineWidth = 2.4; g.beginPath(); g.moveTo(640 - 420 * seg(k.u, 1, 1.8, 'out3'), 410); g.lineTo(640 + 420 * seg(k.u, 1, 1.8, 'out3'), 410); g.stroke(); };
  const closingD = (g, x, y, q, two = 1) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); card(g, x, y, 980, two ? 160 : 96, '#fbf3df', -0.01); text(g, 'UANG RAKYAT BUKAN MILIK PENGELOLANYA', x, y + (two ? -16 : 12), { font: S, weight: 700, size: 36, align: 'center', color: CRMS, ls: 2 });
    if (two) text(g, 'Mereka hanya dititipi kepercayaan untuk menjaganya.', x, y + 40, { font: S, style: 'italic', size: 28, align: 'center', color: C.ink, alpha: seg(q, 0.4, 1) }); g.restore(); };

  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g) => { cityD(g, 5, { dark: 0.55, t: 1 }); rainT(g, 30, 1, 1, 5); for (let i = 0; i < 5; i++) { const x = 700 + i * 110, y = 560 - (i % 2) * 40; thr(g, 360 + i * 30, 120, x, y - 80, 1, 1, RED, 2.6); motor(g, x, y, 90, { ghost: i > 0 ? 1 : 0, col: PINK }); }
    baDoc(g, 1130, 470, 1, '', { w: 220, h: 230, rot: 0.04 }); DK(g, 1130, 500, 1); DF(g, 300, 715, 620, { pose: 4, t: 1 });
    tag(g, '25.644 MOTOR?', 860, 90, 1, { size: 62, fill: CRMS, color: C.cream, rot: -0.02 }); tag(g, 'yang datang 2.117', 820, 190, 1, { size: 40, fill: C.cream, color: C.ink, rot: 0.02 }); tag(g, 'siapa yang menarik benangnya?', 800, 268, 1, { size: 30, fill: CHR, color: C.cream, rot: -0.02 }); };

  const SC = {
    // ---------- SANG DALANG ----------
    s0: (g, k) => { cityD(g, 1, { t: k.t }); rainT(g, 60, on(k, 'benang', 1.6), k.t, 1); tag(g, 'benang yang tidak terlihat', CX, 110, on(k, 'terlihat'), { size: 32, fill: CHR, color: C.cream }); MT(g, 1130, 90, on(k, 'bayangkan')); },
    s1: (g, k) => { cityD(g, 2, { t: k.t }); const items = [['gedung', 230], ['dokumen', 500], ['uang', 770], ['kendaraan', 1040]];
      items.forEach(([s, x], i) => { const a = on(k, i < 2 ? 'semuanya' : 'bergerak', 0.6), y = 380 + Math.sin(k.t * 1.4 + i) * 10; thr(g, x, 0, x, y - 70, a, k.t + i); if (a <= 0) return;
        if (i === 0) court(g, x, y + 40, 50); else if (i === 1) doc(g, x, y, 110, 130, 'MAP', a, { n: 3, size: 18 }); else if (i === 2) uang(g, x, y + 40, 6, a); else motor(g, x, y + 50, 100, { a }); tag(g, s, x, y + 100, a, { size: 22 }); });
      qmark(g, CX, 160, 90, on(k, 'menariknya', 0.6)); },
    s2: (g, k) => { cityD(g, 3, { dark: 0.55, t: k.t }); rainT(g, 40, 1, k.t, 3); g.save(); g.globalAlpha *= 0.4 * on(k, 'berdiri', 1); g.fillStyle = '#f2c1cc'; g.beginPath(); g.ellipse(CX, 520, 300, 70, 0, 0, 7); g.fill(); g.restore();
      DF(g, CX, 590, lerp(300, 340, k.u), { t: k.t, a: on(k, 'berdiri', 0.8) }); tag(g, 'DONQUIXOTE DOFLAMINGO', CX, 90, on(k, 'doflamingo'), { size: 40, fill: PINK, color: CHR, rot: -0.02 }); tag(g, 'mantel bulu merah muda', 1060, 300, on(k, 'merah'), { size: 24 }); MT(g, 170, 120, on(k, 'pria')); },
    s3: (g, k) => { cityD(g, 4, { t: k.t }); DF(g, 330, 640, 470, { t: k.t }); const q = on(k, 'mengendalikan', 1.2); for (let i = 0; i < 4; i++) boneka(g, 720 + i * 150, 520, 80, { t: k.t + i, q });
      tag(g, 'mantan Tenryuubito', 330, 90, on(k, 'tenryuubito'), { size: 30, fill: CHR, color: C.cream }); tag(g, 'buah Ito Ito: benang', 940, 110, on(k, 'ito'), { size: 30, fill: PINK, color: CHR }); stampB(g, 'LORE', 1150, 210, on(k, 'mantan'), PURPLE, -0.1, 28); tag(g, 'One Piece', 1150, 258, on(k, 'mantan'), { size: 17, style: 'italic', color: PURPLE }); },
    s4: (g, k) => { roomD(g, 5, { dark: 0.3 }); DF(g, 250, 690, 470, { t: k.t }); const q1 = on(k, 'memegang', 0.6), q2 = on(k, 'cukup', 1);
      uang(g, 640, 470, 10, q1); cross(g, 640, 400, 80, on(k, 'uang', 0.5, 0.05) * (1 - q2)); tag(g, 'tidak perlu memegang semua uang', 640, 140, q1 * (1 - q2), { size: 28 });
      boneka(g, 980, 520, 110, { t: k.t, q: q2 }); uang(g, 1050, 520, 6, on(k, 'memegangnya', 0.6), 0.8); tag(g, 'cukup kendalikan yang memegangnya', 820, 140, on(k, 'memegangnya'), { size: 28, fill: CRMS, color: C.cream }); },
    s5: (g, k) => { cityD(g, 6, { dark: 0.5, t: k.t }); const L = [['memutuskan', 'memutuskan'], ['menjalankan', 'menjalankan'], ['disalahkan', 'disalahkan']], fall = on(k, 'runtuh', 0.8);
      L.forEach(([w, s], i) => boneka(g, 330 + i * 310, 500, 110, { t: k.t + i, q: on(k, w, 0.6), fall: i === 2 ? fall : 0, label: s, lq: on(k, w), lcol: i === 2 ? '#f2c1cc' : C.cream })); },
    s6: (g, k) => { roomD(g, 7, { dark: 0.35 }); DF(g, 1100, 700, 380, { t: k.t, a: 0.75 }); noteCard(g, 560, 300, on(k, 'fiksi', 1), 'TOKOH FIKSI', 'metafora, bukan gambaran siapa pun di dunia nyata'); },
    s7: (g, k) => { roomD(g, 8, { dark: 0.25 }); court(g, 420, 540, 110); doc(g, 900, 330, 300, 360, 'PERKARA', on(k, 'perkara', 1), { rot: 0.03, sub: 'sedang disidangkan', n: 4, size: 30 }); FK(g, 1120, 120, on(k, 'disidangkan')); tag(g, 'cara kerja benang', 420, 120, on(k, 'caranya'), { size: 30, fill: CHR, color: C.cream }); },
    s8: (g, k) => { cityD(g, 9, { dark: 0.6, t: k.t }); const y = 320 + Math.sin(k.t) * 8; g.save(); const gr = g.createLinearGradient(0, 0, 0, y); gr.addColorStop(0, 'rgba(196,58,70,0)'); gr.addColorStop(1, RED); g.strokeStyle = gr; g.lineWidth = 2.6; g.beginPath(); g.moveTo(CX + 20, 0); g.lineTo(CX, y - 110); g.stroke(); g.restore();
      koinR(g, CX, y, 110, on(k, 'uang', 0.8)); tag(g, 'siapa yang memegang ujung benangnya?', CX, 540, on(k, 'rakyat'), { size: 28, fill: CHR, color: C.cream }); },
    // ---------- UANG DI BALIK BENANG ----------
    s9: (g, k) => { roomD(g, 10, { dark: 0.15 }); court(g, 380, 540, 100); tag(g, 'BADAN GIZI NASIONAL', 380, 160, on(k, 'badan'), { size: 30, fill: CHR, color: C.cream }); motor(g, 840, 540, 170, { a: on(k, 'motor', 0.7) }); orang(g, 1080, 545, 110, on(k, 'sarjana', 0.7), '#3f6f8a'); tag(g, 'SPPI', 1080, 310, on(k, 'sppi'), { size: 34, fill: '#3f6f8a', color: C.cream }); FK(g, 760, 110, on(k, 'mengadakan')); },
    s10: (g, k) => { roomD(g, 11, { dark: 0.1 }); g.fillStyle = 'rgba(43,38,40,.35)'; g.fillRect(0, 520, W, 40); for (let x = 0; x < W; x += 80) { g.fillStyle = 'rgba(246,238,219,.6)'; g.fillRect(x + ((k.t * 120) % 80), 538, 40, 4); }
      motor(g, lerp(250, 640, seg(k.u, 0, 0.8, 'out3')), 545, 160, { rider: 1 }); const q = on(k, 'program', 0.8); for (let i = 0; i < 3; i++) piring(g, 920 + i * 110, 470, 46, 1); tag(g, 'program makan bergizi gratis', 1030, 360, q, { size: 26, fill: C.cream }); tag(g, 'kerja di lapangan', 400, 150, on(k, 'lapangan'), { size: 30 }); },
    s11: (g, k) => { roomD(g, 12, { dark: 0.3 }); const q = on(k, 'triliun', 1.5); for (let i = 0; i < 5; i++) uang(g, 200 + i * 220, 540, 14, seg(q, i * 0.1, i * 0.1 + 0.6), 1.1); big(g, 'Rp' + (1.2 * clamp(q)).toFixed(1).replace('.', ',') + ' triliun+', CX, 200, 76, on(k, 'anggarannya', 0.5), CRMS); FK(g, 1110, 90, on(k, 'lebih'), 'menurut pemberitaan sidang'); },
    s12: (g, k) => { roomD(g, 13, { dark: 0.4 }); const qm = on(k, 'kontraknya', 1.6); uang(g, 640, 520, 12, 1 - qm); motorRows(g, 470, 330, 9, 3, 86, 90, 62, qm); DF(g, 210, 680, 430, { t: k.t }); for (let i = 0; i < 6; i++) thr(g, 260 + i * 6, 260, 520 + i * 140, 280, qm, k.t + i, RED, 1.6);
      big(g, fmt(25644 * seg(k.u, 0.35, 0.95)) + ' unit', 820, 130, 60, on(k, 'mencakup', 0.4), CHR); DK(g, 1150, 70, on(k, 'jaksa')); },
    s13: (g, k) => { cityD(g, 14, { dark: 0.35, t: k.t }); g.fillStyle = 'rgba(43,38,40,.95)'; g.fillRect(960, 230, 150, 330); RS.rr(g, 940, 222, 190, 14, 3, BURG); DF(g, 1035, 235, 200, { t: k.t }); motorRows(g, 120, 360, 8, 3, 96, 70, 52, 1); tag(g, 'rapi… jika dilihat dari atas', 470, 120, on(k, 'rapi'), { size: 30, fill: C.cream }); },
    s14: (g, k) => { roomD(g, 15, { dark: 0.45 }); door(g, CX, 560, 220, 360, seg(k.u, 0.2, 0.9) * 0.7); tag(g, 'RUANG SIDANG', CX, 150, on(k, 'sidang'), { size: 34, fill: CHR, color: C.cream }); tag(g, 'cerita yang berbeda', CX, 520, on(k, 'berbeda'), { size: 26 }); },
    // ---------- ILUSI PEKERJAAN SELESAI ----------
    s15: (g, k) => { roomD(g, 16, { dark: 0.3 }); court(g, 380, 540, 110); palu(g, 900, 470, 100, on(k, 'membuka', 0.3)); tag(g, '16 DESEMBER 2026', 860, 130, on(k, 'enam'), { size: 40, fill: CRMS, color: C.cream }); tag(g, 'Pengadilan Tipikor Jakarta Pusat', 860, 210, on(k, 'tipikor'), { size: 26 }); FK(g, 1150, 330, on(k, 'dakwaan'), 'sidang dakwaan'); },
    s16: (g, k) => { roomD(g, 17, { dark: 0.45 }); tag(g, 'kontrak: 25.644 unit', 380, 100, 1, { size: 26 }); grid(g, 90, 140, 24, 10, 24, 2117 / 25644, on(k, 'datang', 1.2)); big(g, fmt(2117 * on(k, 'hanya', 1.2)), 1010, 300, 92, on(k, 'hanya', 0.4), CRMS); tag(g, 'unit yang benar-benar datang', 1010, 380, on(k, 'unit'), { size: 24 }); DK(g, 1010, 160, on(k, 'jaksa')); tag(g, '1 kotak ≈ 107 unit', 380, 420, on(k, 'unit'), { size: 18, style: 'italic' }); },
    s17: (g, k) => { roomD(g, 18, { dark: 0.4 }); const q = seg(k.u, 0.1, 0.6, 'out3'); g.fillStyle = 'rgba(233,220,196,.3)'; g.fillRect(200, 200, 880 * q, 70); g.fillStyle = CRMS; g.fillRect(200, 330, 880 * q * (2117 / 25644), 70);
      text(g, 'kontrak 25.644', 210, 250, { font: S, weight: 700, size: 30, color: C.cream }); text(g, 'datang 2.117', 300 + 880 * q * 0.0826, 378, { font: S, weight: 700, size: 30, color: C.cream, alpha: q }); tag(g, 'kurang dari 10%', CX, 500, on(k, 'persen'), { size: 40, fill: CRMS, color: C.cream }); DK(g, 1120, 110, 1); },
    s18: (g, k) => { roomD(g, 19, { dark: 0.3 }); baDoc(g, 400, 330, on(k, 'berita', 1), fmt(21801 * on(k, 'dua', 1.4)), { stamp: on(k, 'unit', 0.3) }); tag(g, 'di atas kertas', 400, 100, on(k, 'berita'), { size: 26 });
      big(g, '2.117', 920, 300, 84, on(k, 'namun', 0.4), C.cream); tag(g, 'fisik yang datang', 920, 370, on(k, 'namun'), { size: 24 }); DK(g, 920, 160, on(k, 'dakwaan')); },
    s19: (g, k) => { roomD(g, 20, { dark: 0.35 }); scales(g, 640, 520, 150, lerp(0, -0.32, on(k, 'sesuai', 1)), 'DOKUMEN 21.801', 'KENYATAAN 2.117'); tag(g, 'tidak sesuai kondisi sebenarnya', CX, 110, on(k, 'tidak'), { size: 30, fill: CRMS, color: C.cream }); DK(g, 1140, 220, 1); },
    s20: (g, k) => { cityD(g, 21, { dark: 0.55, t: k.t }); DF(g, 250, 690, 480, { t: k.t }); const q = on(k, 'percaya', 1.6); for (let i = 0; i < 7; i++) thr(g, 400 + i * 10, 0, 560 + i * 100, 300, q, k.t + i, RED, 1.6); motorRows(g, 560, 360, 7, 2, 100, 100, 66, q);
      tag(g, 'tidak perlu membuat motor', 840, 110, on(k, 'membuat'), { size: 28 }); tag(g, 'cukup membuat orang percaya', 840, 180, on(k, 'percaya'), { size: 28, fill: CRMS, color: C.cream }); MT(g, 1170, 290, 1); },
    s21: (g, k) => { cityD(g, 22, { dark: 0.5, t: k.t }); const z = lerp(1, 1.35, on(k, 'didekati', 2)); g.save(); g.translate(CX, 380); g.scale(z, z); g.translate(-CX, -380); motorRows(g, 200, 300, 10, 3, 96, 90, 62, 1, { ghostFrom: 3, fade: on(k, 'didekati', 1.6) }); g.restore();
      tag(g, 'hanya angka di atas kertas', CX, 100, on(k, 'angka'), { size: 32, fill: CHR, color: C.cream }); MT(g, 1150, 180, 1); },
    s22: (g, k) => { roomD(g, 23, { dark: 0.3 }); noteCard(g, CX, 300, on(k, 'metafora', 1), 'METAFORA', 'untuk isi dakwaan, bukan rekaman kejadian'); },
    s23: (g, k) => { roomD(g, 24, { dark: 0.3 }); for (let i = 0; i < 5; i++) { const x = 220 + i * 210; chair(g, x, 540, 120, '', i < 4 ? '#6b7f99' : '#7a6a6e'); tag(g, i < 4 ? 'eksepsi' : 'tidak', x, 330, on(k, i < 4 ? 'eksepsi' : 'eksepsi', 0.5, 0.05 + i * 0.12), { size: 24, fill: i < 4 ? '#6b7f99' : C.cream, color: i < 4 ? C.cream : C.ink }); }
      tag(g, 'berhak membela diri', CX, 110, on(k, 'membela'), { size: 32 }); BT(g, 1130, 200, on(k, 'eksepsi')); FK(g, 150, 200, on(k, 'empat')); },
    s24: (g, k) => { roomD(g, 25, { dark: 0.4 }); scales(g, 640, 530, 150, Math.sin(k.t * 1.4) * 0.22, 'LAPORAN', 'KENYATAAN'); tag(g, '“pekerjaan selesai”', 300, 200, on(k, 'selesai'), { size: 28 }); tag(g, 'berkata lain', 980, 200, on(k, 'lain'), { size: 28 }); qmark(g, CX, 130, 100, on(k, 'percaya', 0.6)); TF(g, 1150, 90, on(k, 'mana')); },
    // ---------- IKUTI BENANGNYA ----------
    s25: (g, k) => { roomD(g, 26, { dark: 0.45 }); const n = 1 + Math.floor(7 * on(k, 'rangkaian', 1.6)); mejaRow(g, k, { show: n, labels: 0, thread: on(k, 'rangkaian', 1.6) }); tag(g, 'bukan satu meja', 400, 130, on(k, 'bukan'), { size: 30 }); tag(g, 'rangkaian meja', 880, 130, on(k, 'rangkaian'), { size: 30, fill: CRMS, color: C.cream }); },
    s26: (g, k) => { roomD(g, 27, { dark: 0.45 }); const l = on(k, 'pemilihan') > 0 ? 2 : on(k, 'spesifikasi') > 0 ? 1 : 0; mejaRow(g, k, { labels: l + 1, lit: l }); tag(g, 'alur pengadaan', CX, 120, 1, { size: 30, fill: CHR, color: C.cream }); },
    s27: (g, k) => { roomD(g, 28, { dark: 0.45 }); const l = on(k, 'penerimaan') > 0 ? 6 : on(k, 'pengiriman') > 0 ? 5 : on(k, 'produksi') > 0 ? 4 : 3; mejaRow(g, k, { labels: l + 1, lit: l }); tag(g, 'alur pengadaan', CX, 120, 1, { size: 30, fill: CHR, color: C.cream }); },
    s28: (g, k) => { roomD(g, 29, { dark: 0.45 }); mejaRow(g, k, { labels: 8, lit: on(k, 'pengawasan') > 0 ? -1 : 7 }); const q = on(k, 'pengawasan', 1); eye(g, CX, 200, 80, q); tag(g, 'PENGAWASAN', CX, 300, q, { size: 30, fill: CRMS, color: C.cream }); },
    s29: (g, k) => { roomD(g, 30, { dark: 0.2 }); doc(g, CX, 320, 520, 400, 'LEMBAR PERSETUJUAN', 1, { rot: -0.015, n: 4, size: 26 }); const q = on(k, 'tanda', 2); g.save(); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 40 * q; i++) { const x = 480 + i * 8, y = 430 + Math.sin(i * 0.9) * 14 - i * 0.6; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
      const qa = on(k, 'arti', 1); if (qa > 0) thr(g, 800, 0, 800, 410, qa, k.t, RED, 2.4); tag(g, 'setiap tanda tangan punya arti', CX, 70, on(k, 'arti'), { size: 26, fill: CRMS, color: C.cream }); },
    s30: (g, k) => { roomD(g, 31, { dark: 0.45 }); mejaRow(g, k, { dim: 1 }); tag(g, 'ALUR UMUM PENGADAAN', CX, 120, on(k, 'alur'), { size: 32, fill: CHR, color: C.cream }); tag(g, 'bukan klaim semua tahap dimanipulasi', CX, 200, on(k, 'bukan'), { size: 26 }); TF(g, 1140, 90, on(k, 'bukan')); },
    s31: (g, k) => { roomD(g, 32, { dark: 0.5 }); mejaRow(g, k, { spot: on(k, 'penerimaan') > 0 ? 6 : -1, dim: 1 }); baDoc(g, 1016, 220, on(k, 'dokumen', 0.8), '', { w: 230, h: 190, sub: '', rot: 0.04 }); DK(g, 200, 120, on(k, 'disorot')); tag(g, 'yang disorot dakwaan', 560, 120, on(k, 'disorot'), { size: 28, fill: CRMS, color: C.cream }); },
    s32: (g, k) => { roomD(g, 33, { dark: 0.2 }); cekList(g, 450, 320, ['barangnya ada', 'sesuai spesifikasi', 'bisa dipakai'], [on(k, 'ada', 0.5), on(k, 'spesifikasi', 0.5), on(k, 'dipakai', 0.5)], 1); motor(g, 980, 520, 220, { a: 1 }); },
    s33: (g, k) => { roomD(g, 34, { dark: 0.4 }); for (let i = 0; i < 6; i++) RS.rr(g, 200, 470 - i * 34, 240, 30, 4, i % 2 ? '#d8c39a' : '#c9b083'); tag(g, 'BERKAS LENGKAP', 320, 200, on(k, 'kelengkapan'), { size: 28 }); check(g, 320, 140, 30, on(k, 'berkas', 0.5));
      door(g, 940, 520, 260, 300, 0.85); motor(g, 940, 510, 150, { ghost: 1, a: on(k, 'memastikan', 1) }); tag(g, 'BARANGNYA ADA?', 940, 160, on(k, 'barangnya'), { size: 28, fill: CRMS, color: C.cream }); eye(g, CX, 300, 46, on(k, 'pengawasan', 0.8)); },
    // ---------- HARGA PERMAINAN ----------
    s34: (g, k) => { cityD(g, 35, { dark: 0.55, t: k.t }); tahta(g, 1050, 560, 150); DF(g, 1050, 560, 280, { t: k.t }); const q = on(k, 'kerugian', 1.6); big(g, 'Rp' + (863.8 * q).toFixed(1).replace('.', ',') + ' miliar', 470, 260, 74, on(k, 'kerugian', 0.4), C.cream); tag(g, 'kerugian negara menurut dakwaan', 470, 340, on(k, 'kerugian'), { size: 26 });
      DK(g, 470, 140, on(k, 'menurut')); tag(g, 'berdasarkan audit BPKP', 470, 420, on(k, 'audit'), { size: 22, fill: CHR, color: C.cream }); },
    s35: (g, k) => { roomD(g, 36, { dark: 0.4 }); big(g, 'Rp863,8 miliar', 420, 260, 64, 1, 'rgba(155,53,64,.55)'); palu(g, 1000, 470, 110, 0); tag(g, 'BELUM ADA PUTUSAN', 420, 380, on(k, 'bukan'), { size: 36, fill: C.cream }); tag(g, 'angka dakwaan', 420, 150, on(k, 'angka'), { size: 28, fill: CRMS, color: C.cream }); FK(g, 1000, 140, on(k, 'putusan')); },
    s36: (g, k) => { roomD(g, 37, { dark: 0.3 }); card(g, 520, 320, 520, 380, '#fbf3df', -0.012); text(g, 'NERACA', 520, 180, { font: S, weight: 700, size: 34, align: 'center', color: C.ink, ls: 4 }); ['anggaran', 'kontrak', 'pembayaran', 'manfaat'].forEach((s, i) => { text(g, s, 320, 250 + i * 56, { font: S, size: 26, color: C.ink }); text(g, i < 3 ? 'tercatat' : '???', 720, 250 + i * 56, { font: S, style: 'italic', weight: 700, size: 26, align: 'right', color: i < 3 ? C.ink : CRMS, alpha: i < 3 ? 1 : on(k, 'neraca', 0.6) }); });
      tag(g, 'kerugian terbesar sering tidak tertulis', 960, 520, on(k, 'tertulis'), { size: 24, fill: CHR, color: C.cream }); TF(g, 1100, 130, on(k, 'kerugian')); },
    s37: (g, k) => { roomD(g, 38, { dark: 0.25 }); g.fillStyle = 'rgba(43,38,40,.35)'; g.fillRect(0, 520, W, 40); orang(g, 420, 545, 120, 1, '#3f6f8a'); tag(g, 'SPPI', 420, 320, 1, { size: 28, fill: '#3f6f8a', color: C.cream }); motor(g, 780, 545, 180, { ghost: 1, a: on(k, 'motor', 0.8) }); tag(g, 'tidak bisa dimanfaatkan', 800, 200, on(k, 'dimanfaatkan'), { size: 30, fill: CRMS, color: C.cream }); DK(g, 1130, 100, on(k, 'menurut')); },
    s38: (g, k) => { cityD(g, 39, { dark: 0.5, t: k.t }); tahta(g, 1020, 400, 120); DF(g, 1020, 400, 230, { t: k.t }); for (let i = 0; i < 6; i++) { const x = 140 + i * 120; orang(g, x, 560, 70, 1, 'rgba(233,220,196,.85)'); piring(g, x, 470, 30, 0); thr(g, x, 0, x + 10, 140, on(k, 'manfaat', 1), k.t + i, RED, 1.4); uang(g, x + 10, 160, 3, on(k, 'manfaat', 1), 0.6); }
      tag(g, 'manfaat yang tidak pernah sampai', 470, 330, on(k, 'sampai'), { size: 28, fill: C.cream }); TF(g, 1180, 560 - 40, on(k, 'manfaat')); },
    s39: (g, k) => { roomD(g, 40, { dark: 0.35 }); heart(g, 420, 300, 120, on(k, 'sulit', 1), CRMS); tag(g, 'kepercayaan publik', 420, 470, on(k, 'kepercayaan'), { size: 30 }); coinsL(g, 960, 430, 8, on(k, 'uang', 0.8)); tag(g, 'uang', 920, 470, on(k, 'uang'), { size: 26 }); tag(g, 'lebih sulit dikembalikan', CX, 110, on(k, 'dikembalikan'), { size: 30, fill: CHR, color: C.cream }); },
    s40: (g, k) => { roomD(g, 41, { dark: 0.1 }); for (let i = 0; i < 5; i++) piring(g, 220 + i * 210, 470, 70, on(k, 'program', 1.2)); tag(g, 'bukan berarti seluruh program korupsi', CX, 160, on(k, 'bukan'), { size: 32, fill: C.cream }); TF(g, 1120, 270, on(k, 'korupsi')); },
    s41: (g, k) => { roomD(g, 42, { dark: 0.15 }); coinsL(g, 380, 460, 12, on(k, 'rupiahnya', 1)); doc(g, 880, 330, 340, 380, 'LAPORAN TERBUKA', on(k, 'dipertanggungjawabkan', 0.8), { rot: 0.02, n: 5, size: 26 }); eye(g, 1130, 330, 50, on(k, 'dipertanggungjawabkan', 0.8)); tag(g, 'setiap rupiah bisa dipertanggungjawabkan', CX, 100, on(k, 'setiap'), { size: 28, fill: CRMS, color: C.cream }); },
    // ---------- PUTUSKAN BENANGNYA ----------
    s42: (g, k) => { roomD(g, 43, { dark: 0.55 }); const r = rng(9); for (let i = 0; i < 26; i++) { const x0 = r() * W, x1 = r() * W, y1 = 200 + r() * 360; snapT(g, x0, 0, x1, y1, seg(on(k, 'putus', 3), i / 26 * 0.8, i / 26 * 0.8 + 0.2), k.t + i); } DF(g, CX, 700, 440, { t: k.t }); MT(g, 1150, 100, 1); },
    s43: (g, k) => { roomD(g, 44, { dark: 0.5 }); const it = [['dokumen', 300], ['uang', 640], ['orang', 980]];
      it.forEach(([w, x], i) => { const p = on(k, w, 0.8, -0.1); snapT(g, x, 0, x, 260, p, k.t + i); const y = 330 + p * 60; if (i === 0) doc(g, x, y, 130, 160, 'DOKUMEN', 1, { n: 3, size: 18, rot: p * 0.2 }); else if (i === 1) uang(g, x, y + 60, 7, 1); else orang(g, x, y + 140, 90, 1); tag(g, w, x, 560 - 10, on(k, w), { size: 24 }); }); },
    s44: (g, k) => { roomD(g, 45, { dark: 0.45 }); DF(g, 330, 700, 480, { t: k.t }); thr(g, 900, 0, 900, 420, 1, k.t, RED, 2.6); orang(g, 900, 560, 100, 0.8); tag(g, 'bukan hanya siapa yang menarik benang', 860, 140, on(k, 'bukan'), { size: 28, fill: CHR, color: C.cream }); },
    s45: (g, k) => { roomD(g, 46, { dark: 0.5 }); card(g, 600, 340, 600, 300, '#d9c6a0', -0.01); text(g, 'SISTEM', 600, 250, { font: S, weight: 700, size: 40, align: 'center', color: CHR, ls: 6 }); for (let i = 0; i < 9; i++) { const x = 360 + i * 60; thr(g, x, 0, x, 300, on(k, 'mengendalikan', 1.2), k.t + i, RED, 1.8); RS.rr(g, x - 6, 300, 12, 70, 3, CHR); }
      chair(g, 1060, 560, 110, '', '#7a6a6e'); tag(g, 'kursi pengawas kosong', 1060, 330, on(k, 'pengawasan'), { size: 22 }); eye(g, 1060, 260, 44, 1 - on(k, 'memadai', 1) * 0.85); TF(g, 160, 100, on(k, 'mengapa')); },
    s46: (g, k) => { cityD(g, 47, { dark: 0.5, t: k.t }); const p = on(k, 'boneka', 0.8); snapT(g, CX, 0, CX, 200, p, k.t); koinR(g, CX, 310 + p * 40, 110, 1); DF(g, 230, 700, 400, { t: k.t, a: 1 - p * 0.4 }); tag(g, 'bukan boneka siapa pun', CX, 520, on(k, 'siapa'), { size: 34, fill: CRMS, color: C.cream }); },
    s47: (g, k) => { cityD(g, 48, { dark: 0.4, t: k.t }); koinR(g, CX, 470, 80, 1); closingD(g, CX, 230, on(k, 'uang', 1.5), on(k, 'kepercayaan') > 0 ? 1 : 0); },
    s48: (g, k) => { roomD(g, 49, { dark: 0.35 }); mejaRow(g, k, { lit: -1 }); eye(g, CX, 230, 70, on(k, 'diperiksa', 1)); tag(g, 'bukan hanya hasil akhir', 380, 110, on(k, 'hasil'), { size: 28 }); tag(g, 'seluruh proses', 900, 110, on(k, 'proses'), { size: 32, fill: CRMS, color: C.cream }); },
    s49: (g, k) => { roomD(g, 50, { dark: 0.55 }); thr(g, CX, 0, CX, 560, 1, k.t, RED, 2.6); gunting(g, CX - 150, 330, 240, 0.5 + Math.sin(k.t * 1.2) * 0.25, 0); DF(g, 1100, 700, 340, { t: k.t, a: 0.7 }); qmark(g, 280, 260, 120, on(k, 'gunting', 0.6)); tag(g, 'siapa yang memegang gunting?', CX, 90, on(k, 'gunting'), { size: 32, fill: CHR, color: C.cream }); },
    s50: (g, k) => { roomD(g, 51, { dark: 0.3 }); DF(g, 220, 700, 420, { t: k.t }); commentBox(g, 760, 360, 600, 220, on(k, 'tulis', 1), k.t); tag(g, 'DOFLAMINGO: BENANG DI BALIK UANG RAKYAT', 760, 130, seg(k.u, 0.02, 0.3), { size: 26, fill: PINK, color: CHR }); },
  };
  for (let i = 1; i <= 5; i++) SC['bab' + i] = babCard;
  const wL = (i, w, n = 0) => wAbs(STORY.beats.findIndex((b) => b.id === 's' + i), w, n);

  RS.define({
    open: 0.25, creep: 0.03,
    scenes: STORY.beats.map((b) => (g, k) => { CUR = b.id; SC[b.id](g, k); }),
    transition: 'fade', transDur: 0.3,
    caption: (g, k) => { if (COVER || k.beat.card) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? (g) => { CUR = 'cover'; drawCover(g); } : undefined,
    sound: { music: 'lofi', bpm: 60, ui: 'snap', cut: 'swish', bed: 0.2,
      extra: [
        { t: wL(0, 'benang'), k: 'chime', notes: [62, 69, 74], vol: 0.08 }, { t: wL(2, 'doflamingo'), k: 'thud', vol: 0.15 }, { t: wL(3, 'benang'), k: 'chime', notes: [64, 71, 76], vol: 0.08 },
        { t: wL(5, 'runtuh'), k: 'thud', vol: 0.14 }, { t: wL(12, 'unit'), k: 'tick', vol: 0.1 }, { t: wL(15, 'membuka'), k: 'thud', vol: 0.16 },
        { t: wL(16, 'hanya'), k: 'boom', size: 0.4, vol: 0.13 }, { t: wL(18, 'unit'), k: 'thud', vol: 0.15 }, { t: wL(21, 'kertas'), k: 'whoosh', dur: 0.6, up: false, vol: 0.06 },
        { t: wL(24, 'percaya'), k: 'chime', notes: [57, 60, 64], vol: 0.09 }, { t: wL(28, 'pengawasan'), k: 'chime', notes: [55, 62, 67], vol: 0.09 },
        { t: wL(33, 'ada'), k: 'chime', notes: [57, 60, 64], vol: 0.09 }, { t: wL(34, 'rupiah'), k: 'boom', size: 0.5, vol: 0.14 },
        { t: wL(42, 'putus'), k: 'tick', vol: 0.1 }, { t: wL(43, 'dokumen'), k: 'pop', vol: 0.07 }, { t: wL(43, 'uang'), k: 'pop', vol: 0.07 }, { t: wL(43, 'orang'), k: 'pop', vol: 0.07 },
        { t: wL(46, 'boneka'), k: 'riser', dur: 2, vol: 0.07 }, { t: wL(49, 'gunting'), k: 'chime', notes: [57, 64, 69], vol: 0.1 }] },
  });
})();
