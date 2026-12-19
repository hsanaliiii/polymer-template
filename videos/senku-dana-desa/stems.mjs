import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/senA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka pulse misterius-ilmiah; bab1 pulse investigatif; bab2 lofi dokumenter; bab3 pulse ringan (menghitung); bab4 lofi serius;
// bab5 pulse dramatis ringan; bab6 lofi terang (Senku paham); bab7 lofi reflektif. Tanpa musik epik.
const parts = [
  [0, T('bab1') + 0.5, 'pulse', 58, 40],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'pulse', 62, 38],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'lofi', 60, 43],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'pulse', 66, 41],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'lofi', 58, 40],
  [T('bab5') - 0.5, T('bab6') + 0.5, 'pulse', 60, 37],
  [T('bab6') - 0.5, T('bab7') + 0.5, 'lofi', 64, 45],
  [T('bab7') - 0.5, d, 'lofi', 58, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
