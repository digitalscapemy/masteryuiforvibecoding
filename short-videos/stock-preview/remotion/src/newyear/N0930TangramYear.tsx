import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** kepingan tangram membentuk 2028: kepingan meluncur dan berputar masuk. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const C = ['#ef6461', '#2a9d8f', '#e9c46a', '#3d6fb6', '#f4a261', '#8e6bbf', '#264653'];
const T: [number, number[][], number][] = (() => { const o: [number, number[][], number][] = []; const D: Record<string, number[][][]> = {
  2: [[[0, 1], [1, 0], [1, 1]], [[1, 0], [2, 0], [2, 1], [1, 1]], [[2, 0], [3, 1], [2, 1]], [[2, 1], [3, 1], [3, 2], [2, 2.4]], [[2, 2.4], [3, 2], [3, 2.7], [1.35, 4], [0, 4]], [[0, 4], [3, 4], [3, 5], [0, 5]]],
  0: [[[0, 1], [1, 0], [1, 2], [0, 2]], [[1, 0], [2, 0], [2, 1], [1, 1]], [[2, 0], [3, 1], [3, 2], [2, 2]], [[2, 2], [3, 2], [3, 3], [2, 3]], [[0, 2], [1, 2], [1, 3], [0, 3]], [[0, 3], [1, 3], [1, 5], [0, 4]], [[2, 3], [3, 3], [3, 4], [2, 5]], [[1, 4], [2, 4], [2, 5], [1, 5]]],
  8: [[[0, 1], [1, 0], [1, 1.5], [0.5, 2.5], [0, 2]], [[1, 0], [2, 0], [2, 0.8], [1, 0.8]], [[2, 0], [3, 1], [3, 2], [2.5, 2.5], [2, 1.5]], [[1, 2], [2, 2], [2.5, 2.5], [2, 3], [1, 3], [0.5, 2.5]], [[0.5, 2.5], [1, 3.5], [1, 5], [0, 4], [0, 3]], [[2.5, 2.5], [3, 3], [3, 4], [2, 5], [2, 3.5]], [[1, 4.2], [2, 4.2], [2, 5], [1, 5]]]};
  ['2', '0', '2', '8'].forEach((d, j) => D[d].forEach((p, i) => o.push([(i * 3 + j * 2) % 7, p.map(([x, y]) => [266 + j * 378 + x * 95, 270 + y * 104]), o.length]))); return o; })();
const Q = rnd(55, T.length, 4);

export const N0930TangramYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f7f3ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#fffdf8 #ece4d6" r={0.8} /></defs><rect {...R(W, H)} fill="url(#b)" />
{T.map(([c, p, n]) => { const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length, k = env(t + 0.5, 0.02 + (n / T.length) * 0.2, 0.16, 0.74 + (n / T.length) * 0.06, 0.16), s = Q[n], e = k, tx = 120 + (n % 14) * 130, ty = n % 2 ? 930 : 130, x = tx + (cx - tx) * e, y = ty + (cy - ty) * e - Math.sin(Math.PI * e) * 30, r = (1 - e) * (s[2] * 360 - 180), z = 0.5 + 0.5 * e, d = 'M' + p.map((q) => `${((q[0] - cx) * 0.985).toFixed(1)} ${((q[1] - cy) * 0.985).toFixed(1)}`).join('L') + 'Z';
  return <g key={n}><path d={d} transform={`translate(${x + 8} ${y + 12}) rotate(${r}) scale(${z})`} fill="#5a4630" opacity={0.2} /><g transform={`translate(${x} ${y}) rotate(${r}) scale(${z})`}><path d={d} fill={lit(C[c], -0.22)} transform="translate(2 5)" /><path d={d} fill={C[c]} /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} transform="scale(0.94)" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
