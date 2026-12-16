// Video lirik cover "Snap Out of It" (lagu asli: Arctic Monkeys), gaya ink zine (riso), 9:16.
// Audio = rekaman cover milik pengguna, tanpa diubah. Teks lirik = teks yang ditempel pengguna di chat, dipakai apa adanya.
// Gambar semuanya orisinal (bukan tiruan video klip resmi, sampul album, atau wajah personel band).
// Waktu tiap baris diambil dari amplop vokal lagu (tempo 132.15 BPM, ketukan pertama 0.10 s). Geser angka di LYR kalau ada baris yang telat/kecepetan.
(() => {
  const SNAP = '*Snap* *out* *of* *it* (snap out of it)';
  const chorus = (C, last) => [
    [C + 0, 'I wanna grab both your shoulders and shake, baby', 'shake'],
    [C + 5.0, SNAP, 'snap'],
    [C + 8.9, "I get the feelin' I left it too late, but baby", 'late'],
    [C + 13.2, SNAP, 'snap'],
    [C + 17.4, "If that watch don't continue to swing", 'watch'],
    [C + 20.1, "Or the fat lady fancies havin' a sing", 'stage'],
    [C + 23.3, "I'll be here waitin' ever so patiently", 'wait'],
    [C + 25.85, 'For you to *snap* *out* *of* *it*', 'wait'],
  ];
  // [mulai (detik), baris, motif gambar]
  const LYR = [
    [0, '', 'cover'],
    [9.60, "What's been happenin' in your world?", 'world'],
    [12.19, 'What have you been up to?', 'world'],
    [14.27, 'I heard that you fell in *love* or near enough', 'love'],
    [22.91, 'I gotta tell you the *truth,* yeah', 'truth'],
    ...chorus(28.11),
    [58.11, '', 'inter'],
    [72.66, "*Forever* isn't for everyone", 'forever'],
    [75.25, 'Is *forever* for you?', 'forever'],
    [77.33, "It sounds like settlin' down or givin' up", 'settle'],
    [85.97, "But it don't sound much like you, girl", 'settle'],
    ...chorus(91.17),
    [121.2, '', 'inter'],
    [125.2, "Under a spell you're *hypnotized* (ooh)", 'spiral'],
    [133.56, "Darlin', how could you be so *blind?*", 'blind'],
    ...chorus(140.70),
    [170.7, '', 'outro'],
    [183.7, '*Snap* *out* *of* *it*', 'snap'],
    [187.0, '', 'end'],
  ];
  const END = 188.9;
  const beats = LYR.map(([t, line, motif], i) => {
    const next = i + 1 < LYR.length ? LYR[i + 1][0] : END, seconds = +(next - t).toFixed(3);
    const raw = line.split(/\s+/).filter(Boolean).map((w) => [w.replace(/\*/g, ''), /^\*.*\*$/.test(w)]);
    const paren = raw.findIndex(([w]) => w.startsWith('('));
    const sing = Math.min(seconds * 0.85, 0.55 + raw.length * 0.3);
    let words;
    if (paren > 0 && line.startsWith('*Snap*')) {
      // lead "snap out of it", lalu backing vocal (snap out of it) ~1.6 s kemudian
      words = raw.map(([word, key], n) => { const s = n < paren ? t + n * 0.3 : t + 1.6 + (n - paren) * 0.3; return { word, key, start: +s.toFixed(3), end: +(s + 0.3).toFixed(3) }; });
    } else {
      const tot = raw.reduce((a, [w]) => a + w.length + 2, 0); let s = t;
      words = raw.map(([word, key]) => { const d = (sing * (word.length + 2)) / tot, w = { word, key, start: +s.toFixed(3), end: +(s + d).toFixed(3) }; s += d; return w; });
    }
    return { id: `b${i}`, motif, line: line || ' ', seconds, words };
  });
  globalThis.STORY = { id: 'snap-cover', title: 'Snap Out of It (cover)', size: [720, 1280], fps: 30, beat: 3, bpm: 132.15, phase: 0.10, beats, duration: END };
})();
