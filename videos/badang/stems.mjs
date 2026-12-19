import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/badA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka lofi tropis tenang; bab1 pulse misterius (laut gelap); bab2 pulse menegang lalu epic saat warga maju bertarung, lofi terang saat Gem of Power;
// bab3 lofi; bab4 pulse rendah misterius (Abyss, Kadita); bab5 lofi petualangan ringan; bab6 lofi hangat; bab7 lofi lembut kontemplatif.
const parts = [
  [0, T('bab1') + 0.5, 'lofi', 62, 48],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'pulse', 50, 40],
  [T('bab2') - 0.5, T('s19') + 0.3, 'pulse', 58, 40], [T('s19') - 0.2, T('s22') + 0.3, 'epic', 92, 40], [T('s22') - 0.2, T('bab3') + 0.5, 'lofi', 60, 47],
  [T('bab3') - 0.5, T('bab4') + 0.5, 'lofi', 64, 45],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 48, 41],
  [T('bab5') - 0.5, T('bab6') + 0.5, 'lofi', 68, 48],
  [T('bab6') - 0.5, T('bab7') + 0.5, 'lofi', 60, 45],
  [T('bab7') - 0.5, d, 'lofi', 54, 45]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
