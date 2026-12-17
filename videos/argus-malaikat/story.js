// Argus: Ketika Keadilan Berubah Menjadi Kegilaan. Lore storytelling fan-made (Mobile Legends), gaya annotated collage, 16:9 (1280 x 720).
// Argus memakai GAMBAR KIRIMAN PENGGUNA (assets/pose1..5, face1..3), ditempel apa adanya. Rafaela = malaikat kertas orisinal tanpa wajah. Tidak ada aset resmi game.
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
  const chapterCard = (g, k) => { const c = k.beat.card, n = STORY.chapters.indexOf(STORY.chapters.find((x) => x[1] === c[1])), q = seg(k.u, 0.1, 0.7, 'out3'); sky(g, n + 3); night(g, 0.42); redworld(g, 0.07);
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

  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g) => { dk(g, 7, 0.5, 0.35); glowAt(g, 900, 330, 420, 0.8); goldGlow(g, 120, 120, 420, 0.5); argus(g, 'pose3', 900, 600, 560, { glow: 0.6 });
    g.save(); SH(g, 0.5); text(g, 'ARGUS', 330, 210, { font: S, weight: 700, size: 130, align: 'center', color: '#b8ff8a', ls: 14 }); g.restore();
    tag(g, 'Ketika Keadilan', 330, 310, 1, { size: 44, rot: -0.02 }); tag(g, 'Berubah Menjadi Kegilaan', 330, 395, 1, { size: 40, fill: C.red, color: C.cream, rot: 0.015 }); stamp(g, 'FAN-MADE LORE', 330, 520, 1, -0.1, 34); };

  const SC = {
    // PEMBUKA
    s0: (g, k) => { warm(g, 1, 0.3); rays(g, CX, -40, 14, 900, 0.8, k.t); land(g, 1, 500); angel(g, CX, lerp(260, 520, on(k, 'turun', 2.2, 0.3)), 95, { t: k.t }); annot(g, CX, lerp(160, 420, on(k, 'turun', 2.2, 0.3)), 240, 250, 'healer.descend()', on(k, 'malaikat')); tag(g, 'menyembuhkan', 1030, 140, on(k, 'menyembuhkan'), { size: 34, fill: C.ochre }); },
    s1: (g, k) => { dk(g, 2, 0.5, 0.3); land(g, 2, 520); const y = lerp(250, 570, RS.E.out3(on(k, 'turun', 1.2, 0.3))); argus(g, 'pose1', CX, y, 360, { glow: 0.5, t: k.t }); annot(g, CX, y - 180, 300, 370, 'punisher.descend()', on(k, 'turun', 0.5, -0.4)); tag(g, 'menghukum', 1030, 140, on(k, 'menghukumnya'), { size: 38, fill: C.red, color: C.cream }); },
    s2: (g, k) => { warm(g, 3, 0.2); g.save(); g.beginPath(); g.rect(CX, 0, CX, H); g.clip(); dk(g, 3, 0.55, 0.35); g.restore(); g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(CX, 0); g.lineTo(CX, H); g.stroke();
      angel(g, 330, 560, 105, { t: k.t, a: on(k, 'pertama', 0.6) }); argus(g, 'pose4', 950, 575, 390, { a: on(k, 'kedua', 0.6), glow: 0.3, t: k.t }); tag(g, 'RAFAELA', 330, 90, on(k, 'Rafaela'), { size: 40 }); tag(g, 'ARGUS', 950, 90, on(k, 'Argus'), { size: 40, fill: '#2a1f36', color: '#c9f5a8' }); },
    s3: (g, k) => { const ink = on(k, 'Kegelapan', 1.2, 0.4); warm(g, 3, 0.2); g.save(); g.beginPath(); g.rect(CX * (1 - ink), 0, W, H); g.clip(); dk(g, 3, 0.7, 0.4); g.restore(); angel(g, 330, 560, 105, { t: k.t, a: 1 - ink * 0.8 });
      argus(g, 'pose3', 950, 580, 420, { glow: 0.4 + ink, t: k.t }); big(g, 'MALAIKAT KEGELAPAN', CX, 110, 58, on(k, 'Malaikat'), '#b8ff8a'); },
    s4: (g, k) => { dk(g, 4, 0.5, 0.3); scales(g, 520, 540, 150, lerp(0, 0.8, on(k, 'ancaman', 1)), 'jaga', 'ancam'); argus(g, 'pose4', 1020, 575, 330, { a: on(k, 'ancaman', 0.6), glow: 0.4, t: k.t }); qmark(g, 1020, 170, 130, on(k, 'dunia', 0.6)); tag(g, 'keseimbangan', 520, 90, on(k, 'keseimbangan'), { size: 34 }); },
    s5: (g, k) => { sky(g, 5); stamp(g, 'FAN-MADE', 300, 140, on(k, 'fan-made'), -0.15, 46); tag(g, 'Mobile Legends · fiksi', 300, 300, on(k, 'Mobile'), { size: 32 });
      [['LORE', 'lore', C.teal], ['VERSI BARU', 'memisahkan', C.ochre], ['TAFSIR', 'tafsir', C.red]].forEach(([s, w, c], i) => tag(g, s, 900, 170 + i * 130, on(k, w), { size: 40, fill: c, color: C.cream, rot: (i - 1) * 0.03 })); },
    // BAB 1 — MALAIKAT KEGELAPAN
    s6: (g, k) => { warm(g, 6, 0.3); rays(g, CX, -60, 16, 900, on(k, 'berkah', 1.2), k.t); land(g, 6, 480); castle(g, CX, 520, 120); tag(g, 'Kekaisaran Moniyan', CX, 610 - 520 + 20, on(k, 'Kekaisaran'), { size: 34 }); tag(g, 'Land of Dawn', 1080, 300, on(k, 'Land'), { size: 30, fill: C.ochre }); stamp(g, 'LORE', 1110, 140, on(k, 'Menurut'), -0.15, 44); },
    s7: (g, k) => { warm(g, 7, 0.2); const p = new Path2D(); p.arc(CX, 320, 220 * on(k, 'versi', 1), 0, 7); g.save(); g.strokeStyle = C.ochre; g.lineWidth = 6; g.stroke(p); g.restore(); angel(g, 560, 470, 80, { t: k.t, a: on(k, 'Argus', 0.6) }); argus(g, 'pose4', 730, 480, 250, { a: on(k, 'Rafaela', 0.6), t: k.t });
      tag(g, 'kembar?', CX, 90, on(k, 'kembar'), { size: 40, fill: C.red, color: C.cream }); note(g, 1060, 360, 110, 0.08, 'banyak sumber'); },
    s8: (g, k) => { warm(g, 8, 0.35); land(g, 8, 500); angel(g, 400, 540, 110, { t: k.t, glow: 1.2 }); const r = rng(3); for (let i = 0; i < 18; i++) { const f = (k.t * 0.3 + r()) % 1; disc(g, 600 + r() * 520, 520 - f * 380, 3 + r() * 4, `rgba(255,215,120,${1 - f})`); }
      crowd(g, 700, 1150, 540, 6, 38, 2, 1); tag(g, 'Malaikat Cahaya', 400, 100, on(k, 'Cahaya'), { size: 38, fill: C.ochre }); tag(g, 'yang terluka', 930, 250, on(k, 'terluka'), { size: 32 }); },
    s9: (g, k) => { dk(g, 9, 0.4, 0.25); land(g, 9, 520); const sl = on(k, 'penghukum', 0.8); argus(g, 'pose2', 430, 580, 360, { t: k.t, glow: 0.3 }); [820, 940, 1060].forEach((x, i) => { g.save(); g.translate(x, 560); g.rotate(sl * (0.5 + i * 0.2)); shadowMan(g, 0, 0, 70, 1 - sl * 0.4); g.restore(); });
      annot(g, 430, 400, 300, 360, 'role: punisher', on(k, 'penghukum')); tag(g, 'kejahatan', 940, 120, on(k, 'kejahatan'), { size: 36, fill: C.red, color: C.cream }); },
    s10: (g, k) => { sky(g, 10); angel(g, 220, 560, 90, { t: k.t }); argus(g, 'pose1', 1060, 575, 300, { t: k.t }); tag(g, 'menyembuhkan', 220, 120, on(k, 'menyembuhkan'), { size: 30, fill: C.ochre }); tag(g, 'menghukum', 1060, 120, on(k, 'menghukum'), { size: 30, fill: C.red, color: C.cream });
      const q = on(k, 'tujuan', 1); arrow(g, 340, 330, 560, 330, q, C.ochre, 6); arrow(g, 940, 330, 720, 330, q, C.red, 6); tag(g, 'KESEIMBANGAN', CX, 330, on(k, 'sama'), { size: 32, fill: C.teal, color: C.cream }); },
    s11: (g, k) => { sky(g, 11); night(g, 0.15); stamp(g, 'VERSI BARU', 1080, 110, on(k, 'versi'), -0.12, 40); building(g, 360, 540, 260, 250, '#e3cfa2', 'Biara Cahaya'); g.save(); g.translate(890, 360); g.rotate(0.03); card(g, 0, 0, 380, 240, C.cream); fig(g, 'pose4', -110, 95, 180); text(g, 'NAMA:', 20, -50, { font: M, weight: 700, size: 22, color: C.ink }); text(g, 'Argus', 20, -10, { font: S, weight: 700, size: 34, color: C.ink });
      g.strokeStyle = C.red; g.lineWidth = 7; g.beginPath(); g.moveTo(10, -22); g.lineTo(10 + 150 * on(k, 'mengakui', 0.8), -22); g.stroke(); text(g, 'diakui: TIDAK', 20, 60, { font: M, weight: 700, size: 22, color: C.red, alpha: on(k, 'keberadaannya') }); g.restore(); },
    s12: (g, k) => { sky(g, 12); night(g, 0.1); doc(g, CX, 300, 560, 400, 'KEPERCAYAAN BIARA', 1, { n: 6, size: 30 }); g.save(); g.globalAlpha = 0.45 * on(k, 'malaikat', 0.8); g.fillStyle = '#f5d36b'; g.fillRect(CX - 240, 300, 480 * on(k, 'malaikat', 0.8), 26); g.restore(); tag(g, '"malaikat = perempuan"', CX, 420, on(k, 'perempuan'), { size: 34, fill: C.red, color: C.cream }); },
    s13: (g, k) => { sky(g, 0); night(g, 0.2); const lid = on(k, 'diakui', 1); argus(g, 'pose4', CX, 470, 260, { a: 1 - lid * 0.9 }); toolbox(g, CX, 540, 150, lid); annot(g, CX, 380, 260, 260, 'tool', on(k, 'alat')); tag(g, 'dipakai', 280, 200, on(k, 'Dipakai'), { size: 38 }); check(g, 400, 200, 26, on(k, 'Dipakai', 0.6, -0.4)); tag(g, 'diakui', 1000, 200, on(k, 'diakui'), { size: 38 }); cross(g, 1000, 200, 56, on(k, 'diakui', 0.6, -0.4)); },
    s14: (g, k) => { sky(g, 1); night(g, 0.3); const q = on(k, 'titik', 1.2); g.save(); g.lineWidth = 6; g.strokeStyle = C.teal; g.beginPath(); g.moveTo(80, 160); g.lineTo(lerp(80, 900, clamp(q + 0.3)), lerp(160, 330, clamp(q + 0.3))); g.stroke(); g.strokeStyle = C.ochre; g.beginPath(); g.moveTo(80, 500); g.lineTo(lerp(80, 900, clamp(q + 0.3)), lerp(500, 330, clamp(q + 0.3))); g.stroke(); g.restore();
      tag(g, 'LORE', 200, 130, 1, { size: 26, fill: C.teal, color: C.cream }); tag(g, 'VERSI BARU', 230, 540, 1, { size: 26, fill: C.ochre, color: C.cream }); disc(g, 900, 330, 18 * on(k, 'kejatuhan', 0.5), C.red); big(g, 'KEJATUHAN', 1080, 340, 46, on(k, 'kejatuhan'), C.red); },
    // BAB 2 — LAPAR AKAN KEKUATAN [TAFSIR]
    s15: (g, k) => { dk(g, 2, 0.45, 0.2); land(g, 2, 520); const n = Math.min(14, 3 + Math.floor(k.t * 2.5)); for (let i = 0; i < n; i++) shadowMan(g, 120 + (i % 7) * 170, 560 - Math.floor(i / 7) * 120, 60, 1); tag(g, 'tidak pernah habis', CX, 90, on(k, 'habis'), { size: 40, fill: C.red, color: C.cream }); },
    s16: (g, k) => { dk(g, 3, 0.45, 0.2); land(g, 3, 520); argus(g, 'pose2', 320, 580, 320, { t: k.t }); const a = on(k, 'dihukum', 0.6), b = on(k, 'muncul', 0.6); g.save(); g.translate(720, 560); g.rotate(a * 1.2); shadowMan(g, 0, 0, 70, 1 - a); g.restore(); shadowMan(g, 900, 560, 70 * b, b); shadowMan(g, 1080, 560, 70 * b, b);
      tag(g, '1 dihukum', 720, 160, on(k, 'dihukum'), { size: 32 }); tag(g, '+2 muncul', 990, 160, on(k, 'muncul'), { size: 32, fill: C.red, color: C.cream }); },
    s17: (g, k) => { dk(g, 4, 0.35, 0.15); stamp(g, 'TAFSIR', 1060, 130, on(k, 'tafsir'), -0.12, 54); portrait(g, 'face2', 420, 330, 280, 1, { rot: -0.03 }); bubble(g, 850, 330, 320, 120, '. . . ?', on(k, 'kepala'), { size: 44, tail: -1 }); tag(g, 'lore tidak merinci', 850, 500, on(k, 'merinci'), { size: 30 }); },
    s18: (g, k) => { dk(g, 5, 0.4, 0.2); argus(g, 'pose1', 300, 590, 330, { t: k.t }); bubble(g, 760, 140, 560, 100, '"aku butuh kekuatan lebih"', on(k, 'butuh'), { size: 32 }); meter(g, 1000, 520, 280, lerp(0.25, 0.85, on(k, 'banyak', 1.2)), 'power'); tag(g, 'menghukum lebih banyak', 650, 380, on(k, 'menghukum'), { size: 30 }); },
    s19: (g, k) => { dk(g, 6, 0.6, 0.35); const q = on(k, 'menyenangkan', 1.5); glowAt(g, CX, 300, 380, 0.3 + q); portrait(g, 'face1', CX, 300, 320, 1, { rot: 0.02 }); annot(g, CX, 300, 340, 340, `glow: ${(0.3 + q * 0.7).toFixed(2)}`, on(k, 'kekuatan')); tag(g, 'menyenangkan', 1040, 520, on(k, 'menyenangkan'), { size: 34, fill: '#2a1f36', color: '#c9f5a8' }); },
    s20: (g, k) => { dk(g, 7, 0.45, 0.25); argus(g, 'pose2', 330, 590, 340, { t: k.t, glow: 0.4 }); tag(g, 'tugas', 900, 200, on(k, 'tugas'), { size: 52 }); cross(g, 900, 200, 80, on(k, 'kebutuhan', 0.6, -0.5)); tag(g, 'kebutuhan', 900, 380, on(k, 'kebutuhan'), { size: 56, fill: C.red, color: C.cream, rot: -0.03 }); },
    s21: (g, k) => { dk(g, 8, 0.5, 0.3); const big2 = on(k, 'sekarang', 1.5); mirror(g, 880, 300, 320, 440, 0, () => { dk(g, 8, 0.6, 0.4); glowAt(g, 880, 330, 220, 0.5 + big2); fig(g, 'pose3', 880, 520, lerp(250, 470, big2)); }); argus(g, 'pose4', 330, 590, 300, { t: k.t });
      tag(g, 'siapa yang bersalah?', 330, 110, on(k, 'bersalah'), { size: 30 }); cross(g, 330, 110, 70, on(k, 'seberapa', 0.6, -0.3)); tag(g, 'seberapa kuat aku?', 330, 210, on(k, 'seberapa'), { size: 32, fill: C.red, color: C.cream }); },
    // BAB 3 — BISIKAN ABYSS
    s22: (g, k) => { dk(g, 9, 0.6, 0.45); abyss(g, CX, 330, 360, 190, on(k, 'pendengar', 1.5), k.t); tag(g, 'ambisi', 220, 100, on(k, 'Ambisi'), { size: 40, fill: C.red, color: C.cream }); },
    s23: (g, k) => { dk(g, 10, 0.55, 0.4); stamp(g, 'LORE', 1120, 90, on(k, 'lore'), -0.15, 40); abyss(g, 260, 300, 200, 130, 1, k.t); chess(g, 860, 320, 60, 0); argus(g, 'pose4', 860, 450, 200, { t: k.t }); string(g, 400, 300, 820, 300, on(k, 'menggiring', 1.2));
      tag(g, 'Lord of Abyss', 260, 500, on(k, 'Lord'), { size: 32, fill: '#4a2f6e', color: C.cream }); annot(g, 860, 350, 180, 220, 'bidak', on(k, 'rencananya')); },
    s24: (g, k) => { dk(g, 11, 0.55, 0.35); RS.rr(g, CX - 130, 470, 260, 90, 8, '#5a4a40'); sealRing(g, CX, 330, 130 * (0.6 + 0.4 * on(k, 'segel', 1)), k.t, 0.9, '190,120,255'); annot(g, CX, 330, 300, 300, 'umpan', on(k, 'Umpannya')); tag(g, 'segel kuno', CX, 610 - 520 + 20, on(k, 'kuno'), { size: 34 }); },
    s25: (g, k) => { dk(g, 0, 0.55, 0.35); const q = on(k, 'pedang', 1); argus(g, 'pose5', 420, 600, 430, { t: k.t, glow: q }); g.save(); g.globalAlpha = q; g.fillStyle = 'rgba(200,255,170,.6)'; const sx = lerp(300, 520, (k.t * 0.8) % 1); g.fillRect(sx, 150, 18, 220); g.restore();
      annot(g, 470, 260, 160, 220, 'item: Meteoric Sword', on(k, 'Meteoric')); tag(g, 'pedang iblis', 960, 200, on(k, 'iblis'), { size: 38, fill: C.red, color: C.cream }); tag(g, 'Pedang Meteor', 960, 360, on(k, 'Meteor'), { size: 36, fill: '#2a1f36', color: '#c9f5a8' }); },
    s26: (g, k) => { dk(g, 1, 0.6, 0.4); const q = on(k, 'meledak', 0.8); const sh = q > 0 && q < 1 ? (1 - q) * 8 : 0; g.save(); g.translate(Math.sin(k.t * 60) * sh, Math.cos(k.t * 50) * sh); glowAt(g, CX, 330, 500, 0.4 + q);
      argus(g, 'pose3', CX, 590, 440, { t: k.t, glow: 0.5 + q }); for (let i = 0; i < 6; i++) crackAt(g, CX + Math.cos(i) * 360, 330 + Math.sin(i * 2) * 200, 200, on(k, 'kebencian', 1.5, 0.05 - i * 0.1), i + 3, '#9cff6a', 3); g.restore(); tag(g, 'kutukan', 230, 120, on(k, 'kutukan'), { size: 38, fill: '#2a1f36', color: '#c9f5a8' }); flash(g, q); },
    s27: (g, k) => { sky(g, 2); night(g, 0.25); stamp(g, 'VERSI BARU', 1080, 100, on(k, 'Versi'), -0.12, 40); const o = on(k, 'sadar', 1.2); g.save(); g.translate(560, 340); card(g, 0, 0, 520, 360, '#c9a36a', -0.02); portrait(g, 'face3', 0, 10, 200, clamp(on(k, 'manusia', 1)), { rot: 0.05 }); g.save(); g.translate(-260, -180); g.rotate(-o * 1.4); const fl = RS.poly([[0, 0], [520, 0], [520, 360], [0, 360]]); cut(g, fl, '#d9b77a', [0, 520, 0, 360], 12); text(g, 'RAHASIA', 260, 190, { font: S, weight: 700, size: 52, align: 'center', color: C.red }); g.restore(); g.restore();
      tag(g, 'anak manusia', 1050, 300, on(k, 'manusia'), { size: 34 }); tag(g, 'identitas disembunyikan', 1000, 440, on(k, 'identitasnya'), { size: 28, fill: C.red, color: C.cream }); },
    s28: (g, k) => { dk(g, 3, 0.45, 0.3); globe(g, CX, 440, 170, k.t); argus(g, 'pose5', CX, 300, 300, { t: k.t, glow: 0.3, a: on(k, 'merebut', 0.6) }); tag(g, 'kendali dunia', 1040, 160, on(k, 'mengendalikan'), { size: 34 }); },
    s29: (g, k) => { dk(g, 4, 0.55, 0.35); const q = on(k, 'kehilangan', 1.2); const bob = Math.sin(k.t * 3) * 10 * q; argus(g, 'pose1', CX, 590 + bob, 380, { t: k.t }); puppet(g, [[CX - 120, 280 + bob], [CX - 30, 210 + bob], [CX + 90, 300 + bob]], q, k.t * 3);
      annot(g, CX, 400, 300, 360, 'kendali: 0%', on(k, 'kendali', 0.5, 0, 1)); tag(g, 'dirinya sendiri', 1060, 300, on(k, 'sendiri'), { size: 32, fill: C.red, color: C.cream }); },
    // BAB 4 — MALAIKAT YANG JATUH
    s30: (g, k) => { const pad = on(k, 'padam', 0.6); dk(g, 5, lerp(0.35, 0.85, pad), 0.3); const c = on(k, 'menggelap', 1.4); angel(g, 420, 560, 110, { t: k.t, glow: 1 - c, wcol: `rgb(${Math.round(lerp(246, 50, c))},${Math.round(lerp(241, 30, c))},${Math.round(lerp(228, 70, c))})`, a: 1 - pad * 0.7 });
      candle(g, 930, 520, 120, 1 - pad, k.t); tag(g, 'sayap', 420, 90, on(k, 'Sayapnya'), { size: 34 }); tag(g, 'cahaya', 930, 120, on(k, 'Cahayanya'), { size: 34, alpha: 1 - pad }); },
    s31: (g, k) => { dk(g, 6, 0.65, 0.45); const q = on(k, 'bangkit', 1.6, 0.3); glowAt(g, CX, 330, 500, q); argus(g, 'pose3', CX, lerp(800, 590, RS.E.out3(q)), 460, { t: k.t, glow: q }); g.save(); g.globalAlpha = 1 - on(k, 'bangkit', 0.6); tag(g, 'jatuh', 280, 150, on(k, 'jatuh'), { size: 40 }); arrow(g, 280, 200, 280, 420, on(k, 'jatuh', 0.8), C.cream); g.restore();
      big(g, 'MALAIKAT KEGELAPAN', CX, 90, 54, on(k, 'Kegelapan'), '#b8ff8a'); },
    s32: (g, k) => { dk(g, 7, 0.5, 0.35); stamp(g, 'KATA SUMBER', 300, 120, on(k, 'Beberapa'), -0.1, 40); scroll(g, 760, 330, 560, 380, on(k, 'menyerahkan', 1.2), 0, 'PERJANJIAN?'); qmark(g, 760, 400, 160, on(k, 'jiwanya', 0.6)); abyss(g, 220, 440, 150, 90, on(k, 'Abyss', 1), k.t);
      tag(g, 'Eternal Evil', 1090, 560, on(k, 'Evil'), { size: 34, fill: '#2a1f36', color: '#c9f5a8' }); },
    s33: (g, k) => { dk(g, 8, 0.5, 0.35); argus(g, 'pose4', 330, 590, 340, { t: k.t }); compass(g, 880, 320, 180, k.t * lerp(0.5, 9, on(k, 'hilang', 1.5))); tag(g, 'wujud', 330, 110, on(k, 'wujudnya'), { size: 34 }); tag(g, 'tujuan: ???', 880, 560, on(k, 'Tujuannya'), { size: 34, fill: C.red, color: C.cream }); },
    s34: (g, k) => { dk(g, 9, 0.45, 0.3); land(g, 9, 520); argus(g, 'pose2', 360, 590, 360, { t: k.t, glow: 0.5 }); const back = on(k, 'ketakutan', 1); crowd(g, 780 + back * 120, 1180 + back * 60, 560, 6, 40, 5, -1);
      tag(g, 'punisher', 360, 110, on(k, 'Dulu'), { size: 34 }); cross(g, 360, 110, 70, on(k, 'Kini', 0.6)); tag(g, 'threat', 980, 160, on(k, 'Kini'), { size: 44, fill: C.red, color: C.cream }); },
    s35: (g, k) => { warm(g, 10, 0.1); night(g, 0.35); angel(g, 360, 560, 110, { t: k.t, droop: 0.4, glow: 0.6 }); const tr = on(k, 'kehilangan', 1); g.save(); g.translate(880, 320); card(g, -120 - tr * 30, 0, 240, 300, C.cream, -0.04 - tr * 0.1); card(g, 120 + tr * 30, 0, 240, 300, C.cream, 0.04 + tr * 0.1); g.restore();
      angel(g, 760 - tr * 30, 430, 60, { glow: 0, t: k.t }); fig(g, 'pose4', 1000 + tr * 30, 450, 210); tag(g, 'saudara', 880, 90, on(k, 'saudara'), { size: 36 }); },
    s36: (g, k) => { dk(g, 11, 0.5, 0.35); stamp(g, 'LORE', 1140, 90, on(k, 'lore'), -0.15, 38); angel(g, 270, 560, 110, { t: k.t, glow: 1.2 }); argus(g, 'pose4', 980, 590, 360, { t: k.t });
      const p = (k.t * 0.9) % 1, a = on(k, 'memurnikan', 0.5); g.save(); g.globalAlpha = a * (0.4 + 0.6 * Math.sin(p * Math.PI)); g.strokeStyle = '#f5d36b'; g.lineWidth = 14; g.beginPath(); g.moveTo(360, 380); g.lineTo(lerp(360, 900, p), 380); g.stroke(); g.restore(); tag(g, 'memurnikan ×3', CX, 120, on(k, 'berulang'), { size: 34, fill: C.ochre }); },
    s37: (g, k) => { dk(g, 0, 0.55, 0.4); angel(g, 270, 560, 110, { t: k.t, glow: 0.6 }); argus(g, 'pose3', 960, 590, 400, { t: k.t, glow: 0.8 }); const q = on(k, 'amarah', 0.8); g.save(); g.strokeStyle = '#9cff6a'; g.lineWidth = 10; g.globalAlpha = q; g.beginPath(); g.moveTo(820, 380); g.lineTo(lerp(820, 420, q), 380); g.stroke(); g.restore(); flash(g, q);
      tag(g, 'amarah', 620, 140, on(k, 'amarah'), { size: 40, fill: C.red, color: C.cream }); tag(g, 'kekerasan', 620, 240, on(k, 'kekerasan'), { size: 36, fill: '#2a1f36', color: '#c9f5a8' }); },
    s38: (g, k) => { dk(g, 1, 0.6, 0.3); goldGlow(g, CX, 330, 300, 0.5); angel(g, CX, 640, 240, { t: k.t * 0.5, droop: lerp(0.2, 0.9, on(k, 'melukaimu', 2)), glow: 0.5 }); tag(g, 'masih disayangi', 250, 160, on(k, 'sayangi'), { size: 30 }); tag(g, 'melukaimu', 1040, 160, on(k, 'melukaimu'), { size: 36, fill: C.red, color: C.cream }); },
    // BAB 5 — KEJAHATAN ABADI
    s39: (g, k) => { dk(g, 2, 0.55, 0.35); filmstrip(g, 320, 300, -k.t * 120, ['pose2', 'pose5', 'pose1', 'pose3']); tag(g, 'pertarungan → pertarungan', CX, 90, on(k, 'pertarungan'), { size: 36, fill: C.red, color: C.cream }); },
    s40: (g, k) => { dk(g, 3, 0.55, 0.4); argus(g, 'pose3', 300, 590, 340, { t: k.t, glow: 0.3 + 0.5 * on(k, 'kuat', 1) }); loop3(g, 860, 320, 190, ['terluka', 'marah', 'kuat'], k.t * lerp(0.3, 1.5, on(k, 'kuat', 1)), on(k, 'Semakin', 2.5)); },
    s41: (g, k) => { dk(g, 4, 0.55, 0.35); argus(g, 'pose1', 440, 590, 400, { t: k.t, glow: 0.4 }); chains(g, 440, 450, 300, on(k, 'kutukan', 1.4), k.t); tag(g, 'senjata', 980, 180, on(k, 'senjata'), { size: 36 }); cross(g, 980, 180, 70, on(k, 'kutukan', 0.6, -0.3)); tag(g, 'kutukan', 980, 340, on(k, 'kutukan'), { size: 44, fill: '#2a1f36', color: '#c9f5a8' }); },
    s42: (g, k) => { dk(g, 5, 0.5, 0.3); argus(g, 'pose5', 360, 590, 400, { t: k.t, glow: 0.5 + 0.3 * Math.sin(k.t * 6) }); const q = on(k, 'menolak', 1); hpbar(g, 860, 200, 380, lerp(0.6, 0, q)); text(g, 'tetap berdiri', 860, 260, { font: M, weight: 700, size: 24, align: 'center', color: '#c9f5a8', alpha: q });
      stopwatch(g, 860, 420, 90, -k.t * 2); annot(g, 860, 420, 220, 220, 'skill: Eternal Evil', on(k, 'kekuatan')); tag(g, 'beberapa detik', 1120, 560, on(k, 'detik'), { size: 26 }); },
    s43: (g, k) => { dk(g, 6, 0.45, 0.3); trophy(g, CX, 520, 190, on(k, 'kemenangan', 1.2)); qmark(g, 1000, 300, 150, on(k, 'kemenangan', 0.6)); },
    s44: (g, k) => { dk(g, 7, 0.5, 0.3); hourglass(g, 420, 320, 180, k.t); tag(g, 'tanpa akhir', 900, 200, on(k, 'akhir'), { size: 40 }); tag(g, 'tanpa tujuan', 900, 360, on(k, 'tujuan'), { size: 40, fill: C.red, color: C.cream }); },
    s45: (g, k) => { dk(g, 8, 0.5, 0.35); argus(g, 'pose4', 330, 590, 360, { t: k.t }); mirror(g, 880, 310, 300, 420, on(k, 'kehilangan', 1), () => { dk(g, 8, 0.7, 0.4); g.save(); g.globalAlpha = 1 - on(k, 'sendiri', 1.2); fig(g, 'pose4', 880, 500, 300); g.restore(); }); tag(g, 'kuat tanpa batas', 330, 110, on(k, 'batas'), { size: 32 }); },
    // BAB 6 — MAKNA KEJATUHANNYA [TAFSIR]
    s46: (g, k) => { const z = lerp(1, 0.7, on(k, 'jauh', 2.5)); sky(g, 9); g.save(); g.translate(CX, 330); g.scale(z, z); g.translate(-CX, -330); land(g, 4, 460); castle(g, 420, 460, 70); argus(g, 'pose4', 880, 470, 220); g.restore(); tag(g, 'dunia fantasi', CX, 90, on(k, 'fantasi'), { size: 38 }); stamp(g, 'TAFSIR', 1120, 120, 1, -0.15, 36); },
    s47: (g, k) => { sky(g, 10); const q = on(k, 'dekat', 1); tower(g, 300, 560, 160, 300 * q, k.t); tower(g, 520, 560, 130, 220 * q, k.t); tower(g, 780, 560, 170, 340 * q, k.t); tower(g, 1010, 560, 140, 260 * q, k.t); tag(g, 'polanya dekat', CX, 90, on(k, 'polanya'), { size: 40, fill: C.teal, color: C.cream }); },
    s48: (g, k) => { sky(g, 11); night(g, 0.1); person(g, 360, 560, 80, { col: C.teal, face: false, arms: 0.4 }); const q = on(k, 'masalah', 1); g.save(); g.translate(850, 420); g.rotate(k.t * (1 - q) * 0.6); const gr = new Path2D(); for (let i = 0; i < 16; i++) { const a = (i / 16) * RS.TAU, r = i % 2 ? 90 : 110; gr.lineTo(Math.cos(a) * r, Math.sin(a) * r); } gr.closePath(); cut(g, gr, C.ochre, [-110, 110, -110, 110], 10); disc(g, 0, 0, 30, C.ink); g.restore();
      crackAt(g, 850, 420, 220, q, 6, C.red, 4); tag(g, 'memperbaiki', 360, 130, on(k, 'memperbaiki'), { size: 34 }); tag(g, 'bagian dari masalah', 850, 130, on(k, 'masalah'), { size: 34, fill: C.red, color: C.cream }); },
    s49: (g, k) => { sky(g, 0); night(g, 0.15); const q = on(k, 'batas', 1.2); g.fillStyle = '#7a5434'; g.fillRect(0, 150, W, 22); ladder(g, CX, 580, lerp(300, 560, q), 'ambisi', C.red); crackAt(g, CX, 160, 200, q, 2, C.ink, 4); tag(g, 'alasan', 280, 300, on(k, 'alasan'), { size: 32 }); tag(g, 'tanpa batas', 1000, 300, on(k, 'batas'), { size: 34, fill: C.red, color: C.cream }); },
    s50: (g, k) => { sky(g, 1); night(g, 0.15); person(g, CX, 560, 120, { col: C.navy, face: false }); crown(g, CX, lerp(80, 300, RS.E.out3(on(k, 'merasa', 0.8))), 60, C.ochre); tag(g, '"tak akan kalah"', 1020, 200, on(k, 'kalah'), { size: 36, fill: C.red, color: C.cream }); },
    s51: (g, k) => { sky(g, 2); night(g, 0.1); scales(g, CX, 560, 170, lerp(0, -0.8, on(k, 'membenarkan', 1)), 'tujuan baik', 'cara buruk'); tag(g, 'membenarkan', CX, 80, on(k, 'membenarkan'), { size: 36, fill: C.red, color: C.cream }); },
    s52: (g, k) => { sky(g, 3); night(g, 0.2); g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(120, 330); g.lineTo(120 + 1040 * on(k, 'pertanyaannya', 1.5), 330); g.stroke(); const p = Math.sin(k.t * 3) * 0.2 + 1; disc(g, 120, 330, 22 * p, '#f6f1e4'); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(120, 330, 22 * p, 0, 7); g.stroke();
      disc(g, 1160, 330, 22, '#1e1712'); tag(g, 'jahat sejak awal?', 300, 200, on(k, 'jahat'), { size: 32 }); cross(g, 300, 200, 70, on(k, 'awal', 0.6, -0.2)); fig(g, 'pose4', 1160, 300, 180); },
    s53: (g, k) => { sky(g, 4); night(g, 0.3); g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(120, 420); g.lineTo(1160, 420); g.stroke(); for (let i = 0; i < 7; i++) qmark(g, 180 + i * 150, 390, 90, 1 - on(k, 'berhenti', 1.6, 0.05 - i * 0.15)); tag(g, 'kapan berhenti bertanya?', CX, 130, on(k, 'kapan'), { size: 38, fill: C.red, color: C.cream }); },
    s54: (g, k) => { dk(g, 5, 0.7, 0.4); const q = on(k, 'diselamatkan', 1.5); g.save(); g.globalAlpha = 0.25 + 0.75 * q; const gr = g.createLinearGradient(0, 0, 400, 500); gr.addColorStop(0, 'rgba(255,215,130,.9)'); gr.addColorStop(1, 'rgba(255,215,130,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(80 + 60 * q, 0); g.lineTo(820, 600); g.lineTo(700, 600); g.fill(); g.restore();
      argus(g, 'pose4', 820, 600, 360, { t: k.t }); qmark(g, 300, 380, 150, on(k, 'diselamatkan', 0.6)); },
    s55: (g, k) => { dk(g, 6, 0.6, 0.3); land(g, 6, 520); stamp(g, 'LORE', 1120, 100, on(k, 'lore'), -0.15, 38); angel(g, lerp(250, 760, clamp(k.u)), 560, 100, { t: k.t, lamp: 1, glow: 0.8 }); tag(g, 'tidak pernah berhenti mencari', CX, 160, on(k, 'mencarinya'), { size: 32, fill: C.ochre }); },
    s56: (g, k) => { dk(g, 7, 0.55, 0.3); goldGlow(g, 0, 200, 500, 0.6); argus(g, 'pose1', 300, 600, 380, { t: k.t * 0.5 }); quote(g, 860, 300, 680, ['Kegelapan terbesar bukan saat', 'kita kalah oleh musuh,', 'tapi saat kita lupa', 'untuk apa kita bertarung.'], 'penutup · tafsir video ini', on(k, 'Karena', 1), { size: 30 }); },
    s57: (g, k) => { dk(g, 8, 0.45, 0.25); argus(g, 'pose4', 260, 600, 340, { t: k.t }); angel(g, 1060, 560, 90, { t: k.t, glow: 0.8 }); card(g, CX, 300, 400, 260, C.cream, -0.01); big(g, 'Masih bisa', CX, 230, 36, 1); big(g, 'diselamatkan?', CX, 280, 36, 1);
      [['YA', CX - 90], ['TIDAK', CX + 90]].forEach(([s, x], i) => { tag(g, s, x, 360, on(k, 'Tulis', 0.5, -i * 0.2), { size: 32, fill: i ? C.red : C.teal, color: C.cream }); }); tag(g, 'tulis di komentar', CX, 520, on(k, 'komentar'), { size: 40, fill: C.ochre }); },
  };
  for (let i = 1; i <= 6; i++) SC['bab' + i] = chapterCard;
  const wL = (i, w, n = 0) => wAbs(STORY.beats.findIndex((b) => b.id === 's' + i), w, n);

  RS.define({
    open: 0.25, creep: 0.03,
    scenes: STORY.beats.map((b) => SC[b.id]),
    transition: 'fade', transDur: 0.3,   // fade pendek tanpa bunyi
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 64, ui: 'snap', cut: 'swish', bed: 0.2,   // snap dan swish dibuang saat mixing; yang dipakai hanya extra
      extra: [
        { t: wL(0, 'turun') - 0.2, k: 'chime', notes: [72, 76, 79], vol: 0.2 }, { t: wL(1, 'turun'), k: 'rumble', dur: 1.6, vol: 0.3 }, { t: wL(1, 'menghukumnya'), k: 'thud', vol: 0.35 }, { t: wL(3, 'Kegelapan'), k: 'stinger', vol: 0.25 },
        { t: wL(5, 'fan-made'), k: 'thud', vol: 0.3 }, { t: wL(6, 'Menurut'), k: 'thud', vol: 0.28 }, { t: wL(9, 'penghukum'), k: 'thud', vol: 0.35 }, { t: wL(11, 'versi'), k: 'thud', vol: 0.3 }, { t: wL(14, 'kejatuhan'), k: 'boom', size: 0.6, vol: 0.3 },
        { t: wL(17, 'tafsir'), k: 'thud', vol: 0.35 }, { t: wL(20, 'kebutuhan'), k: 'thud', vol: 0.35 }, { t: wL(22, 'pendengar') - 0.4, k: 'rumble', dur: 2.4, vol: 0.32 }, { t: wL(23, 'lore'), k: 'thud', vol: 0.28 },
        { t: wL(25, 'pedang'), k: 'stinger', vol: 0.22 }, { t: wL(26, 'meledak'), k: 'boom', size: 0.8, vol: 0.38 }, { t: wL(27, 'Versi'), k: 'thud', vol: 0.3 }, { t: wL(29, 'kehilangan'), k: 'rumble', dur: 1.8, vol: 0.28 },
        { t: wL(30, 'padam'), k: 'thud', vol: 0.4 }, { t: wL(31, 'bangkit'), k: 'rumble', dur: 2.2, vol: 0.35 }, { t: wL(31, 'Kegelapan'), k: 'boom', size: 0.7, vol: 0.35 }, { t: wL(32, 'Beberapa'), k: 'thud', vol: 0.28 }, { t: wL(36, 'lore'), k: 'thud', vol: 0.28 },
        { t: wL(37, 'amarah'), k: 'boom', size: 0.5, vol: 0.32 }, { t: wL(41, 'kutukan'), k: 'thud', vol: 0.32 }, { t: wL(42, 'menolak'), k: 'tick', vol: 0.3 }, { t: wL(43, 'kemenangan'), k: 'thud', vol: 0.3 },
        { t: wL(46, 'fantasi'), k: 'thud', vol: 0.25 }, { t: wL(54, 'diselamatkan'), k: 'chime', notes: [67, 72, 76], vol: 0.22 }, { t: wL(55, 'mencarinya'), k: 'chime', notes: [72, 76, 79, 84], vol: 0.2 }, { t: wL(57, 'komentar'), k: 'pop', vol: 0.3 }] },
  });
})();
