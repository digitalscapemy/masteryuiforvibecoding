import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** mainan tangga Yakub blok dan reben | blok terbalik berjatuhan berantai | dinding | depan | mekanikal flat | kayu, merah, mint | kanan */
export const X0271JacobsLadder: React.FC = () => {
  const t = useT();
  const n = 6, cx = 640, h = 138, w = 320, top = 110;
  return <Sv bg="#bfe8d8"><defs><R id="b" x={0.34} y={0.5} r={0.9} s="0 #e9faf3, .6 #c0e8d9, 1 #86c9b0" /><G id="w0" v s="0 #e2a467, 1 #b9743a" /></defs><rect width={W} height={H} fill="url(#b)" />{N(12).map((i) => <path key={i} d={`M${i * 180 - 200} 1080L${i * 180 + 300} 0`} stroke="#fff" strokeWidth={34} opacity={0.14} />)}
    <rect x={cx - 260} y={60} width={520} height={34} rx={17} fill="#8a4f28" /><rect x={cx - 260} y={60} width={520} height={12} rx={6} fill="#c58450" />
    {N(n).map((i) => { const k = seg(t, 0.06 + i * 0.065, 0.16 + i * 0.065) + seg(t, 0.55 + i * 0.065, 0.65 + i * 0.065), a = k * Math.PI, c = Math.cos(a), s = Math.sin(a), y = top + i * (h + 8) + h / 2, front = Math.cos(a) >= 0 ? 0 : 1, hh = Math.max(7, Math.abs(c) * h * 0.5), sw = 1 + 0.16 * s, off = s * 46; return <g key={i}>{[-96, 0, 96].map((x, j) => <rect key={x} x={cx + x - 17} y={y - h / 2 - 12} width={34} height={h + 24} fill={['#d8383f', '#fff6e6', '#d8383f'][j]} />)}
        <g transform={`translate(${cx + 14} ${y + 18 + off})`}><rect x={-w / 2 * sw} y={-hh} width={w * sw} height={hh * 2} rx={9} fill="#3f7a66" opacity={0.22} /></g><g transform={`translate(${cx} ${y + off * 0.4})`}><path d={`M${-w / 2 * sw} ${-hh}H${w / 2 * sw}L${w / 2} ${hh}H${-w / 2}Z`} fill={front ? '#c9853f' : 'url(#w0)'} stroke="#7a4420" strokeWidth={5} strokeLinejoin="round" /><rect x={-w / 2} y={hh - 2} width={w} height={14 * s + 8} fill="#8a4f28" />
        <g transform={`scale(1 ${Math.max(0.05, Math.abs(c))})`}>{front ? <><path d={P(star(0, 0, 50, 22, 5))} fill="#fff6e6" /><circle cx={-110} r={18} fill="#2f8f6f" /><circle cx={110} r={18} fill="#2f8f6f" /></> : <><path d="M0 -54L30 -14H16L44 34H-44L-16 -14H-30Z" fill="#2f8f6f" /><circle cx={-110} r={18} fill="#d8383f" /><circle cx={110} r={18} fill="#d8383f" /></>}</g></g>
        {[-96, 96].map((x, j) => (i + j) % 2 ? <rect key={x} x={cx + x - 17} y={y - hh + off * 0.4 - 4} width={34} height={hh * 2 + 8} fill="#d8383f" opacity={cl(Math.abs(c) * 2 - 0.6)} /> : null)}</g>; })}
  </Sv>;
};
