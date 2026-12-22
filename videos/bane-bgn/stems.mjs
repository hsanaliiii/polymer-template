import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/baneA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// pembuka pulse rendah, dingin (Laut Beku); bab 1 lofi tenang (ekspedisi); bab 2 pulse menegang (kapal bayangan);
// bab 3 pulse berat (harta & kapten); bab 4 epic (perlawanan Franco); bab 5 lofi pelan, tragis, mereda.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 50, 38],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 56, 45],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 58, 40],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'pulse', 48, 37],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'epic', 70, 38],
  [T('bab5') - 0.5, d, 'lofi', 48, 45]];
// SFX: ombak & angin di pembuka, gemuruh badai di bab perlawanan & runtuh, ombak panjang di layar gelap penutup (tanpa SFX di kata "komentar")
c.push({ t: 0.3, k: 'whoosh', dur: 4, up: true, vol: 0.05 }, { t: 3.5, k: 'rumble', dur: 3, vol: 0.04 },
  { t: WT(17, 'dermaga'), k: 'whoosh', dur: 2.5, up: false, vol: 0.05 },
  { t: WT(30, 'bane'), k: 'rumble', dur: 3, vol: 0.05 }, { t: WT(30, 'badai'), k: 'whoosh', dur: 2.5, up: true, vol: 0.05 },
  { t: WT(37, 'topi'), k: 'whoosh', dur: 3, up: false, vol: 0.05 },
  { t: WT(44, 'jika'), k: 'whoosh', dur: 2.6, up: true, vol: 0.05 }, { t: WT(45, 'komentar') + 0.9, k: 'whoosh', dur: 2.4, up: false, vol: 0.06 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
