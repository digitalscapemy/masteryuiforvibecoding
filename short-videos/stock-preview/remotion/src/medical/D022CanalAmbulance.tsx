import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Cat air: bot ambulans melalui terusan; rumah bergerak satu petak, pantulan air beralun. */
const HS = L(8, 12, (r, i) => ({x: i * 360, w: 340 + r() * 16, h: 420 + r() * 190, c: ['#e3a66a', '#d98468', '#ecc98f', '#c9937f', '#e8b9a0', '#d6a154', '#c97a5e', '#ead6ac'][i], k: i % 3, r: r()}));
const blob = (seed: number, w: number, h: number, j: number) => { const p = L(26, seed, (r, i) => { const s = i / 26, side = Math.floor(s * 4), u = s * 4 - side, d = (r() - 0.5) * j; return [[u * w, d], [w + d, u * h], [w - u * w, h + d], [d, h - u * h]][side]; }); return P(p as [number, number][]); };
const BL = N(8).map((i) => [blob(i * 3 + 1, HS[i].w, HS[i].h, 12), blob(i * 3 + 2, HS[i].w - 10, HS[i].h, 22), blob(i * 3 + 3, HS[i].w * 0.6, HS[i].h * 0.5, 60)]);
export const D022CanalAmbulance: React.FC = () => {
  const t = useT(), s = mod(t) * 2880, wy = 720, bob = 5 * wave(t, 4);
  const Hs: React.FC<{flip?: boolean}> = ({flip}) => <g transform={`translate(${-s} 0)`}>{[0, 2880].map((o) => HS.map((b, i) => b.x + o - s > -380 && b.x + o - s < W ? (
    <g key={`${o}${i}`} transform={`translate(${b.x + o} ${wy - b.h})`}><path d={BL[i][0]} fill={b.c} opacity={0.75} /><path d={BL[i][1]} fill={b.c} opacity={0.5} />{!flip && <path d={BL[i][2]} fill="#8a4a3a" opacity={0.13} transform={`translate(${b.w * 0.3} ${b.h * 0.4})`} />}<path d={`M-12 4L${b.w * 0.5} ${b.k ? -16 : -90}L${b.w + 12} 4Z`} fill="#a6503c" opacity={0.75} />
      {N(3).map((c) => N(Math.floor(b.h / 150)).map((r) => <g key={`${c}${r}`} transform={`translate(${38 + c * 98} ${50 + r * 138})`}><path d={b.k === 1 ? 'M0 84V26Q30 -14 60 26V84Z' : 'M0 84V4H60V84Z'} fill="#3f5a72" opacity={0.75} /><path d="M6 78V40L30 78Z" fill="#a9c9d8" opacity={0.6} />{!flip && <><path d="M-15 4h13v80h-13zM62 4h13v80h-13z" fill={['#3f8a78', '#5a7fa6', '#7b9a58'][b.k]} opacity={0.8} />{r === 1 && <><path d="M-10 84H70V96H-10Z" fill="#7c4c3a" />{[0, 16, 32, 48, 62].map((z, q) => <circle key={z} cx={z} cy={80 + (q % 2) * 5} r={10} fill={q % 2 ? '#d4574f' : '#5d9a58'} opacity={0.85} />)}</>}</>}</g>))}
      <path d={`M${b.w * 0.4} ${b.h}V${b.h - 96}Q${b.w * 0.5} ${b.h - 146} ${b.w * 0.6} ${b.h - 96}V${b.h}Z`} fill="#54382f" opacity={0.85} /></g>) : null))}</g>;
  return (
    <Sv bg="#f7f1e4">
      <defs><R id="w1" r={0.6} s="0 #8fc1d6 .75, .7 #a9d0dd .45, 1 #a9d0dd 0" /><G id="wt" v s="0 #5f9fb0 .55, 1 #1f5f78 .95" /><pattern id="pp" width={220} height={220} patternUnits="userSpaceOnUse">{L(120, 9, (r, i) => <circle key={i} cx={r() * 220} cy={r() * 220} r={0.8 + r() * 2} fill={r() > 0.5 ? '#fff' : '#8a7a5a'} opacity={0.13} />)}</pattern></defs>
      {[[300, 160, 520, 210], [1100, 100, 620, 190], [1700, 210, 480, 220]].map(([x, y, a, b], i) => <ellipse key={i} cx={x + 30 * wave(t, 1, i / 3)} cy={y} rx={a} ry={b} fill="url(#w1)" />)}
      <Hs /><g transform={`translate(0 ${2 * wy}) scale(1 -1)`} opacity={0.6}><Hs flip /></g>
      <rect y={wy} width={W} height={H - wy} fill="url(#wt)" /><path d={`M0 ${wy - 14}H1920V${wy + 8}H0Z`} fill="#b7a58c" opacity={0.9} />
      {L(60, 4, (r, i) => { const y = wy + 16 + Math.pow(r(), 1.4) * 340, k = (y - wy) / 340, x = mod(r() - t * (k > 0.45 ? 2 : 1)) * 2200 - 140, w = 40 + k * 170; return <path key={i} d={`M${x} ${y}q${w * 0.25} ${-5 - 8 * k} ${w * 0.5} 0t${w * 0.5} 0`} stroke={i % 3 ? '#d9f0f0' : '#1c566c'} strokeWidth={2.5 + 5 * k} fill="none" opacity={(0.3 + 0.35 * k) * (0.6 + 0.4 * wave(t, 3, r()))} strokeLinecap="round" />; })}
      <g transform={`translate(980 ${850 + bob}) rotate(${1.4 * wave(t, 4, 0.2)})`}>
        <path d="M-400 60Q0 110 420 56Q300 130 0 134Q-330 130 -400 60Z" fill="#143f52" opacity={0.45} />
        <path d="M-420 -30H380Q450 -34 500 -74Q480 30 370 66H-370Q-420 40 -420 -30Z" fill="#f7a83c" opacity={0.95} /><path d="M-420 10H468Q440 50 370 66H-370Q-412 46 -420 10Z" fill="#8b4a22" opacity={0.5} /><path d="M-424 -42H380Q450 -46 504 -86L500 -66Q440 -24 376 -22H-420Z" fill="#6b3a24" />
        <path d="M-330 -40V-160Q-326 -178 -306 -178H150Q176 -178 190 -160L250 -40Z" fill="#fffaf0" opacity={0.96} /><path d="M-330 -84H230L250 -40H-330Z" fill="#e9d9bd" opacity={0.7} /><path d="M-346 -178Q-90 -206 176 -180L170 -166H-340Z" fill="#c9b89a" />
        {[-290, -180, -70].map((x) => <g key={x}><rect x={x} y={-152} width={82} height={56} rx={10} fill="#3f6a84" opacity={0.9} /><path d={`M${x + 8} -104V-140L${x + 34} -104Z`} fill="#cfe6ee" opacity={0.6} /></g>)}<path d="M140 -150H160L206 -92H140Z" fill="#3f6a84" /><path d={plus(82, -116, 34)} fill="#1f9d76" />
        <rect x={-60} y={-214} width={56} height={24} rx={10} fill={mix('#3a78c0', '#c9e8ff', 0.5 + 0.5 * wave(t, 10))} /><circle cx={-32} cy={-202} r={90} fill="#8fc8ff" opacity={0.16 + 0.12 * wave(t, 10)} /><path d="M-390 -42V-150" stroke="#6b3a24" strokeWidth={7} /><path d={`M-390 -150Q-440 ${-150 + 10 * wave(t, 5)} -478 ${-140 + 12 * wave(t, 5, 0.8)}V${-104 + 12 * wave(t, 5, 0.8)}Q-440 ${-112 + 10 * wave(t, 5)} -390 -112Z`} fill="#1f9d76" />
      </g>
      {[0, 1, 2, 3].map((i) => { const p = mod(i / 4 + t * 4); return <path key={i} d={`M${1450 - p * 700} ${888 + p * 60}q-120 ${20 + 30 * p} -300 ${34 + 50 * p}`} stroke="#f2fbf8" strokeWidth={9 * (1 - p) + 1} opacity={0.75 * Math.sin(Math.PI * p)} fill="none" strokeLinecap="round" />; })}
      <rect width={W} height={H} fill="url(#pp)" />
    </Sv>
  );
};
