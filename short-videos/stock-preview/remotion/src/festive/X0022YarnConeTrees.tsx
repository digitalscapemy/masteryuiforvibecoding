import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CO = [{x: 560, h: 520, w: 190, c: '#d9a03a', d: '#8f5f1c', k: 3}, {x: 960, h: 690, w: 240, c: '#3f7d62', d: '#1d4738', k: 4}, {x: 1370, h: 450, w: 175, c: '#e9dcc6', d: '#a8927a', k: 3}], BY = 930;
const Cone: React.FC<{q: typeof CO[0]; t: number; i: number}> = ({q, t, i}) => {
  const n = Math.round(q.h / 15), sway = 0.6 * wave(t, 1, i / 3), p = mod(t * q.k + i * 0.3), a = p * TAU, v = 0.14 + 0.76 * (0.5 - 0.5 * Math.cos(TAU * mod(t + i / 3))), y = -q.h + v * q.h, R = q.w * v + 9;
  const strand = (k: number) => { const u = (k + 0.5) / n, r = q.w * u + 4, yy = -q.h + u * q.h; return `M${-r} ${yy - 7}Q0 ${yy + 30 * u + 14} ${r} ${yy + 5}`; };
  return <g transform={`translate(${q.x} ${BY}) rotate(${sway})`}><ellipse cx={50} cy={6} rx={q.w * 1.25} ry={26} fill="#3b1f16" opacity={0.35} /><path d={`M0 ${-q.h}L${q.w} 0Q0 46 ${-q.w} 0Z`} fill={q.d} />
    {Math.sin(a) < 0 && <path d={`M${Math.cos(a) * R} ${y}Q${Math.cos(a) * R + 220} ${y - 120} ${q.x > 1200 ? 300 : 260} ${30}`} fill="none" stroke={q.d} strokeWidth={6} opacity={0} />}
    {seq(n).map((k) => <g key={k} fill="none" strokeLinecap="round"><path d={strand(k)} stroke={mix(q.c, q.d, 0.35 + 0.25 * Math.sin(k * 2.1))} strokeWidth={17} /><path d={strand(k)} stroke={mix(q.c, '#ffffff', 0.12 + 0.1 * Math.sin(k * 3.7))} strokeWidth={9} transform="translate(0 -3)" /><path d={strand(k)} stroke={q.d} strokeWidth={9} strokeDasharray="2 9" opacity={0.28} transform="translate(0 -1)" /></g>)}
    <path d={`M0 ${-q.h}L${q.w + 6} 0Q${q.w * 0.6} 30 ${q.w * 0.25} 30Z`} fill="#1c0e14" opacity={0.25} />
    {(() => { const w = (b: number) => [Math.cos(b) * R, y + Math.sin(b) * R * 0.2]; const e = w(Math.max(0, a)); return <g fill="none" strokeLinecap="round"><path d={poly(seq(15).map((k) => w(a * (k / 14) * 0.5)).slice(0, 1), false)} /><path d={poly(seq(20).map((k) => w(Math.PI * k / 19)), false)} stroke={mix(q.c, '#ffffff', 0.3)} strokeWidth={10} /><circle cx={e[0]} cy={e[1]} r={9} fill={mix(q.c, '#ffffff', 0.3)} stroke="none" opacity={Math.sin(a) > -0.1 ? 1 : 0} /></g>; })()}
    {[[0.35, -0.3, '#c9413a'], [0.52, 0.34, '#f7f0e2'], [0.7, -0.42, '#f7f0e2'], [0.78, 0.2, '#c9413a']].map(([u, s, c], k) => <g key={k} transform={`translate(${+s * q.w * +u * 1.7} ${-q.h + +u * q.h})`}><circle r={17} fill={mix(c as string, '#4a1f1a', 0.35)} cx={3} cy={4} /><circle r={16} fill={c as string} />{seq(14).map((j) => <path key={j} transform={`rotate(${j * 25.7})`} d="M0 -6V-20" stroke={mix(c as string, '#ffffff', j % 2 ? 0.35 : 0)} strokeWidth={4} strokeLinecap="round" />)}</g>)}
    <g transform={`translate(0 ${-q.h - 26}) rotate(${6 * wave(t, 2, i / 3)})`}><path d={star(0, 0, 34, 16)} fill="#f2c14e" stroke="#f2c14e" strokeWidth={12} strokeLinejoin="round" /><path d={star(0, 0, 34, 16)} fill="none" stroke="#a8741f" strokeWidth={3} strokeDasharray="7 7" /></g></g>;
};
const Ball: React.FC<{x: number; r: number; c: string; d: string; a: number}> = ({x, r, c, d, a}) => <g transform={`translate(${x} ${BY + 20 - r})`}><ellipse cx={14} cy={r - 2} rx={r * 1.05} ry={12} fill="#3b1f16" opacity={0.35} /><g transform={`rotate(${a})`}><circle r={r} fill={d} />{[0, 62, 124].map((q) => <g key={q} transform={`rotate(${q})`} fill="none">{seq(6).map((k) => <path key={k} d={`M${-r * 0.94 + k * 2} ${(-0.3 + k * 0.13) * r}Q0 ${(-0.62 + k * 0.26) * r} ${r * 0.94 - k * 2} ${(-0.3 + k * 0.13) * r}`} stroke={mix(c, '#ffffff', k % 2 ? 0.16 : 0)} strokeWidth={r * 0.115} strokeLinecap="round" />)}</g>)}</g></g>;
export const X0022YarnConeTrees: React.FC = () => {
  const t = useT();

  const m = 0.5 - 0.5 * Math.cos(TAU * t), bx = 190 + m * 150, b2 = 1700 - m * 110;
  return (
    <Svg bg="#e3b59b">
      <defs><RG id="b" c={['#f7dcc6', '#eab99c .6', '#c98a70']} y={0.35} r={0.8} /><LG id="tb" c={['#a8674a', '#6e3b2a']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(13).map((i) => <path key={i} d={`M${i * 160 - 30} 0V870`} stroke="#fff3e4" strokeWidth={3} opacity={0.25} />)}
      <rect y={868} width={W} height={212} fill="url(#tb)" /><path d={`M0 870H${W}`} stroke="#d9966e" strokeWidth={6} />{[940, 1010].map((y) => <path key={y} d={`M0 ${y}C500 ${y + 12} 1300 ${y - 12} ${W} ${y + 4}`} stroke="#4f2618" strokeWidth={3} fill="none" opacity={0.4} />)}
      <path d={`M${bx + 30} ${BY + 18}C${bx + 130} ${BY + 60} 420 ${BY - 10} 520 ${BY + 20}`} stroke="#d9a03a" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M${b2 - 30} ${BY + 18}C${b2 - 120} ${BY + 70} 1500 ${BY - 10} 1420 ${BY + 22}`} stroke="#e9dcc6" strokeWidth={8} fill="none" strokeLinecap="round" />
      {CO.map((q, i) => <Cone key={i} q={q} t={t} i={i} />)}
      <Ball x={bx} r={74} c="#d9a03a" d="#9a6a20" a={(m * 150 / 74) * 57.3} /><Ball x={b2} r={62} c="#e9dcc6" d="#b39d84" a={(-m * 110 / 62) * 57.3} /><Ball x={1180} r={46} c="#c9413a" d="#7f2422" a={12 * wave(t, 1)} />
      <g transform={`translate(760 ${BY + 62}) rotate(${4 * wave(t, 1)})`}><path d="M-130 0H120M-120 -22L128 10" stroke="#e9c795" strokeWidth={9} strokeLinecap="round" /><circle cx={-136} cy={0} r={10} fill="#c9413a" /><circle cx={-127} cy={-23} r={10} fill="#c9413a" /></g>
    </Svg>
  );
};
