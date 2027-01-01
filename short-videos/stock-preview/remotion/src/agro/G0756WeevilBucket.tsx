import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Keratan rata: baldi bergantung pada batang, kumbang mendarat di bibir, jatuh, berenang dalam larutan. */
export const G0756WeevilBucket: React.FC = () => {
  const t = useT();
  const We = ({s = 1}: {s?: number}) => <g transform={`scale(${s})`} strokeLinecap="round">{[-26, 2, 30].map((x, i) => <path key={x} d={`M${x} 12l${-9 + i * 8} 26l-12 6`} stroke="#3a120c" strokeWidth={6} fill="none" />)}<ellipse cx={14} rx={50} ry={25} fill="#c93c20" /><path d="M-10 -24Q50 -30 62 2Q50 24 -4 24Z" fill="#a82c16" /><path d="M4 -20Q40 -18 56 2M0 -4Q34 -4 54 6" stroke="#6f1a0c" strokeWidth={4} fill="none" /><ellipse cx={-38} cy={-2} rx={24} ry={20} fill="#e8603a" /><circle cx={-44} cy={-9} r={5} fill="#2c0c06" /><circle cx={-30} cy={-9} r={5} fill="#2c0c06" /><circle cx={-60} cy={-4} r={13} fill="#8a2413" /><circle cx={-63} cy={-8} r={4} fill="#fff" /><path d="M-70 0Q-92 6 -100 26" stroke="#8a2413" strokeWidth={8} fill="none" /><path d="M-84 6l-16 -13" stroke="#3a120c" strokeWidth={4} /></g>;
  const BX = 860, sol = (x: number) => 800 + 6 * Math.sin(TAU * (x / 140 - 2 * t));
  return (
    <Sv bg="#cfeac0">
      <defs><G id="b" c={['#e9f7dc', '#bfe3ab']} /><clipPath id="bk"><path d={`M${BX - 196} 540L${BX - 156} 930H${BX + 156}L${BX + 196} 540Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {R(8, (i) => { const x = i * 270 + 30, s = 0.66 + (i % 2) * 0.16; return <g key={i} transform={`translate(${x} ${900 - (i % 2) * 20}) scale(${s})`} opacity={0.55}><path d="M-34 0L-26 -520H26L34 0Z" fill="#7aa872" />{[-82, -52, -22, 8, 38, 68, 98].map((a, k) => <g key={k} transform={`translate(0 -520) rotate(${a + 2.5 * wave(t, 1, i * 0.2 + k * 0.1)})`}><path d="M0 0Q20 -170 90 -300" stroke="#5f9a5c" strokeWidth={15} fill="none" />{R(9, (q) => <path key={q} d={`M${3 + q * q * 1.1} ${-40 - q * 30}l60 20M${3 + q * q * 1.1} ${-40 - q * 30}l-44 -40`} stroke="#6fb068" strokeWidth={11} strokeLinecap="round" />)}</g>)}</g>; })}
      <rect y={880} width={W} height={210} fill="#8fc46a" /><path d={wl(-10, W + 10, 90, (x) => 880 - 24 * Math.abs(Math.sin(x / 29))) + 'V940H-10Z'} fill="#8fc46a" /><rect y={990} width={W} height={100} fill="#a8703f" /><rect y={990} width={W} height={15} fill="#7fae52" />
      {/* batang sawit */}
      <path d="M210 1000L250 -20H520L560 1000Z" fill="#8a6a4a" />{R(9, (i) => R(3, (k) => <path key={`${i}${k}`} d={`M${232 - i * 2 + k * 100 + (i % 2) * 46} ${130 + i * 116}l52 -104l54 104q-54 30 -106 0z`} fill={['#a8845c', '#96734e', '#b8946a'][(i + k) % 3]} stroke="#6a4c30" strokeWidth={6} strokeLinejoin="round" />))}<path d="M200 1010L240 -20H170V1010ZM570 1010L530 -20H640V1010Z" fill="none" />
      <path d={`M530 330H${BX}`} stroke="#4a5560" strokeWidth={19} strokeLinecap="round" /><path d="M500 300V370" stroke="#4a5560" strokeWidth={26} strokeLinecap="round" />
      <g transform={`rotate(${1.6 * wave(t, 1)} ${BX} 330)`}>
        <path d={`M${BX} 330V400M${BX - 190} 520L${BX} 400L${BX + 190} 520`} stroke="#4a5560" strokeWidth={9} fill="none" />
        {/* baldi dibelah */}
        <path d={`M${BX - 214} 520L${BX - 170} 950H${BX + 170}L${BX + 214} 520Z`} fill="#c9341f" /><path d={`M${BX - 196} 540L${BX - 156} 930H${BX + 156}L${BX + 196} 540Z`} fill="#ffe3cf" />
        <g clipPath="url(#bk)"><path d={wl(BX - 210, BX + 210, 40, sol) + 'V940H' + (BX - 210) + 'Z'} fill="#f2b04a" /><path d={wl(BX - 210, BX + 210, 40, sol)} stroke="#fff0c4" strokeWidth={8} fill="none" />{R(8, (i) => { const u = fr(t * 2 + i / 8); return <circle key={i} cx={BX - 130 + i * 37} cy={920 - 110 * u} r={7} fill="#ffe3a0" opacity={hp(u)} />; })}{[[-100, 830, 15, 0], [-10, 850, -20, 0.3], [90, 832, 170, 0.6], [40, 896, 30, 0.8], [-80, 900, 200, 0.5]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${BX + x + 9 * wave(t, 1, p)} ${y + 6 * wave(t, 2, p)}) rotate(${a + 9 * wave(t, 2, p)})`}><We s={0.66} /></g>)}</g>
        {/* umpan */}
        <path d={`M${BX} 540V590`} stroke="#4a5560" strokeWidth={6} /><rect x={BX - 24} y={590} width={48} height={74} rx={12} fill="#5aa84a" stroke="#2f6a34" strokeWidth={6} />{R(5, (i) => { const u = fr(t * 2 + i / 5); return <circle key={i} cx={BX} cy={626} r={40 + 190 * u} fill="none" stroke="#5aa84a" strokeWidth={5} strokeDasharray="5 17" strokeLinecap="round" opacity={(1 - u) * 0.8} />; })}
        {/* penutup + corong */}
        <path d={`M${BX - 190} 540L${BX - 70} 620V680H${BX - 48}V606L${BX - 130} 540ZM${BX + 190} 540L${BX + 70} 620V680H${BX + 48}V606L${BX + 130} 540Z`} fill="#8a2413" /><path d={`M${BX - 236} 520H${BX - 120}M${BX + 120} 520H${BX + 236}`} stroke="#8a2413" strokeWidth={30} strokeLinecap="round" /><path d={`M${BX - 90} 516Q${BX} 470 ${BX + 90} 516`} stroke="#8a2413" strokeWidth={24} fill="none" strokeLinecap="round" />
        {/* kumbang jatuh */}
        {[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3), s = i % 2 ? 1 : -1, a = ss(0, 0.35, u), b = ss(0.42, 0.62, u), d = ss(0.6, 0.95, u) ** 1.6, x = mix(mix(s * 620, s * 170, a), s * 104, b), y = mix(mix(300 - 90 * i, 474, a), 556, b) + d * 250, xx = mix(x, s * 14, ss(0.58, 0.75, u)); return <g key={i} transform={`translate(${BX + xx} ${y}) scale(${s > 0 ? 1 : -1} 1) rotate(${u > 0.6 ? 380 * d : -20 * (1 - a)})`} opacity={Math.min(1, u * 9, (1 - u) * 14)}>{u < 0.36 && <path d="M0 -16C-10 -80 40 -110 70 -84C60 -50 30 -20 0 -16Z" fill="#f2c9a0" opacity={0.75} transform={`rotate(${30 * Math.sin(TAU * t * 40)})`} />}<We s={0.72} /></g>; })}
        {R(5, (i) => { const u = fr(t * 6 + 0.1), x = BX - 60 + i * 30; return <circle key={i} cx={x + (i - 2) * 20 * u} cy={796 - 90 * u * (1 - u) * 2.4} r={8 * (1 - u)} fill="#f2b04a" />; })}
      </g>
    </Sv>
  );
};
