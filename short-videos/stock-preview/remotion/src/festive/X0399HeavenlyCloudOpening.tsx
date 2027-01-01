import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;

/** awan barok terbuka dengan sinar | cincin awan berputar perlahan, sinar | langit | bawah ke atas | ukiran barok | emas, peach | tengah */
export const X0399HeavenlyCloudOpening: React.FC = () => {
  const t = useT();
  const ring = (r: number, n: number, s: number, c: string[], dir: number, sd: number, ry: number) => { const q = rnd(sd, n, 3); return N(n).map((i) => { const a = (i / n) * TAU + (dir * t * TAU * 3) / n * 1, k = Math.round(0), x = 960 + r * 1.32 * Math.cos(a), y = 540 + r * ry * Math.sin(a), dg = (a * 180) / Math.PI - 90, b = 1 + 0.03 * wave(t, 2, (i % 3) / 3); void k; void q; return <g key={`${sd}${i}`} transform={`translate(${x} ${y}) rotate(${dg}) scale(${s * b})`}><path d="M-150 60Q-190 10 -140 -20Q-140 -80 -76 -76Q-40 -126 16 -96Q70 -126 104 -72Q160 -70 154 -12Q190 30 144 66Q0 110 -150 60Z" fill={c[0]} /><path d="M-132 30Q-150 -10 -112 -20Q-112 -62 -66 -58Q-34 -100 14 -72Q62 -98 92 -52Q134 -50 130 -6Q70 -30 30 0Q-20 -24 -60 10Q-100 0 -132 30Z" fill={c[1]} /><path d="M-96 -24Q-70 -56 -40 -34Q-34 -14 -52 -8M6 -62Q46 -72 52 -38Q46 -18 26 -26M76 -30Q108 -34 108 -6" stroke={c[2]} strokeWidth={5} fill="none" strokeLinecap="round" />{N(9).map((j) => <path key={j} d={`M${-120 + j * 28} ${44 + 8 * Math.sin(j)}q10 ${12} 26 ${10}`} stroke={c[2]} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7} />)}</g>; }); };
  return <Sv bg="#f6c890"><defs><R id="b" x={0.5} y={0.5} r={0.62} s="0 #fffdf0, .2 #fff0c0, .5 #f9cf8a, 1 #c98a7a" /><R id="g" s="0 #fffef6, .35 #fff6d4 .9, .7 #ffe9a8 .35, 1 #ffe09a 0" /></defs><rect width={W} height={H} fill="url(#b)" />
    {N(72).map((i) => { const a = (i / 72) * TAU + (t * TAU) / 18, l = i % 4 === 0 ? 1300 : i % 2 ? 620 : 900, w = i % 4 === 0 ? 0.03 : 0.016; return <path key={i} d={P([[960 + 120 * Math.cos(a), 540 + 120 * Math.sin(a)], [960 + l * Math.cos(a - w), 540 + l * Math.sin(a - w)], [960 + l * 1.06 * Math.cos(a), 540 + l * 1.06 * Math.sin(a)], [960 + l * Math.cos(a + w), 540 + l * Math.sin(a + w)]])} fill={i % 4 === 0 ? '#f0b040' : '#e0983a'} opacity={0.42} />; })}
    {ring(520, 15, 1.05, ['#f3c9a0', '#fff0d6', '#c98a5a'], 1, 3, 0.82)}{ring(690, 15, 1.35, ['#e0a890', '#fbdcc0', '#a86a5a'], -1, 4, 0.84)}{ring(900, 15, 1.75, ['#b98090', '#e6b8b0', '#7f4f60'], 1, 5, 0.84)}
    <circle cx={960} cy={540} r={430} fill="url(#g)" opacity={0.85 + 0.1 * wave(t, 2)} />{rnd(9, 90, 4).map((q, i) => { const k = fr(q[0] + t), a = q[1] * TAU, r = 60 + 900 * k; return <path key={i} d={P(star(960 + r * 1.2 * Math.cos(a), 540 + r * 0.8 * Math.sin(a), (5 + q[2] * 11) * Math.sin(k * Math.PI), 2, 4))} fill="#fffef2" />; })}
  </Sv>;
};
