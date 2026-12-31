import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran vintaj: bot pukat tunda menarik jala besar penuh sampul di bawah ombak. */
const INK = '#3a2a1c';
const r0 = mulberry32(105);
const MAIL = Array.from({length: 26}, (_, i) => { const u = 0.12 + ((i * 0.618) % 1) * 0.82; return {u, v: (r0() - 0.5) * 1.5, a: r0() * 360, p: r0(), s: 0.75 + r0() * 0.45}; });
const FREE = Array.from({length: 12}, () => ({p: r0(), y: 600 + r0() * 380, a: r0() * 360, s: 0.7 + r0() * 0.4, k: 1}));
const SEA = 440;
const surf = (x: number, t: number, i: number) => SEA + i * 26 + Math.sin(TAU * (x / 320 - t * 2 + i * 0.31)) * (15 - i * 0.8) + Math.sin(TAU * (x / 640 - t + i * 0.17)) * 9;

const Env: React.FC<{s: number; red?: boolean}> = ({s, red}) => (
  <g transform={`scale(${s})`}><rect x={-44} y={-28} width={88} height={56} fill={red ? '#c4512d' : '#f6e8c8'} stroke={INK} strokeWidth={3.4} /><path d="M-44 -28L0 8L44 -28M-44 28L-12 -2M44 28L12 -2" stroke={INK} strokeWidth={3} fill="none" />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M${20 + k * 6} 26L${40 - k} ${10 + k * 4}`} stroke={INK} strokeWidth={1.4} />)}</g>
);

export const Y105TrawlerNet: React.FC = () => {
  const t = useT();
  const bx = 480, by = surf(480, t, 0) - SEA + wave(t, 1) * 6, tilt = wave(t, 2, 0.15) * 2.6;
  const mouth: [number, number] = [930, 690], end: [number, number] = [1790, 850];
  const breathe = 1 + 0.06 * wave(t, 2);
  const net = (u: number, v: number): [number, number] => {
    const w = 188 * Math.sqrt(Math.max(0, 1 - u ** 3.2)) * (0.72 + 0.6 * Math.sin(Math.PI * Math.min(1, u * 1.15))) * breathe;
    const x = mouth[0] + (end[0] - mouth[0]) * u + Math.sin(TAU * (t + u)) * 8, y = mouth[1] + (end[1] - mouth[1]) * u + Math.sin(TAU * (t * 2 - u)) * 14;
    return [x - v * w * 0.27, y + v * w];
  };
  const line = (f: (k: number) => [number, number], n: number) => 'M' + Array.from({length: n + 1}, (_, k) => f(k / n).map((q) => q.toFixed(1)).join(' ')).join('L');
  return (
    <AbsoluteFill style={{background: '#efdcb4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#f8ebcd" /><stop offset=".7" stopColor="#eed8aa" /><stop offset="1" stopColor="#c9a76c" /></radialGradient>
          <linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb0a4" stopOpacity=".5" /><stop offset="1" stopColor="#3f6a68" stopOpacity=".72" /></linearGradient>
          <pattern id="hz" width="12" height="9" patternUnits="userSpaceOnUse"><path d="M0 4.5H12" stroke={INK} strokeWidth="1.3" opacity=".35" /></pattern>
          <pattern id="hd" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 4.5H9" stroke={INK} strokeWidth="2" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />
        {/* langit ukiran */}
        <g transform="translate(1500 190)">{Array.from({length: 40}, (_, i) => <path key={i} transform={`rotate(${i * 9 + wave(t, 1) * 4.5})`} d={`M${96 + (i % 2) * 8} 0H${(i % 2 ? 160 : 210) + wave(t, 2, i / 8) * 10}`} stroke={INK} strokeWidth={2.4} />)}<circle r={82} fill="#f3e0b4" stroke={INK} strokeWidth={4} /><circle r={82} fill="url(#hz)" /></g>
        {[[250, 120, 1], [900, 205, 0.8], [1180, 95, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 24} ${y}) scale(${s})`} stroke={INK} strokeWidth={3.4} fill="#f7ebcf"><path d="M-130 30C-150 0 -100 -20 -84 -8C-70 -50 -10 -50 4 -18C26 -44 84 -30 80 2C116 -4 130 22 116 32Z" /><path d="M-100 20H40M-60 8H20M30 20H96" fill="none" strokeWidth={2} /></g>)}
        {/* bot */}
        <g transform={`translate(${bx} ${SEA + by}) rotate(${tilt})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M120 -60L250 -250M120 -60L180 -290L120 -290M150 -170L-40 -262" fill="none" strokeWidth={9} />
          <path d="M-300 -84C-250 -72 -120 -62 210 -66L238 -80L216 70H-206C-250 40 -286 -20 -300 -84Z" fill="#c4512d" /><path d="M-280 -30C-240 -20 -120 -12 224 -14L214 70H-206C-240 46 -264 10 -280 -30Z" fill={INK} opacity={0.88} />
          <path d="M-120 -66V-190H60V-64Z" fill="#f6e8c8" /><path d="M-136 -190H78L66 -214H-122Z" fill="#c4512d" /><path d="M-30 -66V-190H60V-64Z" fill="url(#hd)" opacity={0.5} />
          {[-100, -44, 12].map((x) => <rect key={x} x={x} y={-168} width={38} height={36} fill="#6d8f88" />)}
          <path d="M-90 -214V-274H-50V-214Z" fill="#3a2a1c" /><path d="M-40 -262V-330L-20 -262" fill="none" strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => { const u = (t * 2 + i / 5) % 1; return <circle key={i} cx={-70 + u * 170} cy={-286 - u * 90} r={14 + u * 34} fill="#f3e2bd" strokeWidth={3} opacity={Math.min(1, u * 6) * (1 - u)} />; })}
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-270 + i * 58} -58V-92`} strokeWidth={4} />)}<path d="M-284 -96C-200 -88 60 -86 214 -92" fill="none" strokeWidth={4} />
        </g>
        {/* air */}
        <path d={'M0 1080V' + surf(0, t, 0) + Array.from({length: 49}, (_, k) => `L${k * 40} ${surf(k * 40, t, 0)}`).join('') + 'V1080Z'} fill="url(#wa)" />
        {Array.from({length: 18}, (_, i) => <path key={i} d={'M' + Array.from({length: 97}, (_, k) => `${k * 20} ${(surf(k * 20, t, i * (0.7 + i * 0.045))).toFixed(1)}`).join('L')} stroke={INK} strokeWidth={i === 0 ? 5 : 2.6 - i * 0.08} fill="none" opacity={i === 0 ? 1 : 0.62 - i * 0.026} strokeDasharray={i ? `${90 + (i * 47) % 130} ${20 + (i * 31) % 60}` : undefined} />)}
        {FREE.map((f, i) => { const u = (f.p + t * f.k) % 1, x = 1960 - u * 1100; return <g key={i} opacity={Math.min(1, u * 10, (1 - u) * 5)} transform={`translate(${x} ${f.y + wave(t, 2, f.p) * 12 - (f.y - 700) * u * 0.5}) rotate(${f.a + 360 * t})`}><Env s={f.s * 0.8} /></g>; })}
        {/* jala */}
        <path d={line((k) => net(k, -1), 30) + 'L' + line((k) => net(1 - k, 1), 30).slice(1) + 'Z'} fill="#20393a" opacity={0.3} />
        {MAIL.map((m, i) => { const [x, y] = net(m.u, m.v * 0.62); return <g key={i} transform={`translate(${x} ${y}) rotate(${m.a + wave(t, 1, m.p) * 22})`}><Env s={m.s} red={i % 6 === 2} /></g>; })}
        <g stroke={INK} fill="none" strokeWidth={3}>
          {Array.from({length: 23}, (_, j) => <path key={j} d={line((k) => net(k, Math.sin(TAU * (k * 1.1 + j / 23)) * 1), 34)} opacity={0.85} />)}
          {[-1, 1].map((v) => <path key={v} d={line((k) => net(k, v), 30)} strokeWidth={6} />)}
          <ellipse cx={mouth[0]} cy={net(0, 0)[1]} rx={38} ry={136 * breathe} strokeWidth={8} transform={`rotate(15 ${mouth[0]} ${mouth[1]})`} />
        </g>
        {[-0.95, 0.95].map((v) => { const n = net(0, v); return <path key={v} d={`M${bx + 232} ${SEA + by - 200 - (v > 0 ? -90 : 0)}Q${bx + 330} ${SEA + 40 + v * 60} ${n[0]} ${n[1]}`} stroke={INK} strokeWidth={5} fill="none" />; })}
        {[0, 1, 2, 3, 4, 5].map((i) => { const n = net(i * 0.12, -1); return <circle key={i} cx={n[0]} cy={n[1] - 6} r={15} fill="#c4512d" stroke={INK} strokeWidth={4} />; })}
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke={INK} strokeWidth={5} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={INK} strokeWidth={2} />
      </svg>
    </AbsoluteFill>
  );
};
