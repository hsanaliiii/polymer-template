import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/aul', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka epic lembut; bab1 lofi hangat; bab2 pulse rendah (ejekan); bab3-4 pulse dingin, hening sejenak setelah "baru";
// bab5 pulse gelap lalu epic setelah kapak "menyala"; bab6 lofi cerah; bab7 lofi tenang
const parts = [
  [0, T('bab1') + 0.5, 'epic', 56, 36],
  [T('bab1') - 0.5, T('bab2') + 0.5, 'lofi', 66, 45],
  [T('bab2') - 0.5, T('bab3') + 0.5, 'pulse', 60, 38],
  [T('bab3') - 0.5, J.BARU + 0.4, 'pulse', 62, 37], [J.BARU + 2.4, T('bab5') + 0.5, 'pulse', 58, 36],
  [T('bab5') - 0.5, J.MEN - 0.3, 'pulse', 60, 36], [J.MEN - 0.3, T('bab6') + 0.5, 'epic', 62, 38],
  [T('bab6') - 0.5, T('bab7') + 0.5, 'lofi', 68, 45],
  [T('bab7') - 0.5, d, 'lofi', 62, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
