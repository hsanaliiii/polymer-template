import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/akS', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pulse rendah (kantor) -> epic singkat (wabah) -> lofi cerah setelah "kantor" -> pulse (dunia nyata) -> lofi penutup
const parts = [[0, T('s3') + 0.3, 'pulse', 60, 38], [T('s3') - 0.3, J.KAN - 0.2, 'epic', 58, 36], [J.KAN + 0.2, T('s7') + 0.3, 'lofi', 68, 45], [T('s7') - 0.3, T('s11') + 0.3, 'pulse', 62, 38], [T('s11') - 0.3, d, 'lofi', 62, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
