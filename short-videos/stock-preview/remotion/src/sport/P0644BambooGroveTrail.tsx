import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(261);
type C = {x: number; y: number; w: number; n: number; k: number; lean: number; p: number; lv: number[][]};
const CU: C[] = seq(54, (i) => { const z = (i / 54) ** 1.25, d = i % 2 ? 1 : -1, x = 960 + d * (lerp(50, 430, z) + r() ** 1.3 * lerp(700, 660, z)); return {x, y: lerp(640, 1180, z), w: lerp(7, 50, z), n: Math.round(lerp(15, 9, z)), k: z, lean: d * (8 + r() * 30), p: r(), lv: seq(5, () => [r(), r() > 0.5 ? 1 : -1, r()])}; });
const LF = seq(40, () => [r(), r(), r(), 1 + Math.floor(r() * 2)]);
/** Denai rumpun buluh berpanji, sapuan dakwat hijau di atas kertas. */
export const P0644BambooGroveTrail: React.FC = () => {
  const t = useT();
  const leaf = (x: number, y: number, a: number, s: number, c: string, o: number, key: number) => <path key={key} d="M0 0Q26 -12 82 2Q28 10 0 0Z" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill={c} opacity={o} />;
  return (
    <Sv bg="#f4efdf">
      <defs><G id="m" r a={[0.5, 0.52, 0.5]} s={[[0, '#fffbe8', 1], [0.5, '#f4efdf', 0.6], [1, '#f4efdf', 0]]} /><G id="g" s={[[0, '#dfe3c4', 0], [1, '#9db089', 0.9]]} /><linearGradient id="ry" x1="0" x2="0" y1="0" y2="1"><stop offset={0} stopColor="#fffdf0" stopOpacity={0.75} /><stop offset={1} stopColor="#fffdf0" stopOpacity={0} /></linearGradient></defs>
      <rect y={560} width={W} height={520} fill="url(#g)" />
      {seq(30, (i) => <path key={i} d={`M${700 + i * 18} ${300 + (i % 4) * 20}L${704 + i * 18} 660`} stroke="#a9b99a" strokeWidth={4 + (i % 3) * 2} opacity={0.28} />)}
      <ellipse cx={960} cy={570} rx={760} ry={430} fill="url(#m)" />
      <path d="M930 640C900 720 1010 770 940 860C890 930 800 1000 720 1100H1330C1200 1000 1130 930 1090 860C1050 790 1000 720 990 640Z" fill="#e6d8b2" /><path d="M944 660C926 730 1026 780 984 870C950 950 900 1020 860 1100M976 660C984 740 1056 800 1050 870C1060 960 1130 1030 1180 1100" stroke="#b79d6b" strokeWidth={7} opacity={0.5} fill="none" strokeLinecap="round" />
      {seq(9, (i) => { const u = fr(i / 9 + t), y = lerp(660, 1090, u ** 1.4), s = lerp(0.2, 1.3, u); return <path key={i} d={`M${964 + 14 * Math.sin(y / 60) - 60 * s} ${y}q${60 * s} ${20 * s} ${120 * s} 0`} stroke="#8a7347" strokeWidth={7 * s} opacity={0.4 * Math.sin(Math.PI * u)} fill="none" strokeLinecap="round" />; })}
      {CU.map((b, i) => {
        const sw = (u: number) => b.lean * u * u + lerp(5, 26, b.k) * u * u * Math.sin(TAU * (t + b.p * 0.25 + b.x / 2600)), top = -60, L = (b.y - top) / b.n, col = mix('#a7b89b', ['#2f5a3c', '#3c6b45', '#25492f'][i % 3], clamp(b.k * 1.15 + 0.1)), o = lerp(0.55, 1, b.k);
        return (
          <g key={i} opacity={o}>
            {seq(b.n, (j) => { const y0 = b.y - j * L, y1 = y0 - L + b.w * 0.14, a = b.x + sw(j / b.n), c = b.x + sw((j + 1) / b.n), w0 = b.w * (1 - 0.3 * (j / b.n)) * 0.5, w1 = b.w * (1 - 0.3 * ((j + 1) / b.n)) * 0.5; return <g key={j}><path d={`M${a - w0 * 1.08} ${y0}Q${(a + c) / 2 - w0 * 0.84} ${(y0 + y1) / 2} ${c - w1 * 1.08} ${y1}H${c + w1 * 1.08}Q${(a + c) / 2 + w0 * 0.84} ${(y0 + y1) / 2} ${a + w0 * 1.08} ${y0}Z`} fill={col} /><path d={`M${a - w0 * 0.55} ${y0 - 4}Q${(a + c) / 2 - w0 * 0.45} ${(y0 + y1) / 2} ${c - w1 * 0.55} ${y1 + 4}`} stroke="#e6edcf" strokeWidth={w0 * 0.32} opacity={0.45} fill="none" /><path d={`M${a + w0 * 0.7} ${y0 - 4}Q${(a + c) / 2 + w0 * 0.55} ${(y0 + y1) / 2} ${c + w1 * 0.7} ${y1 + 4}`} stroke="#12281a" strokeWidth={w0 * 0.3} opacity={0.35} fill="none" /></g>; })}
            {b.lv.map(([u, d, q], j) => { const n = 2 + Math.floor(u * (b.n - 3)), y = b.y - n * L, x = b.x + sw(n / b.n), s = lerp(0.5, 1.7, b.k), w = 7 * wave(t, 2, q); return y < 620 ? <g key={j}><path d={`M${x} ${y}q${d * 40 * s} ${-16 * s} ${d * 74 * s} ${-6 * s}`} stroke={col} strokeWidth={3 * s} fill="none" />{seq(4, (k) => leaf(x + d * (40 + k * 12) * s, y - 10 * s, (d > 0 ? 18 : 162) + d * (k * 21 - 20) + w, s * (1 - k * 0.1), k % 2 ? col : mix(col, '#8fb06a', 0.4), 0.92, k))}</g> : null; })}
          </g>);
      })}
      {/* sinar condong */}
      {[[420, 0], [760, 0.3], [1120, 0.55], [1500, 0.8]].map(([x, p], i) => { const d = 50 * wave(t, 1, p); return <path key={i} d={pl([[x + d, -20], [x + 110 + d, -20], [x - 190 + d * 1.5, 1000], [x - 420 + d * 1.5, 1000]])} fill="url(#ry)" opacity={0.3 + 0.16 * wave(t, 2, p)} />; })}
      {/* panji laluan */}
      {[[848, 760, 0.42, 1], [1074, 830, 0.62, -1], [742, 960, 1, 1], [1262, 1050, 1.45, -1]].map(([x, y, s, d], i) => <g key={i}><path d={`M${x} ${y}V${y - 300 * s}H${x + d * 74 * s}`} stroke="#2a2018" strokeWidth={8 * s} fill="none" strokeLinejoin="round" />{(() => { const a = (u: number) => 12 * s * u * Math.sin(TAU * (2 * t - u * 0.7 + i * 0.2)), x0 = x + d * 12 * s, x1 = x + d * 70 * s, n = 9; return <path d={pl([...seq(n, (k) => [x0 + a(k / (n - 1)), y - 296 * s + (k / (n - 1)) * 190 * s]), ...seq(n, (k) => [x1 + a(1 - k / (n - 1)), y - 296 * s + (1 - k / (n - 1)) * 190 * s])])} fill="#c8402f" opacity={0.92} />; })()}<circle cx={x + d * (41 * s)} cy={y - 236 * s + 2 * wave(t, 2, i * 0.2)} r={17 * s} fill="#f4efdf" /></g>)}
      {LF.map(([x, p, q, k], i) => { const u = fr(p + t * k); return leaf(x * W + 90 * Math.sin(TAU * (u + q)), u * 1160 - 40, 360 * (q + u * 2), 0.4 + q * 0.3, i % 3 ? '#4f7d4a' : '#a8a04a', 0.85 * Math.min(1, 8 * u, 8 * (1 - u)), i); })}
      <rect width={W} height={H} fill="none" />
    </Sv>
  );
};
