import { readFileSync } from 'node:fs';
import { cuesToWav } from '/home/user/polymer-template/.claude/skills/reel-skills-kit/scripts/lib/encode.mjs';
const A = '/tmp/claude-0/s/333457067772/scratchpad/auS', J = JSON.parse(JSON.parse(readFileSync(A + '/cues.json', 'utf8'))), { d, c, ids, b } = J;
const T = (id) => b[ids.indexOf(id)];
// pembuka epic lembut; Moniyan s/d upacara pulse dingin, hening sejenak setelah "baru"; Lantis pulse gelap lalu epic di "terbangun"; refleksi lofi
const parts = [
  [0, T('s3') + 0.5, 'epic', 56, 36],
  [T('s3') - 0.5, J.BARU + 0.4, 'pulse', 62, 37],
  [J.BARU + 1.6, J.TB - 0.3, 'pulse', 58, 36], [J.TB - 0.3, T('s10') + 0.5, 'epic', 62, 38],
  [T('s10') - 0.5, d, 'lofi', 62, 43]];
console.log(parts.map((p) => p.slice(0, 2).map((x) => x.toFixed(1)).join('-')).join(' | '));
cuesToWav(parts.map(([from, to, style, bpm, root]) => ({ k: 'music', from, to, style, bpm, root, vol: 0.2 })), d, A + '/bgm.wav');
const sfx = c.filter((x) => x.k !== 'music' && x.k !== 'swish' && (x.k !== 'snap' || x.keep)); console.log(d.toFixed(1), sfx.length, 'sfx'); cuesToWav(sfx, d, A + '/sfx.wav');
