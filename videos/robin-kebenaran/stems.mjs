import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/rbA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// bab 0 pulse misterius-penasaran (Ohara, Poneglyph); bab 1 pulse melankolis (tragedi Ohara); bab 2-3 lofi tipis bernuansa investigatif (dunia nyata);
// bab 4 lofi hangat -> epic lembut saat Enies Lobby, lalu lofi penuh harapan di penutup.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 52, 40],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'pulse', 44, 36],
  [T('bab2') - 0.5, T('bab4') + 0.5, 'lofi', 50, 46],
  [T('bab4') - 0.5, T('s40'), 'lofi', 58, 45],
  [T('s40') - 0.5, T('s42') + 0.5, 'epic', 66, 41],
  [T('s42') - 0.3, d, 'lofi', 54, 48]];
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 },
  { t: WT(14, 'buster'), k: 'rumble', dur: 4, vol: 0.07 }, { t: WT(16, 'terbakar'), k: 'rumble', dur: 3, vol: 0.05 },
  { t: WT(21, 'kita'), k: 'whoosh', dur: 2.6, up: false, vol: 0.04 }, { t: WT(32, 'hilang'), k: 'whoosh', dur: 2.6, up: false, vol: 0.04 },
  { t: WT(40, 'membakar'), k: 'rumble', dur: 3, vol: 0.06 }, { t: WT(43, 'kalau'), k: 'whoosh', dur: 2.6, up: true, vol: 0.04 },
  { t: WT(45, 'komentar') + 0.9, k: 'whoosh', dur: 2.4, up: false, vol: 0.06 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
