import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** helaian kertas melipat jadi rusa | facet melipat dan terbuka | latar lembut | depan | origami | teal, putih | kanan */
export const X0335OrigamiReindeer: React.FC = () => {
  const t = useT();
  const A = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3]].map(([a, b]) => [330 + a * 220, 210 + b * 220]);
  const B = [[300, 430], [520, 330], [690, 250], [790, 130], [390, 520], [560, 450], [720, 400], [900, 270], [330, 660], [470, 600], [690, 560], [840, 330], [310, 860], [400, 850], [690, 850], [760, 840]];
  const Tt = [[0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [4, 5, 9], [4, 9, 8], [5, 6, 10], [5, 10, 9], [6, 7, 11], [6, 11, 10], [8, 9, 13], [8, 13, 12], [9, 10, 14], [10, 11, 15], [10, 15, 14], [9, 14, 13]];
  const B2: Record<number, number[]> = {0: [330, 470], 1: [470, 440], 2: [640, 450], 3: [760, 250], 4: [330, 560], 5: [480, 540], 6: [690, 540], 7: [930, 330], 8: [370, 690], 9: [470, 650], 10: [660, 640], 11: [830, 380], 12: [330, 890], 13: [380, 890], 14: [620, 890], 15: [680, 890]};
  const k = (i: number) => { const d = (i % 4) * 0.03 + Math.floor(i / 4) * 0.025; return win(t, 0.08 + d, 0.3 + d, 0.62 + d, 0.8 + d); }, v = A.map((a, i) => { const q = k(i), b = B2[i] ?? B[i], w = Math.sin(q * Math.PI); return [lp(a[0], b[0], q) + 30 * w * Math.sin(i * 2), lp(a[1], b[1], q) - 50 * w * Math.cos(i * 1.7)]; }), g = win(t, 0.1, 0.42, 0.66, 0.9);
  const area = (q: number[][]) => ((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1])) / 2, an = seg(t, 0.36, 0.48) - seg(t, 0.62, 0.72);
  const ant = (s: number) => [[[0, 0], [20, -10], [70, -150], [30, -120]], [[40, -90], [48, -70], [140, -130], [90, -124]], [[10, -40], [18, -24], [-60, -120], [-40, -60]], [[58, -130], [72, -148], [60, -230], [40, -170]]].map((q, i) => <path key={`${s}${i}`} d={P(q.map(([a, b]) => [a * an, b * an]))} fill={['#c9953f', '#e9be6a', '#b57f2c', '#f2d08a'][(i + (s > 0 ? 0 : 1)) % 4]} />);
  return <Sv bg="#eef3f2"><defs><R id="b" x={0.33} y={0.45} r={0.95} s="0 #ffffff, .6 #e9f0ef, 1 #b9ccca" /></defs><rect width={W} height={H} fill="url(#b)" /><ellipse cx={lp(660, 560, g)} cy={lp(930, 908, g)} rx={lp(380, 330, g)} ry={26} fill="#8fa9a6" opacity={0.4} />
    <g opacity={0.2} transform="translate(16 24)"><path d={Tt.map((q) => P(q.map((i) => v[i]))).join('')} fill="#123" /></g>{an > 0.01 && <g transform={`translate(${v[3][0] + 14} ${v[3][1] + 20})`}>{ant(-1)}</g>}
    {Tt.map((q, i) => { const p = q.map((j) => v[j]), a = area(p), nx = (p[1][1] - p[0][1]) + (p[2][1] - p[1][1]) * 0.6, lum = 0.5 + 0.5 * Math.sin(nx * 0.011 + i * 1.3 * g + a * 0.00002), bk = a < 0; return <path key={i} d={P(p)} fill={bk ? mix('#e9f4f3', '#a9d0cc', lum) : mix(mix('#1f8f8a', '#25978f', lum), mix('#0f5f66', '#5fd0c4', lum), g)} stroke={bk ? '#a9d0cc' : mix('#1f8f8a', '#178079', g)} strokeWidth={1.5} strokeLinejoin="round" />; })}
    <g stroke="#0f5f66" strokeWidth={3} strokeDasharray="14 10" opacity={0.6 * (1 - g)}>{[1, 2].map((i) => <path key={i} d={`M${330 + i * 220} 210V870M330 ${210 + i * 220}H990`} />)}<path d="M330 210L990 870M330 430L770 870M550 210L990 650" /></g>{an > 0.01 && <g><g transform={`translate(${v[3][0] - 20} ${v[3][1] + 16})`}>{ant(1)}</g><circle cx={lp(v[3][0], v[7][0], 0.42)} cy={lp(v[3][1], v[7][1], 0.42) + 30} r={9 * an} fill="#0b3238" /><path d={P([[v[7][0], v[7][1]], [v[7][0] - 34, v[7][1] - 18], [v[7][0] - 26, v[7][1] + 20]])} fill="#d8433f" opacity={an} /></g>}
    {[[1420, 260, 60], [1640, 720, 84], [1300, 900, 44]].map(([x, y, s], i) => <g key={i} transform={tr(x, y + 18 * wave(t, 1, i / 3), 1, 20 * wave(t, 1, i / 3) + i * 30)} opacity={0.5}><path d={`M0 ${-s}L${s} ${s * 0.7}L0 ${s * 0.3}Z`} fill={['#e9be6a', '#8fd0c8', '#f0a8a0'][i]} /><path d={`M0 ${-s}L${-s} ${s * 0.7}L0 ${s * 0.3}Z`} fill={['#f5dca8', '#c3e8e3', '#f9d0ca'][i]} /></g>)}
  </Sv>;
};
