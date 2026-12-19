import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/badSA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// lofi tropis pembuka, pulse saat laut gelap, epic saat pertarungan (s4-s5), lofi terang mulai Gem of Power sampai akhir.
const parts = [[0, T('s1') + 0.4, 'lofi', 64, 47], [T('s1') - 0.3, T('s4') + 0.3, 'pulse', 56, 40], [T('s4') - 0.2, T('s6') + 0.3, 'epic', 92, 40], [T('s6') - 0.2, d, 'lofi', 62, 47]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
