import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/dyA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// bab 0 pulse hook Abyss; bab 1 lofi istana; bab 2 lofi gelap; bab 3 pulse latihan; bab 4 lofi gelap; bab 5 lofi sendu; bab 6 pulse jurus; bab 7 lofi tenang.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 56, 38],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 58, 43],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'lofi', 50, 38],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'pulse', 58, 36],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'lofi', 52, 38],
  [T('bab5') - 0.5, T('bab6') + 0.5, 'lofi', 55, 41],
  [T('bab6') - 0.5, T('bab7') + 0.5, 'pulse', 62, 36],
  [T('bab7') - 0.5, d, 'lofi', 52, 41]];
c.push({ t: 0.3, k: 'whoosh', vol: 0.05 }, { t: WT(34, 'komentar') + 0.9, k: 'whoosh', vol: 0.04 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
