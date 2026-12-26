  // ===== LENS: blur, auto fokus, makro (lapisan kedalaman "biar hidup", dipakai hanya jika perlu) =====
  // Semua fungsi menggambar di buffer adegan (di bawah caption) dan hanya bergantung pada k.t: render ulang = frame sama.
  const LZ = {}; const lzC = (id, c) => { const w = c.width, h = c.height; let t = LZ[id]; if (!t || t.width !== w || t.height !== h) t = LZ[id] = RS.mk(w, h); const x = t.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; x.clearRect(0, 0, w, h); return x; };
  const lzS = (g) => g.canvas.width / W;
  /** blur latar saja: bgBlur(g, 6, () => kotaR(g2...)) — fn menerima context offscreen dengan transform yang sama */
  const bgBlur = (g, px, fn) => { if (!(px > 0.2)) return fn(g); const x = lzC('bg', g.canvas); x.setTransform(g.getTransform()); fn(x); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = `blur(${(px * lzS(g)).toFixed(2)}px)`; g.drawImage(x.canvas, 0, 0); g.restore(); };
  /** kurva auto fokus: mulai di t0, "berburu" (blur naik, lewat sedikit, lalu mengunci) dan berakhir di `to` */
  const afocus = (t, t0, from = 0, to = 6, dur = 0.7) => { if (t <= t0) return from; const u = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - u, 3), hunt = Math.sin(u * Math.PI * 2.2) * Math.exp(-u * 3.5) * 2.2; return Math.max(0, from + (to - from) * e + hunt); };
  /** kedalaman ruang (post): yang ada di luar area fokus jadi buram. mode radial {cx, cy, r} atau tilt {cy, band} (efek makro) */
  const dof = (g, { px = 6, cx = W / 2, cy = H / 2, r = 260, band = 0, feather = 160 } = {}) => { if (!(px > 0.2)) return; const c = g.canvas, s = lzS(g), x = lzC('dof', c); x.filter = `blur(${(px * s).toFixed(2)}px)`; x.drawImage(c, 0, 0); x.filter = 'none';
    x.globalCompositeOperation = 'destination-out'; x.setTransform(s, 0, 0, s, 0, 0); let gr;
    if (band) { gr = x.createLinearGradient(0, cy - band / 2 - feather, 0, cy + band / 2 + feather); const a = feather / (band + feather * 2); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(a, 'rgba(0,0,0,1)'); gr.addColorStop(1 - a, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(-W, cy - band / 2 - feather, W * 3, band + feather * 2); }
    else { gr = x.createRadialGradient(cx, cy, r * 0.6, cx, cy, r + feather); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(cx - r - feather, cy - r - feather, (r + feather) * 2, (r + feather) * 2); }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(x.canvas, 0, 0); g.restore(); };
  /** bokeh latar depan: lingkaran cahaya buram yang melayang pelan (kesan lensa / kedalaman) */
  const bokeh = (g, k, { n = 8, seed = 3, col = '255,230,190', size = 1, a = 1 } = {}) => { const r = RS.rng(seed), t = k.t || 0; g.save(); g.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const x = ((r() * W + Math.sin(t * 0.25 + i) * 40) % W + W) % W, y = r() * H, rr = (30 + r() * 60) * size, al = (0.08 + r() * 0.12) * a * (0.8 + 0.2 * Math.sin(t * 0.7 + i));
      const gr = g.createRadialGradient(x, y, rr * 0.55, x, y, rr); gr.addColorStop(0, `rgba(${col},${al})`); gr.addColorStop(0.85, `rgba(${col},${al * 0.9})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); } g.restore(); };
  /** shot makro: gambar fn dalam skala besar di (x, y) lalu tilt-shift tipis, opsional fokus berburu dari t0 */
  const macroShot = (g, k, fn, { z = 2.4, x = W / 2, y = H / 2, band = 120, px = 7, t0 = null } = {}) => { g.save(); g.translate(x, y); g.scale(z, z); fn(g); g.restore(); const b = t0 == null ? px : afocus(k.t, t0, px * 1.6, px, 0.8); dof(g, { px: b, cy: y, band }); };
