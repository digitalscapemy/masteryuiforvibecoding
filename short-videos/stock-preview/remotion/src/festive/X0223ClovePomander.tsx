import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** buah oren berduri cengkih | berputar 3D dengan corak cengkih lingkaran | meja kayu rosmari | depan | sfera titik 3D | oren, hijau | kiri */
export const X0223ClovePomander: React.FC = () => {
  const t = useT();
  const cx = 1310, cy = 540, r = 300, n = 220, ga = Math.PI * (3 - Math.sqrt(5)), a = TAU * t;
  const cv = N(n).map((i) => { const y = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - y * y), th = i * ga * 1 + a; const x = q * Math.sin(th), z = q * Math.cos(th), yy = y * 0.95 - z * 0.3 * 0.95, zz = z * 0.95 + y * 0.3; const lo = ((i * ga) % TAU + TAU) % TAU, band = Math.min(Math.abs(Math.sin(lo)), Math.abs(Math.cos(lo))) * q; return {x, y: yy, z: zz, band}; }).filter((c) => c.z > 0.02 && c.band > 0.13).sort((p, q) => p.z - q.z);
  const mer = (ph: number) => { const th = ph + a, L = N(25).map((i) => { const b = (i / 24) * Math.PI - Math.PI / 2, y = Math.sin(b), q = Math.cos(b), x = q * Math.sin(th), z = q * Math.cos(th); return {x, y: y * 0.954 - z * 0.3, z: z * 0.954 + y * 0.3}; }).filter((p) => p.z > -0.02); return L.length > 2 ? <g key={ph} fill="none"><path d={P(L.map((p) => [cx + p.x * r * 1.012, cy + p.y * r * 1.012]), false)} stroke="#12462f" strokeWidth={50 * Math.max(0.18, Math.abs(Math.cos(th)))} /><path d={P(L.map((p) => [cx + p.x * r * 1.012, cy + p.y * r * 1.012]), false)} stroke="#2c8a5c" strokeWidth={38 * Math.max(0.18, Math.abs(Math.cos(th)))} /></g> : null; };
  return <Sv bg="#e9d8bf"><defs><R id="b" x={0.68} y={0.42} r={0.8} s="0 #fdf3df, .6 #ead7ba, 1 #c6a77f" /><R id="o" x={0.36} y={0.3} r={0.78} s="0 #ffc861, .4 #f58f1d, .8 #cf5f09, 1 #8f3c05" /><G id="w" v s="0 #a8764a, 1 #7a4f2e" /></defs>
    <rect width={W} height={H} fill="url(#b)" /><rect y={790} width={W} height={290} fill="url(#w)" />{N(9).map((i) => <path key={i} d={S(N(7).map((k) => [k * 330 - 20, 812 + i * 32 + 7 * Math.sin(k * 1.9 + i)]), false)} stroke="#5f3b20" strokeWidth={3} opacity={0.5} fill="none" />)}
    <ellipse cx={cx + 50} cy={856} rx={330} ry={44} fill="#3b200e" opacity={0.5} />
    {N(5).map((b) => <g key={b} transform={tr(820 + b * 50, 950 + (b % 2) * 26, 1, -14 + b * 7)}><path d="M-170 0Q0 -24 190 -10" stroke="#4d5b34" strokeWidth={7} fill="none" />{N(24).map((i) => <path key={i} d={`M${-160 + i * 14} ${-4 - 12 * Math.sin((i / 24) * Math.PI)}l${14} ${i % 2 ? 30 : -34}`} stroke={i % 3 ? '#57784a' : '#86a36c'} strokeWidth={7} strokeLinecap="round" />)}</g>)}
    <circle cx={cx} cy={cy} r={r} fill="url(#o)" />{rnd(5, 200, 3).map((q, i) => { const d = Math.sqrt(q[0]) * r * 0.96, b = q[1] * TAU; return <circle key={i} cx={cx + d * Math.cos(b)} cy={cy + d * Math.sin(b)} r={2 + q[2] * 2} fill="#9a4204" opacity={0.28} />; })}
    {N(4).map((i) => mer((i * Math.PI) / 2))}
    {cv.map((c, i) => <g key={i} transform={`translate(${cx + c.x * r} ${cy + c.y * r}) scale(${0.5 + 0.55 * c.z})`}><circle cx={4} cy={6} r={15} fill="#5a2504" opacity={0.45} />{N(4).map((k) => <ellipse key={k} rx={6} ry={17} fill="#3b1d10" transform={rot(k * 45 + i * 30)} />)}<circle r={9} fill="#7d4a2a" /><circle cx={-3} cy={-3} r={3} fill="#c18a5a" /></g>)}
    <path d={`M${cx} ${cy - r * 0.94}Q${cx - 150} ${cy - r * 1.5} ${cx - 190} ${cy - r * 1.06}Q${cx - 110} ${cy - r * 0.94} ${cx} ${cy - r * 0.94}Q${cx + 150} ${cy - r * 1.5} ${cx + 190} ${cy - r * 1.06}Q${cx + 110} ${cy - r * 0.94} ${cx} ${cy - r * 0.94}`} fill="#2c8a5c" stroke="#12462f" strokeWidth={6} /><ellipse cx={cx} cy={cy - r * 0.96} rx={30} ry={24} fill="#37a06c" stroke="#12462f" strokeWidth={5} />
    <ellipse cx={cx - 110} cy={cy - 140} rx={70} ry={38} fill="#fff" opacity={0.3} transform={rot(-36, cx - 110, cy - 140)} />
    {[[1720, 900, 84], [1610, 980, 70]].map(([x, y, q], i) => <g key={i} transform={`translate(${x} ${y}) scale(1 .5)`}><circle r={q} fill="#c96a14" /><circle r={q * 0.88} fill="#f9dba0" />{N(9).map((k) => <path key={k} d={`M0 -6Q${q * 0.24} ${-q * 0.5} ${q * 0.13} ${-q * 0.76}Q0 ${-q * 0.84} ${-q * 0.13} ${-q * 0.76}Q${-q * 0.24} ${-q * 0.5} 0 -6Z`} fill="#e8891f" transform={rot(k * 40)} />)}</g>)}
  </Sv>;
};
