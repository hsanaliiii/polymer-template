import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/ltSA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// pulse hook, lofi fakta, pulse Death Note, lofi pelan.
const parts = [[0, T('s1') + 0.3, 'pulse', 54, 38], [T('s1') - 0.2, T('s3') + 0.3, 'lofi', 52, 40], [T('s3') - 0.2, T('s6') + 0.3, 'pulse', 56, 36], [T('s6') - 0.2, d, 'lofi', 48, 40]];
c.push({ t: 0.2, k: 'whoosh', dur: 2.5, up: true, vol: 0.04 }, { t: WT(7, 'komentar') + 0.9, k: 'whoosh', dur: 2.2, up: false, vol: 0.05 });
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
