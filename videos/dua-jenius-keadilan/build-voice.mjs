// Menggabungkan parts/NN.mp3 menjadi satu suara dengan jeda, lalu menulis ardi.wav, ardi.mp3, ardi-words.json dan brief.js.
//   node build-voice.mjs        (butuh ffmpeg)
// lines.txt = teks tampil (caption), naskah-voice.txt = teks yang dibaca Ardi (L -> El, Light -> Lait), jumlah kata per baris sama.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const LINES = readFileSync('lines.txt', 'utf8').split('\n').filter((l) => l.trim()), VOICE = readFileSync('naskah-voice.txt', 'utf8').split('\n').filter((l) => l.trim());
const { ends: SECTION_END, chapters } = JSON.parse(readFileSync('sections.json', 'utf8'));
const LEAD = 0.08, TAIL = 0.35, GAP = 1.5, GAP_SECTION = 1.4, CARD = 4.5, INTRO = 0.4, OUTRO = 3.0;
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
writeFileSync('brief.js', `// L dan Light di Indonesia: video analisis satire, gaya annotated collage, 16:9. Satu kalimat per beat, *kata* = kata yang ditekankan.
// L dan Light Yagami adalah tokoh fiksi Death Note (Tsugumi Ohba / Takeshi Obata / Shueisha); nama mereka hanya disebut di suara dan caption.
// Gambarnya orisinal: simbol kolase (kaca pembesar, map bukti, palu, stempel), tanpa wajah, kostum, buku, dewa kematian atau logo dari Death Note.
// Pejabat digambar tanpa wajah. Ditulis oleh build-voice.mjs dari lines.txt dan parts/*.json.
globalThis.STORY = {
  id: 'l-light-keadilan', title: 'L dan Light di Indonesia', size: [1280, 720], fps: 30, beat: 6,
  voice: 'ardi.mp3 (edge-tts id-ID-ArdiNeural, rate -8%, per kalimat)',
  chapters: ${JSON.stringify(chapters)},
  facts: [
    'Kenaikan PBB-P2 memicu protes 2025; di Pati disebut hingga 250% lalu dibatalkan.',
    'ICW: rata-rata vonis koruptor 2024 = 3 tahun 3 bulan, kategori ringan menurut Perma 1/2020 (Jawapos, Jakarta Post 12/2025).',
    'UU Perampasan Aset disahkan DPR 19/11/2026 tanpa pasal illicit enrichment; tidak berlaku surut; NCB untuk aset min. Rp1 miliar; ICW dan koalisi siapkan uji ke MK (Hukumonline, Katadata, NU Online).',
    'Proyeksi defisit APBN 2026 Rp734,3 T (~2,85% PDB); INDEF menilai sulit ditekan tanpa pangkas MBG/Kopdes; Menkeu Purbaya: di bawah 3%; Presiden: hemat ratusan triliun (Jawapos, detik, Monitor Indonesia, informasi.com).',
  ],
  beats: ${JSON.stringify(out).replace(/\},\{"id"/g, '},\n    {"id"')},
};
`);
console.log('total', total, 's =', (total / 60).toFixed(2), 'menit;', out.length, 'beat;', all.length, 'kata');
