import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

const mot = (k: number, x: number, y: number, s: number, c: string, w: number) => k % 2 ? <path key={`${x}${y}`} d={P(star(x, y, 40 * s, 17 * s, 6))} stroke={c} strokeWidth={w} fill="none" strokeLinejoin="round" /> : <path key={`${x}${y}`} d={`M${x} ${y - 44 * s}L${x + 20 * s} ${y - 16 * s}H${x + 8 * s}L${x + 30 * s} ${y + 14 * s}H${x + 8 * s}V${y + 34 * s}H${x - 8 * s}V${y + 14 * s}H${x - 30 * s}L${x - 8 * s} ${y - 16 * s}H${x - 20 * s}Z`} stroke={c} strokeWidth={w} fill="none" strokeLinejoin="round" />;
/** penggelek kayu berukir corak | bergolek meninggalkan corak timbul pada doh | meja batu | tiga suku | ukiran relief | krim, kayu | atas */
export const X0212EmbossedRollingPin: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), yc = lp(470, 850, k), ang = ((yc - 470) / 88), L = 1180, x0 = 370, r = 88;
  const tp = 480, bt = 960, rows = N(5).map((i) => 530 + i * 96);
  return <Sv bg="#7c8a90"><defs><G id="b" v s="0 #9fb0b6, .35 #82939b, 1 #55656d" /><G id="d" v s="0 #f3dfb7, 1 #e7c992" /><G id="wd" v s="0 #7a4a24, .18 #c08a52, .42 #e8bd84, .7 #b27a42, 1 #5c3416" /><clipPath id="r"><rect x={x0} y={yc - r} width={L} height={2 * r} rx={12} /></clipPath><clipPath id="up"><rect x={0} y={0} width={W} height={yc} /></clipPath></defs>
    <rect width={W} height={H} fill="url(#b)" />{rnd(2, 130, 4).map((q, i) => <ellipse key={i} cx={q[0] * 1920} cy={q[1] * 1080} rx={4 + q[2] * 26} ry={2 + q[3] * 7} fill={i % 2 ? '#c6d3d7' : '#3f4e56'} opacity={0.16} />)}
    {rnd(8, 150, 4).map((q, i) => <circle key={i} cx={120 + q[0] * 1700} cy={400 + q[1] * 660} r={1.5 + q[2] * 6} fill="#fff9ec" opacity={0.15 + q[3] * 0.5} />)}
    <path d={S([[290, 500], [500, 470], [960, 478], [1440, 468], [1640, 500], [1664, 720], [1636, 960], [1400, 992], [960, 984], [520, 994], [284, 964], [262, 740]])} fill="#3c4a51" opacity={0.4} transform="translate(10 22)" /><path d={S([[290, 500], [500, 470], [960, 478], [1440, 468], [1640, 500], [1664, 720], [1636, 960], [1400, 992], [960, 984], [520, 994], [284, 964], [262, 740]])} fill="url(#d)" stroke="#cfa864" strokeWidth={6} />
    <g clipPath="url(#up)">{rows.map((y, j) => N(11).map((i) => <g key={`${i}${j}`}>{mot(i + j, 420 + i * 108, y + 3, 0.95, '#fff6df', 8)}{mot(i + j, 420 + i * 108, y, 0.95, '#bb8f4c', 6)}</g>))}</g>
    <ellipse cx={960} cy={yc + r * 0.9} rx={L / 2 + 30} ry={34} fill="#6b4a1e" opacity={0.35} />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * (L / 2)} ${yc}) scale(${s} 1)`}><rect x={-4} y={-22} width={40} height={44} fill="#6b6f72" /><path d="M30 -30Q90 -46 150 -34Q196 -24 196 0Q196 24 150 34Q90 46 30 30Z" fill="url(#wd)" /></g>)}
    <rect x={x0} y={yc - r} width={L} height={2 * r} rx={12} fill="url(#wd)" />
    <g clipPath="url(#r)">{N(8).map((j) => { const a = ((j * 96) / r - ang) % TAU, aa = ((a + TAU * 3) % TAU) - Math.PI, c = Math.cos(aa); if (c < 0.12) return null; const y = yc + r * Math.sin(aa); return <g key={j} transform={`translate(0 ${y}) scale(1 ${c})`}>{N(11).map((i) => <g key={i}>{mot(i + j, 420 + i * 108, 3, 0.95, '#f6d5a2', 7)}{mot(i + j, 420 + i * 108, 0, 0.95, '#5a3113', 7)}</g>)}</g>; })}
      <rect x={x0} y={yc - r} width={L} height={2 * r} fill="url(#wd)" opacity={0.35} /></g>
    {N(2).map((i) => <rect key={i} x={i ? x0 + L - 34 : x0 + 14} y={yc - r} width={20} height={2 * r} fill="#4c2a10" opacity={0.4} />)}
    <g transform={tr(1700, 330)}>{N(7).map((i) => <path key={i} d={`M-80 ${i * 2}L120 ${-60 + i * 9}`} stroke="#8a5a30" strokeWidth={0} />)}<path d={P(star(60, 0, 64, 30, 6, 0.3))} fill="#e0b36c" stroke="#a8702c" strokeWidth={7} strokeLinejoin="round" /><path d={P(star(60, 0, 40, 18, 6, 0.3))} fill="none" stroke="#a8702c" strokeWidth={5} /></g>
  </Sv>;
};
