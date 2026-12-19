import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/erenSA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pulse misterius pembuka, lofi masa kecil-remaja-dewasa, pulse gelap saat pengikut bertambah, lofi pelan ambigu di akhir.
const parts = [[0, T('s1') + 0.4, 'pulse', 54, 40], [T('s1') - 0.3, T('s5') + 0.3, 'lofi', 66, 46], [T('s5') - 0.2, T('s9') + 0.3, 'pulse', 58, 38], [T('s9') - 0.2, d, 'lofi', 52, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
