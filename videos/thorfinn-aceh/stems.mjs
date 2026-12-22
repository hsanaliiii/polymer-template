import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/tfA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// bab awal pulse rendah, sunyi (dendam); bab 1 lofi tenang (ladang & sengketa); bab 2 pulse jarang & berat (duka);
// bab 3 lofi netral (menimbang); bab 4 pulse hangat yang tumbuh (Ketil & Einar); bab 5 lofi terang yang mereda.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 50, 38],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 56, 45],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 46, 37],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'lofi', 54, 43],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 58, 45],
  [T('bab5') - 0.5, d, 'lofi', 50, 48]];
const c2 = [];
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 },
  { t: WT(2, 'dendam'), k: 'whoosh', dur: 2.5, up: false, vol: 0.05 },
  { t: WT(16, 'duka'), k: 'rumble', dur: 3, vol: 0.05 }, { t: WT(23, 'ketika'), k: 'whoosh', dur: 3, up: false, vol: 0.04 },
  { t: WT(36, 'dari'), k: 'whoosh', dur: 3, up: true, vol: 0.04 }, { t: WT(44, 'aku'), k: 'whoosh', dur: 3, up: true, vol: 0.05 },
  { t: WT(46, 'jika'), k: 'whoosh', dur: 2.6, up: true, vol: 0.05 }, { t: WT(47, 'komentar') + 0.9, k: 'whoosh', dur: 2.4, up: false, vol: 0.06 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
