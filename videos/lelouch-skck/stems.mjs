import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/lelA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// pembuka lofi pelan seperti piano minimalis; bab 1 lofi tenang (prosedur warga); bab 2 lofi terukur; bab 3 pulse elegan, tidak heroik;
// bab 4 pulse rendah gelap (investigasi); bab 5 lofi lembut dan pelan untuk penutup. Tanpa musik epik.
const parts = [
  [0, T('bab1') + 0.5, 'lofi', 56, 45],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 64, 48],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'lofi', 60, 43],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'pulse', 58, 41],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 48, 38],
  [T('bab5') - 0.5, d, 'lofi', 50, 45]];
// SFX kertas, keyboard, printer (disintesis dari tick / whoosh / rumble kit)
const keys = (t0, n) => Array.from({ length: n }, (_, i) => ({ t: t0 + i * 0.11 + (i % 3) * 0.02, k: 'tick', vol: 0.09 }));
const paper = (t) => ({ t, k: 'whoosh', dur: 0.35, up: false, vol: 0.06 });
const printer = (t) => [{ t, k: 'rumble', dur: 1.3, vol: 0.05 }, ...Array.from({ length: 10 }, (_, i) => ({ t: t + 0.1 + i * 0.12, k: 'tick', vol: 0.05 }))];
c.push(...keys(WT(2, 'laptop'), 9), paper(WT(4, 'kertas')), ...printer(WT(11, 'diterbitkan')), ...keys(WT(12, 'mengisi'), 10), paper(WT(12, 'mengunggah')), paper(WT(29, 'menulis')), paper(WT(54, 'menutup')));
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
