import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Garis generatif: setiap benteng separuh bulan dilukis berlapis; air masuk berderet, hijau merebak. */
const r = mulberry32(33);
const M = R(7, (j) => R(21, (i) => { const k = 0.34 + j * 0.15, y = 330 + 120 * j + 10 * j * j * 0.9; return {x: 960 + (i - 10 + (j % 2) * 0.5) * 300 * k * 1.02, y, k, j, i, a: (r() - 0.5) * 10}; })).flat().filter((m) => m.x > -140 && m.x < W + 140);
const FL = R(40, (i) => ({o: i * 27, a: 6 + r() * 10, f: 200 + r() * 260, p: r() * 6}));
export const G0605HalfMoonBunds: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#c9633a">
      <defs><G id="b" c={['#f6c28a', '#e58a52 1 .22', '#c65a34 1 .55', '#8f3526']} /><G id="wa" c={['#bdf3ef', '#2c9fb0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {FL.map((f, i) => <path key={i} d={wl(-10, W + 10, 60, (x) => 240 + f.o * (0.5 + f.o / 1400) + f.a * Math.sin(x / f.f + f.p + 0.6 * wave(t, 1, i * 0.03)))} fill="none" stroke={i % 2 ? '#7d2c1e' : '#ffd29a'} strokeWidth={1.6 + i * 0.05} opacity={0.34} />)}
      {/* aliran larian air turun */}
      {R(44, (i) => { const x = (i * 97) % W, k = 1 + (i % 2), u = fr(t * k + i * 0.381), y = 300 + 780 * u * u * 0.9 + 60 * u; return <path key={i} d={`M${x} ${y}q${6 * wave(t, 1, i * 0.2)} 20 ${(x - 960) * 0.03} ${20 + 60 * u}`} stroke="#d9fbf7" strokeWidth={2 + 4 * u} strokeLinecap="round" fill="none" opacity={0.55 * hp(u)} />; })}
      {M.map((m, n) => { const u = fr(t - m.j * 0.07 - m.i * 0.011), w = ss(0.02, 0.24, u) * (1 - ss(0.72, 0.98, u)), g = ss(0.18, 0.5, u) * (1 - ss(0.88, 1, u)); return (
        <g key={n} transform={`translate(${m.x} ${m.y}) scale(${m.k} ${m.k * 0.62}) rotate(${m.a})`}>
          {R(6, (q) => <path key={q} d={`M${-150 - q * 7} ${-6 - q * 2}A${150 + q * 7} ${150 + q * 7} 0 0 0 ${150 + q * 7} ${-6 - q * 2}`} fill="none" stroke={['#5e1d14', '#7d2c1e', '#ffd9a6', '#f2a765', '#d97844', '#7d2c1e'][q]} strokeWidth={q === 2 ? 9 : 6} strokeLinecap="round" />)}
          <path d="M-140 0A140 140 0 0 0 140 0Z" fill="#7a2c1d" opacity={0.6} />
          <g transform={`translate(0 ${138 * (1 - w)}) scale(${0.3 + 0.7 * w} ${w})`}><path d="M-140 0A140 140 0 0 0 140 0Z" fill="url(#wa)" opacity={0.9} /></g>
          {R(4, (q) => <path key={q} d={`M${-110 + q * 18} ${20 + q * 26}Q0 ${34 + q * 26 + 8 * wave(t, 2, q * 0.2)} ${110 - q * 18} ${20 + q * 26}`} stroke="#effffd" strokeWidth={4} fill="none" opacity={0.7 * w} />)}
          {R(11, (q) => { const a = Math.PI * (0.06 + (0.88 * q) / 10), x = Math.cos(a) * 126, y = Math.sin(a) * 122; return <g key={q} transform={`translate(${x} ${y}) scale(${g} ${g * 1.6})`}><path d={`M0 0C-26 -16 -26 -50 ${5 * wave(t, 2, q * 0.1)} -62C26 -50 26 -16 0 0Z`} fill={q % 2 ? '#5fae4c' : '#2f7d3c'} stroke="#173f22" strokeWidth={3} /><path d="M0 4V-44" stroke="#c9ef8f" strokeWidth={3} /></g>; })}
        </g>); })}
    </Sv>
  );
};
