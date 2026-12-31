import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pagar besi tempa institusi dalam kabus: dua daun pagar menutup perlahan, daun kering melintas, siluet simetri. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const K = '#1e2430';
const LF = many(5, 34, (r) => ({y: 520 + r() * 520, p: r(), k: 1 + Math.floor(r() * 2), s: 0.6 + r() * 1.1, q: r()}));
const scr = (x: number, y: number, s: number, f = 1) => `M${x} ${y}c${f * 50 * s} ${-10 * s} ${f * 70 * s} ${-80 * s} ${f * 20 * s} ${-90 * s}c${-f * 40 * s} ${-4 * s} ${-f * 40 * s} ${50 * s} ${-f * 4 * s} ${48 * s}`;
const TR = many(8, 9, (r, i) => ({x: i < 5 ? i * 110 - 40 : 1480 + (i - 5) * 130, h: 300 + r() * 220, s: i + 3}));
const branch = (x: number, y: number, a: number, l: number, d: number, r: () => number): string => { if (d === 0) return ''; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; return `M${x.toFixed(0)} ${y.toFixed(0)}L${X.toFixed(0)} ${Y.toFixed(0)}` + branch(X, Y, a - 0.25 - r() * 0.4, l * 0.72, d - 1, r) + branch(X, Y, a + 0.2 + r() * 0.4, l * 0.7, d - 1, r); };
const TP = TR.map((q) => branch(q.x, 880, -Math.PI / 2 + (q.s % 3 - 1) * 0.08, q.h * 0.34, 6, mulberry32(q.s)));

export const W241IronGates: React.FC = () => {
  const t = useT();
  const op = 0.5 + 0.5 * Math.cos(TAU * t), w = 1 - ss(0.05, 0.95, op) * 0.72, LW = 400;
  const Leaf = ({s}: {s: number}) => <g transform={`translate(${960 + s * LW} 0) scale(${-s * w} 1)`}><g transform={`skewY(${(1 - w) * 9})`} stroke={K} fill="none" strokeWidth={11}>
    <path d={`M0 950V330M${LW - 6} 950V${230}M0 900H${LW}M0 640H${LW}M0 600H${LW}M0 400Q${LW * 0.6} 380 ${LW} 270`} strokeWidth={15} />{seq(8).map((i) => { const x = 44 + i * 45, ty = 392 - (x / LW) ** 1.7 * 122; return <g key={i}><path d={`M${x} 900V${ty - 44}`} /><path d={`M${x - 12} ${ty - 42}L${x} ${ty - 92}L${x + 12} ${ty - 42}Z`} fill={K} strokeWidth={3} /></g>; })}
    <path d={[70, 160, 250, 340].map((x) => scr(x, 880, 1.15) + scr(x, 880, 1.15, -1)).join('')} strokeWidth={8} /><circle cx={LW - 70} cy={620} r={0} /><circle cx={200} cy={500} r={64} strokeWidth={10} /><circle cx={200} cy={500} r={40} strokeWidth={6} /><path d="M160 500H240M200 460V540" strokeWidth={6} /></g></g>;
  return (
    <AbsoluteFill style={{background: '#cfd3d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#a9b2bc', '#d9d6d2 .5', '#f0cdb0 .8', '#e9c0a0')}{G('sn', '#fff3e0 0 .95', '#ffe3c4 .4 .5', '#ffe3c4 1 0')}{L('fg', 1, '#e3dcd6 0 0', '#e3dcd6 .5 .75', '#e3dcd6 1 0')}{G('fo', '#e9e2dc 0 .85', '#e3dcd6 .5 .5', '#e3dcd6 1 0')}{L('gr', 1, '#8f8f95', '#3a3f4c')}{L('pl', 0, '#1e2430', '#3a4252 .4', '#161b25')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={960} cy={560} r={620} fill="url(#sn)" />
        <g fill="#9aa2ac"><path d="M560 880V470H600V420H1320V470H1360V880Z" /><path d="M540 424L960 250L1380 424Z" /></g><g fill="#b7bcc2">{seq(7).map((i) => <rect key={i} x={620 + i * 104} y={480} width={56} height={400} />)}</g><rect x={560} y={440} width={800} height={34} fill="#aab1ba" />
        <ellipse cx={960 + wave(t, 1) * 120} cy={740} rx={1300} ry={170} fill="url(#fo)" />
        {TP.map((d, i) => <g key={i} transform={`translate(${wave(t, 1, i * 0.2) * 3} 0)`}><path d={d} stroke="#6f7784" strokeWidth={i % 2 ? 6 : 8} fill="none" strokeLinecap="round" /></g>)}
        <path d="M0 860H1920V1080H0Z" fill="url(#gr)" /><path d="M760 860H1160L1500 1080H420Z" fill="#b9b3ae" opacity={0.55} />
        <ellipse cx={960 - wave(t, 1) * 160} cy={870} rx={1400} ry={90} fill="url(#fo)" />
        <Leaf s={-1} /><Leaf s={1} />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${960 + s * 480} 0) scale(${s} 1)`}><rect x={-76} y={330} width={152} height={650} fill="url(#pl)" /><rect x={-96} y={300} width={192} height={36} fill={K} /><rect x={-84} y={270} width={168} height={32} fill={K} /><rect x={-96} y={950} width={192} height={44} fill={K} /><circle cy={216} r={56} fill={K} /><rect x={-54} y={380} width={108} height={500} fill="none" stroke="#4a5364" strokeWidth={5} />
          <path d="M76 480H480M76 900H480" stroke={K} strokeWidth={15} />{seq(9).map((i) => <g key={i}><path d={`M${112 + i * 44} 960V440`} stroke={K} strokeWidth={11} /><path d={`M${100 + i * 44} 444L${112 + i * 44} 396L${124 + i * 44} 444Z`} fill={K} /></g>)}</g>)}
        {LF.map((l, i) => { const u = fr(l.p + t * l.k), a = u * 720 + l.q * 360; return <g key={i} transform={`translate(${-60 + u * 2040} ${l.y + Math.sin(u * TAU * 2 + l.q * 6) * 46}) rotate(${a}) scale(${l.s} ${l.s * (0.4 + 0.6 * Math.abs(Math.sin(u * TAU * 3 + l.q)))})`}><path d="M-26 0Q0 -20 26 0Q0 20 -26 0ZM-36 0H26" fill={i % 3 ? '#c9743a' : '#8a4a2a'} stroke="#6b3418" strokeWidth={2} /></g>; })}
        <ellipse cx={600 + wave(t, 1, 0.3) * 200} cy={1000} rx={1200} ry={110} fill="url(#fo)" opacity={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
