import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** gelongsor lingkaran hadiah | hadiah meluncur turun berputar | pusat penghantaran | depan | ilustrasi heliks | teal, kuning | sisi */
export const X0328ParcelSpiralChute: React.FC = () => {
  const t = useT();
  const cx = 960, R1 = 330, tn = 4, sq = 0.3, yT = -80, hT = 1240, pt = (u: number, r: number) => { const a = u * TAU * tn; return [cx + r * Math.cos(a), yT + u * hT + r * sq * Math.sin(a), Math.sin(a)]; }, M = 224, seg0 = N(M), cc = [['#e5484f', '#fff'], ['#ffd25e', '#d8303a'], ['#ffffff', '#2f8fa0'], ['#8f6fe0', '#ffd25e'], ['#ff9a4a', '#fff']];
  const bx = N(tn * 5).map((i) => { const u = fr((i + t * 5) / (tn * 5)); return {u, p: pt(u, 232), c: cc[i % 5], s: 0.9 + (i % 5) * 0.07, a: u * TAU * tn}; });
  const it: {z: number; e: React.ReactNode}[] = []; seg0.forEach((i) => { const u = i / M, v = (i + 1.05) / M, a = pt(u, 120), b = pt(u, R1), c = pt(v, R1), d = pt(v, 120), z = Math.sin(((i + 0.5) / M) * TAU * tn), sh = 0.5 + 0.5 * Math.cos(((i + 0.5) / M) * TAU * tn), ht = 46; it.push({z: u * tn * 10 + z * 2, e: <g key={i}><path d={P([b, c, [c[0], c[1] + 22], [b[0], b[1] + 22]])} fill={mix('#0f5c66', '#1f8a94', sh)} />{z < 0 && <path d={P([b, c, [c[0], c[1] - ht], [b[0], b[1] - ht]])} fill={mix('#1f7f8a', '#4fc0c6', sh)} />}<path d={P([a, b, c, d])} fill={mix('#2f9aa4', '#8fe0e0', sh)} stroke={mix('#2f9aa4', '#8fe0e0', sh)} strokeWidth={1.2} />{i % 7 === 0 && <path d={P([pt(u, 150), pt(u, 310)], false)} stroke="#fff" strokeWidth={4} opacity={0.3} />}</g>}); if (z >= 0) it.push({z: u * tn * 10 + z * 2 + 3, e: <path key={`w${i}`} d={P([b, c, [c[0], c[1] - ht], [b[0], b[1] - ht]])} fill={mix('#1f7f8a', '#4fc0c6', sh)} opacity={0.88} />}); });
  bx.forEach((q, i) => { const [x, y, z] = q.p, r = Math.cos(q.a); it.push({z: q.u * tn * 10 + z * 2 + 1.4, e: <g key={`b${i}`} transform={tr(x, y, q.s * 0.92)}><path d="M-44 -12L0 8L44 -12V-66L0 -46L-44 -66Z" fill={q.c[0]} /><path d="M0 8L44 -12V-66L0 -46Z" fill="#000" opacity={0.16} /><path d="M-44 -66L0 -88L44 -66L0 -46Z" fill={mix(q.c[0], '#ffffff', 0.35)} /><path d="M-28 -5L-14 2V-52L-28 -58ZM14 2L28 -5V-58L14 -52ZM-29 -74L15 -52L29 -58L-15 -80ZM29 -74L-15 -52L-29 -58L15 -80Z" fill={q.c[1]} /></g>}); });
  return <Sv bg="#ffe08a"><defs><R id="b" y={0.5} r={0.8} s="0 #fff6d0, .6 #ffe39a, 1 #f2b84a" /><G id="pl" s="0 #2b4a55, .35 #6f98a4, .6 #3f6875, 1 #1f3a44" /></defs><rect width={W} height={H} fill="url(#b)" />{[[120, 0], [420, 1], [1400, 1], [1700, 0]].map(([x, k], i) => <g key={i} opacity={0.55}>{N(5).map((r) => <g key={r}><rect x={x - 20} y={170 + r * 190} width={220} height={13} fill="#c98a2a" />{N(3).map((c) => (r + c + i) % 4 ? <rect key={c} x={x + c * 64} y={170 + r * 190 - 48 - ((r * 3 + c * 5) % 3) * 14} width={52} height={48 + ((r * 3 + c * 5) % 3) * 14} fill={['#e0a040', '#f0b85a', '#d8903a'][(r + c) % 3]} /> : null)}</g>)}<path d={`M${x - 16} 60V1080M${x + 196} 60V1080`} stroke="#c98a2a" strokeWidth={11} /></g>)}
    <rect x={cx - 70} y={-20} width={140} height={1120} fill="url(#pl)" opacity={0} />{[...it, ...N(44).map((i) => ({z: (i / 44) * tn * 10 * 1.0 + 0.2, e: <rect key={`p${i}`} x={cx - 84} y={yT + (i / 44) * hT - 20} width={168} height={hT / 44 + 2} fill="url(#pl)" />}))].sort((a, b) => a.z - b.z).map((q) => q.e)}
  </Sv>;
};
