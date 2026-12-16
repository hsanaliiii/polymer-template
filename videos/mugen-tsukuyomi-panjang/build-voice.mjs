// Menggabungkan parts/NN.mp3 menjadi satu suara dengan jeda, lalu menulis ardi.wav, ardi.mp3, ardi-words.json dan brief.js.
//   node build-voice.mjs        (butuh ffmpeg)
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const LINES = readFileSync('naskah.txt', 'utf8').split('\n').filter((l) => l.trim());
// kalimat terakhir sebelum tiap bab -> [judul bab berikutnya]; di jeda itu tampil kartu judul bab
const CHAPTERS = { 5: ['Bab 1', 'Apa itu Mugen Tsukuyomi'], 10: ['Bab 2', 'Persiapan'], 19: ['Bab 3', 'Malam pertama'], 32: ['Bab 4', 'Masalahnya'], 45: ['Bab 5', 'Pelajarannya'], 57: ['Penutup', 'Bangun'] };
const LEAD = 0.08, TAIL = 0.35, GAP = 1.3, GAP_SECTION = 6.0, INTRO = 0.4, OUTRO = 3.0, chapters = [{ n: 'Pembuka', title: 'Derita hilang dalam semalam?', t: 0 }];
const norm = (s) => s.toLowerCase().replace(/[^0-9a-z]/g, '');
let T = INTRO; const beats = [], inputs = [], filters = [], all = [];
LINES.forEach((line, i) => {
  const tw = JSON.parse(readFileSync(`parts/${String(i).padStart(2, '0')}.json`, 'utf8')), toks = line.trim().split(/\s+/);
  const end = tw[tw.length - 1].end + TAIL, dur = end - LEAD, words = []; let j = 0;
  for (let n = 0; n < toks.length; ) {                 // a TTS word can cover several script tokens ("19 November 2026"): share its time
    const w = tw[j++], target = norm(w.text); let take = 0, acc = '';
    while (n + take < toks.length && acc !== target) acc += norm(toks[n + take++]);
    if (acc !== target) throw new Error(`kalimat ${i}: "${w.text}" tidak cocok`);
    for (let q = 0; q < take; q++) { const a = w.start + ((w.end - w.start) * q) / take, b = w.start + ((w.end - w.start) * (q + 1)) / take, tok = toks[n + q];
      words.push({ word: tok.replace(/\*/g, ''), key: /\*/.test(tok), start: +(T + a - LEAD).toFixed(3), end: +(T + b - LEAD).toFixed(3) }); }
    n += take;
  }
  inputs.push('-i', `parts/${String(i).padStart(2, '0')}.mp3`);
  const gap = i === LINES.length - 1 ? OUTRO : CHAPTERS[i] ? GAP_SECTION : GAP;
  if (CHAPTERS[i]) chapters.push({ n: CHAPTERS[i][0], title: CHAPTERS[i][1], card: +(T + dur).toFixed(3), t: +(T + dur + 0.4).toFixed(3) });
  filters.push(`[${i}:a]aresample=48000,aformat=channel_layouts=mono,atrim=${LEAD}:${end.toFixed(3)},asetpts=N/SR/TB,apad=pad_dur=${gap}[a${i}]`);
  beats.push({ line: line.trim(), words }); all.push(...words.map((w) => ({ ...w, line: i }))); T += dur + gap;
});
const total = +T.toFixed(2);
beats.forEach((b, i) => { b.t = i ? +(b.words[0].start - 0.3).toFixed(3) : 0; });
beats.forEach((b, i) => { b.seconds = +((i < beats.length - 1 ? beats[i + 1].t : total) - b.t).toFixed(3); });
execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', filters.join(';') + ';' + LINES.map((_, i) => `[a${i}]`).join('') + `concat=n=${LINES.length}:v=0:a=1,atrim=0:${total}[out]`, '-map', '[out]', '-ar', '48000', 'ardi.wav']);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'ardi.wav', '-b:a', '128k', 'ardi.mp3']);
writeFileSync('ardi-words.json', JSON.stringify(all));
const IDS = ['bayangkan', 'utang', 'anime', 'pendek', 'bedah', 'satire', 'naruto', 'tertidur', 'tagihan', 'sempurna', 'rancang', 'purnama', 'zona', 'jayapura', 'naikkan', 'jarak', 'awan', 'tropis', 'sinari', 'ronda', 'cahaya', 'satpam', 'sunyi', 'mimpi', 'tani', 'ojol', 'guru', 'skripsi', 'ibu', 'anak', 'macet', 'senyum', 'indeks', 'tunggu', 'pagi', 'ayam', 'pasar', 'padi', 'pabrik', 'sampah', 'memasak', 'keroncongan', 'piring', 'lumbung', 'kenyang', 'tertunda', 'dipatahkan', 'pilihan', 'berubah', 'tangan', 'apa', 'kerja', 'petani', 'tetangga', 'warga', 'belajar', 'semalam', 'langkah', 'matikan', 'buka', 'wujud', 'derita', 'giliran', 'pilih', 'harapan', 'komentar'];
const out = beats.map((b, i) => ({ id: IDS[i], line: b.line, seconds: b.seconds, words: b.words }));
writeFileSync('brief.js', `// Mugen Tsukuyomi versi Indonesia (versi panjang YouTube): satire, gaya annotated collage, 16:9. Satu kalimat per beat, *kata* = kata yang ditekankan.
// Nama "Mugen Tsukuyomi" dan "Naruto" hanya disebut di suara dan caption. Gambarnya orisinal: bulan kertas dan orang-orang kertas,
// tanpa mata, simbol, karakter atau desain dari anime mana pun. Ditulis oleh build-voice.mjs dari naskah.txt dan parts/*.json.
globalThis.STORY = {
  id: 'mugen-tsukuyomi-panjang', title: 'Mugen Tsukuyomi versi Indonesia', size: [1280, 720], fps: 30, beat: 6,
  voice: 'ardi.mp3 (edge-tts id-ID-ArdiNeural, rate -8%, per kalimat, jeda ${GAP} s, kartu bab ${GAP_SECTION} s)',
  chapters: ${JSON.stringify(chapters)},
  facts: [
    'Indonesia punya tiga zona waktu: WIB (UTC+7), WITA (UTC+8), WIT (UTC+9).',
    'Jarak Sabang ke Merauke lebih dari 5.000 km (garis lurus sekitar 5.200 km).',
    'Penduduk Indonesia sekitar 280 juta (BPS: 281,6 juta pada pertengahan 2024).',
    'Di cerita Naruto, Mugen Tsukuyomi akhirnya dilepaskan oleh para tokoh utamanya.',
  ],
  beats: ${JSON.stringify(out, null, 0).replace(/\},\{"id"/g, '},\n    {"id"')},
};
`);
const ts = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
writeFileSync('timestamps.txt', chapters.map((c) => `${ts(c.t)} ${c.n === 'Pembuka' ? c.n : c.n + ': ' + c.title}`).join('\n') + '\n');
console.log('total', total, 's =', (total / 60).toFixed(2), 'menit;', all.length, 'kata');
