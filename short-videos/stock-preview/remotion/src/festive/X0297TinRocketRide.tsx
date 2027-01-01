import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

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

/** roket timah mainan | naik turun atas lengkung dengan asap kapas | pameran kedai | depan | airbrush retro | merah, perak | kiri */
export const X0297TinRocketRide: React.FC = () => {
  const t = useT();
  const y = 30 * wave(t, 1), r = 4 * wave(t, 2, 0.2), cx = 1310;
  return <Sv bg="#123a5c"><defs><G id="b" v s="0 #0f2c54, .5 #1f6b86, .8 #f0b98a, 1 #f7dcb0" /><G id="bd" s="0 #7a0f16, .22 #e0343a, .42 #ffb0a0, .55 #e5383b, 1 #5c0a12" /><G id="sv" s="0 #5f6b78, .25 #cfd9e2, .42 #ffffff, .6 #aab6c2, 1 #465260" /><G id="ye" s="0 #b9781a, .4 #ffe9a0, 1 #a8650f" /><R id="sm" x={0.4} y={0.3} r={0.8} s="0 #ffffff, .6 #f2e6dc, 1 #c9ada0" /><R id="gl" s="0 #fff0b0 .9, .4 #ff9a3c .5, 1 #ff7a2b 0" /><R id="wi" x={0.35} y={0.3} r={0.8} s="0 #d9fbff, .5 #5fb8d8, 1 #1c4f78" /></defs><rect width={W} height={H} fill="url(#b)" />
    {rnd(6, 60, 4).map((q, i) => <path key={i} d={P(star(q[0] * 1920, q[1] * 560, 5 + q[2] * 11, 2, 4))} fill="#fff6d8" opacity={0.5 + 0.45 * wave(t, 1 + (i % 3), q[3])} />)}<g transform="translate(420 300)"><circle r={90} fill="#f0b98a" /><circle r={90} fill="url(#sm)" opacity={0.35} /><ellipse rx={165} ry={34} fill="none" stroke="#ffe2b8" strokeWidth={11} transform="rotate(-18)" strokeDasharray="300 90" strokeDashoffset={-780 * t} pathLength={780} /></g>
    <g transform={`translate(${cx} ${500 + y}) rotate(${r + 8}) scale(.9)`}><circle cy={380} r={260} fill="url(#gl)" opacity={0.8 + 0.1 * wave(t, 7)} />{[[-34, 190, 3], [34, 190, 4], [0, 270, 5]].map(([x, l, k], i) => <path key={i} d={`M${x - 40} 300Q${x - 50} ${300 + l * 0.5} ${x + 8 * wave(t, 6, i / 3)} ${300 + l + 30 * wave(t, 4 + k, i / 3)}Q${x + 50} ${300 + l * 0.5} ${x + 40} 300Z`} fill={i === 2 ? '#fff3b0' : '#ffad3c'} />)}
      <path d="M-100 120Q-250 210 -236 360Q-170 300 -84 290Z" fill="url(#bd)" /><path d="M100 120Q250 210 236 360Q170 300 84 290Z" fill="url(#bd)" /><path d="M-226 330Q-160 280 -90 272" stroke="#ffd0c4" strokeWidth={6} fill="none" opacity={0.7} /><path d="M-78 290H78L60 330H-60Z" fill="url(#ye)" />
      <path d="M0 -430Q150 -260 140 40Q134 200 84 296H-84Q-134 200 -140 40Q-150 -260 0 -430Z" fill="url(#sv)" /><path d="M0 -430Q104 -312 130 -140H-130Q-104 -312 0 -430Z" fill="url(#bd)" /><path d="M-134 -140H134V-112H-134ZM-126 150H126L120 182H-120Z" fill="url(#ye)" /><circle cy={-10} r={74} fill="url(#ye)" /><circle cy={-10} r={56} fill="url(#wi)" /><path d="M-34 -26A40 40 0 0 1 -6 -50" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />{N(11).map((i) => <circle key={i} cx={-116 + i * 23} cy={-126} r={4.5} fill="#8a5a10" />)}{N(10).map((i) => <circle key={i} cx={-106 + i * 23.5} cy={166} r={4.5} fill="#8a5a10" />)}<g transform="translate(0 104)">{[-52, 0, 52].map((x, i) => <circle key={x} cx={x} r={11} fill={Math.floor(t * 15 + i) % 3 === 0 ? '#ffe15a' : '#b9404a'} />)}</g><path d="M0 120V330" stroke="url(#bd)" strokeWidth={26} strokeLinecap="round" /><path d="M0 -430V-490" stroke="#cfd9e2" strokeWidth={9} strokeLinecap="round" /><circle cy={-496} r={15} fill="url(#ye)" /></g>
    {[[-420, 1010, 130], [-300, 950, 120], [-170, 985, 150], [-60, 930, 120], [90, 960, 150], [230, 940, 125], [350, 1000, 150], [490, 980, 120], [610, 1040, 140], [-540, 1060, 120]].map(([x, yy, q], i) => <circle key={i} cx={cx + x + 12 * wave(t, 1, i * 0.3)} cy={yy + 10 * wave(t, 2, i * 0.21)} r={q + 8 * wave(t, 1, i * 0.17)} fill="url(#sm)" />)}<path d="M0 1040Q400 980 800 1040T1920 1030V1080H0Z" fill="#f2e2d4" />
    {N(12).map((i) => { const k = fr(i / 12 + t * 2), s = i % 2 ? 1 : -1; return <circle key={i} cx={cx + s * (60 + 420 * k)} cy={900 - 60 * Math.sin(k * 3)} r={30 + 50 * k} fill="url(#sm)" opacity={0.8 * Math.sin(k * Math.PI)} />; })}
  </Sv>;
};
