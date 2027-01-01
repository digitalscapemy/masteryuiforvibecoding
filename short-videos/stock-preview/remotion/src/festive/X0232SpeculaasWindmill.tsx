import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** biskut spekulaas bentuk kincir | bilah biskut berputar, serbuk rempah bertiup | ladang tepung Belanda | depan | jubin Delft biru | biru, putih, coklat | kanan */
export const X0232SpeculaasWindmill: React.FC = () => {
  const t = useT();
  const cx = 620, cy = 430, Em: React.FC<{d: string; w?: number}> = ({d, w = 9}) => <g fill="none" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#e7a765" transform="translate(3 4)" /><path d={d} stroke="#8a4a1e" /></g>;
  const sail = <g><path d="M-16 0H16L20 -330H-20Z" fill="#a65e2a" stroke="#7c4018" strokeWidth={5} /><path d="M16 -96H116Q122 -96 122 -102L128 -326Q128 -334 120 -334H20Z" fill="#c67c3e" stroke="#7c4018" strokeWidth={6} /><Em d="M26 -140H116M26 -188H118M26 -236H120M26 -284H122M50 -104V-326M86 -104V-326" w={6} /></g>;
  return <Sv bg="#eef4f8"><defs><R id="l" x={0.33} y={0.4} r={0.8} s="0 #ffffff .7, .6 #ffffff 0, 1 #1d4f8f .3" /><G id="bd" s="0 #a65e2a, .35 #d28a48, 1 #96511f" /></defs>
    {N(10).map((i) => N(6).map((j) => { const k = (i * 7 + j * 5) % 4; return <g key={`${i}${j}`} transform={tr(i * 200 + 100, j * 200 + 60)}><rect x={-97} y={-97} width={194} height={194} rx={5} fill={(i + j) % 2 ? '#f7fafc' : '#eff5f9'} stroke="#c5d5e2" strokeWidth={4} /><g stroke="#2a5fa5" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round">{[0, 90, 180, 270].map((a) => <path key={a} d="M-86 -60Q-60 -60 -60 -86M-86 -40Q-40 -40 -40 -86" transform={rot(a)} />)}{k === 0 && <><path d="M0 36V-10M0 10Q22 8 26 -14M0 20Q-22 16 -26 -6" /><path d="M0 -10Q-26 -26 -14 -52L0 -40L14 -52Q26 -26 0 -10Z" fill="#2a5fa5" /></>}{k === 1 && <path d="M-46 24H46L30 42H-30ZM0 24V-46L36 12H0M-6 12L-30 12L-6 -30" />}{k === 2 && <path d="M-40 10Q-20 -20 10 -8Q24 -34 40 -20Q36 14 0 20Q-20 24 -40 10ZM-6 22V40M8 20V40" />}{k === 3 && <>{N(8).map((q) => <path key={q} d="M0 -12Q12 -28 0 -46Q-12 -28 0 -12" transform={rot(q * 45)} />)}</>}</g></g>; }))}
    <rect width={W} height={H} fill="url(#l)" />
    <rect y={930} width={W} height={150} fill="#f3e2c7" /><rect y={930} width={W} height={12} fill="#fff6e6" /><ellipse cx={cx + 30} cy={948} rx={330} ry={28} fill="#7c5a36" opacity={0.45} />
    <path d={`M${cx - 120} ${cy + 20}L${cx - 200} 930H${cx + 200}L${cx + 120} ${cy + 20}Z`} fill="#6b3513" transform="translate(16 12)" /><path d={`M${cx - 120} ${cy + 20}L${cx - 200} 930H${cx + 200}L${cx + 120} ${cy + 20}Z`} fill="url(#bd)" stroke="#7c4018" strokeWidth={7} strokeLinejoin="round" /><path d={`M${cx - 150} ${cy + 30}Q${cx - 130} ${cy - 130} ${cx} ${cy - 140}Q${cx + 130} ${cy - 130} ${cx + 150} ${cy + 30}Z`} fill="#b66d34" stroke="#7c4018" strokeWidth={7} strokeLinejoin="round" />
    <Em d={`M${cx - 166} 640H${cx + 166}M${cx - 186} 800H${cx + 186}M${cx - 50} 926V850Q${cx} 800 ${cx + 50} 850V926M${cx - 110} 690h50v60h-50zM${cx + 60} 690h50v60h-50zM${cx - 40} 560h80v50h-80z`} />
    {rnd(4, 70, 3).map((q, i) => { const y = cy + 40 + q[1] * 480, w = 120 + (q[1] * 480) / 6; return <circle key={i} cx={cx + (q[0] - 0.5) * 2 * w * 0.9} cy={y} r={2 + q[2] * 5} fill={i % 2 ? '#8a4a1e' : '#eeb97b'} opacity={0.5} />; })}
    <g transform={`translate(${cx + 12} ${cy + 16}) ${rot(-180 * t * 1 - 20)}`} opacity={0.22}>{[0, 90, 180, 270].map((a) => <g key={a} transform={rot(a)}><path d="M-16 0H16L20 -96H122L128 -334H-20Z" fill="#3b1c08" /></g>)}</g>
    <g transform={`translate(${cx} ${cy}) ${rot(-180 * t - 20)}`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={rot(a)}>{sail}</g>)}<circle r={44} fill="#c67c3e" stroke="#7c4018" strokeWidth={6} /></g><ellipse cx={cx} cy={cy} rx={20} ry={26} fill="#f6e0bd" stroke="#8a4a1e" strokeWidth={4} transform={rot(30, cx, cy)} />
    {rnd(9, 90, 5).map((q, i) => { const k = fr(q[1] + t * (1 + (i % 2))), x = 300 + k * 1500, y = 300 + q[0] * 560 - 120 * Math.sin(k * 3) + 24 * wave(t, 2, q[2]); return <circle key={i} cx={x} cy={y} r={1.5 + q[3] * 4.5} fill={['#b66d34', '#8a4a1e', '#dfa25e'][i % 3]} opacity={0.65 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
