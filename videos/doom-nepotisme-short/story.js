// Doom dan nepotisme: video analisis satire, gaya annotated collage, versi Short 9:16 (720 x 1280). Potongan kertas berukir di atas peta bintang tua.
// Palet, ukiran, peta, kotak dan caption mengikuti pack collage-annotated; semua figur dan bangunan orisinal.
// L dan Light TIDAK digambar: mereka hanya diwakili simbol (kaca pembesar dan map bukti untuk L, palu dan stempel untuk Light). Pejabat tanpa wajah.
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
  const chapterCard = (g, k) => { const c = k.beat.card, n = STORY.chapters.indexOf(STORY.chapters.find((x) => x[1] === c[1])) + 1, q = seg(k.u, 0.1, 0.7, 'out3'); sky(g, n + 3); night(g, 0.15);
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
  const GREEN = '#2f7a52', MAROON = '#7a2a2a', GOLD = '#c9a24a';
  const throne = (g, x, y, s, who = 1, t = 0) => { const back = RS.poly([[x - s * 0.7, y - s * 0.5], [x - s * 0.7, y - s * 2], [x - s * 0.35, y - s * 2.3], [x, y - s * 2.05], [x + s * 0.35, y - s * 2.3], [x + s * 0.7, y - s * 2], [x + s * 0.7, y - s * 0.5]]); cut(g, back, '#5a3b26', [x - s * 0.7, x + s * 0.7, y - s * 2.3, y - s * 0.5], 8);
    const pad = RS.poly([[x - s * 0.55, y - s * 0.6], [x - s * 0.55, y - s * 1.85], [x + s * 0.55, y - s * 1.85], [x + s * 0.55, y - s * 0.6]]); cut(g, pad, GREEN, [x - s * 0.55, x + s * 0.55, y - s * 1.85, y - s * 0.6], 9);
    const seat = RS.poly([[x - s * 0.9, y - s * 0.5], [x + s * 0.9, y - s * 0.5], [x + s * 0.8, y], [x - s * 0.8, y]]); cut(g, seat, '#6b4630', [x - s * 0.9, x + s * 0.9, y - s * 0.5, y], 7);
    if (who > 0.01) userFig(g, x, y + s * 0.05, s * 2.7 * who, t); };
  /** gambar kiriman pengguna (assets/doom-user.png), ditempel apa adanya seperti potongan kolase: bayangan, goyang halus */
  const userFig = (g, x, y, h, t = 0) => { const im = window.DOOM_IMG; if (!im || !im.complete || !im.naturalWidth || h < 2) return; const w = (h * im.naturalWidth) / im.naturalHeight;
    g.save(); g.translate(x, y); g.rotate(Math.sin(t * 0.9) * 0.015); SH(g, 0.45); g.drawImage(im, -w / 2, -h, w, h); g.restore(); };
  const tyrant = (g, x, y, s, t = 0) => { const sway = Math.sin(t * 1.2) * 0.02;
    g.save(); g.translate(x, y); g.rotate(sway); g.translate(-x, -y);
    const robe = RS.poly([[x - s * 0.62, y + s * 0.45], [x - s * 0.45, y - s * 1.05], [x - s * 0.22, y - s * 1.2], [x + s * 0.22, y - s * 1.2], [x + s * 0.45, y - s * 1.05], [x + s * 0.62, y + s * 0.45]]); cut(g, robe, MAROON, [x - s * 0.62, x + s * 0.62, y - s * 1.2, y + s * 0.45], 7);
    const sash = RS.poly([[x - s * 0.36, y - s * 1.08], [x - s * 0.2, y - s * 1.14], [x + s * 0.42, y - s * 0.2], [x + s * 0.3, y - s * 0.1]]); g.save(); SH(g, 0.3); g.fillStyle = GREEN; g.fill(sash); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(sash);
    const hd = new Path2D(); hd.ellipse(x, y - s * 1.42, s * 0.2, s * 0.24, 0, 0, 7); g.save(); SH(g, 0.35); g.fillStyle = '#2a2326'; g.fill(hd); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(hd);
    const cr = RS.poly([[x - s * 0.22, y - s * 1.58], [x - s * 0.24, y - s * 1.82], [x - s * 0.12, y - s * 1.7], [x, y - s * 1.9], [x + s * 0.12, y - s * 1.7], [x + s * 0.24, y - s * 1.82], [x + s * 0.22, y - s * 1.58]]); cut(g, cr, GOLD, [x - s * 0.24, x + s * 0.24, y - s * 1.9, y - s * 1.58], 5);
    for (const dx of [-0.12, 0, 0.12]) disc(g, x + dx * s, y - s * 1.66, s * 0.035, GREEN);
    g.strokeStyle = '#3b2a1a'; g.lineWidth = s * 0.05; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + s * 0.5, y + s * 0.3); g.lineTo(x + s * 0.62, y - s * 1.3); g.stroke(); disc(g, x + s * 0.63, y - s * 1.36, s * 0.08, GREEN); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(x + s * 0.63, y - s * 1.36, s * 0.08, 0, 7); g.stroke();
    disc(g, x + s * 0.5, y - s * 0.45, s * 0.07, '#2a2326'); g.restore(); };
  /** bidak raja catur */
  const king = (g, x, y, s, col = C.navy) => { const p = RS.poly([[x - s * 0.5, y], [x - s * 0.35, y - s * 0.3], [x - s * 0.22, y - s * 1.1], [x - s * 0.35, y - s * 1.25], [x + s * 0.35, y - s * 1.25], [x + s * 0.22, y - s * 1.1], [x + s * 0.35, y - s * 0.3], [x + s * 0.5, y]]); cut(g, p, col, [x - s * 0.5, x + s * 0.5, y - s * 1.3, y], 6);
    g.fillStyle = col; g.fillRect(x - s * 0.05, y - s * 1.65, s * 0.1, s * 0.4); g.fillRect(x - s * 0.18, y - s * 1.52, s * 0.36, s * 0.1); };
  /** bagan silsilah: satu kepala keluarga, garis turun ke kursi-kursi */
  const tree = (g, x, y, n, q, labels) => { const w = 220; disc(g, x, y, 26, C.red); g.strokeStyle = C.ink; g.lineWidth = 3; for (let i = 0; i < n; i++) { const f = seg(q, i * 0.15, i * 0.15 + 0.4, 'out3'); if (f <= 0) continue; const tx = x + (i - (n - 1) / 2) * w, ty = y + 170;
      g.beginPath(); g.moveTo(x, y + 26); g.lineTo(x, y + 80); g.lineTo(lerp(x, tx, f), y + 80); if (f > 0.99) g.lineTo(tx, ty - 90); g.stroke(); if (f > 0.99) chair(g, tx, ty + 40, 90, labels[i] || '', [C.red, C.teal, C.ochre, C.green][i % 4]); } };
  const lock = (g, x, y, s) => { g.strokeStyle = C.ink; g.lineWidth = s * 0.12; g.beginPath(); g.arc(x, y - s * 0.4, s * 0.35, Math.PI, 0); g.stroke(); RS.rr(g, x - s * 0.5, y - s * 0.45, s, s * 0.8, 6, C.ochre); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(); disc(g, x, y - s * 0.1, s * 0.1, C.ink); };


  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g) => { sky(g, 7); night(g, 0.3); land(g, 3, 900); throne(g, 360, 860, 170, 1, 0);
    g.save(); SH(g, 0.5); text(g, 'DOOM', 360, 200, { font: S, weight: 700, size: 120, align: 'center', color: C.red, ls: 12 }); g.restore();
    tag(g, 'vs NEPOTISME', 360, 290, 1, { size: 50, rot: -0.02 }); for (let i = 0; i < 3; i++) chair(g, 150 + i * 210, 1130, 85, ['ANAK', 'IPAR', 'PONAKAN'][i], [C.red, C.teal, C.ochre][i]); stamp(g, 'SATIRE', 590, 400, 1, 0.18, 32); };
  const SC = {
    s0: (g, k) => { sky(g, 1); night(g, 0.3); land(g, 1, 840); throne(g, 360, 860, 150, on(k, 'Doom', 0.6), k.t); big(g, 'DOOM', 360, 190, 110, on(k, 'Doom'), C.red, { ls: 12 }); tag(g, 'SATIRE, datanya nyata', 360, 270, seg(k.u, 0.2, 0.6), { size: 30, fill: C.ochre }); tag(g, 'vonis?', 600, 420, on(k, 'vonisnya'), { size: 40, fill: C.red, color: C.cream }); },
    s1: (g, k) => { sky(g, 2); throne(g, 230, 860, 120, 1, k.t); chair(g, 560, 860, 130, 'JABATAN'); suit(g, 560, 860, 60, { nod: Math.sin(k.t * 3) * 0.4 }); stamp(g, 'TIDAK MAMPU', 520, 420, on(k, 'mampu'), -0.1, 44); tag(g, 'tiran', 230, 240, on(k, 'tiran'), { size: 40, fill: C.navy, color: C.cream }); },
    s2: (g, k) => { sky(g, 3); land(g, 5, 800); house(g, 360, 560, 120); tag(g, 'pajak naik', 360, 330, on(k, 'pajak'), { size: 40, fill: C.ochre }); pct(g, 'x2  x3', 360, 250, on(k, 'berlipat'), 90);
      for (let i = 0; i < 4; i++) person(g, 140 + i * 150, 860, 55, { col: COLS[i % COLS.length], mood: -0.5 }); },
    s3: (g, k) => { sky(g, 4); const n = Math.round(155 * on(k, 'seratus', 1.6)); big(g, String(n), 360, 330, 150, on(k, 'seratus'), C.red); tag(g, 'kandidat terindikasi dinasti (ICW)', 360, 410, on(k, 'kandidat'), { size: 28 }); tree(g, 360, 520, 2, on(k, 'dinasti', 1.2), ['ANAK', 'ISTRI']); qmark(g, 600, 230, 100, on(k, 'siapa'), 0.06); },
    s4: (g, k) => { sky(g, 5); court(g, 360, 520, 110, 'MK'); stamp(g, 'ETIK BERAT', 360, 280, on(k, 'berat'), -0.12, 52); arrow(g, 250, 650, 470, 650, on(k, 'jalan', 0.6), C.red, 5); chair(g, 560, 860, 100, 'KURSI'); tag(g, 'keponakan', 560, 620, on(k, 'keponakannya'), { size: 30, fill: C.ochre }); },
    s5: (g, k) => { sky(g, 6); parliament(g, 360, 860, 110); crown(g, 360, 560, 90 * on(k, 'diwariskan', 0.6) + 1); tag(g, 'demokrasi?', 360, 220, on(k, 'demokrasi'), { size: 40 }); tag(g, 'kerajaan yang malu mengaku', 360, 320, on(k, 'kerajaan'), { size: 30, fill: C.red, color: C.cream }); },
    s6: (g, k) => { sky(g, 7); redworld(g, 0.15); throne(g, 360, 760, 130, 1, k.t); cross(g, 360, 560, 220, on(k, 'lokal', 0.5, -0.3)); tag(g, 'Doom versi lokal', 360, 200, on(k, 'lokal'), { size: 38 }); eye(g, 360, 870, 50, 1 - on(k, 'diawasi', 0.6) * 0.8); tag(g, 'tak bisa diawasi', 360, 300, on(k, 'diawasi'), { size: 34, fill: C.navy, color: C.cream }); },
    s7: (g, k) => { sky(g, 8); stamp(g, 'AMPUH', 360, 200, on(k, 'ampuh'), -0.12, 60); bars(g, 160, 520, [170, 120, 210], on(k, 'seleksi', 1.2), ['', '', ''], [C.teal, C.ochre, C.green]); tag(g, 'seleksi terbuka', 360, 590, on(k, 'seleksi'), { size: 32, fill: C.teal, color: C.cream });
      magnifier(g, 200, 760, 60, 0.7); tag(g, 'harta dicek', 200, 880, on(k, 'dicek'), { size: 28 }); court(g, 520, 830, 70, 'HAKIM'); tag(g, 'mundur', 520, 660, on(k, 'mundur'), { size: 30, fill: C.red, color: C.cream }); },
    s8: (g, k) => { sky(g, 9); throne(g, 360, 820, 120, 1, k.t); stopwatch(g, 140, 300, 60, k.t * 2); bubble(g, 400, 300, 480, 150, 'bereskan apa dulu?', on(k, 'bereskan'), { size: 40 }); tag(g, 'tulis di komentar', 360, 900, on(k, 'komentar'), { size: 38, fill: C.ochre }); },
  };

  RS.define({
    open: 0.25, creep: 0.04,
    scenes: STORY.beats.map((b) => SC[b.id]),
    transition: 'fade', transDur: 0.3,   // fade pendek tanpa bunyi
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 80, ui: 'snap', cut: 'swish', bed: 0.2,   // snap dan swish dibuang saat mixing; yang dipakai hanya extra
      extra: [
        { t: wAbs(0, 'Doom') - 0.1, k: 'stinger', vol: 0.3 }, { t: wAbs(3, 'seratus') - 0.2, k: 'riser', dur: 1.0, vol: 0.22 }, { t: wAbs(4, 'berat'), k: 'thud', vol: 0.45 },
        { t: wAbs(5, 'diwariskan'), k: 'thud', vol: 0.35 }, { t: wAbs(6, 'lokal'), k: 'bonk', vol: 0.3 }, { t: wAbs(7, 'ampuh'), k: 'stinger', vol: 0.25 }, { t: wAbs(8, 'komentar'), k: 'pop', vol: 0.3 }] },
  });
})();
