// Menggabungkan parts/NN.mp3 menjadi satu suara dengan jeda, lalu menulis ardi.wav, ardi.mp3, ardi-words.json dan brief.js.
//   node build-voice.mjs        (butuh ffmpeg)
// lines.txt = teks tampil (caption), naskah-voice.txt = teks yang dibaca Ardi (angka ditulis sebagai kata supaya jumlah kata sama), jumlah kata per baris sama.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const LINES = readFileSync('lines.txt', 'utf8').split('\n').filter((l) => l.trim()), VOICE = readFileSync('naskah-voice.txt', 'utf8').split('\n').filter((l) => l.trim());
const { ends: SECTION_END, chapters } = JSON.parse(readFileSync('sections.json', 'utf8'));
const LEAD = 0.08, TAIL = 0.35, GAP = 1.6, GAP_SECTION = 1.6, CARD = 5.6, INTRO = 0.4, OUTRO = 3.0;
const norm = (s) => s.toLowerCase().replace(/[^0-9a-z]/g, '');
let T = INTRO; const beats = [], inputs = [], filters = [], all = [], cards = [];
LINES.forEach((line, i) => {
  const tw = JSON.parse(readFileSync(`parts/${String(i).padStart(2, '0')}.json`, 'utf8')), toks = line.trim().split(/\s+/), vt = VOICE[i].trim().split(/\s+/);
  if (toks.length !== vt.length) throw new Error(`kalimat ${i}: jumlah kata beda`);
  const end = tw[tw.length - 1].end + TAIL, dur = end - LEAD, words = []; let j = 0;
  for (let n = 0; n < toks.length; ) {
    const w = tw[j++], target = norm(w.text); let take = 0, acc = '';
    while (n + take < vt.length && acc !== target) acc += norm(vt[n + take++]);
    if (acc !== target) throw new Error(`kalimat ${i}: "${w.text}" tidak cocok`);
    for (let q = 0; q < take; q++) { const a = w.start + ((w.end - w.start) * q) / take, b = w.start + ((w.end - w.start) * (q + 1)) / take, tok = toks[n + q];
      words.push({ word: tok.replace(/\*/g, ''), key: /\*/.test(tok), start: +(T + a - LEAD).toFixed(3), end: +(T + b - LEAD).toFixed(3) }); }
    n += take;
  }
  inputs.push('-i', `parts/${String(i).padStart(2, '0')}.mp3`);
  const sec = SECTION_END.includes(i), gap = i === LINES.length - 1 ? OUTRO : sec ? GAP_SECTION + CARD : GAP;
  filters.push(`[${i}:a]aresample=48000,aformat=channel_layouts=mono,atrim=${LEAD}:${end.toFixed(3)},asetpts=N/SR/TB,apad=pad_dur=${gap}[a${i}]`);
  beats.push({ line: line.trim(), words }); all.push(...words.map((w) => ({ ...w, line: i })));
  T += dur + gap; if (sec) cards.push(+(T - CARD - 0.4).toFixed(3));
});
const total = +T.toFixed(2);
execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', filters.join(';') + ';' + LINES.map((_, i) => `[a${i}]`).join('') + `concat=n=${LINES.length}:v=0:a=1,atrim=0:${total}[out]`, '-map', '[out]', '-ar', '48000', 'ardi.wav']);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'ardi.wav', '-b:a', '128k', 'ardi.mp3']);
writeFileSync('ardi-words.json', JSON.stringify(all));
// beats: tiap kalimat satu beat; sebelum bab baru disisipkan satu beat kartu bab (tanpa kata)
const out = []; let ci = 1;
beats.forEach((b, i) => {
  out.push({ id: `s${i}`, line: b.line, t: i ? +(b.words[0].start - 0.3).toFixed(3) : 0, words: b.words, chapter: chapters.filter((c) => c[0] <= i).length - 1 });
  if (SECTION_END.includes(i)) { out.push({ id: `bab${ci}`, line: ' ', t: cards[ci - 1], words: [], card: chapters[ci] }); ci++; }
});
out.forEach((b, i) => { b.seconds = +((i < out.length - 1 ? out[i + 1].t : total) - b.t).toFixed(3); delete b.t; });
writeFileSync('brief.js', `// Bane: Harga Sebuah Kekuasaan. Satire politik gelap + dokumenter investigasi, gaya kolase beranotasi, 16:9.
// Bane memakai lembar 5 pose kiriman pengguna, ditempel apa adanya; tokoh fiksi sebagai metafora. Franco = siluet kertas orisinal. Terdakwa tidak dinamai dan tidak digambar. Ditulis oleh build-voice.mjs.
globalThis.STORY = {
  id: 'bane-bgn', title: 'Bane: Harga Sebuah Kekuasaan', size: [1280, 720], fps: 30, beat: 6,
  voice: 'ardi.mp3 (edge-tts id-ID-ArdiNeural, rate -8%, per kalimat; kalimat terakhir -16%)',
  chapters: ${JSON.stringify(chapters)},
  facts: [
    'Dakwaan jaksa, sidang perdana Pengadilan Tipikor Jakarta Pusat 16/12/2026 (Kompas, CNN Indonesia, Tirto, Kontan, Suara): kontrak 25.644 unit, fisik datang 2.117 unit, berita acara penerimaan 21.801 unit, kerugian negara Rp863.846.166.953 menurut audit BPKP; lima terdakwa (pejabat & swasta).',
    'Eksepsi: empat dari lima terdakwa mengajukan eksepsi, satu tidak (Periskop, Suara Karya). Belum ada putusan.',
    'Rencana awal 24.400 unit, pagu Rp1,22 T, TA 2025; realisasi 2.117 unit s.d. 30/3/2026 (Kompas, CNN Indonesia, Detik).',
    'Lore Bane/Franco (wiki Mobile Legends): membunuh pamannya, merebut Behemoth, Black Sharks, Laut Beku; Franco menyusup dan menembak Behemoth.',
  ],
  beats: ${JSON.stringify(out).replace(/\},\{"id"/g, '},\n    {"id"')},
};
`);
console.log('total', total, 's =', (total / 60).toFixed(2), 'menit;', out.length, 'beat;', all.length, 'kata');
