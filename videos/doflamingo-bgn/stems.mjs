import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/dofA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// pembuka pulse rendah misterius; bab 1 lofi minor tenang & sinis; bab 2 pulse menegang; bab 3 lofi berketuk (meja demi meja);
// bab 4 pulse jarang & berat; bab 5 lofi pelan, tragis, mereda.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 50, 38],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 56, 45],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 60, 40],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'lofi', 64, 43],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 46, 37],
  [T('bab5') - 0.5, d, 'lofi', 48, 45]];
// SFX: angin rendah di pembuka, gesek kertas saat berita acara, ketuk per meja alur pengadaan
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 }, { t: 3.5, k: 'rumble', dur: 3, vol: 0.04 },
  { t: WT(18, 'berita'), k: 'whoosh', dur: 0.35, up: false, vol: 0.06 },
  ...['perencanaan', 'spesifikasi', 'pemilihan'].map((w) => ({ t: WT(26, w), k: 'tick', vol: 0.09 })),
  ...['kontrak', 'produksi', 'pengiriman', 'penerimaan'].map((w) => ({ t: WT(27, w), k: 'tick', vol: 0.09 })),
  { t: WT(28, 'pembayaran'), k: 'tick', vol: 0.09 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
