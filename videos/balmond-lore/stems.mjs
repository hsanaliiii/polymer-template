import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/bal2A', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// pembuka pulse gelap (ambient, angin); bab 1 lofi minor pelan (masa kecil, sepi); bab 2 pulse yang naik (perjuangan);
// bab 3 epic rendah (transformasi); bab 4 pulse jarang yang meredup (Alice); bab 5-6 lofi pelan, tragis.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 48, 38],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 54, 45],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 62, 40],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'epic', 66, 38],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 44, 37],
  [T('bab5') - 0.5, T('bab6') + 0.5, 'lofi', 50, 43],
  [T('bab6') - 0.5, d, 'lofi', 46, 45]];
// SFX: angin di pembuka, gemuruh perang di kejauhan, desis api saat transformasi
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 }, { t: 3.5, k: 'rumble', dur: 3, vol: 0.05 },
  ...[0, 0.9, 1.6].map((x) => ({ t: WT(5, 'pemberontakan') + x, k: 'thud', vol: 0.07 })), { t: WT(31, 'kekuatan'), k: 'fire', dur: 2.5, vol: 0.06 },
  ...[0, 0.7, 1.5].map((x) => ({ t: WT(27, 'terdesak') + x, k: 'thud', vol: 0.06 })));
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
