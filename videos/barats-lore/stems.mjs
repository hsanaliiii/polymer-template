import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/brA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// bab 0 lofi ceria & nakal (desa Politan); bab 1 pulse sunyi (gurun); bab 2 lofi hangat (persahabatan); bab 3 pulse melankolis (badai);
// bab 4 pulse menegangkan (Steel Hands); bab 5 epic heroik (pembebasan), lalu lofi hangat di penutup.
const parts = [
  [0, T('bab1') + 0.5, 'lofi', 64, 48],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'pulse', 48, 38],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'lofi', 58, 45],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'pulse', 44, 36],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 60, 40],
  [T('bab5') - 0.5, T('s47'), 'epic', 72, 41],
  [T('s47') - 0.5, d, 'lofi', 52, 48]];
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 },
  { t: WT(8, 'malam'), k: 'whoosh', dur: 2.5, up: false, vol: 0.04 }, { t: WT(13, 'tersesat'), k: 'whoosh', dur: 3, up: false, vol: 0.04 },
  { t: WT(25, 'badai'), k: 'rumble', dur: 4, vol: 0.06 }, { t: WT(26, 'angin'), k: 'whoosh', dur: 3.5, up: true, vol: 0.06 },
  { t: WT(33, 'menangkap'), k: 'rumble', dur: 2.5, vol: 0.05 }, { t: WT(43, 'melompat'), k: 'whoosh', dur: 2, up: true, vol: 0.06 },
  { t: WT(44, 'mengamuk'), k: 'rumble', dur: 3, vol: 0.07 }, { t: WT(50, 'kalau'), k: 'whoosh', dur: 2.6, up: true, vol: 0.04 },
  { t: WT(51, 'komentar') + 0.9, k: 'whoosh', dur: 2.4, up: false, vol: 0.06 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
