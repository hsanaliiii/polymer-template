// Mugen Tsukuyomi versi Indonesia (long YouTube cut): satire in the annotated collage look, 16:9 (1280 x 720). Engraved paper cut-outs
// on an old star chart. The moon is a plain paper moon with a sleepy face, as in the short version: no eye, symbol or design from any anime.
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
  const person = (g, x, y, s, { col = C.teal, mood = 0, arms = 0, face = true, sign = null, turn = 0, sleep = 0, lie = 0, hat = null } = {}) => {
    g.save(); g.translate(x, y); g.rotate(-lie * 1.45);
    if (arms > 0 || sign) { g.strokeStyle = C.ink; g.lineWidth = s * 0.16; g.lineCap = 'round'; for (const d of [-1, 1]) { const a = lerp(0.35, 2.6, sign ? 1 : arms) * d; g.beginPath(); g.moveTo(d * 0.3 * s, -1.15 * s); g.lineTo(d * 0.3 * s + Math.sin(a) * 0.75 * s, -1.15 * s - Math.cos(a) * 0.75 * s * (arms > 0.5 || sign ? 1 : -1)); g.stroke(); } }
    if (sign) { g.strokeStyle = '#6b4a2c'; g.lineWidth = s * 0.1; g.beginPath(); g.moveTo(0, -1.6 * s); g.lineTo(0, -2.6 * s); g.stroke(); card(g, 0, -3.0 * s, s * 2.2, s * 0.9, C.cream, Math.sin(x) * 0.08); text(g, sign, 0, -2.86 * s, { font: S, weight: 700, size: s * 0.42, align: 'center', color: C.red }); }
    const torso = RS.poly([[-0.5 * s, 0], [0.5 * s, 0], [0.33 * s, -1.3 * s], [-0.33 * s, -1.3 * s]]); cut(g, torso, col, [-0.1 * s, 0.5 * s, -1.4 * s, 0], s * 0.13);
    const hy = -1.72 * s, head = new Path2D(); head.arc(0, hy, 0.4 * s, 0, 7); cut(g, head, C.cream, [0, 0.4 * s, hy - 0.4 * s, hy + 0.4 * s], s * 0.1);
    if (face) { g.strokeStyle = C.ink; g.lineWidth = Math.max(1.6, s * 0.07); g.lineCap = 'round'; for (const d of [-1, 1]) { if (sleep > 0.5) { g.beginPath(); g.arc(d * 0.15 * s, hy - 0.04 * s, 0.07 * s, 0.2, Math.PI - 0.2); g.stroke(); } else disc(g, d * 0.15 * s + turn * 0.1 * s, hy - 0.05 * s, 0.05 * s, C.ink); }
      if (hat) { g.fillStyle = hat; g.beginPath(); g.ellipse(0, hy - 0.3 * s, 0.42 * s, 0.16 * s, 0, Math.PI, 0); g.fill(); g.fillRect(-0.5 * s, hy - 0.32 * s, 1.0 * s, 0.08 * s); }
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

  // ===== cut-outs for this story (all original) ===================================================================================
  /** the paper moon with a sleepy face (as in the short version). red 0..1 tints it, off 0..1 puts it out, crack 0..1 splits it */
  const smoon = (g, x, y, r, { glow = 0, red = 0, off = 0, crack = 0, face = true } = {}) => {
    if (glow > 0) { const gr = g.createRadialGradient(x, y, r * 0.8, x, y, r * 2.8); gr.addColorStop(0, `rgba(${Math.round(lerp(240, 220, red))},${Math.round(lerp(200, 70, red))},${Math.round(lerp(120, 50, red))},${0.55 * glow * (1 - off)})`); gr.addColorStop(1, 'rgba(220,70,50,0)'); g.fillStyle = gr; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
    moon(g, x, y, r, 0, red > 0.5 ? '#ecb59c' : C.cream);
    if (face) { g.strokeStyle = C.ink; g.lineWidth = Math.max(2, r * 0.03); g.lineCap = 'round'; for (const d of [-1, 1]) { g.beginPath(); g.arc(x + d * r * 0.3, y - r * 0.08, r * 0.13, 0.15, Math.PI - 0.15); g.stroke(); } g.beginPath(); g.arc(x, y + r * 0.18, r * 0.16, 0.3, Math.PI - 0.3); g.stroke(); }
    if (crack > 0) { g.save(); g.strokeStyle = C.ink; g.lineWidth = r * 0.05; g.lineJoin = 'round'; g.beginPath(); const P = [[0, -1], [-0.12, -0.6], [0.1, -0.3], [-0.08, 0.05], [0.14, 0.4], [-0.02, 0.7], [0.06, 1]]; P.slice(0, Math.max(2, Math.ceil(P.length * crack))).forEach(([a, b], i) => (i ? g.lineTo(x + a * r, y + b * r) : g.moveTo(x + a * r, y + b * r))); g.stroke(); g.restore(); }
    if (off > 0) { g.save(); g.globalAlpha = off * 0.8; g.fillStyle = '#2a211a'; g.beginPath(); g.arc(x, y, r + 1, 0, 7); g.fill(); g.restore(); }
  };
  /** a red light cone from the moon down to the ground */
  const beam = (g, x, y, w0, w1, yb, a) => { if (a <= 0) return; g.save(); const gr = g.createLinearGradient(0, y, 0, yb); gr.addColorStop(0, `rgba(214,70,50,${0.45 * a})`); gr.addColorStop(1, `rgba(214,70,50,${0.12 * a})`); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w0 / 2, y); g.lineTo(x + w0 / 2, y); g.lineTo(x + w1 / 2, yb); g.lineTo(x - w1 / 2, yb); g.closePath(); g.fill(); g.restore(); };
  const zz = (g, x, y, k, a = 1) => { for (let i = 0; i < 2; i++) { const q = (k.t * 0.6 + i * 0.5) % 1; text(g, 'z', x + q * 26, y - q * 40, { font: S, style: 'italic', size: 22 + i * 8, color: C.ink, alpha: a * Math.sin(q * Math.PI) }); } };
  const sleeper = (g, k, x, y, s = 50, col = C.teal, o = {}) => { person(g, x, y, s, { col, sleep: 1, lie: 1, mood: 0.8, ...o }); zz(g, x - 1.6 * s, y - 1.9 * s, k); };
  /** a dream cloud at (x, y) with little puffs trailing down to (fx, fy); inner(g) draws inside, burst 0..1 blows it apart */
  const dreamCloud = (g, x, y, w, h, q, fx, fy, inner, burst = 0) => { if (q <= 0) return; if (burst > 0) { for (let i = 0; i < 14; i++) { const an = i * 0.45 + 0.3, d = RS.E.out3(burst) * (200 + (i % 4) * 60); g.save(); g.globalAlpha = clamp(1.2 - burst); disc(g, x + Math.cos(an) * d, y + Math.sin(an) * d * 0.6, 14 + (i % 3) * 8, C.cream); g.restore(); } if (burst > 0.12) return; } g.save(); g.globalAlpha *= clamp(q * 2);
    for (let i = 0; i < 3; i++) { const p = (i + 1) / 4; disc(g, lerp(fx, x - w * 0.3, p), lerp(fy, y + h * 0.45, p), 6 + i * 5, C.cream); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.arc(lerp(fx, x - w * 0.3, p), lerp(fy, y + h * 0.45, p), 6 + i * 5, 0, 7); g.stroke(); }
    const z = lerp(0.5, 1, RS.E.back(clamp(q))) * (1 + burst * 0.6); g.translate(x, y); g.scale(z, z); const pts = RS.circlePts(0, 0, 1, 48).map(([a, b], j) => { const bump = 1 + 0.1 * Math.abs(Math.sin(j * 0.52)); return [a * w * 0.5 * bump, b * h * 0.5 * bump]; }); const p = RS.wobble(pts, 2, 3, true, 3); cut(g, p, C.cream, [-w * 0.1, w * 0.55, -h * 0.55, h * 0.55], 14);
    g.save(); g.clip(p); if (inner) inner(g); g.restore(); g.restore(); };
  /** rice plants in rows across the frame; grow 0..1, ripe adds grain */
  const field = (g, x0, x1, y0, grow, rows = 3, seed = 3) => { const r = rng(seed), n = Math.floor((x1 - x0) / 60); for (let row = 0; row < rows; row++) for (let i = 0; i < n; i++) { const x = x0 + i * 60 + (row % 2) * 30 + r() * 8, y = y0 + row * 34, h = lerp(8, 56 + row * 8, grow) * (0.85 + r() * 0.3); g.strokeStyle = grow > 0.3 ? '#6f7a3a' : '#7a6a55'; g.lineWidth = 3; for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 6, y - h * 0.6, x + d * 12 * grow, y - h); g.stroke(); } if (grow > 0.6) disc(g, x + 10 * grow, y - h + 4, 5 * grow, C.ochre); } };
  /** a loose archipelago, west to east */
  const ISLES = [[150, 330, 70, 26], [260, 360, 95, 22], [420, 380, 120, 16], [480, 300, 80, 50], [640, 320, 60, 40], [740, 360, 70, 14], [830, 380, 40, 12], [880, 320, 34, 30], [1050, 340, 120, 38]];
  const archipelago = (g, q = 1, dy = 0, sc = 1) => { ISLES.forEach(([x, y, w, h], i) => { const a = clamp(q * ISLES.length - i); if (a <= 0) return; g.save(); g.globalAlpha *= a; island(g, x, y * sc + dy, w * sc, h * sc, i + 2); g.restore(); }); };
  const island = (g, x, y, w, h, seed) => { const p = RS.wobble(RS.circlePts(x, y, w, 30).map(([a, b]) => [a, y + (b - y) * (h / w)]), 4, seed, true, 3); cut(g, p, seed % 2 ? '#b99a64' : '#a3925e', [x - w * 0.2, x + w, y - h, y + h], 8); };
  const clockAt = (g, x, y, r, hour, label) => { const f = new Path2D(); f.arc(x, y, r, 0, 7); cut(g, f, C.cream, [x - r * 0.2, x + r, y - r, y + r], 8); g.strokeStyle = C.ink; g.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = i * 0.5236; g.beginPath(); g.moveTo(x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82); g.lineTo(x + Math.sin(a) * r * 0.93, y - Math.cos(a) * r * 0.93); g.stroke(); }
    const ha = (hour % 12) / 12 * RS.TAU, ma = (hour % 1) * RS.TAU; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5); g.stroke(); g.lineWidth = 3.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(ma) * r * 0.75, y - Math.cos(ma) * r * 0.75); g.stroke(); disc(g, x, y, 5, C.red);
    if (label) tag(g, label, x, y + r + 34, 1, { size: 26 }); };
  const motor = (g, x, y, s, col = C.teal) => { g.save(); g.translate(x, y); g.scale(s, s); disc(g, -38, 0, 17, C.ink); disc(g, 40, 0, 17, C.ink); disc(g, -38, 0, 7, '#9a9082'); disc(g, 40, 0, 7, '#9a9082'); const b = RS.poly([[-45, -12], [30, -12], [48, -30], [30, -38], [-10, -30], [-40, -30]]); cut(g, b, col, [-45, 48, -38, -12], 6); g.restore(); person(g, x - 4 * s, y - 24 * s, 26 * s, { col: C.ochre, hat: C.teal }); };
  const board = (g, x, y, w, h, s) => { const p = new Path2D(); p.rect(x - w / 2, y - h / 2, w, h); cut(g, p, '#3f5a48', [x - w / 2, x + w / 2, y - h / 2, y + h / 2], 14); g.strokeStyle = '#7a5434'; g.lineWidth = 8; g.strokeRect(x - w / 2, y - h / 2, w, h); text(g, s, x, y + h * 0.12, { font: S, style: 'italic', weight: 700, size: h * 0.36, align: 'center', color: '#efe8d6' }); };
  const chili = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = C.red; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * 0.35, s, -s * 0.1); g.quadraticCurveTo(0, s * 0.45, -s, 0); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); g.strokeStyle = C.green; g.lineWidth = 4; g.beginPath(); g.moveTo(-s, 0); g.lineTo(-s * 1.3, -s * 0.2); g.stroke(); g.restore(); };
  const bottle = (g, x, y, s) => { const p = new Path2D(); p.moveTo(x - 0.3 * s, y); p.lineTo(x - 0.3 * s, y - 0.9 * s); p.lineTo(x - 0.12 * s, y - 1.2 * s); p.lineTo(x - 0.12 * s, y - 1.45 * s); p.lineTo(x + 0.12 * s, y - 1.45 * s); p.lineTo(x + 0.12 * s, y - 1.2 * s); p.lineTo(x + 0.3 * s, y - 0.9 * s); p.lineTo(x + 0.3 * s, y); p.closePath(); cut(g, p, '#e0b84a', [x - 0.3 * s, x + 0.3 * s, y - 1.45 * s, y], 6); };
  const calendar = (g, x, y, w, h, title, cells = [], rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); card(g, 0, 0, w, h, C.cream); RS.rr(g, -w / 2 + 6, -h / 2 + 6, w - 12, h * 0.2, 4, C.red); text(g, title, 0, -h / 2 + h * 0.15, { font: S, weight: 700, size: h * 0.1, align: 'center', color: C.cream, ls: 2 });
    cells.forEach((c, i) => { const cx = -w / 2 + 30 + (i % 5) * ((w - 60) / 4), cy = -h / 2 + h * 0.38 + Math.floor(i / 5) * h * 0.2; text(g, c, cx, cy, { font: S, weight: 700, size: h * 0.075, align: 'center', color: C.red }); }); g.restore(); };
  const road = (g, y, h = 90, t = 0) => { g.fillStyle = '#7d7568'; g.fillRect(0, y, W, h); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(-2, y, W + 4, h); g.strokeStyle = C.cream; g.lineWidth = 6; g.setLineDash([40, 30]); g.lineDashOffset = -t * 120; g.beginPath(); g.moveTo(0, y + h / 2); g.lineTo(W, y + h / 2); g.stroke(); g.setLineDash([]); };
  const signal = (g, x, y, s, q) => { for (let i = 0; i < 4; i++) { const on = q * 4 > i; RS.rr(g, x + i * s * 0.45, y - (i + 1) * s * 0.3, s * 0.32, (i + 1) * s * 0.3, 3, on ? C.teal : 'rgba(51,38,28,.2)'); } };
  const meter = (g, x, y, w, v, label) => { RS.rr(g, x, y, w, 46, 10, C.cream); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.stroke(); RS.rr(g, x + 5, y + 5, (w - 10) * clamp(v), 36, 7, C.red); text(g, label, x, y - 16, { font: S, weight: 700, size: 28, color: C.ink }); text(g, Math.round(v * 100) + '', x + w + 20, y + 34, { font: S, weight: 700, size: 36, color: C.red }); };
  const sun = (g, x, y, r) => { g.save(); g.strokeStyle = C.ochre; g.lineWidth = 5; for (let i = 0; i < 12; i++) { const a = i * 0.5236; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2); g.lineTo(x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5); g.stroke(); } g.restore(); const p = new Path2D(); p.arc(x, y, r, 0, 7); cut(g, p, '#e7a83e', [x - r * 0.2, x + r, y - r, y + r], 8); };
  const rooster = (g, x, y, s, crow = 0) => { const b = new Path2D(); b.ellipse(x, y - 0.6 * s, 0.6 * s, 0.45 * s, -0.2, 0, 7); cut(g, b, '#c98f35', [x - 0.3 * s, x + 0.6 * s, y - s, y - 0.2 * s], 7); const t = RS.poly([[x - 0.5 * s, y - 0.8 * s], [x - 1.0 * s, y - 1.5 * s], [x - 0.7 * s, y - 0.5 * s]]); cut(g, t, C.teal, [x - s, x - 0.5 * s, y - 1.5 * s, y - 0.5 * s], 6);
    const h = new Path2D(); h.arc(x + 0.55 * s, y - 1.15 * s, 0.25 * s, 0, 7); cut(g, h, '#c98f35', [x + 0.4 * s, x + 0.8 * s, y - 1.4 * s, y - 0.9 * s], 5); g.fillStyle = C.red; g.beginPath(); g.arc(x + 0.5 * s, y - 1.42 * s, 0.12 * s, 0, 7); g.arc(x + 0.65 * s, y - 1.38 * s, 0.1 * s, 0, 7); g.fill(); g.fillStyle = C.ochre; g.beginPath(); g.moveTo(x + 0.78 * s, y - 1.2 * s); g.lineTo(x + 0.78 * s + (0.3 + crow * 0.1) * s, y - (1.15 - crow * 0.15) * s); g.lineTo(x + 0.78 * s, y - 1.05 * s); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 0.2 * s); g.lineTo(x, y); g.moveTo(x + 0.2 * s, y - 0.2 * s); g.lineTo(x + 0.2 * s, y); g.stroke(); if (crow > 0) for (let i = 1; i <= 3; i++) { g.beginPath(); g.arc(x + 0.9 * s, y - 1.15 * s, i * 0.25 * s * crow, -0.6, 0.6); g.stroke(); } };
  const stall = (g, x, y, s, goods = 0) => { const t = new Path2D(); t.rect(x - s, y - 0.7 * s, 2 * s, 0.7 * s); cut(g, t, '#a37a4c', [x - s, x + s, y - 0.7 * s, y], 8); for (let i = 0; i < 6; i++) { const aw = RS.poly([[x - s + i * s / 3, y - 1.6 * s], [x - s + (i + 1) * s / 3, y - 1.6 * s], [x - s + (i + 1) * s / 3, y - 1.35 * s], [x - s + i * s / 3, y - 1.35 * s]]); g.fillStyle = i % 2 ? C.cream : C.red; g.fill(aw); } g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x - s, y - 1.6 * s, 2 * s, 0.25 * s); g.beginPath(); g.moveTo(x - s, y - 1.35 * s); g.lineTo(x - s, y - 0.7 * s); g.moveTo(x + s, y - 1.35 * s); g.lineTo(x + s, y - 0.7 * s); g.stroke();
    for (let i = 0; i < Math.round(goods * 8); i++) disc(g, x - 0.8 * s + i * 0.22 * s, y - 0.78 * s, 0.1 * s, [C.red, C.green, C.ochre][i % 3]); };
  const factory = (g, x, y, s, smoke = 1, t = 0) => { const b = RS.poly([[x - 1.6 * s, y], [x - 1.6 * s, y - 0.9 * s], [x - 1.0 * s, y - 1.3 * s], [x - 1.0 * s, y - 0.9 * s], [x - 0.4 * s, y - 1.3 * s], [x - 0.4 * s, y - 0.9 * s], [x + 0.2 * s, y - 1.3 * s], [x + 0.2 * s, y - 0.9 * s], [x + 1.0 * s, y - 0.9 * s], [x + 1.0 * s, y]]); cut(g, b, '#b0a28a', [x - 1.6 * s, x + s, y - 1.3 * s, y], 9);
    const ch = new Path2D(); ch.rect(x + 0.5 * s, y - 2.1 * s, 0.3 * s, 1.2 * s); cut(g, ch, '#8a7a64', [x + 0.5 * s, x + 0.8 * s, y - 2.1 * s, y - 0.9 * s], 5); for (let i = 0; i < 4; i++) { const q = (t * 0.4 + i * 0.25) % 1; g.save(); g.globalAlpha = smoke * (1 - q) * 0.8; puff(g, x + 0.65 * s + q * 60, y - 2.2 * s - q * 120, 18 + q * 24, i); g.restore(); } };
  const shutter = (g, x, y, w, h, q, label) => { const p = new Path2D(); p.rect(x - w / 2, y - h, w, h); cut(g, p, '#d4bd8b', [x - w / 2, x + w / 2, y - h, y], 9); g.fillStyle = '#3d2f22'; g.fillRect(x - w * 0.4, y - h * 0.8, w * 0.8, h * 0.8); g.fillStyle = '#9a9082'; g.fillRect(x - w * 0.4, y - h * 0.8, w * 0.8, h * 0.8 * q); g.strokeStyle = 'rgba(51,38,28,.5)'; g.lineWidth = 2; for (let v = y - h * 0.8 + 10; v < y - h * 0.8 + h * 0.8 * q; v += 12) { g.beginPath(); g.moveTo(x - w * 0.4, v); g.lineTo(x + w * 0.4, v); g.stroke(); } if (label && q > 0.8) tag(g, label, x, y - h * 0.45, (q - 0.8) * 5, { size: 26, fill: C.red, color: C.cream }); };
  const parcel = (g, x, y, s) => { const p = new Path2D(); p.rect(x - s / 2, y - s, s, s); cut(g, p, '#c9a36a', [x - s / 2, x + s / 2, y - s, y], 6); g.strokeStyle = '#7a5434'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x, y); g.stroke(); };
  const trash = (g, x, y, n, seed = 2) => { const r = rng(seed); for (let i = 0; i < n; i++) { const a = i * 2.4, d = Math.sqrt(i) * 16; const bx = x + Math.cos(a) * d * 1.6, by = y - Math.abs(Math.sin(a)) * d * 0.6 - i * 2.2; const b = new Path2D(); b.ellipse(bx, by, 22 + r() * 10, 18 + r() * 6, r(), 0, 7); cut(g, b, ['#3d3b46', '#5a5444', '#2b3346'][i % 3], [bx - 20, bx + 30, by - 20, by + 20], 5); } };
  const stove = (g, x, y, s, fire = 0, t = 0) => { const b = new Path2D(); b.rect(x - s, y - 0.5 * s, 2 * s, 0.5 * s); cut(g, b, '#7a6a55', [x - s, x + s, y - 0.5 * s, y], 7); if (fire > 0) flame(g, x, y - 0.5 * s, 0.5 * s * fire, t); const pot = new Path2D(); pot.roundRect(x - 0.6 * s, y - 1.15 * s, 1.2 * s, 0.6 * s, 10); cut(g, pot, '#5a5444', [x - 0.6 * s, x + 0.6 * s, y - 1.15 * s, y - 0.55 * s], 6); };
  const plate = (g, x, y, r, full) => { const p = new Path2D(); p.ellipse(x, y, r, r * 0.4, 0, 0, 7); cut(g, p, C.cream, [x - r * 0.2, x + r, y - r * 0.4, y + r * 0.4], 7); if (full > 0) { g.fillStyle = '#fbf6ea'; g.beginPath(); g.ellipse(x, y - r * 0.12, r * 0.6 * full, r * 0.32 * full, 0, Math.PI, 0); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); } };
  const granary = (g, x, y, s, fill = 0) => { const b = new Path2D(); b.rect(x - s, y - 1.2 * s, 2 * s, 1.2 * s); cut(g, b, '#a37a4c', [x - s, x + s, y - 1.2 * s, y], 9); const r = RS.poly([[x - 1.3 * s, y - 1.2 * s], [x + 1.3 * s, y - 1.2 * s], [x, y - 2.0 * s]]); cut(g, r, '#7a5434', [x - 1.3 * s, x + 1.3 * s, y - 2 * s, y - 1.2 * s], 8); g.fillStyle = '#3d2f22'; g.fillRect(x - 0.6 * s, y - 1.0 * s, 1.2 * s, 0.9 * s); if (fill > 0) { g.fillStyle = C.ochre; g.fillRect(x - 0.6 * s, y - 0.1 * s - 0.8 * s * fill, 1.2 * s, 0.8 * s * fill); } };
  const sack = (g, x, y, s, label = '') => { const p = new Path2D(); p.moveTo(x - 0.5 * s, y); p.quadraticCurveTo(x - 0.65 * s, y - 0.7 * s, x - 0.3 * s, y - 1.0 * s); p.lineTo(x + 0.3 * s, y - 1.0 * s); p.quadraticCurveTo(x + 0.65 * s, y - 0.7 * s, x + 0.5 * s, y); p.closePath(); cut(g, p, '#d9c79b', [x - 0.6 * s, x + 0.6 * s, y - s, y], 6); if (label) text(g, label, x, y - 0.4 * s, { font: S, weight: 700, size: s * 0.28, align: 'center', color: C.ink }); };
  const phone = (g, x, y, h, inner) => { const w = h * 0.5625; RS.rr(g, x - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, 18, '#2a211a'); g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip(); g.fillStyle = C.bg; g.fillRect(x - w / 2, y - h / 2, w, h); if (inner) inner(g); g.restore(); };
  const sign = (g, x, y, arrows, q) => { g.strokeStyle = '#6b4a2c'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 300); g.stroke(); arrows.forEach(([s, d], i) => { const a = clamp(q * arrows.length - i); if (a <= 0) return; g.save(); g.translate(x, y - 260 + i * 70); g.scale(d * a, a); const p = RS.poly([[0, -24], [190, -24], [220, 0], [190, 24], [0, 24]]); cut(g, p, [C.ochre, C.cream, '#e3cfa2', C.teal][i % 4], [0, 220, -24, 24], 9); g.scale(d, 1); text(g, s, d * 105, 10, { font: S, weight: 700, size: 24, align: 'center', color: C.ink }); g.restore(); }); };
  const sw = (g, x, y, s, onq) => { const p = new Path2D(); p.roundRect(x - s * 0.6, y - s, s * 1.2, s * 2, 16); cut(g, p, C.cream, [x - s * 0.6, x + s * 0.6, y - s, y + s], 9); RS.rr(g, x - s * 0.22, y - s * 0.6, s * 0.44, s * 1.2, 10, '#2a211a'); const ky = lerp(y + s * 0.3, y - s * 0.3, onq); RS.rr(g, x - s * 0.3, ky - s * 0.22, s * 0.6, s * 0.44, 8, onq > 0.5 ? C.red : '#9a9082'); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); text(g, 'ON', x, y - s * 0.72, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.ink }); text(g, 'OFF', x, y + s * 0.86, { font: S, weight: 700, size: s * 0.2, align: 'center', color: C.ink }); };
  const alarm = (g, x, y, r, ring, t) => { g.save(); g.translate(x, y); g.rotate(ring > 0 ? Math.sin(t * 60) * 0.12 * ring : 0); for (const d of [-1, 1]) { const b = new Path2D(); b.arc(d * r * 0.62, -r * 0.82, r * 0.34, Math.PI, 0); b.closePath(); cut(g, b, C.red, [d * r * 0.62 - r * 0.3, d * r * 0.62 + r * 0.34, -r * 1.2, -r * 0.8], 7); } g.restore(); clockAt(g, x, y, r, 6.0); };
  const hands = (g, x, y, s, q) => { for (const d of [-1, 1]) { const hx = x + d * lerp(260, 40, q); g.save(); g.translate(hx, y); g.scale(-d, 1); const arm = new Path2D(); arm.roundRect(0, -0.18 * s, 2.4 * s, 0.36 * s, 0.18 * s); cut(g, arm, d < 0 ? '#e4d2ad' : '#c9a36a', [0, 2.4 * s, -0.2 * s, 0.2 * s], 6); g.restore(); disc(g, hx, y, 0.26 * s, d < 0 ? '#e4d2ad' : '#c9a36a'); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(hx, y, 0.26 * s, 0, 7); g.stroke(); } };
  const steps = (g, pts, n) => { pts.slice(0, n).forEach(([x, y], i) => { g.fillStyle = 'rgba(51,38,28,.55)'; g.beginPath(); g.ellipse(x + (i % 2 ? 9 : -9), y, 9, 14, 0.2, 0, 7); g.fill(); }); };
  const tired = (g, k, n, y = 560, s = 48) => { for (let i = 0; i < n; i++) person(g, 180 + i * (920 / (n - 1)), y + (i % 2) * 8, s, { col: COLS[i % 8], mood: -0.7 }); };
  const sleepers = (g, k, n, y = 548, s = 40, mood = 0.8) => { for (let i = 0; i < n; i++) sleeper(g, k, 200 + i * (900 / (n - 1)) + 30, y + (i % 2) * 10, s, COLS[i % 8], { mood }); };

  /** chapter cards: full-frame paper title in the pauses between chapters */
  const chapterCard = (g, k) => { for (const c of STORY.chapters || []) { if (!c.card) continue; const nb = STORY.beats.find((b) => b.t > c.card); if (!nb) continue; const a = c.card + 0.25, b = nb.t; if (k.t < a || k.t > b) continue;
      const q = Math.min(seg(k.t, a, a + 0.45, 'out3'), 1 - seg(k.t, b - 0.45, b, 'in3')), u = (k.t - a) / (b - a); g.save(); g.globalAlpha = q; g.drawImage(chart(9), 0, 0); night(g, 0.18);
      smoon(g, 1080, 170, 70 + u * 10, { glow: 0.6, red: 0.4 }); for (let i = 0; i < 6; i++) { const x = 140 + i * 90 + Math.sin(k.t * 0.8 + i) * 6; island(g, x, 610 + (i % 2) * 14, 40 + (i % 3) * 16, 12, i + 4); }
      text(g, c.n.toUpperCase(), 640, 270, { font: S, weight: 700, size: 40, align: 'center', color: C.red, ls: 14 }); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(640 - 180 * q, 300); g.lineTo(640 + 180 * q, 300); g.stroke();
      g.save(); SH(g, 0.35); text(g, c.title, 640, 380, { font: S, weight: 700, size: 70, align: 'center', color: C.ink }); g.restore(); g.restore(); } };

  /** the cover (thumbnail): open the page with ?cover */
  const COVER = new URLSearchParams(location.search).has('cover');
  const drawCover = (g, k) => { sky(g, 5); night(g, 0.45); beam(g, 900, 300, 200, 1400, 720, 0.9); smoon(g, 900, 230, 170, { glow: 1, red: 0.8 }); land(g, 2, 520);
    for (let i = 0; i < 5; i++) sleeper(g, { t: 0.4 + i * 0.3 }, 260 + i * 220, 610, 52, COLS[i]);
    g.save(); SH(g, 0.5); text(g, 'MUGEN', 300, 150, { font: S, weight: 700, size: 104, align: 'center', color: C.red, ls: 8 }); text(g, 'TSUKUYOMI', 300, 250, { font: S, weight: 700, size: 84, align: 'center', color: C.red, ls: 4 }); g.restore();
    tag(g, 'versi Indonesia · lengkap', 300, 330, 1, { size: 36, rot: -0.02 }); tag(g, 'SATIRE', 300, 430, 1, { size: 30, fill: C.red, color: C.cream, rot: 0.04 }); };

  RS.define({
    open: 0.25, creep: 0.045,   // a slow push-in on every scene, so the pauses between sentences never sit still
    scenes: [
      // ---- pembuka
      // 0 bayangkan: tired people under grey clouds; on "hilang" the clouds blow away and they smile
      (g, k) => { sky(g, 1); land(g, 1, 480); const q = on(k, 'hilang', 0.9); for (let i = 0; i < 5; i++) puff(g, 180 + i * 230 + q * (i < 2 ? -500 : 500), 150 + (i % 2) * 40, 70, i + 2);
        for (let i = 0; i < 6; i++) person(g, 200 + i * 176, 570 + (i % 2) * 8, 50, { col: COLS[i], mood: lerp(-0.8, 0.9, q), arms: q * (i % 2) }); },
      // 1 utang: debt, traffic and prices pop up and get crossed out word by word
      (g, k) => { sky(g, 2); [['UTANG', 'utang', 300], ['MACET', 'macet', 640], ['HARGA NAIK', 'harga', 980]].forEach(([s, w, x], i) => { tag(g, s, x, 280, on(k, w), { size: 46, fill: [C.cream, '#e3cfa2', C.ochre][i], rot: (i - 1) * 0.05 }); cross(g, x, 280, 90, on(k, w, 0.4, -0.35)); }); },
      // 2 anime: the moon rises, the name lands
      (g, k) => { sky(g, 3); night(g, 0.4); const r = seg(k.u, 0.1, 2.2, 'out3'); smoon(g, 640, lerp(700, 260, r), 150, { glow: r, red: on(k, 'Tsukuyomi', 0.8) }); land(g, 2, 520);
        big(g, 'MUGEN TSUKUYOMI', 640, 110, 82, on(k, 'Tsukuyomi', 0.4, 0.1), C.red, { ls: 6 }); },
      // 3 pendek: the short version on a phone, one minute
      (g, k) => { sky(g, 4); phone(g, 420, 310, 440, (c) => { smoon(c, 420, 240, 60, { glow: 0.6 }); for (let i = 0; i < 3; i++) sleeper(c, k, 360 + i * 60, 440, 16, COLS[i]); }); stopwatch(g, 840, 300, 110, on(k, 'menit', 1.2) * RS.TAU); tag(g, 'versi pendek: 1 menit', 840, 470, on(k, 'pendek'), { size: 32 }); },
      // 4 bedah: three chapters on cards
      (g, k) => { sky(g, 5); [['persiapan', 'persiapannya'], ['malam pertama', 'malam'], ['sesudahnya', 'sesudahnya']].forEach(([s, w], i) => tag(g, s, 300 + i * 340, 300 + (i % 2) * 40, on(k, w), { size: 40, fill: [C.cream, '#e3cfa2', C.ochre][i], rot: (i - 1) * 0.04 })); magnifier(g, lerp(200, 1080, seg(k.u, 0.2, k.beat.d)), 180, 60); },
      // 5 satire: stamped; the moon is fine
      (g, k) => { sky(g, 6); smoon(g, 820, 300, 150, { glow: 0.5 }); stamp(g, 'SATIRE', 380, 260, on(k, 'satire', 0.3), -0.12, 70); check(g, 1020, 140, 40, on(k, 'Tidak', 0.5)); tag(g, 'bulan aman', 820, 500, on(k, 'bulan'), { size: 32, style: 'italic' }); },
      // ---- bab 1
      // 6 naruto: a giant illusion beamed through the moon
      (g, k) => { sky(g, 7); night(g, 0.4); const b = on(k, 'bulan', 0.8); smoon(g, 640, 180, 110, { glow: 0.6 + b * 0.4, red: b }); beam(g, 640, 260, 160, 1200, 720, b); land(g, 3, 520); tag(g, 'ilusi raksasa', 300, 250, on(k, 'ilusi'), { size: 36 }); tag(g, 'lewat bulan', 980, 250, b, { size: 36, fill: C.red, color: C.cream }); },
      // 7 tertidur: everyone in the light falls asleep and dreams
      (g, k) => { sky(g, 8); night(g, 0.4); smoon(g, 640, 120, 80, { glow: 1, red: 1 }); beam(g, 640, 180, 120, 1300, 720, 1); land(g, 4, 500); const s = on(k, 'tertidur', 0.6);
        for (let i = 0; i < 5; i++) { if (s > 0.5) sleeper(g, k, 230 + i * 210, 548, 42, COLS[i]); else person(g, 200 + i * 210, 570, 42, { col: COLS[i], mood: 0 }); } dreamCloud(g, 640, 330, 380, 170, on(k, 'mimpi', 0.6), 560, 520, (c) => { text(c, 'mimpi terindah', 0, 12, { font: S, style: 'italic', weight: 700, size: 40, align: 'center', color: C.red }); }); },
      // 8 tagihan: no pain, no disappointment, no bills
      (g, k) => { sky(g, 9); [['rasa sakit', 'sakit'], ['kekecewaan', 'kekecewaan'], ['tagihan', 'tagihan']].forEach(([s, w], i) => { const x = 300 + i * 340; tag(g, s, x, 300, on(k, w), { size: 40, rot: (i - 1) * 0.05 }); cross(g, x, 300, 80, on(k, w, 0.4, -0.3)); }); },
      // 9 sempurna: a tired country gets a gold star
      (g, k) => { sky(g, 10); land(g, 5, 500); for (let i = 0; i < 5; i++) person(g, 200 + i * 220, 580, 44, { col: COLS[i], mood: -0.6 }); const q = on(k, 'sempurna', 0.6); 
        if (q > 0) { g.save(); g.translate(640, 230); g.scale(q, q); g.rotate(k.t * 0.3); const st = RS.poly([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((j) => [Math.cos(j * 0.628 - 1.57) * (j % 2 ? 50 : 120), Math.sin(j * 0.628 - 1.57) * (j % 2 ? 50 : 120)])); cut(g, st, '#e7a83e', [-120, 120, -120, 120], 9); g.restore(); } tag(g, 'negeri yang lelah', 640, 420, on(k, 'lelah'), { size: 30, style: 'italic' }); },
      // 10 rancang: a blueprint draws itself
      (g, k) => { sky(g, 11); doc(g, 640, 300, 700, 460, 'RANCANGAN', seg(k.u, 0.3, k.beat.d), { sub: 'Mugen Tsukuyomi versi Indonesia', n: 6, size: 40, fill: '#dfe6e0' }); tag(g, 'versi Indonesia', 1020, 120, on(k, 'Indonesia-nya'), { size: 32, fill: C.red, color: C.cream, rot: 0.06 }); },
      // ---- bab 2
      // 11 purnama: the phase fills to full
      (g, k) => { sky(g, 1); night(g, 0.4); const p = seg(k.u, 0.3, wAt(k, 'purnama') + 0.4, 'io'); for (let i = 0; i < 5; i++) { const x = 220 + i * 210; moon(g, x, 300, 70, 0); g.save(); g.fillStyle = 'rgba(38,28,20,.82)'; g.beginPath(); g.arc(x - 70 * 0.15 + Math.min(1, p * 5 - i + 1) * 70 * 2.3, 300, 71, 0, 7); g.restore(); }
        for (let i = 0; i < 5; i++) { const x = 220 + i * 210, ph = clamp(p * 5 - i); g.save(); g.beginPath(); g.arc(x, 300, 71, 0, 7); g.clip(); g.fillStyle = 'rgba(38,28,20,.82)'; g.beginPath(); g.arc(x - 70 * 0.15 + ph * 70 * 2.3, 300, 72, 0, 7); g.fill(); g.restore(); } tag(g, 'LANGKAH 1', 640, 110, on(k, 'Langkah'), { size: 36, fill: C.ochre }); tag(g, 'purnama penuh', 640, 480, on(k, 'purnama'), { size: 34 }); },
      // 12 zona: three clocks
      (g, k) => { sky(g, 2); [['WIB', 19, 'WIB'], ['WITA', 20, 'WITA'], ['WIT', 21, 'WIT']].forEach(([s, h, w], i) => { const q = on(k, w, 0.5); if (q > 0 || on(k, 'tiga') > 0) { g.save(); g.globalAlpha = Math.max(q, 0.35 * on(k, 'tiga')); clockAt(g, 300 + i * 340, 290, 100, h, s); g.restore(); } }); tag(g, '3 zona waktu', 640, 90, on(k, 'tiga'), { size: 38, fill: C.ochre }); },
      // 13 jayapura: late night in the east, dinner in the west
      (g, k) => { sky(g, 3); const a = on(k, 'Jayapura', 0.5), b = on(k, 'Aceh', 0.5); g.save(); g.globalAlpha = clamp(b * 2); night(g, 0); card(g, 350, 300, 480, 420, '#efe3c4', -0.02); text(g, 'ACEH', 350, 140, { font: S, weight: 700, size: 34, align: 'center', color: C.ink, ls: 4 }); clockAt(g, 350, 240, 56, 21); person(g, 300, 470, 46, { col: C.teal, mood: 0.6 }); plate(g, 420, 440, 50, 1); g.restore();
        g.save(); g.globalAlpha = clamp(a * 2); card(g, 930, 300, 480, 420, '#3a3550', 0.02); text(g, 'JAYAPURA', 930, 140, { font: S, weight: 700, size: 34, align: 'center', color: C.cream, ls: 4 }); clockAt(g, 930, 240, 56, 23); sleeper(g, k, 950, 470, 40, C.red); g.restore(); },
      // 14 naikkan: the moon climbs until its light covers Sabang to Merauke
      (g, k) => { sky(g, 4); night(g, 0.35); const r = seg(k.u, 0.2, wAt(k, 'Merauke') + 0.3, 'io'); smoon(g, 640, lerp(330, 110, r), lerp(60, 90, r), { glow: 0.8, red: 0.5 }); beam(g, 640, lerp(380, 190, r), 100, lerp(300, 1250, r), 470, 0.9); archipelago(g, 1, 140, 1);
        tag(g, 'Sabang', 150, 560, on(k, 'Sabang'), { size: 32, fill: C.teal, color: C.cream }); tag(g, 'Merauke', 1080, 560, on(k, 'Merauke'), { size: 32, fill: C.teal, color: C.cream }); },
      // 15 jarak: the ruler says more than 5,000 km; the moon must be huge
      (g, k) => { sky(g, 5); night(g, 0.3); const b = on(k, 'besar', 0.8); smoon(g, 640, 150, lerp(70, 130, b), { glow: 0.8, red: 0.4 }); archipelago(g, 1, 170, 1); const q = on(k, 'Jaraknya', 1.0); arrow(g, 110, 600, lerp(110, 1170, q), 600, 1, C.red, 5); arrow(g, 1170, 600, lerp(1170, 110, q), 600, 1, C.red, 5);
        tag(g, '> 5.000 km', 640, 560, on(k, 'kilometer'), { size: 34, fill: C.cream }); },
      // 16 awan: clouds pushed aside
      (g, k) => { sky(g, 6); night(g, 0.35); smoon(g, 640, 250, 110, { glow: on(k, 'awan', 1.0), red: 0.4 }); const q = on(k, 'awan', 1.0); for (let i = 0; i < 6; i++) puff(g, 640 + (i < 3 ? -1 : 1) * (60 + (i % 3) * 110 + q * 520), 220 + (i % 3) * 60, 80, i + 1); tag(g, 'LANGKAH 2', 640, 90, on(k, 'Langkah'), { size: 36, fill: C.ochre }); },
      // 17 tropis: the clouds come straight back; the hardest step
      (g, k) => { sky(g, 7); land(g, 6, 500); const q = seg(k.u, 0.2, 2.5, 'out3'); for (let i = 0; i < 6; i++) puff(g, 160 + i * 190, lerp(-120, 180 + (i % 2) * 40, clamp(q * 1.5 - i * 0.1)), 80, i); const r = rng(4); g.strokeStyle = 'rgba(51,38,28,.35)'; g.lineWidth = 2; for (let i = 0; i < 60; i++) { const x = r() * W, y = 240 + ((r() * 300 + k.t * 500) % 280); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y + 20); g.stroke(); }
        tag(g, 'langkah tersulit', 640, 430, on(k, 'tersulit'), { size: 40, fill: C.red, color: C.cream, rot: -0.03 }); },
      // 18 sinari: one beam over everybody, the counter runs to 280 juta
      (g, k) => { sky(g, 8); night(g, 0.45); smoon(g, 640, 110, 80, { glow: 1, red: 1 }); beam(g, 640, 170, 140, 1300, 720, 1); land(g, 7, 480); const n = Math.round(280000000 * seg(k.u, 0.5, wAt(k, 'juta') + 0.2, 'out3'));
        big(g, n.toLocaleString('id-ID'), 640, 330, 70, 1, C.cream, { ls: 2 }); text(g, 'orang', 640, 380, { font: S, style: 'italic', size: 32, align: 'center', color: C.cream }); for (let i = 0; i < 14; i++) person(g, 80 + i * 86, 560 + (i % 2) * 10, 26, { col: COLS[i % 8] }); tag(g, 'LANGKAH 3', 200, 120, on(k, 'Langkah'), { size: 32, fill: C.ochre }); },
      // 19 ronda: night watch, overtime, and the 2 a.m. scroller
      (g, k) => { sky(g, 9); night(g, 0.4); const a = on(k, 'ronda'), b = on(k, 'lembur'), c = on(k, 'scroll'); g.save(); g.globalAlpha = clamp(a * 2); person(g, 260, 540, 60, { col: C.teal }); lantern(g, 330, 400, 30, 1); tag(g, 'ronda', 260, 230, a, { size: 30 }); g.restore();
        g.save(); g.globalAlpha = clamp(b * 2); const d = new Path2D(); d.rect(520, 470, 220, 20); cut(g, d, '#7a5434', [520, 740, 470, 490], 6); person(g, 630, 540, 60, { col: C.red, mood: -0.5 }); tag(g, 'lembur', 630, 230, b, { size: 30 }); g.restore();
        g.save(); g.globalAlpha = clamp(c * 2); person(g, 980, 540, 60, { col: C.ochre }); g.fillStyle = 'rgba(190,230,255,.5)'; g.beginPath(); g.arc(1030, 420, 50, 0, 7); g.fill(); RS.rr(g, 1015, 395, 30, 50, 5, '#2a211a'); tag(g, '02.00', 980, 230, on(k, 'pagi'), { size: 30, fill: C.red, color: C.cream }); g.restore(); },
      // ---- bab 3
      // 20 cahaya: red light comes down, mouths open in yawns
      (g, k) => { sky(g, 10); night(g, 0.45); const d = seg(k.u, 0.2, 1.6, 'out3'); smoon(g, 640, 100, 70, { glow: 1, red: 1 }); beam(g, 640, 160, 120, lerp(200, 1300, d), lerp(200, 720, d), 1); land(g, 8, 500); const y = on(k, 'menguap', 0.5);
        for (let i = 0; i < 5; i++) { person(g, 230 + i * 205, 580, 46, { col: COLS[i], mood: 0, sleep: y > 0.5 ? 1 : 0 }); if (y > 0) { g.fillStyle = C.ink; g.beginPath(); g.ellipse(230 + i * 205, 580 - 1.72 * 46 + 8, 6 * y, 9 * y, 0, 0, 7); g.fill(); } } },
      // 21 satpam: the guard at his post, the truck pulls over
      (g, k) => { sky(g, 11); night(g, 0.4); land(g, 1, 500); const post = new Path2D(); post.rect(160, 360, 200, 180); cut(g, post, '#d4bd8b', [160, 360, 360, 540], 8); text(g, 'POS', 260, 400, { font: S, weight: 700, size: 30, align: 'center', color: C.ink, ls: 4 });
        const s = on(k, 'tertidur', 0.4); person(g, 260, 540, 50, { col: '#3b4a6a', sleep: s > 0.5 ? 1 : 0, hat: '#2b3346' }); if (s > 0.5) zz(g, 310, 430, k); const tq = seg(k.u, wAt(k, 'Sopir'), wAt(k, 'menepi') + 0.4, 'out3'); g.save(); g.translate(lerp(1300, 860, tq), 520); const tr = new Path2D(); tr.rect(-120, -110, 180, 100); cut(g, tr, C.ochre, [-120, 60, -110, -10], 8); const cab = new Path2D(); cab.rect(60, -80, 80, 70); cut(g, cab, C.red, [60, 140, -80, -10], 6); disc(g, -80, 0, 20, C.ink); disc(g, 100, 0, 20, C.ink); g.restore(); if (on(k, 'terlelap') > 0.5) zz(g, 900, 400, k); },
      // 22 sunyi: the whole town goes quiet, the sound line goes flat
      (g, k) => { sky(g, 1); night(g, 0.55); land(g, 2, 480); for (let i = 0; i < 8; i++) house(g, 110 + i * 150, 500, 40, [C.ochre, C.teal, '#d4bd8b'][i % 3]); const q = on(k, 'sunyi', 1.0); g.strokeStyle = C.cream; g.lineWidth = 4; g.beginPath(); for (let x = 200; x <= 1080; x += 6) g.lineTo(x, 220 + Math.sin(x * 0.08 + k.t * 8) * 50 * (1 - q) * Math.sin((x - 200) / 880 * Math.PI)); g.stroke(); tag(g, 'sunyi', 640, 330, q, { size: 40 }); },
      // 23 mimpi: dreams start rising from every sleeper
      (g, k) => { sky(g, 2); night(g, 0.45); land(g, 3, 500); sleepers(g, k, 5, 548, 40); const q = on(k, 'dimulai', 0.9); for (let i = 0; i < 5; i++) dreamCloud(g, 260 + i * 210, lerp(500, 260 - (i % 2) * 60, clamp(q * 1.6 - i * 0.12)), 150, 90, clamp(q * 1.6 - i * 0.12), 230 + i * 225, 540, null); },
      // 24 tani: the farmer's dream, a big harvest and a good price
      (g, k) => { sky(g, 3); night(g, 0.3); land(g, 4, 520); sleeper(g, k, 200, 548, 46, C.green, { hat: C.ochre }); dreamCloud(g, 720, 280, 760, 380, seg(k.u, 0.2, 0.8), 260, 520, (c) => { field(c, -330, 340, 40, on(k, 'melimpah', 1.0), 4, 5); tag(c, 'gabah ↑', 220, -110, on(k, 'gabahnya'), { size: 34, fill: C.teal, color: C.cream }); }); },
      // 25 ojol: orders keep coming, no commission cut
      (g, k) => { sky(g, 4); night(g, 0.3); land(g, 5, 520); sleeper(g, k, 200, 548, 46, C.teal); dreamCloud(g, 720, 280, 760, 380, seg(k.u, 0.2, 0.8), 260, 520, (c) => { road(c, 60, 70, k.t); motor(c, -100 + Math.sin(k.t) * 20, 100, 1.2, C.teal);
        for (let i = 0; i < 4; i++) tag(c, '+1 order', -240 + i * 160, -110 + (i % 2) * 40, on(k, 'orderan', 0.4, 0.05 - i * 0.2), { size: 24 }); tag(c, 'potongan 0%', 220, 40, on(k, 'potongan'), { size: 30, fill: C.red, color: C.cream }); }); },
      // 26 guru: diligent pupils, salary on time
      (g, k) => { sky(g, 5); night(g, 0.3); land(g, 6, 520); sleeper(g, k, 200, 548, 46, C.red); dreamCloud(g, 720, 280, 760, 380, seg(k.u, 0.2, 0.8), 260, 520, (c) => { board(c, -120, -40, 320, 180, 'A+  A+  A+'); for (let i = 0; i < 4; i++) person(c, -230 + i * 80, 140, 28, { col: COLS[i], mood: 0.8, arms: on(k, 'rajin') * (i % 2) });
        tag(c, 'gaji cair ✓', 220, 60, on(k, 'waktu'), { size: 32, fill: C.teal, color: C.cream }); }); },
      // 27 skripsi: the thesis signed off at once
      (g, k) => { sky(g, 6); night(g, 0.3); land(g, 7, 520); sleeper(g, k, 200, 548, 46, '#5b4a7a'); dreamCloud(g, 720, 280, 760, 380, seg(k.u, 0.2, 0.8), 260, 520, (c) => { doc(c, 0, 0, 300, 300, 'SKRIPSI', 1, { n: 4, size: 30 }); stamp(c, 'ACC', 60, 60, on(k, 'di-ACC', 0.3), -0.2, 60); }); },
      // 28 ibu: chili and cooking oil get cheap again
      (g, k) => { sky(g, 7); night(g, 0.3); land(g, 8, 520); sleeper(g, k, 200, 548, 46, C.ochre); dreamCloud(g, 720, 280, 760, 380, seg(k.u, 0.2, 0.8), 260, 520, (c) => { for (let i = 0; i < 4; i++) chili(c, -220 + i * 50, -20 + (i % 2) * 20, 40, i * 0.4); bottle(c, 120, 80, 120);
        const q = on(k, 'murah', 0.6); tag(c, 'Rp ↓', -170, 90, on(k, 'cabai'), { size: 30 }); tag(c, 'MURAH', 120, -110, q, { size: 44, fill: C.red, color: C.cream, rot: 0.05 }); }); },
      // 29 anak: every day is a holiday
      (g, k) => { sky(g, 8); night(g, 0.3); land(g, 1, 520); sleeper(g, k, 200, 548, 40, C.teal); dreamCloud(g, 720, 280, 760, 380, seg(k.u, 0.2, 0.8), 260, 520, (c) => { const n = Math.floor(on(k, 'hari', 0.9) * 15); calendar(c, 0, 0, 440, 300, 'SEKOLAH', Array.from({ length: n }, () => 'LIBUR'), -0.02); }); },
      // 30 macet: empty roads, loans paid off, full signal
      (g, k) => { sky(g, 9); night(g, 0.2); road(g, 440, 110, k.t); car(g, 300 + (k.u * 120) % 900, 500, 1.4, C.red); const l = on(k, 'lunas', 0.3); doc(g, 380, 230, 300, 220, 'CICILAN', 1, { n: 3, size: 28, rot: -0.04 }); stamp(g, 'LUNAS', 400, 260, l, -0.18, 52); signal(g, 900, 330, 120, on(k, 'Sinyal', 0.8)); tag(g, 'sampai pelosok', 1000, 370, on(k, 'pelosok'), { size: 28 }); },
      // 31 senyum: everyone asleep and smiling
      (g, k) => { sky(g, 10); night(g, 0.4); smoon(g, 640, 160, 90, { glow: 0.8, red: 0.6 }); land(g, 2, 480); sleepers(g, k, 6, 548, 42, lerp(0, 1, on(k, 'tersenyum', 0.6))); },
      // 32 indeks: the suffering meter runs to zero
      (g, k) => { sky(g, 11); const v = 1 - seg(k.u, 0.3, wAt(k, 'nol') + 0.2, 'io'); meter(g, 290, 300, 640, 0.92 * v, 'INDEKS DERITA RAKYAT'); big(g, '0', 640, 520, 120, on(k, 'nol'), C.red); },
      // ---- bab 4
      // 33 tunggu: the page jolts, a "TAPI..." sticker
      (g, k) => { sky(g, 1); const j = on(k, 'Tapi', 0.3); g.save(); g.translate(Math.sin(k.u * 40) * 8 * (1 - seg(k.u, 0.3, 0.8)) * j, 0); meter(g, 290, 300, 640, 0, 'INDEKS DERITA RAKYAT'); g.restore(); tag(g, 'TAPI...', 640, 170, j, { size: 70, fill: C.red, color: C.cream, rot: -0.06 }); tag(g, 'masalah kecil', 640, 470, on(k, 'kecil'), { size: 36, style: 'italic' }); },
      // 34 pagi: the sun comes up and nobody gets up
      (g, k) => { sky(g, 2); const s = seg(k.u, 0.1, 2.0, 'out3'); sun(g, 1000, lerp(560, 180, s), 70); land(g, 3, 480); sleepers(g, k, 5, 548, 42); tag(g, 'tidak ada yang bangun', 500, 200, on(k, 'tidak'), { size: 36 }); },
      // 35 ayam: the rooster crows to nobody
      (g, k) => { sky(g, 3); sun(g, 1080, 160, 60); land(g, 4, 480); rooster(g, 420, 520, 140, on(k, 'berkokok', 0.3) * (0.6 + 0.4 * Math.sin(k.t * 20))); tag(g, 'KUKURUYUK!', 640, 220, on(k, 'berkokok'), { size: 40, rot: 0.04 }); for (let i = 0; i < 3; i++) sleeper(g, k, 760 + i * 150, 548, 36, COLS[i]); },
      // 36 pasar: the market stands empty
      (g, k) => { sky(g, 4); land(g, 5, 500); stall(g, 340, 540, 140, 0.2); stall(g, 760, 540, 140, 0); const c = new Path2D(); c.rect(1000, 460, 160, 60); cut(g, c, '#7a6a55', [1000, 1160, 460, 520], 6); disc(g, 1030, 530, 16, C.ink); disc(g, 1130, 530, 16, C.ink); tag(g, 'gerobak sayur: parkir', 1080, 400, on(k, 'Tukang'), { size: 26 }); stamp(g, 'SEPI', 560, 200, on(k, 'sepi', 0.3), -0.1, 60); },
      // 37 padi: a ripe field waits; the sickle lies in the grass
      (g, k) => { sky(g, 5); land(g, 6, 470); field(g, 100, 1200, 470, 1, 4, 7); g.save(); g.translate(640, 600); g.rotate(0.4); g.strokeStyle = '#6b4a2c'; g.lineWidth = 10; g.beginPath(); g.moveTo(-60, 0); g.lineTo(20, 0); g.stroke(); g.strokeStyle = '#8a8a80'; g.lineWidth = 8; g.beginPath(); g.arc(50, -20, 36, 2.5, 6.0); g.stroke(); g.restore(); qmark(g, 900, 260, 140, on(k, 'memanen'), 0.08); tag(g, 'siap panen', 300, 230, on(k, 'Padi'), { size: 32, fill: C.ochre }); },
      // 38 pabrik: the factory stops, shops shut, parcels pile up
      (g, k) => { sky(g, 6); land(g, 7, 520); factory(g, 300, 520, 110, 1 - on(k, 'berhenti', 1.0), k.t); shutter(g, 660, 520, 220, 220, on(k, 'Toko', 0.8), 'TUTUP'); const n = Math.floor(on(k, 'paket', 0.8) * 9); for (let i = 0; i < n; i++) parcel(g, 920 + (i % 3) * 70, 520 - Math.floor(i / 3) * 64, 60); tag(g, 'kurir libur', 1010, 200, on(k, 'Kurir'), { size: 28 }); },
      // 39 sampah: rubbish piles up at the end of the alley
      (g, k) => { sky(g, 7); land(g, 8, 520); for (let i = 0; i < 2; i++) house(g, 220 + i * 840, 520, 70, [C.ochre, C.teal][i]); trash(g, 640, 540, Math.floor(lerp(4, 40, seg(k.u, 0.2, wAt(k, 'menumpuk') + 0.8, 'out3'))), 3); tag(g, 'ujung gang', 640, 200, on(k, 'gang'), { size: 32, style: 'italic' }); },
      // 40 memasak: no one cooks; the stove stays cold
      (g, k) => { sky(g, 8); const f = 1 - on(k, 'memasak', 0.6); stove(g, 640, 500, 170, f, k.t); cross(g, 640, 420, 70, on(k, 'memasak', 0.4, -0.3)); tag(g, 'yang paling penting', 640, 120, on(k, 'paling'), { size: 34, fill: C.ochre }); },
      // 41 keroncongan: even in the dream the stomach rumbles
      (g, k) => { sky(g, 9); night(g, 0.25); land(g, 1, 500); sleeper(g, k, 700, 545, 70, C.teal, { mood: lerp(0.8, -0.6, on(k, 'keroncongan', 1.0)) }); const q = on(k, 'keroncongan', 0.5); if (q > 0) text(g, 'kruuuk...', 640 + Math.sin(k.t * 30) * 4 * q, 380, { font: S, style: 'italic', weight: 700, size: 64, align: 'center', color: C.red, alpha: clamp(q * 2) }); tag(g, 'HARI KE-2', 220, 120, on(k, 'Hari'), { size: 34, fill: C.red, color: C.cream }); },
      // 42 piring: in the dream, the plate stays full
      (g, k) => { sky(g, 10); night(g, 0.3); land(g, 2, 520); sleeper(g, k, 200, 548, 46, C.red); dreamCloud(g, 720, 280, 760, 380, 1, 260, 520, (c) => { plate(c, 0, 40, 150, on(k, 'penuh', 0.6) * 0.5 + 0.5); tag(c, 'tetap penuh', 0, -110, on(k, 'penuh'), { size: 36, fill: C.teal, color: C.cream }); }); },
      // 43 lumbung: the real kitchen is cold and the barn is empty
      (g, k) => { sky(g, 11); land(g, 3, 520); stove(g, 380, 520, 120, 0, k.t); granary(g, 900, 520, 120, 0.6 * (1 - on(k, 'kosong', 0.8))); stamp(g, 'KOSONG', 900, 220, on(k, 'kosong', 0.3), 0.1, 44); tag(g, 'dunia nyata', 380, 150, on(k, 'nyata'), { size: 34 }); },
      // 44 kenyang: the dream bubble pops
      (g, k) => { sky(g, 1); night(g, 0.3); land(g, 4, 520); sleeper(g, k, 200, 548, 46, C.red, { mood: -0.4 }); const b = on(k, 'kenyang', 0.6, 0); dreamCloud(g, 720, 280, 760, 380, 1, 260, 520, (c) => { plate(c, 0, 40, 150, 1); }, b); if (b > 0.3) tag(g, 'POP!', 720, 280, (b - 0.3) * 2, { size: 60, fill: C.red, color: C.cream }); },
      // 45 tertunda: the meter climbs back and keeps going
      (g, k) => { sky(g, 2); const v = seg(k.u, 0.4, wAt(k, 'menumpuk') + 0.6, 'in3'); meter(g, 290, 300, 640, Math.min(1, 1.1 * v), 'INDEKS DERITA RAKYAT'); tag(g, 'cuma tertunda', 640, 150, on(k, 'tertunda'), { size: 38, fill: C.ochre }); tag(g, '+ bunga', 1080, 430, on(k, 'menumpuk'), { size: 30, fill: C.red, color: C.cream, rot: 0.06 }); },
      // ---- bab 5
      // 46 dipatahkan: the moon cracks
      (g, k) => { sky(g, 3); night(g, 0.4); const c = on(k, 'dipatahkan', 0.6); g.save(); g.translate(640, 300); for (const d of [-1, 1]) { g.save(); g.beginPath(); g.rect(d < 0 ? -300 : 0, -300, 300, 600); g.clip(); g.translate(d * c * 30, c * 20 * (d + 1)); g.rotate(d * c * 0.08); smoon(g, 0, 0, 170, { glow: 0.6 * (1 - c), red: 0.6, crack: c }); g.restore(); } g.restore(); tag(g, 'di cerita aslinya', 220, 100, on(k, 'cerita'), { size: 30 }); },
      // 47 pilihan: a signpost with many ways
      (g, k) => { sky(g, 4); land(g, 5, 520); sign(g, 640, 560, [['kerja', 1], ['belajar', -1], ['usaha', 1], ['pindah', -1]], on(k, 'pilihan', 1.2)); tag(g, 'tanpa masalah', 260, 160, on(k, 'masalah'), { size: 30 }); tag(g, '= tanpa pilihan?', 1020, 160, on(k, 'pilihan'), { size: 30, fill: C.red, color: C.cream }); },
      // 48 berubah: before and after look the same
      (g, k) => { sky(g, 5); for (const [x, s] of [[340, 'SEBELUM'], [940, 'SESUDAH']]) { card(g, x, 300, 420, 340, C.cream, x < 640 ? -0.02 : 0.02); text(g, s, x, 170, { font: S, weight: 700, size: 30, align: 'center', color: C.ink, ls: 4 }); for (let i = 0; i < 3; i++) person(g, x - 100 + i * 100, 420, 36, { col: COLS[i], mood: -0.6 }); }
        big(g, '=', 640, 330, 110, on(k, 'berubah'), C.red); tag(g, 'terasa nyata', 340, 560, on(k, 'nyata'), { size: 28, style: 'italic' }); },
      // 49 tangan: prices still up, roads still broken, fields still need hands
      (g, k) => { sky(g, 6); const a = on(k, 'Harga'), b = on(k, 'Jalan'), c = on(k, 'Sawah'); tag(g, 'harga ↑', 260, 220, a, { size: 40, fill: C.red, color: C.cream }); g.save(); g.globalAlpha = clamp(b * 2); road(g, 260, 90, 0); g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(560, 260); g.lineTo(600, 300); g.lineTo(580, 330); g.lineTo(620, 350); g.stroke(); g.restore(); tag(g, 'jalan rusak', 640, 220, b, { size: 34 });
        g.save(); g.globalAlpha = clamp(c * 2); field(g, 900, 1200, 520, 0.6, 2, 3); hands(g, 1050, 420, 50, on(k, 'tangan', 0.8)); g.restore(); tag(g, 'butuh tangan', 1050, 220, c, { size: 34, fill: C.ochre }); },
      // 50 apa: then how?
      (g, k) => { sky(g, 7); smoon(g, 300, 260, 100, { off: 0.6 }); cross(g, 300, 260, 110, on(k, 'tidur', 0.4)); qmark(g, 860, 400, lerp(100, 300, on(k, 'apa', 0.5)), on(k, 'derita'), Math.sin(k.t * 2) * 0.05); },
      // 51 kerja: dull but real: working together
      (g, k) => { sky(g, 8); land(g, 6, 500); const q = on(k, 'kerja', 0.8); const by = lerp(560, 420, q); const beam2 = new Path2D(); beam2.rect(260, by - 20, 760, 40); cut(g, beam2, '#a37a4c', [260, 1020, by - 20, by + 20], 9); for (let i = 0; i < 6; i++) person(g, 300 + i * 136, 580, 50, { col: COLS[i], arms: q, mood: q }); tag(g, 'membosankan', 300, 160, on(k, 'membosankan'), { size: 30, style: 'italic', fill: '#d6c49c' }); tag(g, 'KERJA BARENG', 760, 170, on(k, 'bareng'), { size: 52, fill: C.red, color: C.cream, rot: 0.03 }); },
      // 52 petani: farmers backed, a fair price
      (g, k) => { sky(g, 9); land(g, 7, 470); field(g, 80, 1200, 470, 1, 3, 9); person(g, 400, 580, 70, { col: C.green, hat: C.ochre, mood: 0.8, arms: on(k, 'didukung') }); sack(g, 560, 590, 90, 'beras'); tag(g, 'harga layak', 860, 230, on(k, 'layak'), { size: 44, fill: C.teal, color: C.cream, rot: -0.03 }); },
      // 53 tetangga: a neighbour carries a sack over
      (g, k) => { sky(g, 10); land(g, 8, 500); house(g, 220, 520, 70, C.ochre); house(g, 1060, 520, 70, C.teal); const q = seg(k.u, 0.3, wAt(k, 'kesusahan') + 0.4, 'io'); person(g, lerp(320, 900, q), 580, 50, { col: C.red, mood: 0.6, arms: 0.5 }); sack(g, lerp(360, 940, q), 480, 50); person(g, 980, 580, 50, { col: '#5b4a7a', mood: lerp(-0.6, 0.6, q) }); tag(g, 'saling bantu', 640, 180, on(k, 'bantu'), { size: 40, fill: C.ochre }); },
      // 54 warga: citizens watch the budget; the leak stops
      (g, k) => { sky(g, 11); doc(g, 640, 260, 420, 300, 'ANGGARAN', 1, { n: 4, size: 32 }); const q = on(k, 'mengawasi', 0.6); for (let i = 0; i < 6; i++) { const y = 420 + ((k.t * 150 + i * 30) % 120); if ((1 - q) > 0.1 && y < 520) disc(g, 700, y, 8 * (1 - q), '#6f9ab0'); } magnifier(g, lerp(1100, 760, q), 230, 80); for (let i = 0; i < 4; i++) person(g, 180 + i * 90, 600, 40, { col: COLS[i], arms: q * (i % 2) }); tag(g, 'tidak bocor', 1000, 520, on(k, 'bocor'), { size: 32, fill: C.teal, color: C.cream }); },
      // 55 belajar: a student whose road opens into many
      (g, k) => { sky(g, 1); land(g, 1, 520); person(g, 220, 600, 60, { col: C.teal, mood: 0.5 }); for (let i = 0; i < 3; i++) { const b = new Path2D(); b.rect(170, 470 - i * 24, 100, 22); cut(g, b, [C.red, C.ochre, C.green][i], [170, 270, 470 - i * 24, 492 - i * 24], 5); } const q = on(k, 'pilihan', 1.0);
        for (let i = 0; i < 5; i++) arrow(g, 330, 500, 1100, 140 + i * 95, q, C.ink, 4); tag(g, 'belajar', 220, 170, on(k, 'belajar'), { size: 36, fill: C.ochre }); },
      // 56 semalam: not overnight: many pages flip; no red light
      (g, k) => { sky(g, 2); const n = Math.floor(seg(k.u, 0.3, k.beat.d) * 30); for (let i = 0; i < 6; i++) calendar(g, 360 + i * 8, 300 - i * 6, 340, 280, 'HARI ' + (n + i + 1), [], (i - 3) * 0.02); smoon(g, 980, 260, 100, { red: 1, glow: 0.4 }); cross(g, 980, 260, 110, on(k, 'cahaya', 0.4)); tag(g, 'bukan semalam', 400, 530, on(k, 'semalam'), { size: 34 }); },
      // 57 langkah: footprints, each step real
      (g, k) => { sky(g, 3); land(g, 2, 480); const P = Array.from({ length: 16 }, (_, i) => [140 + i * 66, 600 - i * 10]); const n = Math.floor(seg(k.u, 0.2, k.beat.d) * 16); steps(g, P, n); sun(g, 1100, lerp(400, 160, n / 16), 60); tag(g, 'nyata', 700, 250, on(k, 'nyata'), { size: 50, fill: C.teal, color: C.cream, rot: -0.03 }); },
      // ---- penutup
      // 58 matikan: the switch goes OFF and the moon goes out
      (g, k) => { sky(g, 4); night(g, 0.3); const o = on(k, 'bulannya', 0.5); smoon(g, 820, 280, 170, { glow: 1 - o, red: 1, off: o }); sw(g, 330, 320, 130, 1 - o); },
      // 59 buka: an eye opens, the alarm rings
      (g, k) => { sky(g, 5); const e = on(k, 'Buka', 0.6), b = on(k, 'Bangun', 0.3); eye(g, 460, 300, 180, e); alarm(g, 1000, 330, 110, b, k.t); if (b > 0) tag(g, 'BANGUN!', 1000, 130, b, { size: 50, fill: C.red, color: C.cream }); },
      // 60 wujud: the dream gets built for real
      (g, k) => { sky(g, 6); land(g, 3, 500); dreamCloud(g, 420, 260, 460, 260, 1 - on(k, 'mewujudkannya', 0.8) * 0.7, 300, 520, (c) => { house(c, 0, 70, 60, C.ochre); }); const q = on(k, 'mewujudkannya', 1.0); g.save(); g.globalAlpha = clamp(q * 2); house(g, 920, 520, 30 + 60 * q, C.ochre); g.restore(); for (let i = 0; i < 3; i++) person(g, 760 + i * 120, 600, 44, { col: COLS[i], arms: q }); arrow(g, 620, 280, 820, 380, q, C.red); },
      // 61 derita: sleep, no; working together, yes
      (g, k) => { sky(g, 7); tag(g, 'tidur', 360, 280, on(k, 'tidur'), { size: 56, fill: '#3a3550', color: C.cream }); cross(g, 360, 280, 90, on(k, 'tidur', 0.4, -0.35)); tag(g, 'kerja bareng', 900, 280, on(k, 'kerja'), { size: 56, fill: C.teal, color: C.cream }); check(g, 900, 420, 50, on(k, 'bareng', 0.5)); },
      // 62 giliran: your turn
      (g, k) => { sky(g, 8); const q = on(k, 'giliranmu', 0.5); arrow(g, 200, 300, 900, 300, q, C.red, 8); tag(g, 'KAMU', 1020, 300, q, { size: 64, fill: C.ochre, rot: 0.04 }); },
      // 63 pilih: sleep or stay awake?
      (g, k) => { sky(g, 9); const a = on(k, 'tidur', 0.5), b = on(k, 'bangun', 0.5); g.save(); g.globalAlpha = clamp(a * 2); card(g, 380, 300, 400, 380, '#3a3550', -0.03); smoon(g, 380, 260, 90, { red: 0.8, glow: 0.5 }); text(g, 'TIDUR', 380, 440, { font: S, weight: 700, size: 52, align: 'center', color: C.cream }); g.restore();
        text(g, 'atau', 640, 320, { font: S, style: 'italic', size: 40, align: 'center', color: C.ink, alpha: b }); g.save(); g.globalAlpha = clamp(b * 2); card(g, 900, 300, 400, 380, C.cream, 0.03); sun(g, 900, 250, 70); text(g, 'BANGUN', 900, 440, { font: S, weight: 700, size: 52, align: 'center', color: C.red }); g.restore(); },
      // 64 harapan: what's your dream for Indonesia?
      (g, k) => { sky(g, 10); dreamCloud(g, 640, 300, 900, 440, seg(k.u, 0.2, 1.0), 640, 640, (c) => { c.scale(0.75, 0.75); c.translate(-620, -340); archipelago(c, on(k, 'Indonesia', 1.2), 0, 1); }); qmark(g, 1060, 200, 120, on(k, 'mimpi'), 0.1); },
      // 65 komentar: tell us below
      (g, k) => { sky(g, 11); bubble(g, 640, 260, 620, 170, 'tulis di kolom komentar', on(k, 'komentar', 0.5), { size: 46, color: C.red }); for (let i = 0; i < 6; i++) person(g, 200 + i * 176, 600, 40, { col: COLS[i], mood: 0.7, arms: on(k, 'jumpa') * (i % 2) }); tag(g, 'sampai jumpa!', 640, 470, on(k, 'jumpa'), { size: 36, fill: C.ochre }); },
    ],
    transition: 'page', transDur: 0.5,
    caption: (g, k) => { if (COVER) return; growBox(g, k, CAP); RS.caption(g, k, CAP); chapterCard(g, k); },
    post: COVER ? drawCover : undefined,
    sound: { music: 'lofi', bpm: 80, ui: 'snap', cut: 'swish', bed: 0.2,
      extra: [
        { t: wAbs(2, 'Tsukuyomi') - 0.1, k: 'stinger', vol: 0.4 }, { t: wAbs(5, 'satire'), k: 'thud', vol: 0.45 }, { t: wAbs(6, 'bulan') - 0.3, k: 'riser', dur: 1.0, vol: 0.3 },
        { t: wAbs(11, 'purnama'), k: 'chime', notes: [67, 72, 76], vol: 0.3 }, { t: wAbs(14, 'Merauke'), k: 'sparkle', vol: 0.3 }, { t: wAbs(15, 'besar') - 0.2, k: 'boom', size: 0.6, vol: 0.4 },
        { t: wAbs(16, 'awan'), k: 'whoosh', dur: 0.6, up: true, vol: 0.35 }, { t: STORY.beats[17].t + 0.3, k: 'rumble', dur: 2.0, vol: 0.2 }, { t: wAbs(18, 'juta'), k: 'stinger', vol: 0.35 },
        { t: STORY.beats[20].t + 0.2, k: 'riser', dur: 1.4, vol: 0.25 }, { t: wAbs(23, 'dimulai'), k: 'sparkle', vol: 0.35 }, { t: wAbs(27, 'di-ACC'), k: 'thud', vol: 0.5 }, { t: wAbs(28, 'murah'), k: 'pop', vol: 0.35 },
        { t: wAbs(30, 'lunas'), k: 'thud', vol: 0.5 }, { t: wAbs(32, 'nol'), k: 'chime', notes: [72, 76, 79], vol: 0.3 }, { t: wAbs(33, 'Tapi'), k: 'bonk', vol: 0.4 }, { t: wAbs(35, 'berkokok'), k: 'whistle', dur: 0.6, from: 700, to: 1400, vol: 0.25 },
        { t: wAbs(36, 'sepi'), k: 'thud', vol: 0.4 }, { t: wAbs(38, 'Toko'), k: 'rumble', dur: 0.6, vol: 0.3 }, { t: wAbs(41, 'keroncongan'), k: 'rumble', dur: 1.2, vol: 0.4 }, { t: wAbs(43, 'kosong'), k: 'thud', vol: 0.5 },
        { t: wAbs(44, 'kenyang'), k: 'pop', vol: 0.5 }, { t: wAbs(46, 'dipatahkan') - 0.1, k: 'boom', size: 0.7, vol: 0.45 }, { t: wAbs(51, 'bareng'), k: 'stinger', vol: 0.35 }, { t: wAbs(52, 'layak'), k: 'chime', notes: [67, 72, 76], vol: 0.3 },
        { t: wAbs(58, 'bulannya'), k: 'snap', pitch: 0.6, vol: 0.5 }, { t: wAbs(59, 'Bangun'), k: 'go', vol: 0.3 }, { t: wAbs(59, 'Bangun') + 0.05, k: 'snap', vol: 0.3 }, { t: wAbs(65, 'komentar') - 0.1, k: 'pop', vol: 0.4 },
        ...(STORY.chapters || []).filter((c) => c.card).map((c) => ({ t: c.card + 0.3, k: 'chime', notes: [60, 67, 72], vol: 0.28 }))] },
  });
})();
