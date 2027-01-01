import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0478BerryWindow: React.FC = () => {
  const t = useT(), X = 1230, Y = 540, L = '#15120f';
  const gl = (d: string, c: string, a: number, r: number, k: any) => { const v = 0.5 + 0.5 * Math.cos(a - t * TAU) * Math.min(1, r / 200 + 0.3), s = 0.5 + 0.5 * wave(t, 2, a / TAU * 3 + r / 300); return <path key={k} d={d} fill={mix(mix(c, '#0a0a14', 0.42), mix(c, '#fff6d8', 0.34), v * 0.8 + s * 0.2)} stroke={L} strokeWidth={9} strokeLinejoin="round" />; };
  const P = (a: number, r: number) => `${f1(X + Math.cos(a) * r)} ${f1(Y + Math.sin(a) * r)}`, N = 12;
  return (
    <Svg bg="#4a4540">
      {ar(10, (j) => ar(11, (i) => { const r = mulberry32(j * 17 + i)(), x = i * 210 - (j % 2 ? 105 : 0), y = j * 112, d = Math.hypot(x + 100 - X, y + 50 - Y) / 1200; return <g key={j + '-' + i}><rect x={x + 3} y={y + 3} width={204} height={106} rx={7} fill={mix(mix('#8a8072', '#6a6258', r), '#1c1814', clamp(d * 0.9))} /><path d={`M${x + 10} ${y + 8}h190`} stroke="#fff" strokeWidth={4} opacity={0.12} /><path d={`M${f1(x + 20 + r * 100)} ${y + 40}l${f1(20 + r * 40)} 8M${f1(x + 60 + r * 80)} ${y + 76}l30 -5`} stroke="#000" strokeWidth={3} opacity={0.18} /></g>; }))}
      <g opacity={0.5}>{ar(8, (i) => { const a = Math.PI * (0.78 + i * 0.06) + wave(t, 1) * 0.05, c = ['#e24a4a', '#3fae7a', '#f2c75a', '#4f8fd6'][i % 4]; return <path key={i} d={`M${P(a - 0.03, 380)}L${P(a + 0.03, 380)}L${P(a + 0.05, 1500)}L${P(a - 0.05, 1500)}Z`} fill={c} opacity={0.14 + 0.06 * wave(t, 2, i * 0.13)} />; })}</g>
      <circle cx={X} cy={Y} r={486} fill="#a89c88" /><circle cx={X} cy={Y} r={486} fill="url(#sh)" />{ar(24, (i) => <path key={i} d={`M${P(i * TAU / 24, 446)}L${P(i * TAU / 24, 484)}`} stroke="#5c5346" strokeWidth={5} />)}<circle cx={X} cy={Y} r={446} fill={L} />
      {ar(N * 2, (i) => { const a = (i / (N * 2)) * TAU, b = ((i + 1) / (N * 2)) * TAU; return gl(`M${P(a, 372)}A372 372 0 0 1 ${P(b, 372)}L${P(b, 438)}A438 438 0 0 0 ${P(a, 438)}Z`, ['#2f5fb0', '#d6a53a'][i % 2], (a + b) / 2, 400, 'o' + i); })}
      {ar(N, (i) => { const a = (i / N) * TAU, h = TAU / N / 2; return gl(`M${P(a - h, 366)}A366 366 0 0 1 ${P(a + h, 366)}L${P(a, 196)}Z`, '#8fc4e8', a, 300, 'b' + i); })}
      {ar(N, (i) => { const a = (i / N) * TAU, h = TAU / N / 2; return gl(`M${P(a, 196)}L${P(a + h, 366)}L${P(a + h * 2, 196)}Z`, '#f6e6b8', a + h, 260, 'c' + i); })}
      {ar(N, (i) => { const a = (i / N) * TAU, q = (r: number, w: number) => P(a + w / r, r); return <g key={'l' + i}>{gl(`M${q(150, 0)}Q${q(186, -32)} ${q(206, -46)}Q${q(222, -26)} ${q(248, -50)}Q${q(266, -28)} ${q(290, -38)}Q${q(304, -14)} ${q(344, 0)}Q${q(304, 14)} ${q(290, 38)}Q${q(266, 28)} ${q(248, 50)}Q${q(222, 26)} ${q(206, 46)}Q${q(186, 32)} ${q(150, 0)}Z`, ['#2f9a5f', '#1f7a52'][i % 2], a, 250, 'x')}<path d={`M${P(a, 150)}L${P(a, 344)}`} stroke={L} strokeWidth={6} /></g>; })}
      {ar(6, (i) => { const a = (i / 6) * TAU + TAU / 12; return gl(`M${P(a - TAU / 12, 150)}A150 150 0 0 1 ${P(a + TAU / 12, 150)}L${X} ${Y}Z`, ['#e9c25a', '#f2dca0'][i % 2], a, 100, 'p' + i); })}
      {[...ar(6, (i) => [Math.cos(i * TAU / 6) * 84, Math.sin(i * TAU / 6) * 84, 40]), [0, 0, 46]].map(([x, y, r], i) => { const a = Math.atan2(y, x), v = i < 6 ? 0.5 + 0.5 * Math.cos(a - t * TAU) : 0.6 + 0.3 * wave(t, 2); return <g key={'r' + i}><circle cx={f1(X + x)} cy={f1(Y + y)} r={r} fill={mix('#8a0f1f', '#ff5a5a', v)} stroke={L} strokeWidth={9} /><circle cx={f1(X + x - r * 0.3)} cy={f1(Y + y - r * 0.34)} r={r * 0.2} fill="#ffe2d4" opacity={0.85} /></g>; })}
      <g opacity={f1(0.34 + 0.08 * wave(t, 1))}><Glow x={X + Math.cos(t * TAU) * 240} y={Y + Math.sin(t * TAU) * 240} r={460} c="#fff0c0" /></g>
    </Svg>
  );
};
