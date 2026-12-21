import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/lelSA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const ST = b.reduce((a, x, i) => (a.push(i ? a[i - 1] + b[i - 1] : 0), a), []), T = (id) => ST[ids.indexOf(id)];
const WD = JSON.parse(readFileSync('ardi-words.json', 'utf8')), WT = (line, w) => WD.find((x) => x.line === line && x.word.toLowerCase().startsWith(w)).start;
// lofi pelan seperti piano di pembuka, pulse elegan (tidak heroik) untuk bagian kekuasaan & hukum, lofi lembut di akhir.
const parts = [[0, T('s4') + 0.3, 'lofi', 58, 45], [T('s4') - 0.2, T('s10') + 0.3, 'pulse', 56, 40], [T('s10') - 0.2, d, 'lofi', 50, 45]];
const keys = (t0, n) => Array.from({ length: n }, (_, i) => ({ t: t0 + i * 0.11 + (i % 3) * 0.02, k: 'tick', vol: 0.09 }));
const paper = (t) => ({ t, k: 'whoosh', dur: 0.35, up: false, vol: 0.06 });
c.push(...keys(WT(1, 'syaratnya'), 8), paper(WT(2, 'warga')), paper(WT(8, 'layak')));
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
