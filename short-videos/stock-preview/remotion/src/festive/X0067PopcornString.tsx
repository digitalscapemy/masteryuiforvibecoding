import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const P = 128;
const Pop: React.FC<{s: number; r: number}> = ({s, r}) => { const L = rg(s, 8, (q, i) => ({a: (i / 8) * TAU + q() * 0.5, d: 26 + q() * 12, R: 24 + q() * 12})); return <g transform={`rotate(${r})`}>{L.map((l, i) => <circle key={i} cx={Math.cos(l.a) * l.d + 3} cy={Math.sin(l.a) * l.d + 6} r={l.R} fill="#d9ba7c" />)}{L.map((l, i) => <circle key={i} cx={Math.cos(l.a) * l.d} cy={Math.sin(l.a) * l.d} r={l.R} fill={i % 3 ? '#fffaea' : '#fbf0d2'} />)}<circle r={26} fill="#fff6df" /><path d="M-20 -6Q-6 -18 8 -8M6 14Q16 4 28 10M-26 16Q-16 10 -8 20" stroke="#e0c284" strokeWidth={5} fill="none" strokeLinecap="round" /><ellipse cx={6} cy={4} rx={12} ry={8} fill="#c98f3a" opacity={0.8} />{L.slice(0, 5).map((l, i) => <ellipse key={i} cx={Math.cos(l.a) * l.d - 8} cy={Math.sin(l.a) * l.d - 9} rx={8} ry={5} fill="#fff" />)}</g>; };
const Cran: React.FC = () => <g><circle cx={4} cy={6} r={42} fill="#6b0f1c" /><circle r={42} fill="url(#cr)" /><ellipse cx={-14} cy={-17} rx={12} ry={7} fill="#fff" opacity={0.85} transform="rotate(-35 -14 -17)" /><circle cx={28} cy={6} r={6} fill="#6b0f1c" /></g>;
export const X0067PopcornString: React.FC = () => {
  const t = useT();

  const f = (x: number) => 420 + 70 * Math.sin((x / 1920) * TAU + TAU * 0.1) * Math.max(0, 1 - x / 1700) + 7 * wave(t, 2, x / 1500), sh = mod(t * 3) * P * 1, NX = 1330 + 20 * wave(t, 3, 0.25);
  const B = seq(14).map((i) => { const x = NX - 250 - i * P + 0 * sh; return {x, i}; });
  const k3 = Math.floor(t * 3 + 1e-9), adv = ss(0.35, 0.95, mod(t * 3));
  return (
    <Svg bg="#9a6a42">
      <defs><LG id="b" c={['#b98558', '#8f5f3a']} /><RG id="cr" c={['#ff7d7a', '#c41f33 .5', '#7a0c1e']} x={0.35} y={0.3} r={0.75} /><RG id="v" c={['#ffe9c0 0 .4', '#ffe9c0 .5 .05', '#1f0d04 1 .6']} x={0.45} y={0.35} r={0.85} /><LG id="nd" c={['#ffffff', '#bcc5cd .5', '#6d7882']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(5).map((i) => <g key={i}><rect y={i * 230 - 20} width={W} height={226} fill={['#a87448', '#b58152', '#9c6a40', '#ad7a4c', '#a06e44'][i]} /><path d={`M0 ${i * 230 + 206}H1920`} stroke="#4a2a14" strokeWidth={6} />{seq(4).map((j) => <path key={j} d={`M0 ${i * 230 + 20 + j * 46}C500 ${i * 230 + 30 + j * 46 + j * 6} 1200 ${i * 230 + 6 + j * 46} 1920 ${i * 230 + 22 + j * 46}`} stroke="#6b4022" strokeWidth={2} fill="none" opacity={0.35} />)}</g>)}
      <rect width={W} height={H} fill="url(#v)" />
      <path d={poly(seq(60).map((i) => [-60 + i * 24, f(-60 + i * 24) + 52]), false)} stroke="#2a1206" strokeWidth={60} fill="none" opacity={0.2} strokeLinecap="round" />
      <path d={poly([...seq(56).map((i) => [-60 + i * 22, f(-60 + i * 22)]), [NX - 60, f(NX - 60)]], false)} stroke="#fff6e2" strokeWidth={7} fill="none" />
      {B.map(({x, i}) => { const id = mod(k3 - i + 300, 3), X = x + (1 - adv) * 0 - P + adv * 0 + 0, xx = X + 0; const px = xx + P - adv * P; return <g key={i} transform={`translate(${px} ${f(px)})`}>{id === 0 ? <Cran /> : <Pop s={id + 2} r={id * 70} />}</g>; })}
      {(() => { const id = mod(k3 + 1, 3), p = mod(t * 3), on = ss(0, 0.35, p), x = NX + 330 + (1 - on) * 420 - on * 210 - adv * (330 - 210 + 250 - 0) * 1, y = f(Math.min(x, NX)) * 1; return <g transform={`translate(${Math.max(x, NX - 250 - 0)} ${p < 0.35 ? y + (1 - on) * -0 : y})`} opacity={1}>{id === 0 ? <Cran /> : <Pop s={id + 2} r={id * 70} />}</g>; })()}
      <g transform={`translate(${NX} ${f(NX)}) rotate(${3 * wave(t, 3)})`}><path d="M-70 6L330 12" stroke="#2a1206" strokeWidth={16} opacity={0.25} transform="translate(6 46)" strokeLinecap="round" /></g>
      <path d={`M${NX - 90} ${f(NX) - 7}Q${NX + 140} ${f(NX) - 8} ${NX + 330} ${f(NX)}Q${NX + 140} ${f(NX) + 8} ${NX - 90} ${f(NX) + 7}Q${NX - 104} ${f(NX)} ${NX - 90} ${f(NX) - 7}Z`} fill="url(#nd)" /><ellipse cx={NX - 76} cy={f(NX)} rx={13} ry={2.6} fill="#3a2414" />
      {rg(9, 17, (r, i) => { const x = [150, 300, 470, 640, 820, 1010, 1190, 1380, 1560, 1740, 1840, 220, 900, 1640, 1460, 1790, 560][i], y = 700 + r() * 90 + (i > 10 ? 130 : 0); return <g key={i} transform={`translate(${x} ${y}) scale(${0.62 + r() * 0.3}) rotate(${6 * wave(t, 1, r())})`}><ellipse cx={10} cy={44} rx={58} ry={16} fill="#2a1206" opacity={0.3} />{i % 3 === 1 ? <Cran /> : <Pop s={i + 7} r={r() * 360} />}</g>; }).slice(0, 11)}
    </Svg>
  );
};
