import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Ukiran logam: nimfa dalam kebuk tanah menghisap akar; getah berdenyut, kaki depan menggali, mata berkilat. */
const K = '#2a1b0e', GD = '#e2b45a', r = mulberry32(14);
const HT = R(330, () => ({x: r() * W, y: 330 + r() * 760, l: 18 + r() * 50, a: -24 + r() * 14})).filter((h) => Math.hypot((h.x - 1230) / 470, (h.y - 660) / 300) > 1);
const AR = (x: number, y: number, a: number, b: number, n: number, o = 0) => R(n, (i) => { const k = (i + 1) / (n + 1); return `M${x - a * Math.sqrt(1 - (2 * k - 1) ** 2) * 0.9} ${y - b + 2 * b * k}Q${x} ${y - b + 2 * b * k + 16 + o} ${x + a * Math.sqrt(1 - (2 * k - 1) ** 2) * 0.9} ${y - b + 2 * b * k}`; }).join('');
export const G0664CicadaNymph: React.FC = () => {
  const t = useT();
  const br = 1 + 0.018 * wave(t, 3), dig = 9 * wave(t, 4), gl = 0.5 + 0.5 * wave(t, 2);
  return (
    <Sv bg="#d8b877">
      <defs><G id="p" r c={['#f3dca6', '#dcb976', '#a87f42']} u="0.55 0.5 0.85" /><G id="ch" r c={['#5a3c1e', '#3a2512', '#24160a']} u="0.5 0.45 0.6" /><G id="gd" c={['#ffe9a8', '#e2b45a 1 .4', '#a8742a']} /><pattern id="h" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M0 0V10" stroke={K} strokeWidth="2.6" opacity=".6" /></pattern></defs>
      <rect width={W} height={H} fill="url(#p)" />
      {/* permukaan, pokok */}
      {R(22, (i) => <path key={i} d={`M${(i * 263) % W} ${40 + i * 11}h${90 + (i % 5) * 50}`} stroke={K} strokeWidth={1.6} opacity={0.22} />)}<path d={wl(-10, W + 10, 50, (x) => 300 + 9 * Math.sin(x / 110)) + 'V1090H-10Z'} fill="#b98a4a" /><path d={wl(-10, W + 10, 50, (x) => 300 + 9 * Math.sin(x / 110))} stroke={K} strokeWidth={7} fill="none" />
      {R(64, (i) => { const x = i * 31, s = 6 * wave(t, 2, -x / 900); return <path key={i} d={`M${x} ${304 + 9 * Math.sin(x / 110)}q-3 -22 ${-8 + s} -36m8 36q3 -28 ${6 + s} -46`} stroke={K} strokeWidth={3.5} fill="none" />; })}
      <path d="M1560 306C1580 200 1580 90 1570 -10H1800C1790 100 1800 210 1850 306Z" fill="url(#gd)" stroke={K} strokeWidth={8} />{R(15, (i) => <path key={i} d={`M${1586 + i * 15} -10q${(i % 3) * 5 - 5} 150 ${(i - 6) * 3} 306`} stroke={K} strokeWidth={i > 8 ? 6 : 2.6} fill="none" />)}
      {HT.map((h, i) => <path key={i} d={`M${h.x} ${h.y}l${h.l} ${Math.tan((h.a * Math.PI) / 180) * h.l}`} stroke={K} strokeWidth={2.6} opacity={0.5} />)}
      {/* kebuk */}
      <path d={pa(R(40, (i) => { const a = (i / 40) * TAU; return [1230 + Math.cos(a) * (452 + 14 * Math.sin(5 * a)), 660 + Math.sin(a) * (282 + 12 * Math.sin(7 * a + 1))]; }))} fill="url(#ch)" stroke={K} strokeWidth={10} strokeLinejoin="round" />{R(44, (i) => { const a = (i / 44) * TAU; return <path key={i} d={`M${1230 + Math.cos(a) * 462} ${660 + Math.sin(a) * 292}l${Math.cos(a) * (26 + (i % 3) * 14)} ${Math.sin(a) * (22 + (i % 3) * 12)}`} stroke={K} strokeWidth={6} strokeLinecap="round" />; })}
      {/* akar dengan getah */}
      {['M1700 300C1690 420 1640 470 1560 520C1480 570 1470 640 1490 720C1510 800 1470 900 1380 1090', 'M1630 480C1500 440 1380 450 1240 410C1150 384 1060 400 980 360', 'M1760 300C1800 480 1790 640 1840 800C1870 900 1860 1000 1880 1090'].map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={K} strokeWidth={i === 1 ? 40 : 58} /><path d={d} stroke="url(#gd)" strokeWidth={i === 1 ? 28 : 45} /><path d={d} stroke={K} strokeWidth={i === 1 ? 20 : 30} strokeDasharray="2.5 11" opacity={0.5} /><path d={d} stroke="#fff8dc" strokeWidth={7} strokeDasharray="26 54" strokeDashoffset={-t * 80 * 5} /></g>)}
      {/* nimfa */}
      <g transform={`translate(1210 690) rotate(-7) scale(${br * 1.15})`} stroke={K} strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 62L30 120L74 150M-20 66L-60 122L-24 156M-92 54L-146 102L-120 142" stroke={K} strokeWidth={17} fill="none" /><path d="M60 62L30 120L74 150M-20 66L-60 122L-24 156M-92 54L-146 102L-120 142" stroke={GD} strokeWidth={8} fill="none" />
        <path d="M40 -66C-60 -100 -190 -84 -252 -6C-262 34 -214 58 -150 66C-80 78 0 76 50 60Z" fill="url(#gd)" strokeWidth={7} />{R(8, (i) => <path key={i} d={`M${14 - i * 31} ${-76 + i * i * 1.0}Q${34 - i * 32} 0 ${8 - i * 30} ${70 - i * 1.6}`} strokeWidth={5} fill="none" />)}<path d="M40 -66C-60 -100 -190 -84 -252 -6Q-190 -36 50 -12Z" fill="url(#h)" stroke="none" opacity={0.7} /><path d={AR(-90, 22, 130, 34, 5)} strokeWidth={2.6} fill="none" opacity={0.7} />
        <path d="M30 -66C80 -96 150 -92 176 -50C186 0 166 52 120 66C80 72 44 66 30 50Q6 0 30 -66Z" fill="url(#gd)" strokeWidth={7} /><path d="M70 -76Q50 0 78 64" strokeWidth={5} fill="none" /><path d="M6 -40L-96 -34Q-112 -14 -90 2L10 8Z" fill="#c98f3a" strokeWidth={6} /><path d={R(5, (i) => `M${-84 + i * 4} ${-30 + i * 8}L4 ${-36 + i * 10}`).join('')} strokeWidth={3} fill="none" />
        <path d="M164 -58C206 -66 244 -44 250 -6C250 30 226 54 176 54Q188 0 164 -58Z" fill="url(#gd)" strokeWidth={7} /><path d={R(6, (i) => `M${190 + i * 8} ${-50 + i * 5}q10 46 -4 ${88 - i * 8}`).join('')} strokeWidth={3} fill="none" /><circle cx={214} cy={-34} r={21} fill="#8f2f1a" strokeWidth={6} /><circle cx={208} cy={-41} r={7} fill="#ffe9a8" stroke="none" opacity={0.5 + 0.5 * gl} />
        <path d="M236 40Q262 44 270 20" strokeWidth={9} fill="none" /><g transform={`rotate(${dig} 130 40)`}><path d="M118 44L150 112L232 124" stroke={K} strokeWidth={34} fill="none" /><path d="M118 44L150 112L232 124" stroke={GD} strokeWidth={22} fill="none" /><path d="M226 104L278 110L252 124L276 142L224 142Z" fill={GD} strokeWidth={6} /></g>
        <path d={`M244 -24Q290 -40 ${306 + 4 * wave(t, 3)} -70`} strokeWidth={6} fill="none" /></g>
      <path d="M1496 664Q1490 640 1508 620" stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" />
      {R(9, (i) => { const u = fr(t * 4 + i / 9); return <circle key={i} cx={1470 + 30 * u + (i % 3) * 16} cy={810 + 90 * u * u + (i % 2) * 8} r={8 * (1 - u)} fill={GD} stroke={K} strokeWidth={3} />; })}
      <rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={K} strokeWidth={6} /><rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke={K} strokeWidth={2} />
    </Sv>
  );
};
