import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 640, BY = 900, F = 2400;
const HALF = [[0, -700], [112, -520], [62, -520], [190, -330], [112, -330], [270, -96], [36, -96], [36, 0], [120, 0], [120, 30], [0, 30]];
const HO = [[62, -470, 17], [96, -292, 21], [40, -380, 14], [150, -170, 24], [66, -196, 17], [28, -560, 12]];
export const X0044CardboardTree: React.FC = () => {
  const t = useT();

  const a0 = TAU * t + 0.62, lift = 190 * hold(t, 0.12, 0.3, 0.52, 0.7), sl = 0.5 + 0.5 * wave(t, 1);
  const pr = (x: number, y: number, a: number, dy: number) => { const X = Math.cos(a) * x, Z = Math.sin(a) * x, k = F / (F + Z); return [CX + X * k, BY + (y - dy) * k + Z * 0.16 * k]; };
  const hs = [0, 1, 2, 3].map((i) => { const a = a0 + (i * Math.PI) / 2, z = Math.sin(a), B = i % 2, dy = B ? lift : 0, lit = 0.5 + 0.5 * Math.cos(a + 0.9 + (i > 1 ? 0 : 0)); return {i, a, z, B, dy, lit}; }).sort((p, q) => q.z - p.z);
  return (
    <Svg bg="#e8e4da">
      <defs><RG id="b" c={['#fbf9f3', '#e9e4d8 .55', '#c6bda9']} x={0.38} y={0.38} r={0.85} /><LG id="fl" c={['#dcd4c3', '#c9bfa9']} /><RG id="s" c={['#5c4a33 0 .45', '#5c4a33 .6 .14', '#5c4a33 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><rect y={820} width={W} height={260} fill="url(#fl)" opacity={0.85} /><path d={`M0 820H${W}`} stroke="#fff" strokeWidth={3} opacity={0.6} />
      <ellipse cx={CX + 30} cy={BY + 34} rx={360} ry={62} fill="url(#s)" />
      {lift > 2 && <path d={`M${CX} ${BY - 700 - lift}V${BY - 340}`} stroke="#2f8f68" strokeWidth={3} strokeDasharray="12 12" strokeDashoffset={-t * 480} opacity={lift / 190} />}
      {hs.map(({i, a, B, dy, lit}) => { const c = mix(mix('#8f6a42', B ? '#f3efe4' : '#d9b07c', 0.35 + 0.65 * lit), '#6b4b2c', B ? 0 : 0.05), P = HALF.map(([x, y]) => pr(x, y, a, dy)), off = [Math.sin(a) * -7, 2.5]; return <g key={i}><path d={poly(P.map(([x, y]) => [x + off[0], y + off[1]]))} fill={B ? '#b9b09a' : '#7d5a36'} /><path d={poly(P)} fill={c} stroke={mix(c, '#4a3420', 0.3)} strokeWidth={1.4} strokeLinejoin="round" />
        {HO.map(([x, y, r], k) => { const q = seq(18).map((j) => pr(x + Math.cos((j / 18) * TAU) * r, y + Math.sin((j / 18) * TAU) * r, a, dy)); return <path key={k} d={poly(q)} fill={['#2f8f68', '#d95a43', '#e8b548'][(k + i) % 3]} opacity={0.95} />; })}
        {[[0, -640, 60, -536], [0, -470, 120, -350], [0, -280, 190, -118]].map(([x0, y0, x1, y1], k) => <path key={k} d={poly([pr(x0, y0, a, dy), pr(x1, y1, a, dy)], false)} stroke={B ? '#c9bfa6' : '#8f6a42'} strokeWidth={2} strokeDasharray="8 7" opacity={0.7} />)}</g>; })}
      <g transform={`translate(${CX} ${BY - 738 - 110 * hold(t, 0.08, 0.24, 0.58, 0.74) - lift}) scale(${Math.abs(Math.cos(a0)) * 0.72 + 0.28} 1)`}><path d={star(3, 4, 54, 24)} fill="#8a5f1a" /><path d={star(0, 0, 54, 24)} fill="#e8b548" /></g>
      <g transform="translate(1240 920)" opacity={0.95}>{[[0, 0, '#d9b07c', -8], [130, 26, '#f3efe4', 12], [250, -8, '#2f8f68', -20]].map(([x, y, c, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${+r + 3 * wave(t, 1, i * 0.3)}) skewX(-24) scale(1 .5)`}><circle cx={5} cy={9} r={38} fill="#5c4a33" opacity={0.3} /><circle r={38} fill={c as string} /><circle r={12} fill="#c9bfa9" /></g>)}<path d="M330 30l170 -36" stroke="#5c4a33" strokeWidth={9} strokeLinecap="round" opacity={0.85} /><path d="M500 -6l34 -8l-30 -6Z" fill="#8a929a" /></g>
      <rect width={W} height={H} fill="#fff" opacity={0.02 * sl} />
    </Svg>
  );
};
