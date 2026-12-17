// Angela: Jiwa di Dalam Boneka. Dokumenter lore fan-made, gaya annotated collage, 16:9 (1280 x 720). Potongan kertas berukir di atas peta bintang tua.
// Palet, ukiran, kotak deteksi dan caption mengikuti pack collage-annotated; semua figur dan bangunan orisinal, tanpa aset atau desain resmi MLBB.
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

  // ===== helper khusus video ini (semua orisinal) ==================================================================================
  // Angela digambar sebagai boneka kertas orisinal TANPA wajah: kepala porselen polos dengan jahitan, gaun lavender, sendi perak,
  // kunci putar kuningan di punggung, hati merah muda bercahaya di dada. Tanpa telinga kelinci, tanpa kostum atau aset resmi.
  const P = { pink: '#d9798a', lav: '#9a86b8', silver: '#c3c6cf', glow: '255,150,170', brass: '#c9a24a', coat: '#ece6d8', dark: '#2b2f3a' };
  const cold = (g, a) => { g.save(); g.fillStyle = `rgba(60,90,130,${a})`; g.globalCompositeOperation = 'multiply'; g.fillRect(0, 0, W, H); g.restore(); };
  const dawn = (g, a) => { const gr = g.createLinearGradient(0, 0, 0, H * 0.7); gr.addColorStop(0, `rgba(240,150,120,${a})`); gr.addColorStop(1, 'rgba(240,200,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
  const fog = (g, y, a, t) => { for (let i = 0; i < 4; i++) { const x = ((t * 18 * (i % 2 ? 1 : -1) + i * 230) % (W + 400)) - 200; const gr = g.createRadialGradient(x, y + i * 40, 10, x, y + i * 40, 260); gr.addColorStop(0, `rgba(240,232,215,${a})`); gr.addColorStop(1, 'rgba(240,232,215,0)'); g.fillStyle = gr; g.fillRect(x - 260, y + i * 40 - 260, 520, 520); } };
  const rain = (g, t, a = 0.5) => { g.save(); g.strokeStyle = `rgba(200,215,235,${a})`; g.lineWidth = 2; const r = rng(5); for (let i = 0; i < 70; i++) { const x = r() * (W + 200) - 100, y = ((r() * H + t * 900) % (H + 100)) - 50; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 40); g.stroke(); } g.restore(); };
  const flash = (g, q) => { if (q <= 0 || q >= 1) return; g.fillStyle = `rgba(255,250,230,${0.65 * (1 - q)})`; g.fillRect(0, 0, W, H); };

  /** hati bercahaya; glow 0..1 (0 = padam), berdenyut pelan */
  const heart = (g, x, y, r, glow = 1, t = 0) => { r *= 1 + 0.06 * Math.sin(t * 4) * glow;
    if (glow > 0.02) { const gr = g.createRadialGradient(x, y, 0, x, y, r * 4.5); gr.addColorStop(0, `rgba(${P.glow},${0.6 * glow})`); gr.addColorStop(1, `rgba(${P.glow},0)`); g.fillStyle = gr; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); }
    const p = new Path2D(); p.moveTo(x, y + r * 0.9); p.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.6, y - r * 1.15, x, y - r * 0.4); p.bezierCurveTo(x + r * 0.6, y - r * 1.15, x + r * 1.5, y - r * 0.1, x, y + r * 0.9); p.closePath();
    g.save(); SH(g, 0.3); g.fillStyle = glow > 0.05 ? P.pink : '#8a6a70'; g.fill(p); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(p); };
  /** boneka kertas orisinal, kaki di (x, y). glow = nyala hati, arms 0..1, walk = berjalan, parts 0..1 = dirakit */
  const doll = (g, x, y, s, { glow = 1, t = 0, arms = 0, walk = 0, dir = 1, parts = 1, dim = 0 } = {}) => {
    const bob = walk ? Math.abs(Math.sin(t * 5)) * 0.05 * s : Math.sin(t * 1.6) * 0.015 * s, fy = (i) => (1 - clamp(parts * 4 - i)) * -0.9 * s, fa = (i) => clamp(parts * 4 - i);
    g.save(); g.translate(x, y - bob); g.scale(dir, 1); if (dim) g.globalAlpha *= 1 - dim;
    g.lineCap = 'round';
    g.save(); g.globalAlpha *= fa(0); g.translate(0, fy(0));
    for (const d of [-1, 1]) { const sw = walk ? Math.sin(t * 5 + (d > 0 ? Math.PI : 0)) * 0.13 * s : 0; g.strokeStyle = '#e8dcc4'; g.lineWidth = s * 0.09; g.beginPath(); g.moveTo(d * 0.14 * s, -0.55 * s); g.lineTo(d * 0.16 * s + sw, -0.03 * s); g.stroke(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke(); disc(g, d * 0.15 * s + sw * 0.5, -0.29 * s, s * 0.045, P.silver); RS.rr(g, d * 0.16 * s + sw - 0.07 * s, -0.06 * s, 0.14 * s, 0.07 * s, 3, '#5a3b26'); }
    g.restore();
    g.save(); g.globalAlpha *= fa(1); g.translate(0, fy(1));
    for (const d of [-1, 1]) { const a = lerp(0.35, 2.2, arms) * d, ax = d * 0.24 * s, ay = -1.05 * s, ex = ax + Math.sin(a) * 0.5 * s, ey = ay - Math.cos(a) * 0.5 * s * (arms > 0.5 ? 1 : -1); g.strokeStyle = '#e8dcc4'; g.lineWidth = s * 0.075; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex, ey); g.stroke(); disc(g, (ax + ex) / 2, (ay + ey) / 2, s * 0.04, P.silver); disc(g, ex, ey, s * 0.05, '#f3e9d6'); }
    const dress = RS.poly([[-0.19 * s, -1.17 * s], [0.19 * s, -1.17 * s], [0.44 * s, -0.5 * s], [-0.44 * s, -0.5 * s]]); cut(g, dress, P.lav, [-0.1 * s, 0.44 * s, -1.2 * s, -0.5 * s], s * 0.1);
    g.fillStyle = C.cream; g.beginPath(); g.moveTo(-0.19 * s, -1.17 * s); g.lineTo(0.19 * s, -1.17 * s); g.lineTo(0, -1.02 * s); g.closePath(); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke();
    g.strokeStyle = P.brass; g.lineWidth = s * 0.035; g.beginPath(); g.moveTo(-0.2 * s, -0.95 * s); g.lineTo(-0.36 * s, -0.95 * s); g.stroke(); g.fillStyle = P.brass; for (const dy of [-1, 1]) { g.beginPath(); g.ellipse(-0.4 * s, -0.95 * s + dy * 0.06 * s, 0.05 * s, 0.07 * s, 0, 0, 7); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke(); }
    g.restore();
    g.save(); g.globalAlpha *= fa(2); g.translate(0, fy(2));
    const hy = -1.42 * s, head = new Path2D(); head.arc(0, hy, 0.26 * s, 0, 7); cut(g, head, '#f3e9d6', [0, 0.26 * s, hy - 0.26 * s, hy + 0.26 * s], s * 0.08);
    g.strokeStyle = 'rgba(51,38,28,.7)'; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.beginPath(); g.arc(0, hy, 0.19 * s, -0.4, 1.0); g.stroke(); g.setLineDash([]);
    g.restore();
    g.restore();
    if (parts > 0.75) heart(g, x, y - bob - 0.93 * s, 0.085 * s, glow * clamp((parts - 0.75) * 4) * (1 - dim), t);
  };
  /** benang perak yang terjulur dari (x0,y0) ke (x1,y1) */
  const thread = (g, x0, y0, x1, y1, q = 1, t = 0, col = '#eef1f6') => { if (q <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = 2.5; g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 8; g.beginPath(); const n = 40, m = Math.round(n * clamp(q));
    for (let i = 0; i <= m; i++) { const f = i / n, px = lerp(x0, x1, f), py = lerp(y0, y1, f) + Math.sin(f * 9 + t * 3) * 7 * Math.sin(f * Math.PI); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); };
  /** ilmuwan tanpa wajah: jas lab, rambut abu, kacamata bundar. coat = warna jas */
  const sci = (g, x, y, s, { dir = 1, t = 0, walk = 0, arm = 0, coat = P.coat, hair = '#8a8a8a' } = {}) => { const b = walk ? Math.abs(Math.sin(t * 4)) * 0.04 * s : 0;
    g.save(); g.translate(x, y - b); g.scale(dir, 1); g.fillStyle = '#2a211a'; for (const d of [-1, 1]) { const sw = walk ? Math.sin(t * 4 + (d > 0 ? Math.PI : 0)) * 0.1 * s : 0; g.fillRect(d * 0.18 * s - 0.1 * s + sw, -0.35 * s, 0.2 * s, 0.35 * s); }
    const coatP = RS.poly([[-0.5 * s, -0.25 * s], [0.5 * s, -0.25 * s], [0.38 * s, -1.4 * s], [-0.38 * s, -1.4 * s]]); cut(g, coatP, coat, [0, 0.5 * s, -1.4 * s, -0.25 * s], s * 0.12);
    g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -1.38 * s); g.lineTo(0, -0.3 * s); g.stroke();
    g.strokeStyle = coat; g.lineWidth = s * 0.16; g.lineCap = 'round'; const a = lerp(0.3, 1.6, arm); g.beginPath(); g.moveTo(0.36 * s, -1.2 * s); g.lineTo(0.36 * s + Math.sin(a) * 0.65 * s, -1.2 * s + Math.cos(a) * 0.65 * s); g.stroke();
    disc(g, 0.36 * s + Math.sin(a) * 0.7 * s, -1.2 * s + Math.cos(a) * 0.7 * s, s * 0.08, '#e4d2ad');
    const hy = -1.8 * s, head = new Path2D(); head.ellipse(0, hy, 0.32 * s, 0.38 * s, 0, 0, 7); cut(g, head, '#e4d2ad', [0, 0.32 * s, hy - 0.38 * s, hy + 0.38 * s], s * 0.1);
    g.fillStyle = hair; g.beginPath(); g.ellipse(0, hy - 0.24 * s, 0.35 * s, 0.17 * s, 0, Math.PI, 0); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = Math.max(1.5, s * 0.03); for (const d of [-1, 1]) { g.beginPath(); g.arc(d * 0.13 * s + 0.04 * s, hy, 0.09 * s, 0, 7); g.stroke(); }
    g.restore(); };
  /** ilmuwan jahat: jas gelap */
  const badSci = (g, x, y, s, o = {}) => sci(g, x, y, s, { coat: '#4a4f5e', hair: '#2a2326', ...o });
  /** gedung laboratorium kertas. dark = versi gelap, label = plat nama */
  const lab = (g, x, y, s, { label = '1718', dark = 0, t = 0 } = {}) => {
    for (let i = 0; i < 4; i++) { const f = (t * 0.25 + i / 4) % 1; g.fillStyle = `rgba(90,80,70,${0.35 * (1 - f)})`; g.beginPath(); g.arc(x + 1.2 * s + f * 30, y - 1.75 * s - f * 1.3 * s, (0.12 + f * 0.3) * s, 0, 7); g.fill(); }
    const ch = RS.poly([[x + 1.1 * s, y - 1.3 * s], [x + 1.1 * s, y - 1.8 * s], [x + 1.3 * s, y - 1.8 * s], [x + 1.3 * s, y - 1.3 * s]]); cut(g, ch, '#6b4630', [x + 1.1 * s, x + 1.3 * s, y - 1.8 * s, y - 1.3 * s], 5);
    const b = RS.poly([[x - 1.6 * s, y], [x - 1.6 * s, y - 1.3 * s], [x + 1.6 * s, y - 1.3 * s], [x + 1.6 * s, y]]); cut(g, b, dark ? '#6c7080' : '#d9d2c0', [x, x + 1.6 * s, y - 1.3 * s, y], s * 0.14);
    const tw = RS.poly([[x - 0.5 * s, y - 1.3 * s], [x - 0.5 * s, y - 2.2 * s], [x + 0.5 * s, y - 2.2 * s], [x + 0.5 * s, y - 1.3 * s]]); cut(g, tw, dark ? '#585c6b' : '#c9c1ad', [x, x + 0.5 * s, y - 2.2 * s, y - 1.3 * s], s * 0.12);
    const d = new Path2D(); d.arc(x, y - 2.2 * s, 0.5 * s, Math.PI, 0); d.closePath(); cut(g, d, C.teal, [x, x + 0.5 * s, y - 2.7 * s, y - 2.2 * s], 8);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const wx = x - 1.42 * s + i * 0.52 * s, wy = y - 1.08 * s + j * 0.48 * s; g.fillStyle = dark && (i * 3 + j + Math.floor(t * 1.5)) % 4 === 0 ? '#c94a3a' : dark ? '#1c2230' : '#2b3346'; g.fillRect(wx, wy, 0.22 * s, 0.26 * s); }
    if (label) tag(g, label, x, y - 1.75 * s, 1, { size: s * 0.26, fill: C.cream }); };
  /** labu kimia berbuih */
  const flask = (g, x, y, s, col = C.teal, t = 0) => { const p = new Path2D(); p.moveTo(x - 0.12 * s, y - s); p.lineTo(x - 0.12 * s, y - 0.55 * s); p.lineTo(x - 0.45 * s, y); p.lineTo(x + 0.45 * s, y); p.lineTo(x + 0.12 * s, y - 0.55 * s); p.lineTo(x + 0.12 * s, y - s); p.closePath();
    g.save(); SH(g, 0.3); g.fillStyle = 'rgba(230,240,240,.75)'; g.fill(p); g.restore(); g.save(); g.clip(p); g.fillStyle = col; g.fillRect(x - 0.5 * s, y - 0.42 * s, s, 0.42 * s); for (let i = 0; i < 4; i++) { const f = (t * 0.8 + i * 0.27) % 1; disc(g, x + Math.sin(i * 3) * 0.2 * s, y - 0.1 * s - f * 0.85 * s, 0.04 * s, 'rgba(255,255,255,.75)'); } g.restore(); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke(p); };
  /** pemburu: bentuk geometris orisinal dengan celah mata merah. shape 0 = runcing, 1 = kotak. Hanya diberi tag nama. */
  const hunter = (g, x, y, s, { label = '', shape = 0, eye = 1, alpha = 1 } = {}) => { if (alpha <= 0) return; g.save(); g.globalAlpha *= clamp(alpha);
    const p = shape ? RS.poly([[x - 0.5 * s, y], [x - 0.55 * s, y - 1.0 * s], [x - 0.3 * s, y - 1.35 * s], [x + 0.3 * s, y - 1.35 * s], [x + 0.55 * s, y - 1.0 * s], [x + 0.5 * s, y]]) : RS.poly([[x - 0.45 * s, y], [x - 0.3 * s, y - 1.3 * s], [x, y - 1.75 * s], [x + 0.3 * s, y - 1.3 * s], [x + 0.45 * s, y]]);
    cut(g, p, P.dark, [x, x + 0.55 * s, y - 1.75 * s, y], s * 0.1); g.save(); g.shadowColor = `rgba(230,40,30,${eye})`; g.shadowBlur = 14 * eye; g.fillStyle = '#d8261d'; g.fillRect(x - 0.22 * s, y - (shape ? 1.05 : 1.3) * s, 0.44 * s, 0.06 * s); g.restore();
    if (label) tag(g, label, x, y - (shape ? 1.35 : 1.75) * s - 40, 1, { size: Math.max(22, s * 0.2), fill: C.red, color: C.cream }); g.restore(); };
  /** kapsul terbang kertas; fire = nyala pendorong */
  const capsule = (g, x, y, s, rot = 0, { fire = 0, t = 0, smoke = 0 } = {}) => { g.save(); g.translate(x, y); g.rotate(rot);
    if (fire > 0) { g.save(); g.translate(0, 0.8 * s); g.rotate(Math.PI); flame(g, 0, 0, 0.55 * s * fire, t); g.restore(); }
    if (smoke > 0) for (let i = 0; i < 5; i++) { const f = (t * 0.7 + i / 5) % 1; g.fillStyle = `rgba(60,55,50,${0.4 * smoke * (1 - f)})`; g.beginPath(); g.arc(Math.sin(i * 2) * 0.2 * s, 0.9 * s + f * 1.6 * s, (0.15 + f * 0.35) * s, 0, 7); g.fill(); }
    for (const d of [-1, 1]) { const f = RS.poly([[d * 0.4 * s, 0.35 * s], [d * 0.75 * s, 0.85 * s], [d * 0.3 * s, 0.7 * s]]); cut(g, f, C.red, [-0.75 * s, 0.75 * s, 0.3 * s, 0.9 * s], 6); }
    const b = new Path2D(); b.ellipse(0, 0, 0.48 * s, 0.85 * s, 0, 0, 7); cut(g, b, '#d9d2c0', [0, 0.48 * s, -0.85 * s, 0.85 * s], s * 0.1);
    const w = new Path2D(); w.arc(0, -0.25 * s, 0.22 * s, 0, 7); g.fillStyle = '#9fc6d6'; g.fill(w); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke(w); g.restore(); heart(g, x + Math.sin(rot) * 0.25 * s, y - Math.cos(rot) * 0.25 * s, 0.07 * s, 1, t); };
  /** petir zig-zag; q = muncul */
  const bolt = (g, x, y, len, q, seed = 1) => { if (q <= 0) return; const r = rng(seed), pts = [[x, y]]; let cx = x, cy = y; for (let i = 0; i < 7; i++) { cx += (r() - 0.5) * 90; cy += len / 7; pts.push([cx, cy]); }
    g.save(); g.globalAlpha = clamp(q * 3) * (q > 0.7 ? clamp((1 - q) * 3.3) : 1); g.strokeStyle = '#fff6c8'; g.shadowColor = 'rgba(255,240,180,.95)'; g.shadowBlur = 24; g.lineWidth = 9; g.lineJoin = 'round'; g.beginPath(); pts.slice(0, 1 + Math.ceil(7 * clamp(q * 4))).forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke(); g.shadowBlur = 0; g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); g.restore(); };
  /** awan badai */
  const cloud = (g, x, y, s, col = '#5c6170') => { for (const [dx, dy, r] of [[-0.6, 0.1, 0.45], [0, -0.15, 0.6], [0.6, 0.1, 0.45]]) { const p = new Path2D(); p.arc(x + dx * s, y + dy * s, r * s, 0, 7); cut(g, p, col, [x + dx * s - r * s, x + dx * s + r * s, y + dy * s - r * s, y + dy * s + r * s], 9); } };
  const book = (g, x, y, s, col = C.red, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); const p = RS.poly([[-0.5 * s, -0.7 * s], [0.5 * s, -0.7 * s], [0.5 * s, 0.7 * s], [-0.5 * s, 0.7 * s]]); cut(g, p, col, [-0.5 * s, 0.5 * s, -0.7 * s, 0.7 * s], 7); g.fillStyle = C.cream; g.fillRect(-0.3 * s, -0.4 * s, 0.6 * s, 0.16 * s); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(-0.3 * s, -0.4 * s, 0.6 * s, 0.16 * s); g.restore(); };
  /** roda gigi (rangka), gulungan benang, potongan kulit sintetis */
  const gear = (g, x, y, r, rot = 0, col = '#8c8a90') => { const pts = []; for (let i = 0; i < 24; i++) { const a = rot + (i / 24) * RS.TAU, rr = i % 2 ? r : r * 0.8; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } cut(g, RS.poly(pts), col, [x - r, x + r, y - r, y + r], 6); disc(g, x, y, r * 0.28, C.cream); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r * 0.28, 0, 7); g.stroke(); };
  const spool = (g, x, y, s) => { RS.rr(g, x - 0.5 * s, y - 0.7 * s, s, 0.16 * s, 4, '#7a5434'); RS.rr(g, x - 0.5 * s, y + 0.54 * s, s, 0.16 * s, 4, '#7a5434'); const p = RS.poly([[x - 0.38 * s, y - 0.54 * s], [x + 0.38 * s, y - 0.54 * s], [x + 0.38 * s, y + 0.54 * s], [x - 0.38 * s, y + 0.54 * s]]); cut(g, p, P.silver, [x - 0.38 * s, x + 0.38 * s, y - 0.54 * s, y + 0.54 * s], 4); };
  const swatch = (g, x, y, s) => { const p = RS.wobble([[x - s, y - 0.6 * s], [x + s, y - 0.7 * s], [x + 0.9 * s, y + 0.6 * s], [x - 0.95 * s, y + 0.65 * s]], 4, 3, true, 4); cut(g, p, '#f0dcc8', [x - s, x + s, y - s, y + s], 9); g.strokeStyle = 'rgba(51,38,28,.6)'; g.setLineDash([5, 5]); g.lineWidth = 1.5; g.stroke(p); g.setLineDash([]); };
  /** kotak deteksi ala annotated collage: kotak merah + label parameter */
  const annot = (g, x, y, w, h, label, q = 1) => { if (q <= 0) return; g.save(); g.globalAlpha *= clamp(q * 2); const z = lerp(1.25, 1, RS.E.out3(clamp(q))); g.translate(x, y); g.scale(z, z);
    g.strokeStyle = C.box; g.lineWidth = 3; g.strokeRect(-w / 2, -h / 2, w, h); g.font = `700 20px ${M}`; const lw = g.measureText(label).width + 14; g.fillStyle = C.box; g.fillRect(-w / 2 - 1.5, -h / 2 - 28, lw, 28); text(g, label, -w / 2 + 6, -h / 2 - 7, { font: M, weight: 700, size: 20, color: '#fff' }); g.restore(); };
  const bars = (g, x, y, vals, q, labels = [], cols = [C.teal, C.ochre, C.red, C.green]) => vals.forEach((v, i) => { const h = v * seg(q, i * 0.15, i * 0.15 + 0.5, 'out3'); if (h <= 1) return; const p = RS.poly([[x + i * 110, y], [x + i * 110, y - h], [x + i * 110 + 80, y - h], [x + i * 110 + 80, y]]); cut(g, p, cols[i % cols.length], [x + i * 110, x + i * 110 + 80, y - h, y], 7); if (labels[i]) text(g, labels[i], x + i * 110 + 40, y + 34, { font: S, weight: 700, size: 24, align: 'center', color: C.ink }); });
  const hp = (g, x, y, w, v) => { g.fillStyle = C.ink; g.fillRect(x - w / 2 - 3, y - 9, w + 6, 18); g.fillStyle = '#e9e2cf'; g.fillRect(x - w / 2, y - 6, w, 12); g.fillStyle = v < 0.35 ? C.red : C.green; g.fillRect(x - w / 2, y - 6, w * clamp(v), 12); };
  const table = (g, x, y, w) => { const top = RS.poly([[x - w / 2, y - 18], [x + w / 2, y - 18], [x + w / 2, y], [x - w / 2, y]]); cut(g, top, '#7a5434', [x - w / 2, x + w / 2, y - 18, y], 8); g.fillStyle = '#5a3b26'; g.fillRect(x - w / 2 + 14, y, 14, 120); g.fillRect(x + w / 2 - 28, y, 14, 120); };
  const sunrise = (g, x, y, r, q) => { const gr = g.createRadialGradient(x, y, r * 0.5, x, y, r * 3.2); gr.addColorStop(0, `rgba(250,200,120,${0.65 * q})`); gr.addColorStop(1, 'rgba(250,200,120,0)'); g.fillStyle = gr; g.fillRect(x - r * 3.5, y - r * 3.5, r * 7, r * 7); const p = new Path2D(); p.arc(x, y, r, 0, 7); cut(g, p, '#f0b860', [x - r, x + r, y - r, y + r], r * 0.12); };
  const win = (g, x, y, w, h, q) => { card(g, x, y, w + 30, h + 30, '#7a5434'); g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); const gr = g.createLinearGradient(0, y - h / 2, 0, y + h / 2); gr.addColorStop(0, lerp(0, 1, q) > 0.5 ? '#f4c98a' : '#3a4560'); gr.addColorStop(1, '#f6e2b8'); g.fillStyle = gr; g.fillRect(x - w / 2, y - h / 2, w, h); sunrise(g, x, y + h / 2 - h * 0.35 * q, w * 0.16, q); g.restore(); g.strokeStyle = '#7a5434'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, y - h / 2); g.lineTo(x, y + h / 2); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke(); };
  /** cetak biru boneka; q = garis tergambar */
  const blueprint = (g, x, y, w, h, q) => { card(g, x, y, w, h, '#3b5f86', -0.02); g.save(); g.translate(x, y); g.rotate(-0.02); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1; for (let i = -w / 2 + 20; i < w / 2; i += 30) { g.beginPath(); g.moveTo(i, -h / 2 + 10); g.lineTo(i, h / 2 - 10); g.stroke(); } for (let j = -h / 2 + 20; j < h / 2; j += 30) { g.beginPath(); g.moveTo(-w / 2 + 10, j); g.lineTo(w / 2 - 10, j); g.stroke(); }
    g.strokeStyle = '#eef3f8'; g.lineWidth = 3; g.setLineDash([8, 6]); const s = h * 0.36, a = clamp(q * 3), b = clamp(q * 3 - 1), c = clamp(q * 3 - 2);
    g.beginPath(); g.arc(0, -0.95 * s, 0.26 * s, -1.57, -1.57 + RS.TAU * a); g.stroke();
    if (b > 0) { g.save(); g.globalAlpha = b; g.beginPath(); g.moveTo(-0.19 * s, -0.68 * s); g.lineTo(-0.44 * s, 0); g.lineTo(0.44 * s, 0); g.lineTo(0.19 * s, -0.68 * s); g.closePath(); g.stroke(); g.restore(); }
    if (c > 0) { g.beginPath(); for (const d of [-1, 1]) { g.moveTo(d * 0.15 * s, 0); g.lineTo(d * 0.16 * s, 0.5 * s * c); g.moveTo(d * 0.22 * s, -0.55 * s); g.lineTo(d * (0.22 + 0.35 * c) * s, -0.3 * s); } g.stroke(); }
    g.setLineDash([]); g.restore(); };
  /** kartu bab, versi 9:16 */

  const chapterCard = (g, k) => { const c = k.beat.card, n = STORY.chapters.findIndex((x) => x[1] === c[1]) + 1, q = seg(k.u, 0.1, 0.7, 'out3'); sky(g, n + 3); night(g, n >= 6 && n <= 7 ? 0.45 : 0.18); fog(g, 520, 0.25, k.t);
    card(g, 640, 350, 1060 * q + 1, 320, C.cream, -0.015); if (q < 0.6) return; tag(g, 'BAB ' + n, 640, 250, seg(k.u, 0.5, 0.9), { size: 32, fill: C.red, color: C.cream });
    big(g, c[1], 640, 370, Math.min(62, 960 / (c[1].length * 0.62)), seg(k.u, 0.7, 1.2));
    const u = seg(k.u, 1, 1.8, 'out3'); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(640 - 380 * u, 425); g.lineTo(640 + 380 * u, 425); g.stroke(); heart(g, 640, 465, 14, seg(k.u, 1.4, 2), k.t);
    if (c[1] === 'JIWA DI DALAM BONEKA') stamp(g, 'TAFSIR', 1050, 230, seg(k.u, 1.6, 2), 0.18, 30); };

  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g) => { sky(g, 3); night(g, 0.35); dawn(g, 0.25); fog(g, 520, 0.35, 2); land(g, 2, 560);
    for (const [x, y] of [[620, 200], [1240, 160], [1200, 520]]) thread(g, 930, 400, x, y, 1, 1);
    doll(g, 910, 640, 260, { glow: 1, t: 0.3, arms: 0.55 });
    g.save(); SH(g, 0.5); text(g, 'ANGELA', 340, 230, { font: S, weight: 700, size: 124, align: 'center', color: C.red, ls: 10 }); g.restore();
    tag(g, 'Jiwa di Dalam Boneka', 340, 330, 1, { size: 46, rot: -0.02 }); stamp(g, 'LORE', 560, 420, 1, 0.18, 34);
    annot(g, 910, 395, 95, 90, 'jiwa: ???', 1); };

  // ===== pemetaan tata letak 9:16 -> 16:9 =====
  // Adegan ditulis dengan koordinat 9:16 (720x1280). Posisi dipetakan ke 16:9: x melebar (KX), y dipadatkan (Z);
  // setiap objek digambar di titik jangkarnya dengan skala seragam, jadi bentuknya tidak gepeng.
  const KX = 1.65, Z = 0.72, ZT = 0.9, X = (x) => 640 + (x - 360) * KX, Y = (y) => 40 + (y - 140) * Z;
  const A = (fn, z = Z) => (g, x, y, ...r) => { g.save(); g.translate(X(x), Y(y)); g.scale(z, z); fn(g, 0, 0, ...r); g.restore(); };
  const AT = (fn, z = ZT) => (g, s, x, y, ...r) => { g.save(); g.translate(X(x), Y(y)); g.scale(z, z); fn(g, s, 0, 0, ...r); g.restore(); };
  const A2 = (fn) => (g, x0, y0, x1, y1, ...r) => fn(g, X(x0), Y(y0), X(x1), Y(y1), ...r);
  const raw = (g, x, y, fn, z = Z) => { g.save(); g.translate(X(x), Y(y)); g.scale(z, z); g.translate(-x, -y); fn(); g.restore(); };
  const MAP = { land: (g, s, top) => land(g, s, Y(top)), fog: (g, y, a, t) => fog(g, Y(y), a, t), arrow: A2((g, a, b, c, d, q, col, w = 5) => arrow(g, a, b, c, d, q, col, w * Z)), thread: A2(thread),
    tag: AT(tag), stamp: AT(stamp), big: AT(big), text: AT(text) };
  for (const [n, f] of Object.entries({ doll, badSci, book, capsule, cloud, eye, flame, flask, gear, heart, hunter, lab, lantern, moon, person, sci, spool, swatch, stopwatch, sunrise, scales, check, cross, qmark, hp, table, blueprint, win, bars, card, doc, bubble, annot })) MAP[n] = A(f);
  MAP.qmark = A(qmark, ZT);

  const ground = 860, wL = (i, w, n = 0) => wAbs(STORY.beats.findIndex((b) => b.id === 's' + i), w, n);
  const SC = (({ land, fog, arrow, thread, tag, stamp, big, text, doll, badSci, book, capsule, cloud, eye, flame, flask, gear, heart, hunter, lab, lantern, moon, person, sci, spool, swatch, stopwatch, sunrise, scales, check, cross, qmark, hp, table, blueprint, win, bars, card, doc, bubble, annot }) => { const CX = 360; return {
    // BAB 1 — PEMBUKA
    s0: (g, k) => { sky(g, 1); night(g, 0.4); fog(g, 700, 0.3, k.t); land(g, 1, ground); doll(g, CX, 900, 190, { glow: 0, t: k.t, dim: 0.35 }); tag(g, 'Land of Dawn', CX, 170, on(k, 'Land'), { size: 40, fill: C.navy, color: C.cream });
      tag(g, 'rahim', 190, 330, on(k, 'rahim'), { size: 38 }); cross(g, 190, 330, 50, on(k, 'rahim', 0.5, -0.5)); tag(g, 'sihir', 530, 330, on(k, 'sihir'), { size: 38 }); cross(g, 530, 330, 50, on(k, 'sihir', 0.5, -0.5)); },
    s1: (g, k) => { sky(g, 2); night(g, 0.2); land(g, 2, ground); doll(g, CX, 900, 230, { glow: 0, t: k.t });
      annot(g, CX, 830, 170, 140, 'rangka: logam', on(k, 'rangka')); annot(g, CX, 640, 300, 150, 'benang', on(k, 'benang')); annot(g, CX, 572, 150, 130, 'kulit: sintetis', on(k, 'sintetis')); },
    s2: (g, k) => { sky(g, 2); night(g, 0.25); land(g, 2, ground); doll(g, CX, 900, 230, { glow: on(k, 'cinta', 1.2), t: k.t }); annot(g, CX, 686, 90, 80, 'tidak bisa dirakit', on(k, 'dirakit', 0.5, 0.1, 1)); big(g, 'cinta', CX, 260, 100, on(k, 'cinta'), P.pink, { style: 'italic' }); },
    s3: (g, k) => { sky(g, 3); night(g, 0.3); land(g, 3, ground); doll(g, CX, 900, 230, { glow: 0.7, t: k.t }); annot(g, CX, 686, 100, 90, 'jiwa: ???', on(k, 'jiwa')); qmark(g, 520, 330, 180, on(k, 'boneka', 0.6), 0.1); qmark(g, 200, 380, 120, on(k, 'jiwa', 0.6), -0.15); },
    s4: (g, k) => { sky(g, 4); night(g, 0.55); fog(g, 700, 0.25, k.t); land(g, 4, ground); doll(g, CX, 900, 160, { glow: 0.8, t: k.t }); const q = on(k, 'diburu', 0.8);
      hunter(g, 90 + 40 * q, 900, 150, { alpha: q }); hunter(g, 640 - 40 * q, 900, 130, { shape: 1, alpha: q }); eye(g, CX, 300, 80, on(k, 'kenapa', 0.6)); stamp(g, 'DIBURU', CX, 460, on(k, 'diburu'), -0.1, 54); },
    // BAB 2 — SIAPA ANGELA
    s5: (g, k) => { sky(g, 5); card(g, CX, 470, 1000, 440, C.cream, -0.02); doll(g, 160, 620, 150, { glow: 1, t: k.t }); text(g, 'SUBJEK', 340, 360, { font: M, weight: 700, size: 22, color: C.red });
      big(g, 'ANGELA', 470, 410, 54, on(k, 'Angela'), C.ink, { ls: 3 }); text(g, 'PERAN', 340, 480, { font: M, weight: 700, size: 22, color: C.red, alpha: on(k, 'penyembuh') }); big(g, 'penyembuh', 480, 530, 42, on(k, 'penyembuh'), C.teal, { ls: 1, style: 'italic' }); tag(g, 'tetap berdiri', CX, 790, on(k, 'berdiri'), { size: 36, fill: C.ochre }); },
    s6: (g, k) => { sky(g, 6); land(g, 5, ground); const v = 0.25 + 0.75 * on(k, 'hidup', 1.6); doll(g, 130, 900, 150, { glow: 1, t: k.t, arms: 0.4 });
      [[310, C.teal], [460, C.red], [610, C.ochre]].forEach(([x, c], i) => { person(g, x, 900, 70, { col: c, face: false }); hp(g, x, 700, 110, v - i * 0.05); thread(g, 160, 760, x, 780, on(k, 'memastikan', 1, 0.05) , k.t); });
      tag(g, 'memukul paling keras', CX, 250, on(k, 'memukul'), { size: 32 }); cross(g, CX, 250, 70, on(k, 'memukul', 0.6, -0.4)); tag(g, 'tetap hidup', CX, 370, on(k, 'hidup'), { size: 40, fill: C.green, color: C.cream }); },
    s7: (g, k) => { sky(g, 7); night(g, 0.5); moon(g, 540, 250, 70, 0.6); land(g, 6, 760); doll(g, 250, 800, 110, { glow: 0.6, t: k.t }); big(g, 'sunyi', CX, 520, 96, on(k, 'sunyi'), C.cream, { style: 'italic' }); },
    s8: (g, k) => { sky(g, 8); const a = on(k, 'ilmuwan', 0.5), b = on(k, 'laboratorium', 0.5), c = on(k, 'keputusan', 0.5);
      if (a > 0) sci(g, 150, 520, 95 * a + 1); if (b > 0) lab(g, 470, 520, 70 * b + 1, { t: k.t }); doc(g, CX, 800, 300, 190, 'KEPUTUSAN', c, { rot: 0.03, n: 3, size: 30 }); arrow(g, 210, 560, 330, 700, c, C.red); arrow(g, 470, 560, 420, 700, c, C.red); stamp(g, 'SEGALANYA', CX, 220, on(k, 'segalanya'), -0.08, 46); },
    // BAB 3 — LABORATORIUM 1718
    s9: (g, k) => { sky(g, 9); land(g, 7, ground); lab(g, CX, 880, 170 * lerp(0.85, 1, on(k, 'berawal', 1.5)), { t: k.t, label: '' }); stamp(g, 'LAB 1718', CX, 220, on(k, '1718'), -0.1, 60); },
    s10: (g, k) => { sky(g, 10); land(g, 7, ground); lab(g, CX, 880, 140, { t: k.t }); tag(g, 'tujuan:', 200, 200, on(k, 'tujuan'), { size: 30 }); tag(g, 'PERDAMAIAN', 430, 270, on(k, 'perdamaian'), { size: 46, fill: C.teal, color: C.cream }); heart(g, 620, 190, 30 * on(k, 'perdamaian'), 1, k.t); },
    s11: (g, k) => { sky(g, 11); land(g, 8, ground); lab(g, 540, 700, 70, { t: k.t }); sci(g, 270, 920, 190 * lerp(0.7, 1, on(k, 'ilmuwan', 0.8)), { t: k.t }); tag(g, 'pendiri', 540, 280, on(k, 'pendirinya'), { size: 34 }); tag(g, 'Dr. Baker', 270, 210, on(k, 'Baker'), { size: 50, fill: C.ochre }); },
    s12: (g, k) => { sky(g, 0); const d = on(k, 'tergelincir', 2); night(g, 0.15 + 0.35 * d); cold(g, 0.3 * d); land(g, 9, ground); lab(g, CX, 640, 90, { t: k.t, dark: d > 0.5 ? 1 : 0 });
      for (let i = 0; i < 3; i++) badSci(g, 170 + i * 190, 930, 105, { t: k.t }); tag(g, 'gelap', CX, 220, on(k, 'gelap'), { size: 54, fill: P.dark, color: C.cream }); },
    s13: (g, k) => { sky(g, 1); night(g, 0.3); cold(g, 0.3); [[150, C.red], [300, '#7a2a2a'], [450, C.red], [600, '#7a2a2a']].forEach(([x, c], i) => flask(g, x, 760, 120 * clamp(on(k, 'bereksperimen', 0.6) * 4 - i), c, k.t + i));
      doc(g, CX, 400, 420, 240, 'EKSPERIMEN', on(k, 'manusia', 1), { rot: -0.03, n: 3 }); stamp(g, 'SENJATA', CX, 400, on(k, 'senjata'), -0.15, 64); },
    s14: (g, k) => { sky(g, 2); land(g, 1, ground); sci(g, 210, 920, 170, { t: k.t }); for (let i = 0; i < 3; i++) badSci(g, 500 + i * 70, 900, 80, { t: k.t }); const q = on(k, 'batas', 0.8);
      raw(g, 370, 980, () => { g.save(); g.strokeStyle = C.red; g.lineWidth = 10; g.setLineDash([22, 14]); g.beginPath(); g.moveTo(370, 980 - 700 * q); g.lineTo(370, 980); g.stroke(); g.restore(); }); tag(g, 'BATAS', 370, 230, q, { size: 50, fill: C.red, color: C.cream }); },
    s15: (g, k) => { sky(g, 3); land(g, 2, ground); lab(g, 520, 860, 95, { t: k.t }); const w = on(k, 'pergi', 3, 0.3); sci(g, 400 - 260 * w, 930, 120, { dir: -1, walk: w > 0 && w < 1 ? 1 : 0, t: k.t }); tag(g, 'pergi', 200, 300, on(k, 'pergi'), { size: 44 }); arrow(g, 360, 740, 120, 740, on(k, 'meninggalkan', 1), C.red); },
    s16: (g, k) => { sky(g, 4); stopwatch(g, CX, 470, 140, k.t * 0.7); qmark(g, 560, 290, 150, on(k, 'Kapan', 0.5), 0.12); tag(g, 'kapan?', 180, 280, on(k, 'Kapan'), { size: 40 }); stamp(g, 'BELUM PASTI', CX, 760, on(k, 'rinci'), -0.08, 46); },
    // BAB 4 — KELAHIRAN
    s17: (g, k) => { sky(g, 5); land(g, 3, 900); table(g, 420, 820, 380); lantern(g, 560, 640, 34); sci(g, 190, 940, 150, { arm: 0.6, t: k.t }); blueprint(g, 420, 700, 240, 180, on(k, 'proyek', 2)); tag(g, 'proyek baru', CX, 250, on(k, 'baru'), { size: 44, fill: C.ochre }); },
    s18: (g, k) => { sky(g, 6); person(g, 220, 720, 110, { col: C.ochre, face: false }); cross(g, 220, 600, 110, on(k, 'menolak', 0.6, -0.4)); tag(g, 'tubuh manusia', 220, 830, on(k, 'tubuh'), { size: 30 });
      raw(g, 510, 600, () => { const p = new Path2D(); p.arc(510, 600, 80, 0, 7); g.save(); g.globalAlpha = 0.7; g.fillStyle = '#efe8d8'; g.fill(p); g.restore(); g.strokeStyle = C.ink; g.setLineDash([6, 6]); g.lineWidth = 2; g.stroke(p); g.setLineDash([]); }); cross(g, 510, 600, 110, on(k, 'jiwa', 0.6, -0.4)); tag(g, 'jiwa manusia', 510, 830, on(k, 'jiwa'), { size: 30 }); },
    s19: (g, k) => { sky(g, 7); gear(g, 150, 560, 85 * on(k, 'rangka'), k.t); spool(g, CX, 560, 120 * on(k, 'benang')); swatch(g, 570, 560, 90 * on(k, 'kulit'));
      annot(g, 150, 560, 200, 200, 'rangka mekanik', on(k, 'rangka')); annot(g, CX, 560, 150, 200, 'benang boneka', on(k, 'benang')); annot(g, 570, 560, 210, 170, 'kulit sintetis', on(k, 'sintetis')); },
    s20: (g, k) => { sky(g, 8); land(g, 4, ground); doll(g, CX, 900, 240, { parts: on(k, 'bentuk', 2.4), t: k.t }); stamp(g, 'PERTAMA', CX, 200, on(k, 'pertama'), -0.1, 58); tag(g, 'tanpa tubuh & jiwa manusia', CX, 300, on(k, 'tanpa'), { size: 30 }); },
    s21: (g, k) => { sky(g, 9); land(g, 5, ground); sci(g, 200, 930, 170, { t: k.t }); gear(g, 520, 470, 70, k.t); cross(g, 520, 470, 70, on(k, 'mesin', 0.6, -0.4));
      bubble(g, 450, 680, 380, 150, 'cinta & harapan', on(k, 'cinta'), { size: 42, color: C.red }); },
    s22: (g, k) => { sky(g, 10); land(g, 6, ground); const q = on(k, 'menanamkan', 2.2); doll(g, CX, 900, 230, { glow: lerp(0.2, 1, q), t: k.t });
      [[90, 260, C.red], [630, 300, C.teal], [120, 600, C.ochre], [610, 620, C.green], [CX, 180, '#5b4a7a']].forEach(([x, y, c], i) => { const f = clamp(q * 1.5 - i * 0.1); if (f < 1) book(g, lerp(x, CX, f), lerp(y, 690, f), 60 * (1 - f * 0.7), c, (1 - f) * (i - 2) * 0.3); });
      annot(g, CX, 686, 110, 90, 'input: kisah x∞', on(k, 'kisah')); },
    s23: (g, k) => { sky(g, 11); const q = on(k, 'pagi', 2.5); win(g, CX, 380, 380, 300, q); doll(g, CX, 930, 200, { glow: q, t: k.t }); eye(g, 560, 650, 46, on(k, 'mata', 0.8)); tag(g, 'membuka mata', 200, 650, on(k, 'mata'), { size: 32, fill: C.ochre }); },
    s24: (g, k) => { sky(g, 0); dawn(g, 0.2); doll(g, 200, 900, 190, { glow: 1, t: k.t }); doc(g, 480, 520, 360, 300, 'DATA', on(k, 'Nama', 1.5), { rot: 0.03, n: 4, size: 30 });
      tag(g, 'Android Perdamaian', 480, 700, on(k, 'Android'), { size: 28, fill: C.teal, color: C.cream }); stamp(g, 'PROTOTIPE 1', 480, 420, on(k, 'Satu'), -0.1, 36); },
    s25: (g, k) => { sky(g, 1); dawn(g, 0.3); land(g, 7, ground); doll(g, CX, 900, 230, { glow: 1, t: k.t }); const q = on(k, 'Angela', 0.7);
      tag(g, 'PROTOTIPE 1', CX, 260, 1, { size: 34, fill: C.cream }); cross(g, CX, 260, 70, on(k, 'hangat', 0.6)); big(g, 'Angela', CX, 420, 100 * (0.7 + 0.3 * RS.E.back(q)), q, P.pink, { style: 'italic' }); heart(g, 560, 340, 22 * q, 1, k.t); },
    // BAB 5 — AYAH DAN PUTRINYA
    s26: (g, k) => { sky(g, 2); dawn(g, 0.2); land(g, 8, ground); sci(g, 260, 930, 170, { t: k.t }); doll(g, 450, 920, 140, { t: k.t }); for (let i = 0; i < 5; i++) flame(g, 100 + i * 130, 980, 0, 0); tag(g, 'sederhana', CX, 250, on(k, 'sederhana'), { size: 46, fill: C.cream }); },
    s27: (g, k) => { sky(g, 3); card(g, CX, 420, 560, 360, '#2f4a3a', 0.01); ['matahari', 'hujan', 'bunga', 'manusia'].forEach((s, i) => text(g, '• ' + s, 210, 320 + i * 62, { font: S, style: 'italic', size: 40, color: '#eef1e6', alpha: seg(k.u, 0.6 + i * 0.9, 1.0 + i * 0.9) }));
      doll(g, 540, 940, 150, { arms: 0.6, t: k.t }); tag(g, 'satu demi satu', 220, 760, on(k, 'demi'), { size: 30 }); },
    s28: (g, k) => { sky(g, 4); land(g, 9, ground); for (let i = 0; i < 5; i++) book(g, 470, 900 - i * 36, 70, [C.red, C.teal, C.ochre, C.green, '#5b4a7a'][i], (i % 2 ? 0.4 : -0.3) + Math.PI / 2); doll(g, 300, 920, 150, { t: k.t });
      tag(g, 'harapan sang pencipta', CX, 300, on(k, 'harapan'), { size: 34, fill: C.ochre }); bars(g, 470, 560, [60, 120, 190], on(k, 'keras', 1.5), [], [C.teal, C.teal, C.teal]); },
    s29: (g, k) => { sky(g, 5); land(g, 1, ground); gear(g, 200, 450, 80, k.t); tag(g, 'mesin', 200, 580, on(k, 'mesin'), { size: 36 }); cross(g, 200, 470, 90, on(k, 'mesin', 0.6, -0.4)); doll(g, 520, 900, 170, { t: k.t }); tag(g, 'anak', 520, 420, on(k, 'anak'), { size: 54, fill: P.pink, color: C.cream }); check(g, 620, 420, 40, on(k, 'anak', 0.6, -0.3)); },
    s30: (g, k) => { sky(g, 6); dawn(g, 0.25); land(g, 2, ground); sci(g, 280, 930, 180, { arm: 1, t: k.t }); doll(g, 430, 925, 140, { arms: 0.15, t: k.t }); big(g, 'ayah', CX, 300, 96, on(k, 'ayahnya'), P.pink, { style: 'italic' }); heart(g, 360, 640, 22, on(k, 'ayahnya', 0.8), k.t); },
    s31: (g, k) => { sky(g, 7); const q = on(k, 'lama', 1); night(g, 0.1 + 0.4 * q); stopwatch(g, CX, 520, 170, k.t * 1.2); raw(g, CX, 520, () => { g.save(); g.strokeStyle = C.ink; g.lineWidth = 4; g.globalAlpha = q; g.beginPath(); g.moveTo(CX - 60, 360); g.lineTo(CX - 10, 470); g.lineTo(CX - 50, 540); g.lineTo(CX + 30, 680); g.stroke(); g.restore(); }); tag(g, 'tidak bertahan lama', CX, 820, q, { size: 34, fill: C.red, color: C.cream }); },
    // BAB 6 — PERBURUAN
    s32: (g, k) => { sky(g, 8); night(g, 0.45); cold(g, 0.3); land(g, 3, ground); lab(g, 470, 900, 110, { dark: 1, t: k.t }); doc(g, 160, 400, 200, 150, 'KABAR', on(k, 'kabar'), { rot: -0.1, n: 2, size: 26 }); arrow(g, 230, 470, 400, 620, on(k, 'sampai', 0.8), C.red); },
    s33: (g, k) => { sky(g, 9); night(g, 0.4); cold(g, 0.25); doc(g, CX, 520, 560, 560, 'RUMOR', on(k, 'Katanya', 2), { rot: -0.02, n: 6, size: 46, sub: 'jiwa buatan?' }); heart(g, CX, 520, 50 * on(k, 'jiwa'), 1, k.t); qmark(g, 590, 330, 110, on(k, 'manusia', 0.6), 0.1); },
    s34: (g, k) => { sky(g, 10); night(g, 0.45); cold(g, 0.3); land(g, 4, ground); for (let i = 0; i < 3; i++) { badSci(g, 160 + i * 200, 930, 120, { t: k.t }); qmark(g, 160 + i * 200, 560, 90, on(k, 'sulit', 0.6) - i * 0.1, (i - 1) * 0.2); } tag(g, 'sulit percaya', CX, 260, on(k, 'percaya'), { size: 40 }); },
    s35: (g, k) => { sky(g, 11); night(g, 0.4); cold(g, 0.25); const tl = lerp(0, 0.9, on(k, 'bertolak', 1.2)); scales(g, CX, 800, 150, tl, 'jiwa', 'senjata'); heart(g, CX, 440, 26 * (1 - on(k, 'daging', 0.8) * 0.5), 1, k.t); tag(g, 'senjata dari daging', CX, 250, on(k, 'daging'), { size: 34, fill: '#7a2a2a', color: C.cream }); },
    s36: (g, k) => { sky(g, 0); night(g, 0.4); redworld(g, 0.15); card(g, CX, 520, 340, 420, C.cream, 0.03); sci(g, CX, 690, 130, { t: 0 }); stamp(g, 'PENGKHIANAT', CX, 560, on(k, 'berkhianat'), -0.2, 38); doc(g, 590, 860, 170, 130, 'RAHASIA', on(k, 'rahasia'), { rot: 0.1, n: 2, size: 22 }); eye(g, 140, 300, 60, on(k, 'yakin', 0.6)); },
    s37: (g, k) => { sky(g, 1); night(g, 0.5); redworld(g, 0.2); land(g, 5, ground); hunter(g, 230, 930, 220, { label: 'Alpha', alpha: on(k, 'Alpha', 0.6) }); hunter(g, 500, 930, 180, { label: 'Beta', shape: 1, alpha: on(k, 'Beta', 0.6) }); tag(g, 'ciptaan Baker sebelumnya', CX, 180, on(k, 'ciptaan'), { size: 30 }); tag(g, 'buru!', CX, 270, on(k, 'memburunya'), { size: 40, fill: C.red, color: C.cream }); },
    s38: (g, k) => { sky(g, 2); night(g, 0.4); land(g, 6, ground); hunter(g, 140, 920, 150); hunter(g, 270, 920, 120, { shape: 1 }); doll(g, 580, 920, 150, { t: k.t }); tag(g, 'ciptaan lama', 200, 560, on(k, 'lama'), { size: 30, fill: P.dark, color: C.cream }); tag(g, 'ciptaan baru', 580, 560, on(k, 'barunya'), { size: 30, fill: P.pink, color: C.cream }); arrow(g, 290, 640, 500, 640, on(k, 'mengejar', 1), C.red); tag(g, 'ironis', CX, 250, on(k, 'Ironis'), { size: 46 }); },
    s39: (g, k) => { sky(g, 3); night(g, 0.5); redworld(g, 0.15); land(g, 7, ground); const q = on(k, 'semakin', 2.5); hunter(g, 60 + 150 * q, 930, 150); hunter(g, 0 + 150 * q, 930, 120, { shape: 1 }); sci(g, 500, 930, 150, { t: k.t }); doll(g, 620, 925, 110, { t: k.t }); tag(g, 'dekat', 360, 300, on(k, 'dekat'), { size: 54, fill: C.red, color: C.cream }); tag(g, 'keputusan terakhir', CX, 420, on(k, 'keputusan'), { size: 30 }); },
    s40: (g, k) => { sky(g, 4); night(g, 0.4); land(g, 8, ground); capsule(g, 430, 720, 190, 0, { t: k.t }); sci(g, 190, 930, 150, { arm: 0.8, t: k.t }); tag(g, 'kapsul terbang', 430, 330, on(k, 'kapsul'), { size: 40, fill: C.ochre }); annot(g, 430, 672, 110, 110, 'muatan: Angela', on(k, 'Angela')); },
    s41: (g, k) => { sky(g, 5); night(g, 0.35); land(g, 9, ground); sci(g, 200, 930, 160, { t: k.t }); capsule(g, 520, 760, 150, 0, { t: k.t }); bubble(g, 420, 360, 470, 170, 'temukan\nDr. Rooney', on(k, 'temukan'), { size: 42, tail: -1 }); },
    s42: (g, k) => { sky(g, 6); night(g, 0.45); land(g, 1, ground); const q = on(k, 'meluncur', 2.4, 0.1); capsule(g, 480 + 40 * q, 760 - 640 * RS.E.in2(q), 140, 0.15 * q, { fire: q > 0 ? 1 : 0, t: k.t, smoke: q });
      sci(g, 230, 930, 130 - 30 * on(k, 'tertinggal', 1.5), { t: k.t }); tag(g, 'tertinggal', 230, 560, on(k, 'tertinggal'), { size: 36, fill: C.cream }); },
    // BAB 7 — BADAI
    s43: (g, k) => { sky(g, 7); night(g, 0.6); cold(g, 0.25); cloud(g, 180, 260, 150); cloud(g, 540, 330, 170, '#4a4f5e'); capsule(g, 360, 640, 90, 0.4, { fire: 1, t: k.t }); rain(g, k.t, 0.35); tag(g, 'langit tidak berpihak', CX, 900, on(k, 'langit'), { size: 32 }); },
    s44: (g, k) => { sky(g, 8); night(g, 0.6); cold(g, 0.25); cloud(g, 200, 200, 150); cloud(g, 520, 250, 150, '#4a4f5e'); const hit = on(k, 'menghantam', 0.9, 0.15); capsule(g, 400 + 20 * Math.sin(k.t * 30) * hit, 640, 100, 0.4 + hit * 0.6, { fire: 1 - hit, smoke: hit, t: k.t }); bolt(g, 360, 300, 330, hit, 3); flash(g, on(k, 'menghantam', 0.5, 0.1)); rain(g, k.t, 0.45); },
    s45: (g, k) => { sky(g, 9); night(g, 0.5); cold(g, 0.2); land(g, 2, 820); const q = on(k, 'jatuh', 2.2); capsule(g, lerp(140, 460, q), lerp(200, 800, RS.E.in2(q)), 100, 2.4, { smoke: 1, t: k.t }); rain(g, k.t, 0.3); tag(g, 'sudut terpencil', CX, 980 - 0, on(k, 'terpencil'), { size: 34, fill: C.navy, color: C.cream }); flash(g, seg(k.u, wAt(k, 'jatuh') + 2.1, wAt(k, 'jatuh') + 2.6)); },
    s46: (g, k) => { sky(g, 10); night(g, 0.35); land(g, 3, 840); for (const [x, r] of [[300, 0.5], [420, -0.8], [500, 2]]) raw(g, x, 860, () => { g.translate(x, 860); g.rotate(r); const p = RS.poly([[-40, -20], [45, -30], [30, 25], [-50, 20]]); cut(g, p, '#d9d2c0', [-50, 45, -30, 25], 7); }); capsule(g, 380, 820, 70, 1.9, { smoke: 0.8, t: k.t });
      const w = on(k, 'melangkah', 2.2); doll(g, 420 + 160 * w, 930, 140, { walk: w > 0 && w < 1 ? 1 : 0, t: k.t, glow: 0.7 }); tag(g, 'keluar', 560, 500, on(k, 'keluar'), { size: 40, fill: C.cream }); },
    s47: (g, k) => { sky(g, 11); night(g, 0.2); fog(g, 700, 0.35, k.t); land(g, 4, 780); doll(g, CX, 840, 90, { walk: 1, t: k.t, glow: 0.7 }); tag(g, 'sendirian', 170, 300, on(k, 'Sendirian'), { size: 34 }); tag(g, 'peta', CX, 400, on(k, 'peta'), { size: 34 }); cross(g, CX, 400, 50, on(k, 'peta', 0.6, -0.4)); tag(g, 'satu nama', 550, 300, on(k, 'nama'), { size: 34, fill: C.ochre }); },
    s48: (g, k) => { sky(g, 0); dawn(g, 0.2); land(g, 5, 820); doll(g, 260, 900, 130, { walk: 1, t: k.t }); const sign = (x, y, s, q) => { raw(g, x, 900, () => { g.strokeStyle = '#6b4a2c'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, 900); g.lineTo(x, y + 30); g.stroke(); }); tag(g, s, x, y, q, { size: 30, fill: C.cream }); };
      sign(450, 560, '→ Dr. Rooney', on(k, 'Rooney')); sign(500, 720, '→ selamatkan ayah', on(k, 'menyelamatkan')); tag(g, 'dua tujuan', CX, 250, on(k, 'tujuan'), { size: 40, fill: C.ochre }); },
    s49: (g, k) => { sky(g, 1); night(g, 0.3); card(g, CX, 480, 340, 420, C.cream, -0.03); sci(g, CX, 660, 130, { t: 0 }); raw(g, CX, 480, () => { g.save(); g.globalAlpha = 0.55; g.fillStyle = C.bg; g.fillRect(CX - 150, 300, 300, 380); g.restore(); }); qmark(g, CX, 560, 220, on(k, 'Apa', 0.8), 0.06); stamp(g, 'BELUM PASTI', CX, 820, on(k, 'pasti'), -0.08, 44); },
    s50: (g, k) => { sky(g, 2); night(g, 0.2); doc(g, CX, 500, 480, 520, 'CERITA FANS', on(k, 'cerita', 2), { rot: 0.02, n: 6, size: 40 }); stamp(g, 'BELUM DIKONFIRMASI', CX, 540, on(k, 'resmi'), -0.15, 27); },
    // BAB 8 — JIWA DI DALAM BONEKA [TAFSIR]
    s51: (g, k) => { sky(g, 3); dawn(g, 0.15); land(g, 6, ground); doll(g, CX, 900, 230, { glow: 1, t: k.t }); tag(g, 'kenapa menyentuh?', CX, 250, on(k, 'menyentuh'), { size: 40 }); tag(g, 'TAFSIR', 600, 140, 1, { size: 24, fill: C.navy, color: C.cream }); },
    s52: (g, k) => { sky(g, 4); land(g, 7, ground); for (let i = 0; i < 3; i++) flask(g, 120 + i * 100, 880, 90, C.red, k.t + i); tag(g, 'manusia → senjata', 220, 600, on(k, 'senjata'), { size: 28, fill: '#7a2a2a', color: C.cream }); doll(g, 540, 900, 170, { glow: on(k, 'menyayangi', 1.2) * 0.6 + 0.4, t: k.t }); tag(g, 'diajari menyayangi', 540, 380, on(k, 'menyayangi'), { size: 30, fill: P.pink, color: C.cream }); },
    s53: (g, k) => { sky(g, 5); const tl = lerp(-0.4, 0.9, on(k, 'pilih', 1)); scales(g, CX, 820, 150, tl, 'tubuh', 'pilihan'); big(g, 'kemanusiaan', CX, 230, 64, on(k, 'Kemanusiaan'), C.ink, { style: 'italic' }); },
    s54: (g, k) => { sky(g, 6); land(g, 8, ground); doll(g, CX, 900, 250, { t: k.t }); annot(g, CX - 55, 800, 70, 70, 'sendi', on(k, 'rangka')); annot(g, CX + 85, 700, 100, 80, 'benang', on(k, 'Benang')); tag(g, 'buatan', CX, 230, on(k, 'buatan'), { size: 46 }); tag(g, 'tidak disembunyikan', CX, 340, on(k, 'sembunyikan'), { size: 30, fill: C.teal, color: C.cream }); },
    s55: (g, k) => { sky(g, 7); land(g, 9, ground); doll(g, 260, 900, 200, { glow: 1, t: k.t }); tag(g, 'berharga', 500, 520, on(k, 'berharga'), { size: 44, fill: C.ochre, rot: 0.15 }); check(g, 560, 640, 46, on(k, 'berharga', 0.6, -0.3)); tag(g, 'sadar', 500, 300, on(k, 'kesadaran'), { size: 36 }); },
    s56: (g, k) => { sky(g, 8); annot(g, CX, 520, 520, 260, 'dibuat dari:', on(k, 'soal')); gear(g, 230, 540, 60, k.t); spool(g, CX, 540, 90); swatch(g, 500, 540, 60); cross(g, CX, 520, 140, on(k, 'dibuat', 0.7)); tag(g, 'bukan soal', CX, 250, on(k, 'bukan'), { size: 40 }); },
    s57: (g, k) => { sky(g, 9); dawn(g, 0.2); heart(g, CX, 520, 90 * on(k, 'memilih', 1), 1, k.t); annot(g, CX, 520, 300, 260, 'dipilih untuk: hidup', on(k, 'hidup')); check(g, 560, 760, 50, on(k, 'hidup', 0.6, -0.3)); },
    s58: (g, k) => { sky(g, 10); land(g, 1, ground); [[180, C.teal], [360, C.red], [540, C.ochre]].forEach(([x, c], i) => { person(g, x, 920, 75, { col: c, face: false }); hp(g, x, 720, 110, 0.4 + 0.6 * on(k, 'menyembuhkan', 1.5)); thread(g, 360, 440, x, 760, on(k, 'menjaga', 1) , k.t); });
      const q = on(k, 'menempel', 1.2); doll(g, lerp(360, 380, q), lerp(520, 760, q), lerp(130, 70, q), { glow: 1, t: k.t }); if (q > 0.6) raw(g, 360, 850, () => { g.save(); g.strokeStyle = `rgba(255,190,200,${0.8 * q})`; g.lineWidth = 6; g.beginPath(); g.arc(360, 850, 120, 0, 7); g.stroke(); g.restore(); }); tag(g, 'gema hatinya', CX, 170, on(k, 'gema'), { size: 36 }); },
    // BAB 9 — PENUTUP
    s59: (g, k) => { sky(g, 11); night(g, 0.35); land(g, 2, ground); lab(g, 560, 760, 60, { dark: 1, t: k.t }); sci(g, 260, 930, 140, { walk: 1, dir: -1, t: k.t }); hunter(g, 470, 930, 110, { alpha: on(k, 'diburu', 0.8) }); tag(g, 'ironi', CX, 230, on(k, 'ironi'), { size: 50 }); tag(g, 'diburu mimpinya sendiri', CX, 340, on(k, 'mimpinya'), { size: 30, fill: C.red, color: C.cream }); },
    s60: (g, k) => { sky(g, 0); night(g, 0.3); fog(g, 720, 0.35, k.t); land(g, 3, 800); doll(g, CX, 880, 140, { walk: 1, t: k.t, glow: 0.45 }); tag(g, 'kehilangan', CX, 300, on(k, 'kehilangan'), { size: 46, fill: C.navy, color: C.cream }); tag(g, 'menyembuhkan', CX, 410, on(k, 'menyembuhkan'), { size: 30, fill: C.green, color: C.cream }); },
    s61: (g, k) => { sky(g, 1); dawn(g, 0.25); land(g, 4, ground); doll(g, CX, 900, 220, { glow: 1, t: k.t }); big(g, 'manusiawi', CX, 300, 84, on(k, 'manusiawi'), C.red, { style: 'italic' }); },
    s62: (g, k) => { sky(g, 2); dawn(g, 0.35); sunrise(g, 560, 700, 60, 1); land(g, 5, 760); doll(g, 230, 860, 120, { walk: 1, t: k.t }); thread(g, 240, 760, 560, 700, on(k, 'mencari', 1.5), k.t); tag(g, 'sempurna', 200, 280, on(k, 'sempurna'), { size: 32 }); cross(g, 200, 280, 60, on(k, 'sempurna', 0.6, -0.4)); tag(g, 'yang ia sayangi', 480, 380, on(k, 'sayangi'), { size: 34, fill: P.pink, color: C.cream }); },
    s63: (g, k) => { sky(g, 3); dawn(g, 0.4); sunrise(g, CX, 760, 90, 1); land(g, 6, 800); doll(g, CX, 900, 200, { glow: 1, t: k.t }); qmark(g, CX, 380, 200, on(k, 'jiwa', 0.8), 0.05); tag(g, 'punya jiwa?', CX, 520, on(k, 'jiwa'), { size: 40 }); },
    s64: (g, k) => { sky(g, 4); dawn(g, 0.4); land(g, 7, 800); doll(g, CX, 900, 200, { glow: 1, t: k.t, arms: 0.5 }); tag(g, 'tulis di komentar', CX, 330, on(k, 'komentar'), { size: 42, fill: C.ochre }); heart(g, CX, 470, 34, on(k, 'Tulis', 0.8), k.t); },
  }; })(MAP);
  for (let i = 1; i <= 8; i++) SC['bab' + i] = chapterCard;

  // BGM: lofi lembut, epic tegang di bab Perburuan dan Badai (dipasang saat mixing). SFX hanya aksen.
  RS.define({
    open: 0.25, creep: 0.03,
    scenes: STORY.beats.map((b) => SC[b.id]),
    transition: 'fade', transDur: 0.3,   // fade pendek tanpa bunyi
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 72, ui: 'snap', cut: 'swish', bed: 0.2,   // snap dan swish dibuang saat mixing; yang dipakai hanya extra
      extra: [
        { t: wL(0, 'Land') - 0.2, k: 'stinger', vol: 0.25 }, { t: wL(4, 'diburu'), k: 'thud', vol: 0.4 }, { t: wL(9, '1718'), k: 'thud', vol: 0.4 },
        { t: wL(13, 'senjata'), k: 'thud', vol: 0.4 }, { t: wL(20, 'pertama'), k: 'sparkle', vol: 0.3 }, { t: wL(23, 'mata'), k: 'chime', notes: [72, 76, 79], vol: 0.25 },
        { t: wL(25, 'Angela'), k: 'chime', notes: [67, 72, 76, 84], vol: 0.3 }, { t: wL(31, 'lama'), k: 'thud', vol: 0.35 }, { t: wL(36, 'berkhianat'), k: 'thud', vol: 0.45 },
        { t: wL(37, 'Alpha') - 0.8, k: 'riser', dur: 1.0, vol: 0.2 }, { t: wL(42, 'meluncur'), k: 'whoosh', dur: 1.4, up: true, vol: 0.35 }, { t: wL(44, 'menghantam'), k: 'boom', size: 1, vol: 0.45 },
        { t: wL(44, 'menghantam') + 0.1, k: 'rumble', dur: 2.5, vol: 0.3 }, { t: wL(45, 'jatuh') + 2.1, k: 'boom', size: 0.7, vol: 0.4 }, { t: wL(50, 'resmi'), k: 'thud', vol: 0.3 },
        { t: wL(57, 'hidup'), k: 'sparkle', vol: 0.3 }, { t: wL(63, 'jiwa'), k: 'chime', notes: [64, 67, 72], vol: 0.25 }, { t: wL(64, 'komentar'), k: 'pop', vol: 0.3 }] },
  });
})();
