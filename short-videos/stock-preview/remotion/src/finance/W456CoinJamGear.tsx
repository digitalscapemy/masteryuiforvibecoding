import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Flat keluli: rangkaian gear tersekat syiling di celah gigi; bergerak, tersentak, berundur berulang kali. */
const gear = (n: number, R: number, r: number) => { let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, s = TAU / n; [[r, -0.27], [R, -0.15], [R, 0.15], [r, 0.27]].forEach(([q, k], j) => { d += `${i || j ? 'L' : 'M'}${(Math.cos(a + s * k) * q).toFixed(1)} ${(Math.sin(a + s * k) * q).toFixed(1)}`; }); } return d + 'Z'; };
const T = [{n: 20, x: 1010, y: 560, c: ['#4f7ea8', '#3a6188', '#7ba7cd']}, {n: 12, x: 0, y: 0, c: ['#8fa3b5', '#6d8296', '#b9c8d6']}, {n: 14, x: 0, y: 0, c: ['#33536f', '#243d54', '#5f86a8']}, {n: 9, x: 0, y: 0, c: ['#c26a3d', '#98502b', '#e79a6c']}];
const PM = 13.2; // jejari jarak = n*PM
const pos = (a: typeof T[0], n: number, an: number) => ({x: a.x + Math.cos(an) * (a.n + n) * PM, y: a.y + Math.sin(an) * (a.n + n) * PM});
Object.assign(T[1], pos(T[0], 12, -0.72)); Object.assign(T[2], pos(T[0], 14, 0.62)); Object.assign(T[3], pos(T[1], 9, 0.35));
const ANG = {a01: -0.72, a02: 0.62, a13: 0.35};
export const W456CoinJamGear: React.FC = () => {
  const t = useT();
  // tork: naik perlahan, tersentak, berundur (2 kitar)
  const p = (t * 2 + 0.24) % 1, ld = p < 0.5 ? p / 0.5 : 1, bk = p > 0.62 ? (p - 0.62) / 0.38 : 0, st = ld * ld * (3 - 2 * ld), re = bk * bk * (3 - 2 * bk), sh = p > 0.42 && p < 0.64 ? Math.sin(p * 330) * 0.35 * Math.sin(((p - 0.42) / 0.22) * Math.PI) : 0;
  const A = 58 * (st - re) - 58 + sh, tens = Math.max(0, Math.min(1, (p - 0.3) / 0.15)) * (1 - re);
  const mesh = (n1: number, a1: number, n2: number, an: number) => { const d = an * 57.2958; return -(a1 - d) * (n1 / n2) + d + 180 + 180 / n2; };
  const r0 = A, r1 = mesh(20, r0, 12, ANG.a01), r2 = mesh(20, r0, 14, ANG.a02), r3 = mesh(12, r1, 9, ANG.a13), R = [r0, r1, r2, r3];
  const jx = T[0].x + Math.cos(ANG.a02) * 20 * PM - 66, jy = T[0].y + Math.sin(ANG.a02) * 20 * PM - 118;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dbe6ee" /><stop offset="1" stopColor="#a5bccd" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 260 - 200} 1080L${i * 260 + 340} 0`} stroke="#fff" strokeWidth={70} opacity={0.16} />)}
      <path d="M640 -20H1960V1100H820C700 900 620 500 640 -20Z" fill="#1e3345" opacity={0.12} />
      {T.map((g, i) => { const Ro = g.n * PM + 21, Ri = g.n * PM - 23, d = gear(g.n, Ro, Ri), sp = i === 0 ? 6 : i === 2 ? 5 : 4; return <g key={i} transform={`translate(${g.x + (tens > 0.5 ? sh * 3 : 0)} ${g.y})`}><g transform="translate(16 22)" opacity={0.22}><path d={d} transform={`rotate(${R[i]})`} fill="#10202e" /></g><g transform={`rotate(${R[i]})`}><path d={d} fill={g.c[0]} /><circle r={Ri - 16} fill={g.c[1]} /><circle r={Ri - 34} fill={g.c[0]} />{Array.from({length: sp}, (_, k) => { const w = (Ri - 34), a = (k / sp) * TAU, q = 0.62 * (TAU / sp), pts = (r: number, s: number) => `${(Math.cos(a + s) * r).toFixed(1)} ${(Math.sin(a + s) * r).toFixed(1)}`; return i === 3 ? <circle key={k} cx={Math.cos(a) * w * 0.6} cy={Math.sin(a) * w * 0.6} r={w * 0.17} fill="#c6d6e2" /> : <path key={k} d={`M${pts(w * 0.4, -q / 2)}L${pts(w * 0.88, -q / 2 * 0.95)}A${w * 0.88} ${w * 0.88} 0 0 1 ${pts(w * 0.88, q / 2 * 0.95)}L${pts(w * 0.4, q / 2)}A${w * 0.4} ${w * 0.4} 0 0 0 ${pts(w * 0.4, -q / 2)}Z`} fill="#c6d6e2" stroke={g.c[1]} strokeWidth={7} />; })}<circle r={Ri * 0.27} fill={g.c[2]} /><path d={`M${-Ri * 0.09} ${-Ri * 0.27}H${Ri * 0.09}V${-Ri * 0.12}H${-Ri * 0.09}Z`} fill={g.c[1]} /></g><circle r={Ri * 0.13} fill="#1e3345" /><path d={`M${-Ri + 24} ${-20}A${Ri - 24} ${Ri - 24} 0 0 1 ${-Ri * 0.3} ${-Ri + 36}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.35} /></g>; })}
      {/* syiling tersepit */}
      <g transform={`translate(${jx + 104 + sh * 5} ${jy + 116}) rotate(${-20 + sh * 7 + tens * 5}) scale(${1 + 0.05 * tens} ${1 - 0.06 * tens})`}><circle r={63} fill="#8a5a10" cx={6} cy={9} /><circle r={62} fill="#f2b632" /><circle r={47} fill="none" stroke="#b97d16" strokeWidth={6} /><path d="M-22 14L-6 -6L6 6L26 -18" stroke="#b97d16" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-46 -26A52 52 0 0 1 -8 -51" stroke="#fff3c0" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      {tens > 0.05 && <g transform={`translate(${jx + 104} ${jy + 116})`}>{Array.from({length: 9}, (_, i) => { const a = -2.6 + i * 0.52, q = 92 + 12 * wave(t, 24, i * 0.17); return i === 5 || i === 4 ? null : <path key={i} d={`M${Math.cos(a) * q} ${Math.sin(a) * q}L${Math.cos(a) * (q + 40)} ${Math.sin(a) * (q + 40)}`} stroke="#e2402f" strokeWidth={11} strokeLinecap="round" opacity={tens} />; })}</g>}
      {/* lampu amaran */}
      <g transform="translate(300 860)"><rect x={-96} y={34} width={192} height={44} rx={8} fill="#1e3345" /><path d="M-66 34V-20A66 66 0 0 1 66 -20V34Z" fill={tens > 0.3 ? '#e2402f' : '#9a4a42'} /><path d="M-40 26V-18A40 40 0 0 1 -14 -50" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.6} />{[-60, -30, 0, 30, 60].map((a) => <path key={a} transform={`translate(0 -20) rotate(${a})`} d="M0 -92V-134" stroke="#e2402f" strokeWidth={12} strokeLinecap="round" opacity={tens * (0.5 + 0.5 * wave(t, 12))} />)}</g>
    </svg></AbsoluteFill>
  );
};
