import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/akn', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka pulse rendah misterius; bab1 lofi tenang; bab2 pulse investigatif, hening sejenak setelah "tidak berizin"; bab3-4 pulse dokumenter;
// bab5 lofi emosional; bab6 lofi hangat; bab7 lofi kontemplatif. Tanpa musik aksi.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 54, 36],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 60, 43],
  [T('bab2') - 0.5, J.BER + 0.4, 'pulse', 56, 38], [J.BER + 2.2, T('bab3') + 0.5, 'pulse', 56, 38],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'pulse', 60, 37],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 62, 40],
  [T('bab5') - 0.5, T('bab6') + 0.5, 'lofi', 62, 41],
  [T('bab6') - 0.5, T('bab7') + 0.5, 'lofi', 66, 45],
  [T('bab7') - 0.5, d, 'lofi', 60, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
