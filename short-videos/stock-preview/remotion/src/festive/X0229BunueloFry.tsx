import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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

/** cakera bunuelo digoreng | berputar dalam minyak berbuih, gula ditabur | kuali tembaga | atas | ilustrasi folk | emas, magenta | kanan */
export const X0229BunueloFry: React.FC = () => {
  const t = useT();
  const cx = 720, cy = 540, its = [[0, 242, 130], [0.25, 246, 122], [0.5, 242, 134], [0.75, 248, 124]];
  const Bn: React.FC<{r: number; s: number}> = ({r, s}) => <g><path d={S(N(26).map((k) => { const a = (k / 26) * TAU, q = r * (1 + 0.05 * Math.sin(k * 2.7 + s) + 0.03 * Math.cos(k * 4.1)); return [q * Math.cos(a), q * Math.sin(a)]; }))} fill="#f4b23e" stroke="#b8681a" strokeWidth={8} />{rnd(s + 3, 24, 4).map((q, k) => { const a = q[0] * TAU, d = Math.sqrt(q[1]) * r * 0.78, z = 8 + q[2] * 20; return <g key={k}><ellipse cx={d * Math.cos(a)} cy={d * Math.sin(a)} rx={z} ry={z * 0.8} fill="#e08f26" /><ellipse cx={d * Math.cos(a) - 3} cy={d * Math.sin(a) - 4} rx={z * 0.7} ry={z * 0.5} fill="#ffd983" /></g>; })}</g>;
  return <Sv bg="#b01560"><defs><R id="b" x={0.38} r={0.85} s="0 #e0357f, .6 #b51663, 1 #7a0c49" /><R id="oil" s="0 #ffcf52, .7 #ef9d1e, 1 #b9630f" /><G id="cu" d="0 0 1 1" s="0 #ffd0a2, .4 #d4793c, .7 #94431a, 1 #f0aa70" /></defs><rect width={W} height={H} fill="url(#b)" />
    {[[1330, 190, '#2fb3a8'], [1640, 130, '#ffb52e'], [1800, 420, '#2fb3a8'], [1420, 930, '#ffb52e'], [1740, 900, '#ff7d9f'], [90, 120, '#2fb3a8'], [110, 960, '#ffb52e']].map(([x, y, c], i) => <g key={i} transform={tr(+x, +y, 1, 360 * t * (i % 2 ? 1 : -1) / 8 * 1 * 1 + 0)} opacity={0.9}>{N(8).map((k) => <g key={k} transform={rot(k * 45)}><path d="M0 -14Q26 -50 0 -88Q-26 -50 0 -14Z" fill={String(c)} /><path d="M0 -30Q9 -50 0 -70Q-9 -50 0 -30Z" fill="#7a0c49" /></g>)}<circle r={18} fill="#fff3df" /><circle r={8} fill="#7a0c49" /></g>)}
    <path d={S([[1180, 560], [1380, 480], [1560, 580], [1920, 500]], false)} stroke="#2fb3a8" strokeWidth={0} fill="none" />
    <circle cx={cx + 22} cy={cy + 34} r={480} fill="#3d0526" opacity={0.45} />{[-1, 1].map((s) => <path key={s} d={`M${cx - 90} ${cy + s * 470}Q${cx} ${cy + s * 590} ${cx + 90} ${cy + s * 470}`} stroke="url(#cu)" strokeWidth={34} fill="none" />)}<circle cx={cx} cy={cy} r={476} fill="url(#cu)" />{N(56).map((i) => { const a = (i / 56) * TAU; return <circle key={i} cx={cx + 456 * Math.cos(a)} cy={cy + 456 * Math.sin(a)} r={9} fill="#8b3c16" opacity={0.6} />; })}<circle cx={cx} cy={cy} r={432} fill="#7a3a10" /><circle cx={cx} cy={cy} r={420} fill="url(#oil)" />
    {its.map(([p, d, r], i) => { const a = TAU * (p + t), x = cx + d * Math.cos(a), y = cy + d * Math.sin(a); return <g key={i}>{N(22).map((k) => { const b = (k / 22) * TAU + i, j = 0.5 + 0.5 * wave(t, 5 + (k % 3), k * 0.37); return <circle key={k} cx={x + (r + 12 + 12 * j) * Math.cos(b)} cy={y + (r + 12 + 12 * j) * Math.sin(b)} r={6 + 14 * j} fill="none" stroke="#fff2b8" strokeWidth={4} opacity={0.85 - 0.5 * j} />; })}<g transform={tr(x, y, 1 + 0.02 * wave(t, 4, p), -720 * t + p * 360)}><Bn r={r} s={i} /></g></g>; })}
    {rnd(5, 70, 4).map((q, i) => { const k = fr(q[2] + t * 3), a = q[0] * TAU, d = Math.sqrt(q[1]) * 400; return <circle key={i} cx={cx + d * Math.cos(a)} cy={cy + d * Math.sin(a)} r={3 + 14 * k} fill="none" stroke="#fff2b8" strokeWidth={3} opacity={Math.sin(k * Math.PI) * 0.6} />; })}
    {rnd(8, 110, 4).map((q, i) => { const k = fr(q[2] + t * 2), a = q[0] * TAU, d = Math.sqrt(q[1]) * 380, s = lp(2.4, 0.8, k); return <rect key={i} x={cx + d * Math.cos(a) * lp(1.3, 1, k) - 4} y={cy + d * Math.sin(a) * lp(1.3, 1, k) - 120 * (1 - k)} width={6 * s} height={6 * s} fill={i % 3 ? '#fff' : '#a8561f'} opacity={cl(k * 5) * cl((1 - k) * 4)} transform={rot(q[3] * 90 + 360 * t, cx + d * Math.cos(a), cy + d * Math.sin(a))} />; })}
  </Sv>;
};
