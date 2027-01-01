import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Pastel kapur: kotak berbilah putih, pintu membuka tutup, merkuri naik turun, rumput beralun. */
const r = mulberry32(53), GR = R(330, () => ({x: r() * (W + 60) - 30, y: 760 + r() * 330, h: 26 + r() * 60, c: ['#9cc68a', '#7fb07a', '#b9d99a', '#6a9f76'][Math.floor(r() * 4)], p: r()})).sort((a, b) => a.y - b.y), FL = R(44, () => ({x: r() * W, y: 830 + r() * 240, c: ['#ffffff', '#ffd98a', '#f5a9b8', '#b9a9e6'][Math.floor(r() * 4)], p: r(), s: 0.7 + r() * 0.6}));
const HT = R(120, () => ({x: r() * W, y: r() * 700, l: 90 + r() * 260}));
export const G0636LouverScreen: React.FC = () => {
  const t = useT();
  const op = ss(0.05, 0.3, t) * (1 - ss(0.72, 0.95, t)), c = mix(1, -0.72, op), sk = op * (1 - op) * 0 + 60 * hp(Math.min(1, Math.max(0, (1 - c) / 1.72))), T1 = 0.5 + 0.35 * Math.sin(TAU * t - 1.2), T2 = 0.5 + 0.3 * Math.sin(TAU * t - 2.1);
  const X0 = 470, X1 = 930, Y0 = 290, Y1 = 690;
  return (
    <Sv bg="#cfe6e6">
      <defs><G id="sk" c={['#a9cfe0', '#d6ebe4 1 .6', '#f6eecb']} /><G id="wh" h c={['#ffffff', '#eef2ee', '#d3dcdc']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />{HT.map((h, i) => <path key={i} d={`M${h.x} ${h.y}l${h.l} ${-h.l * 0.16}`} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={0.13} />)}
      {[[1250, 210, 1], [1640, 330, 0.75], [180, 190, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#ffffff">{[[-90, 10, 50], [-30, -20, 66], [44, -10, 58], [100, 14, 42]].map(([a, b, q], k) => <circle key={k} cx={a} cy={b} r={q} opacity={0.72} />)}</g>)}
      <path d={wl(-10, W + 10, 40, (x) => 640 - 40 * Math.sin(x / 260 + 2)) + 'V1090H-10Z'} fill="#a8cfae" /><path d={wl(-10, W + 10, 40, (x) => 720 - 22 * Math.sin(x / 180)) + 'V1090H-10Z'} fill="#93c08c" />
      {/* kaki */}
      <path d={`M${X0 + 20} ${Y1}L${X0 - 30} 950M${X1 - 20} ${Y1}L${X1 + 30} 950M${X0 + 90} ${Y1}L${X0 + 70} 900M${X1 - 90} ${Y1}L${X1 - 70} 900`} stroke="#c3cfcf" strokeWidth={26} strokeLinecap="round" /><path d={`M${X0 + 10} ${Y1}L${X0 - 36} 950M${X1 - 26} ${Y1}L${X1 + 24} 950`} stroke="#fff" strokeWidth={10} strokeLinecap="round" /><path d={`M${X0 - 14} 850H${X1 + 14}`} stroke="#dfe7e6" strokeWidth={18} />
      {/* kotak dalam */}
      <path d={`M${X0 - 20} ${Y0 - 20}H${X1 + 20}V${Y1 + 16}H${X0 - 20}Z`} fill="url(#wh)" stroke="#a9bcbc" strokeWidth={5} /><rect x={X0 + 14} y={Y0 + 14} width={X1 - X0 - 28} height={Y1 - Y0 - 28} fill="#7f9c9a" />{R(12, (i) => <path key={i} d={`M${X0 + 14} ${Y0 + 30 + i * 31}H${X1 - 14}`} stroke="#9fb8b4" strokeWidth={13} />)}
      <rect x={X0 + 14} y={Y1 - 50} width={X1 - X0 - 28} height={22} fill="#e8eeea" />
      {[[X0 + 110, T1, '#e8624f'], [X0 + 190, T2, '#4f8fc8']].map(([x, v, k], i) => <g key={i} transform={`translate(${x} 0)`}><rect x={-27} y={Y0 + 46} width={54} height={296} rx={16} fill="#fffdf4" stroke="#a9bcbc" strokeWidth={4} />{R(11, (j) => <path key={j} d={`M10 ${Y0 + 74 + j * 20}h${j % 5 ? 9 : 14}`} stroke="#5f7a7a" strokeWidth={3.5} />)}<rect x={-9} y={Y0 + 66} width={14} height={232} rx={7} fill="#dfe8e6" /><rect x={-6} y={Y0 + 290 - 200 * +v} width={8} height={200 * +v + 16} fill={k as string} /><circle cx={-2} cy={Y0 + 312} r={16} fill={k as string} /></g>)}
      <g transform={`translate(${X0 + 330} ${Y0 + 180})`}><circle r={78} fill="#fffdf4" stroke="#c99a5a" strokeWidth={11} />{R(13, (i) => <path key={i} d="M0 -62V-50" stroke="#5f7a7a" strokeWidth={4} transform={`rotate(${-120 + i * 20})`} />)}<path d="M0 10V-46" stroke="#5f7a7a" strokeWidth={7} strokeLinecap="round" transform={`rotate(${90 * Math.sin(TAU * t - 1.6)})`} /><circle r={9} fill="#c99a5a" /></g>
      {/* pintu berengsel kiri */}
      <g>{(() => { const w = (X1 - X0) * c, e = X0 + w, d = sk; return <g><path d={`M${X0} ${Y0}L${e} ${Y0 - d * 0.35}V${Y1 + d}L${X0} ${Y1}Z`} fill={c > 0 ? '#f4f7f4' : '#dfe7e6'} stroke="#a9bcbc" strokeWidth={6} strokeLinejoin="round" />{R(13, (i) => { const k = (i + 0.7) / 13.4; return <path key={i} d={`M${X0 + w * 0.07} ${mix(Y0, Y1, k)}L${X0 + w * 0.93} ${mix(Y0 - d * 0.33, Y1 + d * 0.95, k)}`} stroke={i % 1 ? '#fff' : '#b9c9c8'} strokeWidth={13} />; })}{R(13, (i) => { const k = (i + 0.7) / 13.4; return <path key={i} d={`M${X0 + w * 0.07} ${mix(Y0, Y1, k) - 8}L${X0 + w * 0.93} ${mix(Y0 - d * 0.33, Y1 + d * 0.95, k) - 8}`} stroke="#ffffff" strokeWidth={9} />; })}<circle cx={X0 + w * 0.965} cy={mix(Y0, Y1, 0.52) + d * 0.3} r={9} fill="#c99a5a" /></g>; })()}</g>
      <path d={`M${X0 - 62} ${Y0 - 14}L${(X0 + X1) / 2} ${Y0 - 92}L${X1 + 62} ${Y0 - 14}V${Y0 + 8}H${X0 - 62}Z`} fill="#fff" stroke="#a9bcbc" strokeWidth={5} strokeLinejoin="round" /><path d={`M${X0 - 40} ${Y0 - 14}L${(X0 + X1) / 2} ${Y0 - 76}`} stroke="#d3dcdc" strokeWidth={9} />
      {GR.map((g, i) => { const s = 9 * wave(t, 2, -g.x / 900 + g.p * 0.15); return <path key={i} d={`M${g.x} ${g.y}q${s * 0.3} ${-g.h * 0.6} ${s + 4} ${-g.h}`} stroke={g.c} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} />; })}
      {FL.map((f, i) => { const s = 7 * wave(t, 2, -f.x / 900 + f.p * 0.15); return <g key={i} transform={`translate(${f.x + s} ${f.y - 50}) scale(${f.s})`}><path d={`M${-s} 50Q0 20 0 0`} stroke="#6a9f76" strokeWidth={5} fill="none" />{R(5, (k) => <circle key={k} cx={Math.cos(k * 1.257) * 11} cy={Math.sin(k * 1.257) * 11} r={9} fill={f.c} />)}<circle r={7} fill="#f0b04a" /></g>; })}
    </Sv>
  );
};
