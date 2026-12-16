// L dan Light di Indonesia: video analisis satire, gaya annotated collage, 16:9 (1280 x 720). Potongan kertas berukir di atas peta bintang tua.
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

  // ===== sampul (thumbnail): buka dengan ?cover ======================================================================================
  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g) => { sky(g, 7); night(g, 0.2); land(g, 3, 520); parliament(g, 640, 560, 120);
    magnifier(g, 300, 380, 120, 0.7); board(g, 300, 380, 1, 1, 0); gavel(g, 1000, 420, 120, 0.4);
    g.save(); SH(g, 0.5); text(g, 'L', 300, 150, { font: S, weight: 700, size: 120, align: 'center', color: C.teal }); text(g, 'vs', 640, 150, { font: S, weight: 700, style: 'italic', size: 60, align: 'center', color: C.ink }); text(g, 'LIGHT', 1000, 150, { font: S, weight: 700, size: 110, align: 'center', color: C.red, ls: 6 }); g.restore();
    tag(g, 'bukti', 300, 230, 1, { size: 36, fill: C.teal, color: C.cream, rot: -0.04 }); tag(g, 'vonis sendiri', 1000, 230, 1, { size: 36, fill: C.red, color: C.cream, rot: 0.04 });
    tag(g, 'Keadilan di Indonesia: untuk rakyat atau pejabat?', 640, 650, 1, { size: 36, rot: -0.01 }); stamp(g, 'SATIRE', 1150, 560, 1, 0.18, 34); };

  const L = 330, R = 950;   // dua sisi layar: kiri = cara L, kanan = cara Light
  const SC = {
    // --- BAB 1 pembuka
    s0: (g, k) => { sky(g, 1); night(g, 0.25); land(g, 1, 500); parliament(g, 640, 540, 90); const a = on(k, 'L', 0.4), b = on(k, 'Light', 0.4);
      big(g, 'L', L, 200, 130, a, C.teal); big(g, 'LIGHT', R, 200, 110, b, C.red, { ls: 8 }); big(g, 'vs', 640, 200, 54, Math.min(a, b), C.ink, { style: 'italic' }); tag(g, 'BERITA: INDONESIA', 640, 360, on(k, 'Indonesia'), { size: 32, rot: 0.02 }); },
    s1: (g, k) => { sky(g, 2); magnifier(g, L, 380, 110, 0.6 + Math.sin(k.t) * 0.1); gavel(g, R, 400, 110, Math.max(0, Math.sin(k.t * 3)) * 0.5);
      tag(g, 'benci kejahatan', 640, 200, on(k, 'kejahatan'), { size: 36 }); sideL(g, L, 520, on(k, 'berbeda')); sideK(g, R, 520, on(k, 'berbeda', 0.35, -0.2)); arrow(g, 560, 380, 720, 380, on(k, 'berbeda'), C.red); arrow(g, 720, 380, 560, 380, on(k, 'berbeda'), C.teal); },
    s2: (g, k) => { sky(g, 3); land(g, 2, 520); scales(g, 640, 380, 150, Math.sin(k.t * 1.5) * 0.3 + on(k, 'berpihak') * 0.4, 'rakyat', 'pejabat'); qmark(g, 1060, 320, 220, on(k, 'siapa'), Math.sin(k.t) * 0.06); },
    s3: (g, k) => { sky(g, 4); tag(g, 'SATIRE', 380, 230, on(k, 'satire'), { size: 62, fill: C.teal, color: C.cream, rot: -0.05 }); doc(g, 900, 330, 380, 360, 'CERITA ASLI', 1, { n: 5, rot: 0.03 }); cross(g, 900, 330, 150, on(k, 'menulis'));
      tag(g, 'yang dipinjam: cara berpikir', 420, 420, on(k, 'berpikir'), { size: 34, rot: 0.02 }); },
    s4: (g, k) => { sky(g, 5); ['vonis', 'UU', 'APBN', 'pajak'].forEach((s, i) => doc(g, 280 + i * 240, 330 + (i % 2) * 30, 200, 260, s.toUpperCase(), seg(k.u, 0.2 + i * 0.3, 1 + i * 0.3), { n: 4, rot: (i - 1.5) * 0.04, size: 26 })); stamp(g, 'NYATA', 640, 330, on(k, 'nyata'), -0.12, 70); },
    // --- BAB 2 dua cara
    s5: (g, k) => { sky(g, 6); sideK(g, 640, 140, on(k, 'Light'), 48); stopwatch(g, 360, 400, 110, k.t * 6); gavel(g, 880, 420, 140, on(k, 'hakim') * Math.abs(Math.sin(k.t * 4)) * 0.7);
      tag(g, 'CEPAT', 360, 545, on(k, 'cepat'), { size: 40, fill: C.red, color: C.cream }); tag(g, 'hakim sendiri', 880, 545, on(k, 'hakim'), { size: 36 }); },
    s6: (g, k) => { sky(g, 7); sideL(g, 640, 140, on(k, 'L'), 48); magnifier(g, 400, 400, 120, 0.7); [0, 1, 2].forEach((i) => doc(g, 840 + i * 40, 380 + i * 20, 260, 300, 'BUKTI', seg(k.u, 0.4 + i * 0.3, 1 + i * 0.3), { n: 4, rot: (i - 1) * 0.05 }));
      tag(g, 'terbukti', 400, 540, on(k, 'terbukti'), { size: 38, fill: C.teal, color: C.cream }); stamp(g, 'balas dendam?', 880, 230, on(k, 'balas'), -0.1, 40); },
    s7: (g, k) => { sky(g, 8); flame(g, 330, 470, 90, k.t); sideK(g, 330, 140, on(k, 'Light')); tag(g, 'amarah', 330, 225, on(k, 'amarah'), { size: 38, fill: C.red, color: C.cream });
      bars(g, 820, 520, [120, 200, 160, 240], on(k, 'data', 1.2)); sideL(g, 970, 140, on(k, 'L')); tag(g, 'data + logika', 970, 225, on(k, 'logika'), { size: 34 }); },
    s8: (g, k) => { sky(g, 9); land(g, 4, 500); for (let i = 0; i < 6; i++) person(g, 230 + i * 165, 560, 55, { col: COLS[i % COLS.length], mood: 0.1 }); tag(g, 'UJI', 640, 190, on(k, 'uji'), { size: 60, fill: C.ochre });
      magnifier(g, 220, 230, 60, 0.6); gavel(g, 1060, 240, 60, 0.3); tag(g, 'rakyat', 640, 330, on(k, 'rakyat'), { size: 36, fill: C.teal, color: C.cream }); },
    // --- BAB 3 pajak
    s9: (g, k) => { sky(g, 10); land(g, 1, 520); house(g, 300, 520, 110); tag(g, 'PBB', 300, 330, on(k, 'Pajak'), { size: 40, fill: C.ochre });
      for (let i = 0; i < 5; i++) person(g, 640 + i * 110, 570, 55, { col: COLS[i % COLS.length], mood: -0.6, arms: Math.abs(Math.sin(k.t * 3 + i)) * on(k, 'turun'), sign: i % 2 ? 'TOLAK' : null }); pct(g, 'x2  x3', 900, 230, on(k, 'berlipat'), 90); },
    s10: (g, k) => { sky(g, 11); tag(g, 'PATI', 300, 200, on(k, 'Pati'), { size: 56, fill: C.cream }); const v = Math.round(250 * on(k, 'dua', 1.8)); pct(g, v + '%', 640, 380, on(k, 'dua'), 160); stamp(g, 'DIBATALKAN', 900, 520, on(k, 'dibatalkan'), -0.14, 56); },
    s11: (g, k) => { sky(g, 12); laptop(g, 420, 470, 150, seg(k.u, 0.3, 2)); bag(g, 860, 470, 90, C.ochre); tag(g, 'marketplace', 420, 210, on(k, 'marketplace'), { size: 40 });
      for (let i = 0; i < 4; i++) { const f = ((k.t * 0.8 + i / 4) % 1); coin(g, 640 + f * 240, 430 - Math.sin(f * Math.PI) * 120, 22); } tag(g, 'pajak', 1020, 300, on(k, 'pajak'), { size: 34, fill: C.red, color: C.cream }); },
    s12: (g, k) => { sky(g, 13); doc(g, 380, 360, 360, 440, 'UU PAJAK', 1, { n: 6, rot: -0.02 }); court(g, 900, 540, 110, 'PENGADILAN'); stamp(g, 'PIDANA', 380, 400, on(k, 'dipidana'), -0.15, 56);
      tag(g, 'penjara', 900, 220, on(k, 'penjara'), { size: 42, fill: C.navy, color: C.cream }); },
    s13: (g, k) => { sky(g, 14); land(g, 5, 520); const r = on(k, 'dikejar', 0.8); person(g, 260 + r * 160, 560, 60, { col: C.teal, mood: -0.7, arms: 0.5 }); tag(g, 'telat bayar', 260, 330, on(k, 'telat'), { size: 32 });
      suit(g, 950, 560, 90, { nod: Math.sin(k.t * 2) * 0.3, hold: '???' }); bag(g, 1100, 560, 60); qmark(g, 950, 240, 140, on(k, 'mencuri'), 0.08); },
    // --- BAB 4 koruptor & UU
    s14: (g, k) => { sky(g, 15); tag(g, 'ICW, data 2024', 640, 160, on(k, 'Indonesia'), { size: 34 }); stopwatch(g, 360, 400, 120, on(k, 'tiga', 1.4) * 4); big(g, '3 th 3 bln', 820, 420, 92, on(k, 'tiga'), C.red); tag(g, 'rata-rata vonis koruptor', 820, 520, on(k, 'vonis'), { size: 30 }); },
    s15: (g, k) => { sky(g, 16); court(g, 360, 560, 120, 'MA'); scales(g, 880, 360, 130, -0.5 * on(k, 'ringan'), '', ''); stamp(g, 'RINGAN', 880, 520, on(k, 'ringan'), -0.12, 64); },
    s16: (g, k) => { sky(g, 17); land(g, 2, 520); parliament(g, 640, 560, 110); doc(g, 640, 250, 520, 220, 'UU PERAMPASAN ASET', seg(k.u, 0.3, 1.5), { n: 3, size: 30 }); tag(g, '19 Nov 2026', 1040, 360, on(k, '19'), { size: 36, fill: C.ochre }); stamp(g, 'SAH', 640, 260, on(k, 'mengesahkan'), -0.1, 60); },
    s17: (g, k) => { sky(g, 18); doc(g, 640, 360, 620, 440, 'PASAL-PASAL', 1, { n: 8, size: 30 }); check(g, 380, 230, 50, on(k, 'bagus'), C.teal);
      const h = on(k, 'hilang', 0.6); tag(g, 'harta tidak wajar', 640 + h * 500, 380 - h * 260, on(k, 'harta') * (1 - h * 0.6), { size: 36, fill: C.red, color: C.cream, rot: h * 0.6 }); stamp(g, 'HILANG', 640, 420, on(k, 'hilang'), -0.1, 64); },
    s18: (g, k) => { sky(g, 19); suit(g, 300, 570, 100, { nod: 0.2 }); note(g, 560, 300, 70, -0.1, 'GAJI'); tag(g, 'segini', 560, 400, on(k, 'segini'), { size: 34 });
      const q = on(k, 'segitu', 0.8); house(g, 850, 560, 80); car(g, 1080, 590, 1.3, C.red); bag(g, 950, 420, 60 * (0.5 + q)); tag(g, 'segitu?!', 960, 230, q, { size: 46, fill: C.red, color: C.cream }); },
    s19: (g, k) => { sky(g, 20); arrow(g, 520, 330, 220, 330, on(k, 'surut'), C.ink, 7); cross(g, 360, 330, 70, on(k, 'surut', 0.4, -0.3)); tag(g, 'tidak berlaku surut', 360, 220, on(k, 'surut'), { size: 32 });
      pct(g, 'min. Rp1 M', 900, 360, on(k, 'miliar'), 80, C.red); tag(g, 'tanpa putusan pidana', 900, 470, on(k, 'putusan'), { size: 30 }); },
    s20: (g, k) => { sky(g, 21); land(g, 3, 520); court(g, 900, 560, 130, 'MK'); for (let i = 0; i < 5; i++) person(g, 180 + i * 95, 570, 50, { col: COLS[i % COLS.length], arms: 0.4, sign: i === 2 ? 'GUGAT' : null }); tag(g, 'ICW + koalisi sipil', 380, 250, on(k, 'ICW'), { size: 34 }); arrow(g, 560, 430, 780, 430, on(k, 'gugatan', 0.8), C.red); },
    // --- BAB 5 MBG, Kopdes, defisit
    s21: (g, k) => { sky(g, 22); doc(g, 640, 350, 480, 420, 'APBN 2026', seg(k.u, 0.2, 1.4), { n: 7, size: 40 }); },
    s22: (g, k) => { sky(g, 23); const q = on(k, 'tujuh', 1.6); big(g, 'Rp' + Math.round(734 * q) + ' T', 640, 280, 120, on(k, 'tujuh'), C.red); tag(g, 'proyeksi defisit', 640, 380, on(k, 'defisit'), { size: 36 }); tag(g, '± 2,85% PDB', 640, 470, on(k, 'dua'), { size: 40, fill: C.ochre }); },
    s23: (g, k) => { sky(g, 24); land(g, 4, 530); plate(g, 360, 380, 120 * on(k, 'Makan', 0.6) + 1); tag(g, 'Makan Bergizi Gratis', 360, 200, on(k, 'Makan'), { size: 32 }); shop(g, 920, 520, 130, 'KOPDES'); tag(g, 'Koperasi Desa Merah Putih', 920, 250, on(k, 'Koperasi'), { size: 30 }); },
    s24: (g, k) => { sky(g, 25); tag(g, 'ekonom (mis. INDEF)', 640, 160, on(k, 'Sejumlah'), { size: 36 }); bars(g, 420, 560, [260, 180], 1, ['MBG', 'Kopdes'], [C.ochre, C.red]); const s = on(k, 'memangkas', 0.5);
      g.save(); g.strokeStyle = C.ink; g.lineWidth = 4; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(380, 420); g.lineTo(380 + 260 * s, 420); g.stroke(); g.restore(); tag(g, 'pangkas?', 940, 400, s, { size: 44, fill: C.red, color: C.cream, rot: 0.05 }); },
    s25: (g, k) => { sky(g, 26); suit(g, 360, 570, 100, { arms: on(k, 'membantah', 0.6), col: C.navy }); tag(g, 'Menkeu', 360, 250, on(k, 'Menteri'), { size: 34 }); bubble(g, 860, 320, 440, 160, 'defisit < 3%', on(k, 'membantah'), { size: 46, color: C.teal }); },
    s26: (g, k) => { sky(g, 27); parliament(g, 360, 560, 90); bubble(g, 860, 300, 520, 160, 'salahnya apa?', on(k, 'balik'), { size: 44 }); tag(g, 'klaim: hemat ratusan triliun', 860, 470, on(k, 'berhemat'), { size: 32, fill: C.teal, color: C.cream }); tag(g, 'klaim Presiden', 360, 230, on(k, 'Presiden'), { size: 32 }); },
    s27: (g, k) => { sky(g, 28); plate(g, 300, 400, 90); shop(g, 560, 480, 90, 'KOPDES'); check(g, 430, 230, 50, on(k, 'boleh'), C.teal); magnifier(g, 950, 380, 130 * on(k, 'pengawasan', 0.6) + 1, 0.7); tag(g, 'pengawasan', 950, 200, on(k, 'pengawasan'), { size: 40, fill: C.teal, color: C.cream }); },
    // --- BAB 6 cara Light
    s28: (g, k) => { sky(g, 29); redworld(g, 0.15); sideK(g, 640, 220, on(k, 'Light'), 56); tag(g, 'jawaban sederhana', 640, 400, on(k, 'sederhana'), { size: 40 }); },
    s29: (g, k) => { sky(g, 30); redworld(g, 0.2); court(g, 640, 540, 120, 'SISTEM'); const q = on(k, 'lewati', 0.8); arrow(g, 160, 300, 160 + 960 * q, 300 - Math.sin(q * Math.PI) * 120, q, C.red, 8); tag(g, 'busuk?', 640, 200, on(k, 'busuk'), { size: 40 }); },
    s30: (g, k) => { sky(g, 31); redworld(g, 0.2); for (let i = 0; i < 4; i++) { const x = 220 + i * 260; suit(g, x, 560, 70); cross(g, x, 440, 60, on(k, 'menghukumnya', 0.3, -i * 0.25)); } magnifier(g, 480 + Math.sin(k.t * 1.5) * 260, 330, 70, 0.6); stamp(g, 'DIVONIS SENDIRI', 640, 220, on(k, 'sendiri'), -0.1, 48); },
    s31: (g, k) => { sky(g, 32); redworld(g, 0.25); ['sidang', 'pengacara', 'banding'].forEach((s, i) => { const q = on(k, s, 0.35); tag(g, s, 260 + i * 380, 360, q, { size: 44 }); cross(g, 260 + i * 380, 360, 90, on(k, s, 0.3, -0.3)); }); },
    s32: (g, k) => { sky(g, 33); land(g, 2, 520); for (let i = 0; i < 7; i++) person(g, 160 + i * 160, 570, 55, { col: COLS[i % COLS.length], mood: 0.4, arms: on(k, 'bertepuk') * Math.abs(Math.sin(k.t * 8 + i)) }); tag(g, 'memuaskan?', 640, 230, on(k, 'memuaskan'), { size: 44, fill: C.ochre }); },
    // --- BAB 7 jawaban L
    s33: (g, k) => { sky(g, 34); sideL(g, 640, 160, on(k, 'L'), 50); doc(g, 640, 400, 420, 300, 'TUDUHAN', 1, { n: 5 }); stamp(g, 'SALAH?', 640, 400, on(k, 'salah'), -0.12, 64); qmark(g, 1040, 380, 160, on(k, 'menanggung'), 0.1); },
    s34: (g, k) => { sky(g, 35); land(g, 3, 520); person(g, 400, 570, 80, { col: C.teal, mood: -0.8 }); tag(g, 'orang jujur', 400, 300, on(k, 'jujur'), { size: 38 });
      for (let i = 0; i < 6; i++) { const q = on(k, 'sasaran', 0.8); arrow(g, 1200, 200 + i * 60, lerp(1200, 520, q), lerp(200 + i * 60, 420, q), q, C.red, 4); } tag(g, 'salah sasaran', 950, 150, on(k, 'sasaran'), { size: 34, fill: C.red, color: C.cream }); },
    s35: (g, k) => { sky(g, 36); suit(g, 330, 570, 90); eye(g, 330, 250, 60, 1 - on(k, 'marah') * 0.6); tag(g, 'tak diawasi', 330, 360, on(k, 'marah'), { size: 32 }); gavel(g, 900, 460, 150, Math.abs(Math.sin(k.t * 3)) * 0.6);
      tag(g, 'LEBIH tak diawasi', 900, 220, on(k, 'diawasi', 0.35, 0.05, 1), { size: 40, fill: C.red, color: C.cream }); },
    s36: (g, k) => { sky(g, 37); const q = on(k, 'tiraninya', 0.8); gavel(g, 640, 430, 120 + 80 * q, 0.5 * Math.sin(k.t * 2)); tag(g, 'HARI INI: lawan tirani', 340, 200, on(k, 'tirani'), { size: 34, fill: C.teal, color: C.cream }); tag(g, 'BESOK: jadi tiraninya', 940, 200, q, { size: 34, fill: C.red, color: C.cream }); redworld(g, 0.25 * q); },
    s37: (g, k) => { sky(g, 38); night(g, 0.4 * on(k, 'berakhir', 1.2)); land(g, 4, 520); const q = on(k, 'jalan', 1.6); g.save(); g.strokeStyle = C.ink; g.lineWidth = 5; g.setLineDash([18, 12]); g.beginPath(); g.moveTo(140, 600); g.quadraticCurveTo(640, 300, 640 + 400 * q, 560); g.stroke(); g.restore();
      cross(g, 1040, 560, 60, on(k, 'berakhir')); tag(g, 'buntu', 1040, 440, on(k, 'berakhir'), { size: 36, fill: C.navy, color: C.cream }); },
    // --- BAB 8 yang akan dilakukan L
    s38: (g, k) => { sky(g, 39); sideL(g, 640, 150, on(k, 'L'), 50); [0, 1, 2, 3].forEach((i) => doc(g, 300 + i * 40, 420 + i * 12, 300, 300, 'LAPORAN', 1, { n: 5, rot: (i - 1.5) * 0.04 })); tag(g, 'membosankan', 380, 230, on(k, 'membosankan'), { size: 34 }); stamp(g, 'AMPUH', 920, 400, on(k, 'ampuh'), -0.12, 72); },
    s39: (g, k) => { sky(g, 40); board(g, 480, 380, 640, 400, seg(k.u, 0.3, 4.5), ['LHKPN', 'gaji', 'aset', 'usaha', 'janggal']); magnifier(g, 480 + Math.sin(k.t) * 180, 340, 60, 0.7); arrow(g, 830, 380, 980, 380, on(k, 'menyerahkan', 0.6), C.teal, 6); court(g, 1100, 520, 80, 'LEMBAGA'); },
    s40: (g, k) => { sky(g, 41); land(g, 5, 520); for (let i = 0; i < 4; i++) shop(g, 220 + i * 280, 540 - (i % 2) * 20, 70, 'DESA ' + (i + 1)); const q = on(k, 'mengalir', 2.4); for (let i = 0; i < 12; i++) { const f = (q * 3 + i / 12) % 1; if (q > 0) coin(g, 120 + f * 1040, 300 + Math.sin(f * 9) * 30, 16); }
      tag(g, 'MBG + Kopdes', 640, 190, on(k, 'MBG'), { size: 36 }); },
    s41: (g, k) => { sky(g, 42); court(g, 680, 560, 140, 'MK'); doc(g, 230, 330, 240, 300, 'GUGATAN', seg(k.u, 0.2, 1.2), { n: 4, rot: -0.05 }); sideL(g, 1000, 260, on(k, 'mengawal'), 36); },
    s42: (g, k) => { sky(g, 43); laptop(g, 640, 470, 190, on(k, 'membuka', 2)); sideK(g, 300, 200, on(k, 'Light'), 36); cross(g, 980, 230, 50, on(k, 'menghukum')); tag(g, 'menghukum', 980, 320, on(k, 'menghukum'), { size: 30 }); tag(g, 'TRANSPARANSI', 640, 160, on(k, 'transparansi'), { size: 48, fill: C.teal, color: C.cream }); },
    // --- BAB 9 penutup
    s43: (g, k) => { sky(g, 44); magnifier(g, 640, 360, 130, 0.7); cross(g, 640, 360, 160, on(k, 'pintar', 0.4, -0.2)); tag(g, 'paling pintar', 640, 580, on(k, 'pintar'), { size: 38 }); },
    s44: (g, k) => { sky(g, 45); gavel(g, 640, 400, 140, 0.3); cross(g, 640, 360, 160, on(k, 'hakim', 0.4, -0.2)); tag(g, 'paling berani jadi hakim', 640, 590, on(k, 'hakim'), { size: 36 }); },
    s45: (g, k) => { sky(g, 46); land(g, 1, 520); parliament(g, 640, 560, 110); for (let i = 0; i < 6; i++) eye(g, 200 + i * 176, 220 + (i % 2) * 40, 40, on(k, 'diawasi', 0.4, 0.2 - i * 0.12)); tag(g, 'yang berkuasa', 640, 340, on(k, 'berkuasa'), { size: 38, fill: C.red, color: C.cream }); },
    s46: (g, k) => { sky(g, 47); magnifier(g, L, 380, 110, 0.7); gavel(g, R, 400, 110, 0.3); big(g, 'L', L, 160, 110, on(k, 'L'), C.teal); big(g, 'LIGHT', R, 160, 96, on(k, 'Light'), C.red, { ls: 6 }); big(g, '?', 640, 400, 160, on(k, 'memilih')); },
    s47: (g, k) => { sky(g, 48); bubble(g, 640, 340, 700, 200, 'L atau LIGHT?', on(k, 'Tulis'), { size: 64 }); tag(g, 'kolom komentar', 640, 560, on(k, 'komentar'), { size: 40, fill: C.ochre }); },
  };

  RS.define({
    open: 0.25, creep: 0.045,
    scenes: STORY.beats.map((b) => (b.card ? chapterCard : SC[b.id])),
    transition: 'page', transDur: 0.5,
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 80, ui: 'snap', cut: 'swish', bed: 0.2,
      extra: [
        ...STORY.beats.map((b, i) => (b.card ? { t: b.t + 0.15, k: 'thud', vol: 0.45 } : null)).filter(Boolean),
        { t: wAbs(0, 'L') - 0.1, k: 'stinger', vol: 0.35 }, { t: wAbs(3, 'satire'), k: 'pop', vol: 0.3 }, { t: wAbs(4, 'nyata'), k: 'thud', vol: 0.5 },
        { t: wAbs(6, 'hakim'), k: 'thud', vol: 0.5 }, { t: wAbs(7, 'balas'), k: 'bonk', vol: 0.3 }, { t: wAbs(12, 'persen') - 0.6, k: 'riser', dur: 0.8, vol: 0.3 }, { t: wAbs(12, 'dibatalkan'), k: 'thud', vol: 0.5 },
        { t: wAbs(14, 'penjara'), k: 'thud', vol: 0.55 }, { t: wAbs(15, 'mencuri'), k: 'stinger', vol: 0.3 }, { t: wAbs(18, 'ringan'), k: 'bonk', vol: 0.35 }, { t: wAbs(19, 'mengesahkan'), k: 'thud', vol: 0.55 },
        { t: wAbs(20, 'hilang'), k: 'whoosh', dur: 0.35, up: true, vol: 0.35 }, { t: wAbs(21, 'segitu'), k: 'sparkle', vol: 0.3 }, { t: wAbs(22, 'miliar'), k: 'thud', vol: 0.45 }, { t: wAbs(23, 'Konstitusi'), k: 'chime', notes: [64, 67, 72], vol: 0.3 },
        { t: wAbs(26, 'tujuh') - 0.2, k: 'riser', dur: 1.4, vol: 0.3 }, { t: wAbs(28, 'memangkas'), k: 'snap', vol: 0.4 }, { t: wAbs(29, 'membantah'), k: 'pop', vol: 0.35 }, { t: wAbs(31, 'pengawasan'), k: 'chime', notes: [67, 72, 76], vol: 0.3 },
        { t: wAbs(34, 'lewati'), k: 'whoosh', dur: 0.4, up: true, vol: 0.4 }, { t: wAbs(35, 'sendiri'), k: 'thud', vol: 0.55 }, { t: wAbs(36, 'sidang'), k: 'bonk', vol: 0.3 }, { t: wAbs(36, 'pengacara'), k: 'bonk', vol: 0.3 }, { t: wAbs(36, 'banding'), k: 'bonk', vol: 0.3 },
        { t: wAbs(39, 'salah'), k: 'stinger', vol: 0.3 }, { t: wAbs(42, 'tiraninya') - 0.3, k: 'rumble', dur: 1.8, vol: 0.3 }, { t: wAbs(43, 'berakhir'), k: 'boom', size: 0.5, vol: 0.35 },
        { t: wAbs(45, 'ampuh'), k: 'stinger', vol: 0.3 }, { t: wAbs(48, 'Konstitusi'), k: 'chime', notes: [64, 67, 72], vol: 0.3 }, { t: wAbs(49, 'transparansi'), k: 'sparkle', vol: 0.35 },
        { t: wAbs(53, 'diawasi'), k: 'chime', notes: [67, 72, 79], vol: 0.3 }, { t: wAbs(54, 'Light'), k: 'stinger', vol: 0.3 }, { t: wAbs(55, 'komentar'), k: 'pop', vol: 0.35 }] },
  });
})();
