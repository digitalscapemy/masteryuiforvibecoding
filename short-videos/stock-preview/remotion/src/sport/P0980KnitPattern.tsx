import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ctx, Cv, mod, sh} from './kit1720';

/** Sweater kait: petak jahitan V bermotif basikal, gunung dan pain naik perlahan tanpa henti. */
const BK = ['............................', '......hh............hhh.....', '.....hhhh...........h..h....', '.......f............fh.h....', '.......fffffffffffff........', '.......ff.........ff........', '.......f.f.......f.f........', '....wwwf..f.....f..fwww.....', '...w..fw...f...f..w.f..w....', '..w..f..w...f.f..w...f..w...', '..w.fffffffffg...w...f..w...', '..w.....w...gg...w......w...', '...w...w....hh....w....w....', '....www............wwww.....', '............................'];
const MT = ['......s.............s.......', '.....sss...........sss......', '....sssss....s....sssss.....', '...mmsmsmm..sss..mmsmsmm....', '..mmmmmmmmmssmssmmmmmmmmm...', '.mmmmmmmmmmmmmmmmmmmmmmmmm..', 'mmmmmmmmmmmmmmmmmmmmmmmmmmmm'];
const TR = ['...p......p......p......p...', '..ppp....ppp....ppp....ppp..', '.ppppp..ppppp..ppppp..ppppp.', '...h......h......h......h...'], ZZ = ['z...z...z...z...z...z...z...', '.z.z.z.z.z.z.z.z.z.z.z.z.z.z', '..z...z...z...z...z...z...z.'], DT = ['.d.d.d.d.d.d.d.d.d.d.d.d.d.d'];
const R = '#b8232f', CR = '#f6ead0', GN = '#1f5a45', ROW: [string, string][] = [...ZZ.map((r): [string, string] => [r, GN]), ...DT.map((r): [string, string] => [r, GN]), ...BK.map((r): [string, string] => [r, R]), ...DT.map((r): [string, string] => [r, CR]), ...TR.map((r): [string, string] => [r, CR]), ...DT.map((r): [string, string] => [r, CR]), ...['............................', ...MT].map((r): [string, string] => [r, '#2c3f63']), ['............................', CR]];
const KEY: Record<string, string> = {h: CR, f: '#f2b53c', w: CR, g: '#f2b53c', s: '#ffffff', m: '#8fa9c4', p: GN, z: CR, d: '#f2b53c'};
const SW = 1920 / 84, SH = 20, NR = ROW.length;
const draw = (c: Ctx, t: number) => {
  c.fillStyle = '#3a0f14'; c.fillRect(0, 0, 1920, 1080); const off = mod(t) * NR * SH, n = Math.ceil(1080 / SH) + 2; c.lineCap = 'round';
  for (let j = -1; j < n; j++) { const k = Math.floor(off / SH) + j, [row, bg] = ROW[mod(k, NR)], y = j * SH - mod(off, SH) + 8; for (let i = 0; i < 84; i++) { const ch = row[mod(i, 28)], dc = ROW[mod(k, NR)][1] === CR && ch === 'd' ? R : KEY[ch], col = dc ?? bg, x = (i + 0.5) * SW, v = ((i * 7 + mod(k, NR) * 13) % 5) * 0.022 - 0.05; for (const s of [-1, 1]) { c.save(); c.translate(x + s * SW * 0.25, y + 4); c.rotate(s * -0.46); c.fillStyle = sh(col, -0.34); c.beginPath(); c.ellipse(0, 2, SW * 0.3, SH * 0.78, 0, 0, 6.3); c.fill(); c.fillStyle = sh(col, v); c.beginPath(); c.ellipse(-0.6, 0, SW * 0.25, SH * 0.7, 0, 0, 6.3); c.fill(); c.strokeStyle = sh(col, 0.2 + v); c.lineWidth = 1.5; c.beginPath(); c.moveTo(-2, -SH * 0.42); c.lineTo(-2, SH * 0.36); c.stroke(); c.restore(); } } }
  const g = c.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, 'rgba(0,0,0,0.3)'); g.addColorStop(0.2, 'rgba(0,0,0,0)'); g.addColorStop(0.8, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.3)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
};
export const P0980KnitPattern: React.FC = () => <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
