// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const r = mulberry32(52), SP = rg(30, () => [200 + r() * 1700, 60 + r() * 900, 0.5 + r() * 1.1, r() * 180, r(), 1 + Math.floor(r() * 2)]), CR = [[-330, 330, 1, 0], [-165, 470, 1.25, 1], [0, 620, 1.55, 0], [180, 430, 1.15, 2], [345, 290, 0.95, 1]];
const Gem = ({k, s, ph, t}) => { const a = TAU * (t + ph), P = rg(7, (i) => i); const H1 = k === 0 ? 90 : k === 1 ? 70 : 54, Rr = k === 2 ? 50 : 40, V = P.map((i) => a + i * TAU / 6), F = []; for (let i = 0; i < 6; i++) { const b = V[i], c = V[i + 1], z = Math.cos((b + c) / 2); if (z < 0) continue; const x0 = Rr * Math.sin(b), x1 = Rr * Math.sin(c), l = Math.sin((b + c) / 2); F.push([[[0, 0], [x0, H1 * 0.45], [x1, H1 * 0.45]], 0.85 - 0.5 * l, i], [[[x0, H1 * 0.45], [x1, H1 * 0.45], [0, H1 * 1.7]], 0.55 - 0.45 * l, i + 1]); } return <g transform={`scale(${s})`}><path d={pl([[0, 0], [-Rr, H1 * 0.45], [0, H1 * 1.7], [Rr, H1 * 0.45]])} fill="#d9ecff" opacity={0.6} />{F.map(([q, l, i], n) => <path key={n} d={pl(q)} fill={mix('#8fb4e6', '#ffffff', l)} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" opacity={0.92} />)}{F.filter((_, n) => n % 2).map(([q, , i], n) => <path key={`r${n}`} d={pl([q[0], [(q[0][0] + q[1][0]) / 2, q[0][1]], q[2]])} fill={['#ff9ac0', '#ffe08a', '#8ff0c8', '#9ac8ff', '#d0a8ff', '#ffb98a'][i % 6]} opacity={0.5} />)}<path d="M-9 14l9-9 9 9-9 12Z" fill="#fff" /></g>; };
/** gantungan hablur memantul pelangi ke dinding: hablur berputar, tompok pelangi bergerak. */
export const Z0864PrismMobile: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#fffdf8'], [0.6, '#f4f0ea'], [1, '#dcd7d2']]} /><LG id="rb" h s={[[0, '#ff5a6e', 0], [0.12, '#ff5a6e', 0.85], [0.28, '#ffb347', 0.85], [0.44, '#fff27a', 0.85], [0.6, '#6ef09a', 0.85], [0.76, '#62b8ff', 0.85], [0.9, '#b07aff', 0.8], [1, '#b07aff', 0]]} /><LG id="br" h s={[[0, '#9a6b22'], [0.5, '#ffe29a'], [1, '#9a6b22']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1].map((i) => <path key={i} d={`M${120 + i * 330} -20h250l-420 1120h-250Z`} fill="#fff" opacity={0.6} />)}
        {SP.map(([x, y, s, a, p, k], i) => { const dx = 130 * wave(t, 1, p), dy = 60 * wave(t, 1, p + 0.25), f = 0.62 + 0.38 * wave(t, k, p); return <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${a + 24 * wave(t, 1, p)}) scale(${s * (0.7 + 0.3 * f)} ${s})`} opacity={0.25 + 0.6 * f}><path d="M-62-20Q0-44 62-20L50 22Q0 2-50 22Z" fill="url(#rb)" /></g>; })}
        <rect y={1000} width={W} height={80} fill="#e5dfd8" /><rect y={1000} width={W} height={7} fill="#fff" />
        <g transform="translate(1270 0)"><path d="M0-10V150" stroke="#a97a2c" strokeWidth={5} /><circle cy={150} r={15} fill="url(#br)" />
          <g transform={`rotate(${1.6 * wave(t, 1)} 0 150)`}>{(() => { const sp = 0.9 + 0.1 * wave(t, 1, 0.2); return <g><path d={`M${-345 * sp} 214Q0 110 ${345 * sp} 214`} stroke="url(#br)" strokeWidth={11} fill="none" strokeLinecap="round" />{CR.map(([x, L, s, k], i) => { const X = x * sp, y0 = 162 + (X / 345) ** 2 * 50, sw = 3.4 * wave(t, 2, i * 0.21); return <g key={i} transform={`translate(${X} ${y0}) rotate(${sw})`}><path d={`M0 0V${L - 60}`} stroke="#b8a78e" strokeWidth={2.5} />{rg(3, (j) => <circle key={j} cy={(L - 60) * (0.35 + j * 0.22)} r={8} fill={['#ffe29a', '#cfe4ff', '#ffd0e0'][j]} stroke="#fff" strokeWidth={2} />)}<g transform={`translate(0 ${L - 62})`}><circle r={6} fill="#a97a2c" /><Gem k={k} s={s} ph={i * 0.17} t={t} /></g></g>; })}</g>; })()}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
