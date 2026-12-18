import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/aki', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka & bab1 lofi lembut; bab2 pulse rendah (rutinitas kantor), hening sejenak setelah "normal"; bab3 pulse (fakta), hening setelah "TIDAK ADA";
// bab4 epic (kiamat) lalu lofi cerah setelah "tidak perlu ke kantor"; bab5 lofi; bab6 pulse rendah; bab7 lofi
const parts = [
  [0, T('bab2') + 0.5, 'lofi', 64, 43],
  [T('bab2') - 0.5, J.NOR + 0.4, 'pulse', 60, 38],
  [T('bab3') - 0.5, J.TDK + 0.5, 'pulse', 66, 40], [J.TDK + 2.2, T('bab4') + 0.5, 'pulse', 62, 38],
  [T('bab4') - 0.5, J.KAN - 0.2, 'epic', 58, 36], [J.KAN + 0.2, T('bab5') + 0.5, 'lofi', 68, 45],
  [T('bab5') - 0.5, T('bab6') + 0.5, 'lofi', 68, 45],
  [T('bab6') - 0.5, T('bab7') + 0.5, 'pulse', 58, 38],
  [T('bab7') - 0.5, d, 'lofi', 62, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
