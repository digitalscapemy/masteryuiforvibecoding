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
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** biri-biri berehat di bukit bawah bintang | bernafas, bintang berputar perlahan | bukit | jauh | pastel kapur | biru, krim | atas */
export const X0356HillsideFlock: React.FC = () => {
  const t = useT();
  const Sh = (x: number, y: number, s: number, f: number, i: number) => { const b = wave(t, 2, i * 0.17), bl = 1 - 0.9 * pulse(t, (i * 0.29) % 1, 0.014); return <g key={i} transform={`translate(${x} ${y}) scale(${f * s} ${s})`}><ellipse cx={4} cy={34} rx={108} ry={14} fill="#0f1c3f" opacity={0.4} /><g transform={`scale(${1 + 0.008 * b} ${1 + 0.02 * b})`}>{[[-60, 0, 42], [-24, -26, 46], [20, -28, 46], [58, -4, 40], [-40, 14, 40], [10, 14, 46], [46, 16, 36]].map(([a, c, r], k) => <circle key={k} cx={a} cy={c} r={r} fill={['#e6e9f2', '#f4f5fa', '#fbfbfd'][k % 3]} />)}{rnd(i + 3, 22, 3).map((q, k) => <path key={k} d={`M${-80 + q[0] * 150} ${-54 + q[1] * 90}q9 -11 18 0`} stroke="#b9c3dc" strokeWidth={4} fill="none" strokeLinecap="round" />)}</g><g transform={`translate(0 ${2 * b})`}><path d="M70 -30Q96 -58 128 -40Q152 -20 134 6Q112 22 90 10Z" fill="#4a4a66" /><path d="M78 -28Q52 -34 48 -16Q64 -4 84 -14Z" fill="#4a4a66" /><ellipse cx={92} cy={-44} rx={24} ry={15} fill="#f4f5fa" /><g transform={`translate(116 -20) scale(1 ${bl})`}><circle r={4.5} fill="#fff" /></g></g></g>; };
  return <Sv bg="#1c3468"><defs><G id="b" v s="0 #0f1f4f, .55 #2f559c, 1 #7f9fd0" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(3, 90, 4).map((q, i) => { const r = 120 + q[0] * 1250, a = q[1] * TAU + (TAU * t) / 1 * 0, da = 0.16 + q[2] * 0.2, o = fr(t + q[3]); const a0 = a + o * 0.5; return <path key={i} d={`M${960 + r * Math.cos(a0)} ${260 + r * 0.9 * Math.sin(a0)}A${r} ${r * 0.9} 0 0 1 ${960 + r * Math.cos(a0 + da)} ${260 + r * 0.9 * Math.sin(a0 + da)}`} stroke={i % 4 ? '#dfe8ff' : '#ffe7b0'} strokeWidth={2 + q[2] * 3} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(o * Math.PI)} />; })}{rnd(8, 60, 3).map((q, i) => <circle key={i} cx={q[0] * 1920} cy={q[1] * 620} r={1.5 + q[2] * 3} fill="#fff" opacity={0.5 + 0.45 * wave(t, 2, q[2])} />)}<path d={P(star(960, 260, 60 + 6 * wave(t, 2), 9, 4))} fill="#fff6d8" />
    <path d="M0 640Q400 520 860 640T1920 600V1080H0Z" fill="#3f6398" /><path d="M0 760Q500 600 1060 740T1920 690V1080H0Z" fill="#2f5480" />{rnd(6, 420, 4).map((q, i) => { const x = q[0] * 1920, y = 740 + q[1] * 340; return <path key={i} d={`M${x} ${y}l${20 + q[2] * 40} ${-4 - q[3] * 10}`} stroke={['#5f8fb0', '#24446c', '#7fa9bc'][i % 3]} strokeWidth={5} strokeLinecap="round" opacity={0.4} />; })}
    {[[250, 720, 0.55, 1], [560, 690, 0.5, -1], [1350, 700, 0.52, 1], [1640, 690, 0.56, -1], [960, 720, 0.58, 1]].map(([x, y, s, f], i) => Sh(x, y, s, f, i))}<path d="M0 880Q420 780 980 880T1920 850V1080H0Z" fill="#24466e" />{rnd(7, 240, 4).map((q, i) => <path key={i} d={`M${q[0] * 1920} ${890 + q[1] * 190}l${14 + q[2] * 26} ${-8 - q[3] * 16}`} stroke={i % 2 ? '#4f7f9c' : '#16305a'} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}{[[360, 900, 1.25, 1], [800, 950, 1.35, -1], [1260, 920, 1.25, 1], [1640, 940, 1.3, -1]].map(([x, y, s, f], i) => Sh(x, y, s, f, i + 6))}{Sh(1060, 1000, 0.72, 1, 11)}
  </Sv>;
};
