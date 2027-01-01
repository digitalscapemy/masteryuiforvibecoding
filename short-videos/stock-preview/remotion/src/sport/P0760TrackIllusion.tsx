import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, ease, fr, G, lerp, pl, seq, Sv} from './P0601StartCorral';

const CX = 960, CY = 646, R = 104, WD = 110, NM = [90, 210, 330].map((d) => [Math.cos((d * TAU) / 360), Math.sin((d * TAU) / 360)]);
// titik silang garis sisi i (ofset a) dan sisi j (ofset b)
const X = (i: number, a: number, j: number, b: number): [number, number] => { const [p, q] = NM[((i % 3) + 3) % 3], [u, v] = NM[((j % 3) + 3) % 3], d = p * v - q * u; return [CX + (a * v - b * q) / d, CY + (p * b - u * a) / d]; };
const o = (k: number) => R + k * WD;
/** Segi tiga mustahil daripada lorong balapan; anak panah berlari tanpa henti. */
export const P0760TrackIllusion: React.FC = () => {
  const t = useT(), C = [['#d9532f', '#b63d1e', '#fff3dc'], ['#223563', '#18264a', '#ffd27a'], ['#f7e6c4', '#e3cb9c', '#d9532f']];
  const piece = (k: number) => { const A = k, B = k + 1, D = k + 2; return [X(D, o(2), A, o(1)), X(A, o(2), B, -(o(1) + o(2))), X(A, o(2), B, o(1)), X(B, o(1), D, o(0)), X(B, o(0), D, o(0)), X(B, o(0), A, o(1))]; };
  const lane = (k: number, f: number) => [X(k + 2, o(2) + 60, k, o(1 + f)), X(k, o(1 + f), k + 1, o(f)), X(k + 1, o(f), k + 2, o(0) - 60)];
  return (
    <Sv bg="#f3e6cb">
      <defs>{[0, 1, 2].map((k) => <clipPath key={k} id={`k${k}`}><path d={pl(piece(k))} /></clipPath>)}<G id="ba" r a={[0.5, 0.55, 0.7]} s={[[0, '#fffaf0'], [1, '#ecd9b2']]} /></defs>
      <rect width={1920} height={1080} fill="url(#ba)" />{seq(15, (i) => <path key={i} d={`M${i * 160 - 160} 0l624 1080M${i * 160 - 160} 1080l624 -1080`} stroke="#e3cfa4" strokeWidth={2.5} opacity={0.55} />)}
      <ellipse cx={CX} cy={1010} rx={430 + 10 * Math.sin(TAU * t)} ry={22} fill="#18264a" opacity={0.16} />
      {[0, 1, 2].map((k) => { const p = piece(k), c = lane(k, 0.5), L1 = Math.hypot(c[1][0] - c[0][0], c[1][1] - c[0][1]), L2 = Math.hypot(c[2][0] - c[1][0], c[2][1] - c[1][1]), T = L1 + L2, a1 = Math.atan2(c[1][1] - c[0][1], c[1][0] - c[0][0]), d = Math.atan2(c[2][1] - c[1][1], c[2][0] - c[1][0]) - a1, da = d > Math.PI ? d - TAU : d < -Math.PI ? d + TAU : d, n = 11; return <g key={k}><path d={pl(p)} fill={C[k][0]} /><g clipPath={`url(#k${k})`}><path d={pl([p[0], p[1], p[2], p[5]])} fill={C[k][1]} opacity={0.45} />
        {[0.13, 0.87].map((f) => <path key={f} d={pl(lane(k, f), false)} stroke={C[k][2]} strokeWidth={5} fill="none" />)}
        {seq(n, (i) => { const s = fr(i / n + (t * 8) / n) * T, on = s < L1, q = on ? s / L1 : (s - L1) / L2, x = on ? lerp(c[0][0], c[1][0], q) : lerp(c[1][0], c[2][0], q), y = on ? lerp(c[0][1], c[1][1], q) : lerp(c[1][1], c[2][1], q), a = a1 + da * ease(clamp((s - L1 + 46) / 92)); return <path key={i} d="M-22 -27L8 0L-22 27H-2L28 0L-2 -27Z" fill={C[k][2]} transform={`translate(${x} ${y}) rotate(${(a * 360) / TAU})`} />; })}</g>
        <path d={pl(p)} fill="none" stroke="#18264a" strokeWidth={8} strokeLinejoin="round" /></g>; })}
    </Sv>
  );
};
