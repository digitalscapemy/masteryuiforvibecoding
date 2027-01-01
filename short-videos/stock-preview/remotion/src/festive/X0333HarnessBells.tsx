import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;

/** tali kulit berloceng giring | loceng bergetar berturut-turut | latar gelap | makro | logam realistik | loyang, merah | atas */
export const X0333HarnessBells: React.FC = () => {
  const t = useT();
  const n = 7, sg = (x: number) => 560 + 90 * Math.sin((x / 1920) * Math.PI) + 8 * wave(t, 2, x / 1400);
  return <Sv bg="#1c120f"><defs><R id="b" y={0.55} r={0.8} s="0 #6b3a24, .5 #33190f, 1 #140a07" /><R id="g" x={0.36} y={0.28} r={0.85} s="0 #fffbe0, .2 #ffe08a, .5 #d99a2e, .8 #8a5712, 1 #4a2c08" /><G id="st" v s="0 #e04a3c, .3 #b3261f, .8 #7a1214, 1 #4f090c" /></defs><rect width={W} height={H} fill="url(#b)" />{rnd(4, 34, 4).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 1080} r={14 + q[2] * 62} fill={i % 2 ? '#ffb45a' : '#ff7a4a'} opacity={0.05 + 0.05 * (1 + wave(t, 1 + (i % 3), q[3]))} />)}
    <path d={P([...N(49).map((i) => [i * 40, sg(i * 40) - 62]), ...N(49).map((i) => [1920 - i * 40, sg(1920 - i * 40) + 62])])} fill="#000" opacity={0.45} transform="translate(0 30)" /><path d={P([...N(49).map((i) => [i * 40, sg(i * 40) - 62]), ...N(49).map((i) => [1920 - i * 40, sg(1920 - i * 40) + 62])])} fill="url(#st)" />{[-46, 46].map((o) => <path key={o} d={P(N(49).map((i) => [i * 40, sg(i * 40) + o]), false)} stroke="#ffd9a0" strokeWidth={5} strokeDasharray="22 13" fill="none" opacity={0.85} />)}<path d={P(N(49).map((i) => [i * 40, sg(i * 40) - 57]), false)} stroke="#ff9a88" strokeWidth={4} fill="none" opacity={0.6} />
    {N(n).map((i) => { const x = 130 + i * 277, y = sg(x), e = Math.max(pulse(t * 2, i / n, 0.07), pulse(t * 2, i / n + 1, 0.07)), a = 15 * e * Math.sin(TAU * 20 * t), r = 118; return <g key={i}><ellipse cx={x + 16} cy={y + 90} rx={r} ry={r * 0.95} fill="#000" opacity={0.35} /><g transform={`translate(${x} ${y}) ${rot(a)}`}><rect x={-26} y={-34} width={52} height={52} rx={10} fill="#8a5712" /><g transform="translate(0 66)"><circle r={r} fill="url(#g)" /><path d={`M${-r} -4Q0 34 ${r} -4L${r - 2} 12Q0 50 ${-r + 2} 12Z`} fill="#8a5712" /><path d={`M${-r + 2} 0Q0 38 ${r - 2} 0`} stroke="#ffeeb0" strokeWidth={5} fill="none" /><path d="M-62 52Q0 78 62 52" stroke="#2b1704" strokeWidth={13} strokeLinecap="round" fill="none" /><circle cx={-62} cy={52} r={14} fill="#2b1704" /><circle cx={62} cy={52} r={14} fill="#2b1704" /><path d="M0 46V104" stroke="#2b1704" strokeWidth={11} strokeLinecap="round" />{N(7).map((k) => <path key={k} d={`M${-72 + k * 24} -40q10 -22 20 0q-10 14 -20 0z`} fill="#a8701c" opacity={0.75} />)}<ellipse cx={-38} cy={-58} rx={30} ry={18} fill="#fff" opacity={0.85} transform="rotate(-36 -38 -58)" /><path d={`M${r * 0.3} ${r * 0.82}A${r * 0.9} ${r * 0.9} 0 0 0 ${r * 0.84} ${r * 0.28}`} stroke="#ffb46a" strokeWidth={7} fill="none" opacity={0.8} strokeLinecap="round" /></g></g>{e > 0.15 && <g stroke="#ffe9a8" strokeWidth={7} strokeLinecap="round" fill="none" opacity={e}>{[-1, 1].map((s) => [0, 1].map((k) => <path key={`${s}${k}`} d={`M${x + s * (150 + k * 24)} ${y + 20 - k * 12}q${s * 20} 46 0 ${92 + k * 24}`} />))}</g>}<path d={P(star(x - 44, y + 4, 70 * e, 7, 4))} fill="#fff" /></g>; })}
    {rnd(8, 40, 4).map((q, i) => { const k = fr(q[1] + t); return <circle key={i} cx={q[0] * 1920} cy={1000 - 900 * k} r={1.5 + q[2] * 3.5} fill="#ffdf9a" opacity={0.7 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
