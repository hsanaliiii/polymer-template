import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/rb2A', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// bab 0 lofi hangat-penasaran (kota pagi); bab 1 pulse nostalgia (kilas balik Ohara); bab 2 pulse tegang tipis (kabut, unggahan hilang);
// bab 3 pulse muram (bayangan Ohara); bab 4 epic lembut saat Enies Lobby, lalu lofi penuh harapan di penutup.
const parts = [
  [0, T('bab1') + 0.5, 'lofi', 60, 47],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'pulse', 46, 36],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 52, 38],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'pulse', 44, 36],
  [T('bab4') - 0.5, T('s31'), 'epic', 64, 40],
  [T('s31') - 0.5, d, 'lofi', 54, 47]];
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 },
  { t: WT(8, 'dibakar'), k: 'rumble', dur: 3, vol: 0.05 }, { t: WT(12, 'kabut'), k: 'whoosh', dur: 3, up: false, vol: 0.04 },
  { t: WT(22, 'dibungkam'), k: 'rumble', dur: 3, vol: 0.05 }, { t: WT(29, 'membakar'), k: 'rumble', dur: 3, vol: 0.05 },
  { t: WT(34, 'pagi'), k: 'whoosh', dur: 2.6, up: true, vol: 0.04 }, { t: WT(35, 'kalau'), k: 'whoosh', dur: 2.6, up: true, vol: 0.04 },
  { t: WT(36, 'komentar') + 0.9, k: 'whoosh', dur: 2.4, up: false, vol: 0.06 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
