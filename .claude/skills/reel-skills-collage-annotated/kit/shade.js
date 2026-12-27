  // ===== SHADE: shading karakter & properti (cahaya berarah, sisi gelap, rim light, bayangan jatuh, AO). Dipakai hanya jika perlu =====
  // Semua fungsi deterministik (tanpa random/Date) dan menggambar di buffer adegan, jadi tetap di bawah caption.
  const SHB = {}; const shC = (id, c) => { let t = SHB[id]; if (!t || t.width !== c.width || t.height !== c.height) t = SHB[id] = RS.mk(c.width, c.height); const x = t.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.filter = 'none'; x.clearRect(0, 0, t.width, t.height); return x; };
  const shS = (g) => g.canvas.width / W;
  /** preset cahaya: light = arah MENUJU sumber cahaya ([-1,-1] = kiri atas). col = warna sisi gelap, rim = warna tepi yang terkena cahaya, tint = warna ruangan yang meresap */
  const SHADE = {
    day: { light: [-0.7, -0.8], dark: 0.3, col: '40,30,70', rim: '255,240,210', rimA: 0.55 },
    warm: { light: [-0.8, -0.6], dark: 0.34, col: '60,30,40', rim: '255,210,150', rimA: 0.7, tint: '255,190,120', tintA: 0.08 },
    night: { light: [0.6, -0.8], dark: 0.45, col: '14,16,48', rim: '150,180,255', rimA: 0.75, tint: '60,80,160', tintA: 0.12 },
    fire: { light: [0.8, 0.3], dark: 0.48, col: '30,8,20', rim: '255,120,60', rimA: 0.9, tint: '255,80,40', tintA: 0.12 },
    abyss: { light: [0, 1], dark: 0.5, col: '24,6,24', rim: '255,70,90', rimA: 0.85, tint: '150,20,50', tintA: 0.14 },
    holy: { light: [-0.3, -1], dark: 0.26, col: '70,50,90', rim: '255,236,170', rimA: 0.8, tint: '255,230,160', tintA: 0.08 },
  };
  /** shading untuk apa pun yang digambar draw(ctx) (sprite, properti). cx, cy, r = pusat & jari-jari objek (koordinat adegan) */
  const shadeDraw = (g, draw, o = {}) => { const p = typeof o.preset === 'string' ? { ...SHADE[o.preset], ...o } : { ...SHADE.day, ...o };
    const { cx = W / 2, cy = H / 2, r = 300, light = [-0.7, -0.8], dark = 0.3, col = '40,30,70', rim = '255,240,210', rimA = 0.6, rimPx = 4, tint = null, tintA = 0.1, hi = 0, hiCol = null, a = 1 } = p;
    const c = g.canvas, s = shS(g), x = shC('f', c); x.setTransform(g.getTransform()); draw(x);
    const L = Math.hypot(light[0], light[1]) || 1, ux = light[0] / L, uy = light[1] / L;
    x.globalCompositeOperation = 'source-atop';
    if (tint && tintA > 0) { x.fillStyle = `rgba(${tint},${tintA})`; x.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4); }
    if (dark > 0) { const gr = x.createLinearGradient(cx + ux * r, cy + uy * r, cx - ux * r, cy - uy * r); gr.addColorStop(0, `rgba(${col},0)`); gr.addColorStop(0.42, `rgba(${col},0)`); gr.addColorStop(1, `rgba(${col},${dark})`); x.fillStyle = gr; x.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4); }
    if (hi > 0) { const hx = cx + ux * r * 0.45, hy = cy + uy * r * 0.45, gr = x.createRadialGradient(hx, hy, 0, hx, hy, r * 0.75); gr.addColorStop(0, `rgba(${hiCol || rim},${hi})`); gr.addColorStop(1, `rgba(${hiCol || rim},0)`); x.fillStyle = gr; x.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4); }
    if (rimA > 0) { const y = shC('r', c), d = rimPx * s; y.drawImage(x.canvas, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = `rgb(${rim})`; y.fillRect(0, 0, c.width, c.height); y.globalCompositeOperation = 'destination-out'; y.drawImage(x.canvas, -ux * d, -uy * d);
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = rimA; x.filter = `blur(${0.8 * s}px)`; x.drawImage(y.canvas, 0, 0); x.filter = 'none'; x.globalAlpha = 1; }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= a; g.drawImage(x.canvas, 0, 0); g.restore(); };
  /** HIGHLIGHT: opsi `hi` (0..0.6) di shadeDraw/shadeFig memberi sorot lembut di sisi yang menghadap cahaya, kebalikan dari shade */
  /** sprite karakter dengan shading. fo = opsi fig ({ t, flip, a }), so = opsi shading / preset */
  const shadeFig = (g, n, x, y, h, fo = {}, so = {}) => shadeDraw(g, (c) => fig(c, n, x, y, h, fo), { cx: x, cy: y - h / 2, r: h * 0.55, rimPx: Math.max(3, h / 110), ...(typeof so === 'string' ? { preset: so } : so) });
  /** bayangan kontak lembut di bawah kaki (oval buram) */
  const contactShadow = (g, x, y, w, { a = 0.32, col = '20,12,30' } = {}) => { if (a <= 0) return; g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, w / 2); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.6, `rgba(${col},${a * 0.6})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.translate(x, y); g.scale(1, 0.16); g.translate(-x, -y); g.beginPath(); g.arc(x, y, w / 2, 0, 7); g.fill(); g.restore(); };
  /** bayangan jatuh berbentuk siluet (dari sprite yang sama) yang rebah di lantai. sk = kemiringan (+ ke kanan), sy = tinggi bayangan (0..1) */
  const castShadow = (g, draw, x, y, { a = 0.3, sk = 0.7, sy = 0.25, col = '20,12,30', blur = 3 } = {}) => { if (a <= 0) return; const c = g.canvas, s = shS(g), b = shC('s', c); b.setTransform(g.getTransform()); b.translate(x, y); b.transform(1, 0, -sk, sy, 0, 0); b.translate(-x, -y); draw(b);
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = `rgb(${col})`; b.fillRect(0, 0, c.width, c.height);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= a; g.filter = `blur(${blur * s}px)`; g.drawImage(b.canvas, 0, 0); g.restore(); };
  const castFig = (g, n, x, y, h, fo = {}, co = {}) => castShadow(g, (c) => fig(c, n, x, y, h, fo), x, y, co);
  /** shading volume untuk properti berbentuk Path2D: sorot di sisi terang, gelap di sisi lain, garis AO di tepi */
  const shadeProp = (g, path, { cx = W / 2, cy = H / 2, r = 120, light = [-0.7, -0.8], hi = 0.22, lo = 0.3, col = '30,20,40', ao = 0.25 } = {}) => { const L = Math.hypot(light[0], light[1]) || 1, ux = light[0] / L, uy = light[1] / L; g.save(); g.clip(path);
    const gr = g.createLinearGradient(cx + ux * r, cy + uy * r, cx - ux * r, cy - uy * r); gr.addColorStop(0, `rgba(255,255,255,${hi})`); gr.addColorStop(0.45, 'rgba(255,255,255,0)'); gr.addColorStop(0.6, `rgba(${col},0)`); gr.addColorStop(1, `rgba(${col},${lo})`); g.fillStyle = gr; g.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);
    if (ao > 0) { g.strokeStyle = `rgba(${col},${ao})`; g.lineWidth = 10; g.filter = `blur(${4 * shS(g)}px)`; g.stroke(path); } g.restore(); };
  /** AO pertemuan lantai-dinding / di bawah objek: pita gelap lembut */
  const aoBand = (g, x0, y, x1, h = 40, a = 0.28, col = '20,12,30', up = true) => { const gr = g.createLinearGradient(0, y, 0, up ? y - h : y + h); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(x0, up ? y - h : y, x1 - x0, h); };
  /** cahaya lokal di lantai (genangan sinar dari obor/portal/jendela) */
  const lightPool = (g, x, y, w, col = '255,200,140', a = 0.35) => { g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(x, y, 0, x, y, w / 2); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.translate(x, y); g.scale(1, 0.25); g.translate(-x, -y); g.beginPath(); g.arc(x, y, w / 2, 0, 7); g.fill(); g.restore(); };
