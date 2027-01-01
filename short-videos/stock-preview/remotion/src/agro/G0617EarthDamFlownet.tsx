import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Garis saintifik: jaring aliran melalui empangan tanah; zarah air meluncur di garis resapan. */
const A = {x: 470, y: 800}, TL = {x: 860, y: 360}, TR = {x: 1010, y: 360}, B = {x: 1530, y: 800};
/** Garis arus j=0..7: parabola dari muka hulu ke saliran kaki. */
const fl = (j: number, u: number) => { const k = j / 7, y0 = mix(446, 786, k ** 0.9), x0 = mix(470 + ((800 - y0) / 440) * 390, 470, 0), xe = mix(1420, 1290, k), x = mix(x0, xe, u), c = (1 - u) ** 0.62; return [x, 800 - (800 - y0) * c * (1 - 0.1 * k) - 2]; };
export const G0617EarthDamFlownet: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#faf4e6">
      <defs><G id="wa" c={['#a9d3ea .9', '#4f97c4 .9']} /><G id="so" c={['#ecd9b4', '#dcbf8c']} /><pattern id="gr" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#c9b894" strokeWidth="1" opacity=".35" /></pattern><pattern id="ht" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V18" stroke="#7a6a4c" strokeWidth="3" /></pattern></defs>
      <rect width={W} height={H} fill="url(#gr)" />
      <rect x={70} y={800} width={1780} height={120} fill="url(#ht)" opacity={0.55} /><path d="M70 800H1850" stroke="#3a3222" strokeWidth={7} />
      <path d={wl(70, 786, 50, (x) => 440 + 4 * Math.sin(TAU * (x / 179 + 2 * t))) + `L${A.x} 798H70Z`} fill="url(#wa)" /><path d={wl(70, 786, 50, (x) => 440 + 4 * Math.sin(TAU * (x / 179 + 2 * t)))} stroke="#1f5f8f" strokeWidth={5} fill="none" /><path d="M250 424l-20 -34h40zM232 452h36M240 464h20" fill="none" stroke="#1f5f8f" strokeWidth={4} />
      {R(5, (i) => <path key={i} d={wl(90, 720 - i * 62, 30, (x) => 500 + i * 58 + 4 * Math.sin(TAU * (x / 210 + t + i * 0.3)))} stroke="#e8f6fd" strokeWidth={3} strokeDasharray="60 50" fill="none" />)}
      <path d={`M${A.x} ${A.y}L${TL.x} ${TL.y}H${TR.x}L${B.x} ${B.y}Z`} fill="url(#so)" stroke="#3a3222" strokeWidth={7} strokeLinejoin="round" />
      {R(90, (i) => { const u = ((i * 61) % 97) / 97, v = ((i * 37) % 89) / 89, y = 790 - v * 410; const x0 = 470 + ((800 - y) / 440) * 390 + 12, x1 = 1530 - ((800 - y) / 440) * 520 - 12; return <circle key={i} cx={mix(x0, x1, u)} cy={y} r={2 + (i % 3)} fill="#a38a5c" opacity={0.55} />; })}
      {/* zon tepu */}
      <path d={pa([...R(31, (i) => fl(0, i / 30)), [470, 798]])} fill="#5aa5cf" opacity={0.28} />
      {/* penapis kaki */}
      <path d="M1280 796L1300 772H1460L1520 796Z" fill="#8a8f92" stroke="#3a3222" strokeWidth={5} />{R(15, (i) => <circle key={i} cx={1304 + i * 13} cy={784 + (i % 2) * 5} r={5} fill="#dfe3e2" />)}
      {/* sama upaya */}
      {R(11, (i) => { const u = (i + 1) / 12; return <path key={i} d={pa(R(8, (j) => fl(j, u + 0.014 * Math.sin(TAU * t + i * 0.5) * hp(j / 7))), '')} fill="none" stroke="#c4502e" strokeWidth={3.6} strokeDasharray="12 8" />; })}
      {R(8, (j) => <path key={j} d={pa(R(41, (i) => fl(j, i / 40)), '')} fill="none" stroke="#1f5f8f" strokeWidth={j ? 4 : 8} />)}
      {R(8, (j) => R(6, (i) => { const u = fr(t * (1 + (j < 4 ? 1 : 0)) + i / 6 + j * 0.13), p = fl(j, u), q = fl(j, Math.min(1, u + 0.01)), a = Math.atan2(q[1] - p[1], q[0] - p[0]); return <g key={`${j}${i}`} transform={`translate(${p[0]} ${p[1]}) rotate(${(a * 180) / Math.PI})`} opacity={Math.min(1, hp(u) * 4)}><path d="M14 0L-10 -11L-4 0L-10 11Z" fill="#0f3e66" stroke="#faf4e6" strokeWidth={2.5} /></g>; }))}
      {/* teras lempung */}
      <path d="M850 798L912 372H958L1020 798Z" fill="#8a5a34" opacity={0.3} stroke="#5d3a1e" strokeWidth={4} strokeDasharray="16 9" />
      {/* air keluar */}
      <path d="M1520 797H1850" stroke="#4f97c4" strokeWidth={10} /><path d="M1520 794H1850" stroke="#e8f6fd" strokeWidth={4} strokeDasharray="30 30" strokeDashoffset={-t * 60 * 7} />
      {/* piezometer */}
      {[[640, 0.18], [1120, 0.55], [1250, 0.72]].map(([x, u], i) => { const p = fl(3, u), h = 30 + 10 * wave(t, 1, i * 0.25); return <g key={i}><rect x={p[0] - 9} y={p[1] - 250 + i * 30} width={18} height={250 - i * 30} fill="#fffdf6" stroke="#3a3222" strokeWidth={4} /><rect x={p[0] - 6} y={p[1] - 150 + i * 26 - h * 0.4} width={12} height={150 - i * 26 + h * 0.4} fill="#4f97c4" /></g>; })}
      <path d="M1720 360V800M1700 360H1740M1700 800H1740M470 868H1530M470 850V886M1530 850V886" stroke="#3a3222" strokeWidth={3.5} /><path d="M1720 360l-8 18h16zM1720 800l-8 -18h16zM470 868l18 -8v16zM1530 868l-18 -8v16z" fill="#3a3222" />
      <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#3a3222" strokeWidth={3} />
    </Sv>
  );
};
