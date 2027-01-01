import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Lengkung licin Catmull-Rom melalui titik. */
const S = (p: number[][], z = true) => { const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** periuk sari epal rempah dengan hirisan oren | pusaran air membawa oren dan bunga lawang | dapur desa | tepat atas | top-down lukisan minyak | merah delima, oren | tepi */
export const X0215CiderWhirl: React.FC = () => {
  const t = useT();
  const cx = 960, cy = 540, rr = 500;
  const arcs = N(70).map((i) => { const r = 40 + (i / 70) * 430, a0 = i * 2.4 + TAU * (i < 24 ? 3 : i < 48 ? 2 : 1) * t, l = 0.5 + ((i * 7) % 5) * 0.22; return <path key={i} d={S(N(7).map((k) => { const a = a0 + (k / 6) * l, q = r + 7 * Math.sin(a * 3 + i); return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }), false)} stroke={['#ffb35a', '#7a1509', '#e2582a', '#ffd78f', '#a3240f'][i % 5]} strokeWidth={6 + (i % 4) * 5} opacity={0.42} fill="none" strokeLinecap="round" />; });
  const it = [[0, 300, 0], [0.34, 330, 1], [0.66, 290, 0], [0.17, 180, 2], [0.5, 170, 2], [0.82, 200, 3], [0.9, 380, 2], [0.5, 390, 3], [0.2, 400, 4], [0.72, 392, 4], [0.05, 110, 4], [0.42, 285, 4]];
  const Or = <g><circle r={118} fill="#d9660f" /><circle r={108} fill="#ffe3b0" /><circle r={98} fill="#f58a1f" />{N(10).map((k) => <path key={k} d="M0 -10Q24 -60 18 -88Q0 -98 -18 -88Q-24 -60 0 -10Z" fill={k % 2 ? '#ffa83c' : '#ff9a2b'} stroke="#ffe3b0" strokeWidth={5} transform={rot(k * 36)} />)}<path d="M-70 -50Q-40 -86 10 -84" stroke="#fff" strokeWidth={9} opacity={0.55} fill="none" strokeLinecap="round" /></g>;
  const An = <g>{N(8).map((k) => <g key={k} transform={rot(k * 45)}><path d="M0 -8Q20 -34 0 -72Q-20 -34 0 -8Z" fill="#5a2a12" /><ellipse cy={-40} rx={5} ry={11} fill="#c97a3a" /></g>)}<circle r={12} fill="#3b190a" /></g>;
  const Ci = <g><rect x={-110} y={-20} width={220} height={40} rx={18} fill="#6b2f14" /><rect x={-106} y={-16} width={212} height={12} rx={6} fill="#b56431" /><path d="M-100 6H100" stroke="#3d180a" strokeWidth={6} /></g>;
  const Cr = <g><circle r={28} fill="#a60d1c" /><circle cx={-8} cy={-9} r={8} fill="#ff9d97" /></g>;
  return <Sv bg="#3a1d14"><defs><R id="l" s="0 #f08a3a, .25 #c93d17, .7 #971f0d, 1 #570d08" /><G id="cu" d="0 0 1 1" s="0 #ffcf9c, .35 #c8713a, .6 #8a3f1c, 1 #e39a61" /><R id="b" r={0.75} s="0 #6b3a26, 1 #26110c" /></defs>
    <rect width={W} height={H} fill="url(#b)" />{N(8).map((i) => <g key={i}><path d={`M${i * 250} 0V1080`} stroke="#1c0c08" strokeWidth={8} /><path d={S(N(6).map((k) => [i * 250 + 120 + 30 * Math.sin(k + i), k * 216]), false)} stroke="#8a5238" strokeWidth={5} fill="none" opacity={0.4} /></g>)}
    <circle cx={cx + 20} cy={cy + 34} r={540} fill="#000" opacity={0.35} />{[-1, 1].map((s) => <path key={s} d={`M${cx + s * 520} ${cy - 90}Q${cx + s * 690} ${cy} ${cx + s * 520} ${cy + 90}`} stroke="url(#cu)" strokeWidth={44} fill="none" />)}
    <circle cx={cx} cy={cy} r={532} fill="url(#cu)" /><circle cx={cx} cy={cy} r={504} fill="#5f260f" /><circle cx={cx} cy={cy} r={rr - 14} fill="url(#l)" />{arcs}
    <circle cx={cx} cy={cy} r={34} fill="#570d08" opacity={0.6} />
    {it.map(([a, r, k], i) => { const sp = r < 220 ? 2 : 1, q = TAU * (a + sp * t), rad = r + 12 * wave(t, 2, a), x = cx + rad * Math.cos(q), y = cy + rad * Math.sin(q); return <g key={i}><circle cx={x + 6} cy={y + 12} r={k < 2 ? 116 : k === 4 ? 27 : 60} fill="#3d0805" opacity={0.3} /><g transform={tr(x, y, 1 + 0.02 * wave(t, 3, a), 360 * (a + (i % 2 ? -1 : 2) * t))}>{[Or, Or, An, Ci, Cr][k]}</g></g>; })}
    {N(4).map((i) => { const a = TAU * (i / 4 + t), r = 430; return <path key={i} d={`M${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 0 1 ${cx + r * Math.cos(a + 0.5)} ${cy + r * Math.sin(a + 0.5)}`} stroke="#ffe3ba" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />; })}
  </Sv>;
};
