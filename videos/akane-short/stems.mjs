import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/aknS', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka pulse misterius; kasus pulse investigatif, hening sejenak setelah "tidak berizin"; refleksi lofi
const parts = [
  [0, T('s3') + 0.5, 'pulse', 54, 36],
  [T('s3') - 0.5, J.BER + 0.4, 'pulse', 56, 38], [J.BER + 1.8, T('s9') + 0.5, 'pulse', 58, 38],
  [T('s9') - 0.5, d, 'lofi', 60, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
