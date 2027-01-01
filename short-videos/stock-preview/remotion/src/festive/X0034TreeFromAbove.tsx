import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 960, CY = 540, RT = 440;
const LAY = [[330, 26, '#1d5b40', '#2b7a55'], [262, 22, '#236a4a', '#338a60'], [190, 18, '#2b7b56', '#40a071'], [118, 13, '#37906a', '#58b888'], [58, 9, '#4aa87c', '#7fd0a2']] as [number, number, string, string][];
const bough = (R: number, n: number, k: number, s: number) => { const r = mulberry32(s), a = (k / n) * TAU + (r() - 0.5) * 0.1, L = R * (0.92 + r() * 0.12), w = (R * 3.1) / n; let d = `M0 ${w * 0.3}`; const m = 6; for (let i = 1; i <= m; i++) d += `L${L * i / m} ${w * (0.66 - 0.5 * i / m)}L${L * (i - 0.35) / m} ${w * (0.36 - 0.28 * i / m)}`; d += `L${L * 1.05} 0`; for (let i = m; i >= 1; i--) d += `L${L * (i - 0.35) / m} ${-w * (0.36 - 0.28 * i / m)}L${L * i / m} ${-w * (0.66 - 0.5 * i / m)}`; return {d: d + `L0 ${-w * 0.3}Z`, a: (a * 180) / Math.PI, L}; };
const BO = LAY.map(([R, n], l) => seq(n).map((k) => bough(R, n, k, l * 40 + k + 1)));
const GF = [[250, 200, 120, 96, -14, '#2f7d86', '#f6e3b8'], [200, 860, 140, 110, 10, '#e0a33c', '#b8342f'], [1690, 190, 130, 130, 18, '#f3e6cc', '#b8342f'], [1700, 870, 110, 150, -8, '#3a5fa0', '#f3e6cc'], [380, 340, 76, 76, 30, '#f3e6cc', '#2f7d56'], [1560, 740, 84, 70, -28, '#2f7d56', '#f3cf7a']] as [number, number, number, number, number, string, string][];
export const X0034TreeFromAbove: React.FC = () => {
  const t = useT();

  const car = (k: number) => { const a = TAU * t - k * 0.172; return {x: CX + Math.cos(a) * RT, y: CY + Math.sin(a) * RT, r: (a * 180) / Math.PI + 90}; };
  return (
    <Svg bg="#8f2a2a">
      <defs><RG id="b" c={['#b8443a', '#952f2d .6', '#6b1f22']} r={0.72} /><RG id="sh" c={['#2a0a0c 0 .7', '#2a0a0c .7 .35', '#2a0a0c 1 0']} /><RG id="g" c={['#fff2c0 0 .95', '#ffcf6a .3 .5', '#ffcf6a 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(3).map((i) => <rect key={i} x={24 + i * 20} y={24 + i * 20} width={W - 48 - i * 40} height={H - 48 - i * 40} fill="none" stroke={['#e8c98a', '#2f5a5a', '#e8c98a'][i]} strokeWidth={[6, 10, 3][i]} />)}
      {seq(13).map((i) => seq(8).map((j) => (i + j) % 2 === 0 && <path key={`${i}-${j}`} transform={`translate(${120 + i * 140} ${120 + j * 120})`} d="M0 -30L9 -9L30 0L9 9L0 30L-9 9L-30 0L-9 -9Z" fill="#e8c98a" opacity={0.22} />))}
      <circle cx={CX} cy={CY} r={RT + 46} fill="#7a2325" /><circle cx={CX} cy={CY} r={RT + 46} fill="none" stroke="#e8c98a" strokeWidth={4} strokeDasharray="10 12" />
      {seq(76).map((i) => <rect key={i} x={RT - 34} y={-6} width={68} height={12} rx={2} fill="#6a4028" transform={`translate(${CX} ${CY}) rotate(${(i * 360) / 76})`} />)}{[RT - 19, RT + 19].map((r) => <g key={r} fill="none"><circle cx={CX} cy={CY} r={r} stroke="#4c555c" strokeWidth={7} /><circle cx={CX} cy={CY} r={r} stroke="#dfe6ea" strokeWidth={2.5} /></g>)}
      {GF.map(([x, y, w, h, a, c, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} fill="#2a0a0c" opacity={0.4} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={c} /><path d={`M${-w / 2} ${-h / 2}H${w / 2}V${-h / 2 + 7}H${-w / 2}Z`} fill="#fff" opacity={0.25} /><path d={`M0 ${-h / 2}V${h / 2}M${-w / 2} 0H${w / 2}`} stroke={r} strokeWidth={15} />{[45, 135, 225, 315].map((q) => <path key={q} transform={`rotate(${q})`} d="M0 0C14 -20 46 -18 44 0C46 18 14 20 0 0Z" fill={r} stroke="#000" strokeOpacity={0.15} strokeWidth={2} />)}<circle r={10} fill={mix(r, '#ffffff', 0.25)} /></g>)}
      <ellipse cx={CX + 24} cy={CY + 30} rx={390} ry={390} fill="url(#sh)" />
      {LAY.map(([, , a, b], l) => <g key={l} transform={`translate(${CX} ${CY}) rotate(${(l % 2 ? 1 : -1) * 1.6 * wave(t, 1, l * 0.14) + l * 9})`}>{BO[l].map((q, i) => <g key={i} transform={`rotate(${q.a})`}><path d={q.d} fill="#0c2a1e" opacity={0.35} transform="translate(5 7)" /><path d={q.d} fill={i % 2 ? a : mix(a, b, 0.5)} /><path d={`M${q.L * 0.1} 0H${q.L * 0.96}`} stroke={b} strokeWidth={5} strokeLinecap="round" /></g>)}</g>)}
      {rg(9, 34, (r, i) => { const a = i * 2.4, R = 60 + Math.sqrt(i / 34) * 262, c = ['#d23b34', '#f0b73e', '#e9e3d6', '#3d86b8'][i % 4], s = 10 + R * 0.035; return <g key={i} transform={`translate(${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R}) scale(${1 + 0.04 * wave(t, 2, i * 0.1)})`}><circle cx={4} cy={6} r={s} fill="#0c2a1e" opacity={0.5} /><circle r={s} fill={c} /><circle cx={-s * 0.35} cy={-s * 0.35} r={s * 0.28} fill="#fff" opacity={0.85} /></g>; })}
      {rg(11, 60, (r, i) => { const u = i / 60, a = u * TAU * 4, R = 40 + u * 288, k = 0.5 + 0.5 * wave(t, 3, i * 0.25); return <g key={i} transform={`translate(${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R})`}><circle r={22} fill="url(#g)" opacity={k} /><circle r={4.6} fill="#fff8dc" opacity={0.5 + k / 2} /></g>; })}
      <g transform={`translate(${CX} ${CY}) rotate(${t * 72})`}><path d={star(6, 9, 62, 26)} fill="#0c2a1e" opacity={0.5} />{seq(5).map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 0L-20 -26L0 -66Z" fill="#ffe08a" /><path d="M0 0L20 -26L0 -66Z" fill="#e0a02f" /></g>)}</g>
      {seq(5).map((k) => { const c = car(k), e = k === 0, col = ['#2f5a8a', '#d23b34', '#3d8a5a', '#e0a02f', '#d23b34'][k]; return <g key={k} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}><rect x={-32} y={-18} width={70} height={46} rx={6} fill="#2a0a0c" opacity={0.4} />{k > 0 && <rect x={30} y={-3} width={22} height={6} fill="#33393d" />}<rect x={-34} y={-23} width={68} height={46} rx={e ? 12 : 5} fill={col} />{e ? <><rect x={-34} y={-23} width={26} height={46} rx={4} fill="#1f3f66" /><rect x={-30} y={-18} width={18} height={36} rx={3} fill="#d23b34" /><circle cx={18} r={9} fill="#22282c" /><circle cx={18} r={5} fill="#0c0f11" /><path d="M34 -12L46 0L34 12Z" fill="#e0a02f" /><circle cx={2} r={6} fill="#e0a02f" /></> : <><rect x={-28} y={-17} width={56} height={34} rx={3} fill="#3a2418" />{seq(5).map((i) => <rect key={i} x={-26 + i * 10.5} y={-14 + (i % 2) * 12} width={12} height={14} rx={2} fill={['#f3e6cc', '#e0a02f', '#3d86b8', '#d23b34', '#58b888'][(i + k) % 5]} />)}</>}</g>; })}
      {seq(7).map((i) => { const p = mod(t * 10 + i / 7), a = TAU * t - p * 0.3 + 0.03; return <circle key={i} cx={CX + Math.cos(a) * (RT + p * 20)} cy={CY + Math.sin(a) * (RT + p * 20)} r={6 + p * 20} fill="#fff" opacity={(1 - p) * 0.55} />; })}
    </Svg>
  );
};
