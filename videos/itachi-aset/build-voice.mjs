// Menggabungkan parts/NN.mp3 menjadi satu suara dengan jeda, lalu menulis ardi.wav, ardi.mp3, ardi-words.json dan brief.js.
//   node build-voice.mjs        (butuh ffmpeg)
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const LINES = readFileSync('naskah.txt', 'utf8').split('\n').filter((l) => l.trim());
const SECTION_END = [4, 9, 21, 29, 37, 54];          // indeks kalimat terakhir di tiap bagian: jeda lebih panjang
const LEAD = 0.08, TAIL = 0.35, GAP = 1.15, GAP_SECTION = 2.6, INTRO = 0.4, OUTRO = 3.0;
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
  const gap = i === LINES.length - 1 ? OUTRO : SECTION_END.includes(i) ? GAP_SECTION : GAP;
  filters.push(`[${i}:a]aresample=48000,aformat=channel_layouts=mono,atrim=${LEAD}:${end.toFixed(3)},asetpts=N/SR/TB,apad=pad_dur=${gap}[a${i}]`);
  beats.push({ line: line.trim(), words }); all.push(...words.map((w) => ({ ...w, line: i }))); T += dur + gap;
});
const total = +T.toFixed(2);
beats.forEach((b, i) => { b.t = i ? +(b.words[0].start - 0.3).toFixed(3) : 0; });
beats.forEach((b, i) => { b.seconds = +((i < beats.length - 1 ? beats[i + 1].t : total) - b.t).toFixed(3); });
execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', filters.join(';') + ';' + LINES.map((_, i) => `[a${i}]`).join('') + `concat=n=${LINES.length}:v=0:a=1,atrim=0:${total}[out]`, '-map', '[out]', '-ar', '48000', 'ardi.wav']);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'ardi.wav', '-b:a', '128k', 'ardi.mp3']);
writeFileSync('ardi-words.json', JSON.stringify(all));
const IDS = ['buka', 'judul', 'tanya', 'satire', 'luruskan', 'jenius', 'dibenci', 'beban', 'melindungi', 'simpan', 'ruu', 'rahasia', 'sah', 'dicoret', 'illicit', 'gampang', 'gaji', 'harta', 'darimana', 'dirampas', 'senjata', 'hilang', 'alasan', 'asing', 'ham', 'acara', 'jujur', 'praduga', 'beban-bukti', 'disalahgunakan', 'pegiat', 'icw', 'selektif', 'tiga', 'surut', 'miliar', 'eksekutif', 'mk', 'bayangkan', 'diam', 'siapa', 'diawasi', 'gulungan', 'tatapan', 'rupiah', 'detik', 'hitung', 'parlemen', 'pintas', 'tirani', 'bakar', 'ampuh', 'kawal', 'pasal', 'mengingatkan', 'pelajaran', 'pengorbanan', 'pertanyaan', 'komentar', 'jurus'];
const out = beats.map((b, i) => ({ id: IDS[i], line: b.line, seconds: b.seconds, words: b.words }));
writeFileSync('brief.js', `// Itachi dan UU Perampasan Aset: satire, gaya annotated collage, 16:9. Satu kalimat per beat, *kata* = kata yang ditekankan.
// Uchiha Itachi adalah tokoh fiksi milik Masashi Kishimoto / Shueisha; namanya hanya disebut di suara dan caption. Gambarnya orisinal:
// sosok berjubah dari kertas dengan gagak, tanpa desain Naruto (tanpa pola Sharingan, tanpa jubah awan). Anggota DPR digambar tanpa wajah.
// Ditulis oleh build-voice.mjs dari naskah.txt dan parts/*.json.
globalThis.STORY = {
  id: 'itachi-aset', title: 'Itachi dan UU Perampasan Aset', size: [1280, 720], fps: 30, beat: 6,
  voice: 'ardi.mp3 (edge-tts id-ID-ArdiNeural, rate -8%, per kalimat, jeda ${GAP} s / ${GAP_SECTION} s antarbagian)',
  facts: [
    'DPR mengesahkan RUU Perampasan Aset dalam rapat paripurna 19 November 2026, setelah sekitar 18 tahun bergulir (ANTARA, 19/11/2026).',
    'Ketentuan illicit enrichment (peningkatan kekayaan tidak wajar) tidak dimasukkan. Ketua Komisi III Habiburokhman: AS dan Inggris tidak menerapkannya karena dianggap bertentangan dengan HAM; UU ini dinilai hukum acara (NU Online, Katadata, Suara Garut).',
    'ICW menolak kedua alasan itu, menilai rumusan selektif; menyoroti tidak berlaku surut, ambang perampasan tanpa putusan pidana (NCB) naik dari Rp100 juta ke Rp1 miliar, lembaga pengelola aset di bawah eksekutif; akan uji materi ke MK (Kompas 19-20/11/2026, Kontan, Koma.id).',
    'Catatan: fakta diambil dari ringkasan hasil pencarian; artikel asli dan naskah UU belum dibaca langsung.',
  ],
  beats: ${JSON.stringify(out, null, 0).replace(/\},\{"id"/g, '},\n    {"id"')},
};
`);
console.log('total', total, 's =', (total / 60).toFixed(2), 'menit;', all.length, 'kata');
