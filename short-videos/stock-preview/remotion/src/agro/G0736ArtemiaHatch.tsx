import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Ilustrasi lembut: sista di dasar kon, nauplii muncul dan berenang berdenyut mengikut laluan bergelung. */
const r = mulberry32(36), NA = R(34, (i) => ({x: r() * 2 - 1, p: r(), s: 0.45 + 0.75 * (i / 34), q: r(), a: r()})), CY3 = R(90, () => [r() * 2 - 1, r(), r()]);
export const G0736ArtemiaHatch: React.FC = () => {
  const t = useT();
  const Nau = ({b}: {b: number}) => <g><path d="M0 -34C26 -34 34 -6 22 22C14 48 6 78 0 92C-6 78 -14 48 -22 22C-34 -6 -26 -34 0 -34Z" fill="#ff9a4a" stroke="#d9642c" strokeWidth={5} /><path d="M0 -24C14 -22 18 0 10 24C6 44 2 60 0 70C-4 50 -12 30 -12 8C-14 -12 -8 -24 0 -24Z" fill="#ffd0a0" /><circle cy={-20} r={8} fill="#7a1f1a" />{[-1, 1].map((s) => <g key={s} transform={`rotate(${s * (-10 + 62 * b)} ${s * 20} -10)`}><path d={`M${s * 20} -10C${s * 56} -34 ${s * 90} -30 ${s * 116} 4`} stroke="#f2803c" strokeWidth={12} fill="none" strokeLinecap="round" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${s * (70 + k * 11)} ${-24 + k * 6}l${s * 15} 30`} stroke="#ffb27a" strokeWidth={4} strokeLinecap="round" />)}<path d={`M${s * 20} -18L${s * 50} -58`} stroke="#f2803c" strokeWidth={7} strokeLinecap="round" /><path d={`M${s * 20} 4L${s * 54} 36`} stroke="#f2803c" strokeWidth={7} strokeLinecap="round" /></g>)}</g>;
  return (
    <Sv bg="#e6f4fa">
      <defs><G id="b" c={['#f9fdff', '#d3ecf7 1 .5', '#a3d3ea']} /><G id="w" c={['#dff3fb .7', '#a9dcf0 .8 .5', '#ffd9b4 .95']} /><G id="h" r c={['#fff4e0 .9', '#fff4e0 0']} /><clipPath id="k"><path d="M260 250H1660L1120 1010Q960 1080 800 1010Z" /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={960} cy={900} rx={620} ry={380} fill="url(#h)" />
      <path d="M260 250H1660L1120 1010Q960 1080 800 1010Z" fill="url(#w)" /><g clipPath="url(#k)">
        {R(40, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.381), y = 1010 - 760 * u, h2 = mix(60, 600, u); return <circle key={i} cx={960 + Math.sin(i * 2.4) * h2 * 0.8 + 12 * Math.sin(u * 19)} cy={y} r={7 + (i % 5) * 4} fill="#fff" fillOpacity={0.45} stroke="#fff" strokeWidth={4} opacity={Math.min(1, u * 6, (1 - u) * 8)} />; })}
        {CY3.map((c, i) => { const y = 1052 - c[1] * 96 - (1 - c[0] * c[0]) * 24, x = 960 + c[0] * (150 + (1052 - y) * 0.75), q = 19 + c[2] * 11; return <g key={i} transform={`translate(${x} ${y + 3 * wave(t, 2, c[2])})`}><circle r={q} fill={i % 3 ? '#b8703c' : '#d98f4f'} stroke="#8a4c22" strokeWidth={4} /><path d={`M${-q * 0.5} ${-q * 0.4}Q0 ${-q * 0.9} ${q * 0.4} ${-q * 0.5}`} stroke="#ffd9a8" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
        {/* menetas */}
        {[[840, 960, 0], [1000, 940, 0.35], [1110, 950, 0.7]].map(([x, y, p], i) => { const u = fr(t * 1 + p), o = ss(0.05, 0.25, u), f = ss(0.3, 1, u); return <g key={i} transform={`translate(${x} ${y})`}><g opacity={Math.min(1, (1 - u) * 6)} transform={`translate(${60 * Math.sin(f * 7)} ${-560 * f}) rotate(${20 * Math.sin(f * 9)}) scale(${0.5 + 0.25 * f})`}>{o > 0.1 && <Nau b={0.5 + 0.5 * wave(t, 12, p)} />}</g><path d={`M-40 0A40 40 0 0 0 40 0L${26} ${-9}L${9} 7L${-9} ${-9}L-26 7Z`} fill="#d98f4f" stroke="#8a4c22" strokeWidth={5} strokeLinejoin="round" /><g transform={`rotate(${-95 * o * (1 - ss(0.85, 0.99, u))} -40 0)`}><path d="M-40 0A40 40 0 0 1 40 0L26 -9L9 7L-9 -9L-26 7Z" fill="#e8a560" stroke="#8a4c22" strokeWidth={5} strokeLinejoin="round" /><path d="M-22 -20Q-10 -32 8 -31" stroke="#ffe3bd" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g>; })}
        {NA.map((n, i) => { const a = TAU * (t + n.p), y = 360 + n.q * 470 + 90 * Math.sin(a), k = 1 - (y - 250) / 900, x = 960 + n.x * 560 * k + 60 * Math.sin(TAU * (2 * t + n.a)), b = 0.5 + 0.5 * wave(t, 10 + (i % 3) * 2, n.a); return <g key={i} transform={`translate(${x} ${y - 9 * b}) rotate(${(n.a - 0.5) * 120 + 34 * Math.sin(a + 1)}) scale(${n.s * 0.72})`} opacity={0.5 + 0.5 * n.s}><Nau b={b} /></g>; })}
      </g>
      <path d={wl(262, 1658, 50, (x) => 256 + 6 * Math.sin(TAU * (x / 349 - 2 * t)))} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M240 220L800 1012Q960 1084 1120 1012L1680 220" stroke="#8fc0d9" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M370 320L760 880" stroke="#fff" strokeWidth={19} strokeLinecap="round" opacity={0.8} />
    </Sv>
  );
};
