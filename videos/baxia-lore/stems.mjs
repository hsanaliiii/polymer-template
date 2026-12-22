import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/bxA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// bab 0 lofi misterius-hangat (pembuka); bab 1 lofi hangat (persahabatan); bab 2 pulse gelap (perubahan Black Dragon); bab 3 epic (pertarungan);
// bab 4 pulse tegang (assassin Cyan); bab 5 lofi emosional (refleksi).
const parts = [
  [0, T('bab1') + 0.5, 'lofi', 56, 46],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 62, 48],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 46, 36],
  [T('bab3') - 0.5, T('s32'), 'epic', 72, 41],
  [T('s32') - 0.5, T('bab4') + 0.5, 'pulse', 44, 36],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 58, 40],
  [T('bab5') - 0.5, d, 'lofi', 52, 48]];
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 },
  { t: WT(13, 'menyelinap'), k: 'whoosh', dur: 2.4, up: true, vol: 0.04 }, { t: WT(22, 'jahat'), k: 'rumble', dur: 3, vol: 0.05 },
  { t: WT(25, 'langit'), k: 'rumble', dur: 4, vol: 0.07 }, { t: WT(30, 'menghantam'), k: 'whoosh', dur: 2, up: true, vol: 0.06 },
  { t: WT(31, 'jatuh'), k: 'whoosh', dur: 3, up: false, vol: 0.06 }, { t: WT(35, 'pembunuh'), k: 'whoosh', dur: 2.4, up: false, vol: 0.05 },
  { t: WT(37, 'berputar'), k: 'whoosh', dur: 2, up: true, vol: 0.06 }, { t: WT(51, 'kalau'), k: 'whoosh', dur: 2.6, up: true, vol: 0.04 },
  { t: WT(52, 'komentar') + 0.9, k: 'whoosh', dur: 2.4, up: false, vol: 0.06 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
