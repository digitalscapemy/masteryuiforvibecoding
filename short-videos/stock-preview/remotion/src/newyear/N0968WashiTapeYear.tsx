import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** pita washi ditampal membentuk 2028: pita meluncur masuk sekeping demi sekeping. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const K = (() => { const o: {a: number[]; b: number[]; c: number}[] = []; const sg: Record<string, number[][]> = {2: [[0, 0, 1, 0], [1, 0, 1, 0.5], [1, 0.5, 0, 0.5], [0, 0.5, 0, 1], [0, 1, 1, 1]], 0: [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]], 8: [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0], [0, 0.5, 1, 0.5]]};
  ['2', '0', '2', '8'].forEach((d, j) => { const x = 960 - 695 + j * 380, y = 330; sg[d].forEach((s, i) => o.push({a: [x + s[0] * 250, y + s[1] * 420], b: [x + s[2] * 250, y + s[3] * 420], c: (i * 2 + j * 3) % 6})); }); return o; })();
const C = [['#ff9aa2', '#ffffff'], ['#9ad1d4', '#3d7f83'], ['#ffd97d', '#e78f2b'], ['#b5a7e6', '#ffffff'], ['#a8d8a0', '#ffffff'], ['#f7b2c4', '#c64b73']];

export const N0968WashiTapeYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#faf7f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs>{C.map((e, i) => <pattern key={i} id={`p${i}`} width={i % 2 ? 22 : 18} height={i % 2 ? 22 : 18} patternUnits="userSpaceOnUse" patternTransform={`rotate(${[45, 0, 90, 0, 45, 30][i]})`}><rect width={30} height={30} fill={e[0]} />{i % 2 ? <circle cx={11} cy={11} r={4.4} fill={e[1]} /> : <rect width={7} height={30} fill={e[1]} />}</pattern>)}</defs>
<rect {...R(W, H)} fill="#faf7f0" />
{rep(64, (i) => <circle key={i} cx={30 + (i % 16) * 124} cy={130 + Math.floor(i / 16) * 274} r={2.4} fill="#d8cfbf" />)}
{K.map((s, i) => { const k = ss(0, 1, cl((env(t + 0.5, 0.02 + i * 0.022, 0.07, 0.8 + i * 0.007, 0.07)))), dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], l = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) * 180) / Math.PI, e = 34, w = (l + e * 2) * k, z = `M0 -27L${w} -27${rep(6, (q) => `L${w - (q % 2 ? 0 : 8)} ${-27 + (q + 1) * 9}`).join('')}L0 27${rep(5, (q) => `L${q % 2 ? 0 : 8} ${27 - (q + 1) * 9}`).join('')}Z`;
  return k > 0.01 && <g key={i} transform={`translate(${s.a[0]} ${s.a[1]}) rotate(${a + ((i * 37) % 7) - 3}) translate(${-e} 0)`}><path d={z} fill="#5a4630" opacity={0.16} transform="translate(4 7)" /><path d={z} fill={`url(#p${s.c})`} /><path d={`M0 -27H${w}V-18H0Z`} fill="#fff" opacity={0.25} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
