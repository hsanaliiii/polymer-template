import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/cpA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// bab 0 lofi sendu (gurun); bab 1 lofi harapan; bab 2 pulse lab; bab 3 lofi santai; bab 4 epic skill; bab 5 lofi hangat; bab 6 lofi hangat.
const parts = [
  [0, T('bab1') + 0.5, 'lofi', 56, 41],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 62, 43],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 64, 41],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'lofi', 66, 45],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'epic', 62, 39],
  [T('bab5') - 0.5, T('bab6') + 0.5, 'lofi', 60, 43],
  [T('bab6') - 0.5, d, 'lofi', 62, 43]];
c.push({ t: 0.3, k: 'whoosh', dur: 2.5, up: true, vol: 0.05 }, { t: WT(24, 'dan'), k: 'rumble', dur: 3, vol: 0.04 },
  { t: WT(34, 'komentar') + 0.9, k: 'whoosh', dur: 2.4, up: false, vol: 0.06 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
