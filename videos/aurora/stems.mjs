import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/aurA', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka lofi lembut; bab1 lofi hangat; bab2 lofi rendah dan pelan; bab3 lofi, hening sejenak setelah "Perpisahan";
// bab4 pulse sangat jarang (seribu tahun hening); bab5 lofi terang mulai "membuka mata"; bab6 lofi tenang; bab7 lofi kontemplatif. Tanpa musik epik/aksi.
const parts = [
  [0, T('bab1') + 0.5, 'lofi', 56, 45],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 60, 48],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'lofi', 54, 43],
  [T('bab3') - 0.5, J.PIS - 0.2, 'lofi', 56, 41], [J.PIS + 2.4, T('bab4') + 0.5, 'lofi', 50, 41],
  [T('bab4') - 0.5, T('bab5') + 0.5, 'pulse', 46, 38],
  [T('bab5') - 0.5, J.BUKA - 0.3, 'pulse', 46, 38], [J.BUKA - 0.5, T('bab6') + 0.5, 'lofi', 58, 45],
  [T('bab6') - 0.5, T('bab7') + 0.5, 'lofi', 60, 47],
  [T('bab7') - 0.5, d, 'lofi', 56, 45]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
