import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Line art halus: lima tumbuhan prairi, akar hingga dasar bingkai, denyut air naik, angin menyapu atas. */
const r = mulberry32(44), K = '#1f4a38';
const PL = [[200, 620, 200, 0], [430, 740, 150, 1], [690, 560, 240, 2], [950, 700, 170, 3], [1200, 600, 190, 4]].map(([x, d, w, k]) => ({x, d, w, k, rt: R(26, (i) => { const a = (i / 25 - 0.5) * 2, D = d * (1 - 0.45 * a * a) * (0.72 + r() * 0.32); let px = x + a * 12, y = 330, s = `M${px.toFixed(1)} ${y}`; const n = 7; for (let j = 1; j <= n; j++) { const q = j / n; const nx = x + a * w * (q ** 0.6) + (r() - 0.5) * 26, ny = 330 + D * q; s += `Q${(px + (r() - 0.5) * 14).toFixed(1)} ${((y + ny) / 2).toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`; px = nx; y = ny; } return s; })}));
export const G0654PrairieDeepRoots: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f6f1e0">
      <defs><G id="s" c={['#efe4c6', '#dfcba0 1 .5', '#c9ad7c']} /></defs>
      <rect width={W} height={330} fill="#f6f5e6" /><rect y={330} width={W} height={760} fill="url(#s)" />
      {R(5, (i) => <path key={i} d={wl(-10, W + 10, 50, (x) => 440 + i * 138 + 12 * Math.sin(x / (150 + i * 20) + i * 2))} stroke="#a98a56" strokeWidth={3} strokeDasharray={i % 2 ? '3 15' : '26 12'} fill="none" opacity={0.55} strokeLinecap="round" />)}{R(90, (i) => <path key={i} d={`M${(i * 211) % W} ${360 + ((i * 97) % 700)}l${5 + (i % 4) * 4} ${(i % 3) - 1}`} stroke="#a98a56" strokeWidth={3.4} strokeLinecap="round" opacity={0.5} />)}
      {PL.map((p) => <g key={p.k} fill="none" strokeLinecap="round">{p.rt.map((d, i) => <path key={i} d={d} stroke={K} strokeWidth={i % 5 === 2 ? 4 : 2.2} opacity={0.88} />)}{p.rt.filter((_, i) => i % 3 === 1).map((d, i) => <path key={i} d={d} stroke="#2f9fc8" strokeWidth={6} pathLength={100} strokeDasharray="3 47" strokeDashoffset={t * 100 + i * 11 + p.k * 7} />)}</g>)}
      <path d={wl(-10, W + 10, 80, (x) => 330 + 4 * Math.sin(x / 40))} stroke={K} strokeWidth={7} fill="none" />
      {/* atas: rumput dan bunga */}
      {PL.map((p) => <g key={p.k} stroke={K} fill="none" strokeLinecap="round" strokeLinejoin="round">{R(17, (i) => { const a = (i - 8) / 8, L = 210 - Math.abs(a) * 80 + ((i * 13) % 5) * 9, s = 22 * wave(t, 2, -p.x / 1400 + i * 0.02), x = p.x + a * 100 + s, y = 330 - L; return <g key={i}><path d={`M${p.x + a * 14} 330Q${p.x + a * 30} ${330 - L * 0.6} ${x} ${y}`} strokeWidth={3.4} />{p.k % 2 === 0 && i % 4 === 0 && R(6, (k) => <path key={k} d={`M${x - s * 0.02 * k} ${y + k * 8}l${k % 2 ? 9 : -9} -9`} strokeWidth={3.2} stroke="#8a5a2c" />)}</g>; })}
        {p.k % 2 === 1 && [-50, 6, 56].map((o, i) => { const s = 18 * wave(t, 2, -p.x / 1400 + i * 0.03), x = p.x + o + s, y = 130 - (i % 2) * 34; return <g key={i}><path d={`M${p.x + o * 0.2} 330Q${p.x + o * 0.5} 240 ${x} ${y}`} strokeWidth={4.5} />{R(11, (k) => <path key={k} d={`M${x} ${y}q${(k - 5) * 7} ${4 + Math.abs(k - 5)} ${(k - 5) * 8.4} ${34 - Math.abs(k - 5) * 2}`} stroke="#c0568f" strokeWidth={8} />)}<path d={`M${x - 21} ${y + 2}Q${x} ${y - 46} ${x + 21} ${y + 2}Z`} fill="#c97a2c" strokeWidth={4} /></g>; })}</g>)}
      {R(60, (i) => { const x = 1320 + i * 11, L = 46 + ((i * 37) % 50), s = 12 * wave(t, 2, -x / 1400); return <path key={i} d={`M${x} 330Q${x} ${330 - L * 0.6} ${x + s} ${330 - L}`} stroke={K} strokeWidth={2.6} fill="none" opacity={1 - i / 70} />; })}{R(14, (i) => <path key={i} d={`M${1350 + i * 40} 334q${(i % 3) * 5 - 5} 40 ${(i % 2) * 12 - 6} ${90 - i * 3}`} stroke={K} strokeWidth={2.4} fill="none" opacity={1 - i / 18} />)}
      {/* kupu-kupu kecil */}
      {[0, 0.5].map((o, i) => { const u = TAU * (t + o), x = 700 + 480 * Math.cos(u), y = 90 + 40 * Math.sin(2 * u), f = Math.abs(wave(t, 12, o)); return <g key={i} transform={`translate(${x} ${y})`} stroke={K} strokeWidth={3}><path d={`M0 0Q${-24 * f} -28 ${-26 * f} -6Q${-22 * f} 14 0 6Z`} fill="#f0a83c" /><path d={`M0 0Q${24 * f} -28 ${26 * f} -6Q${22 * f} 14 0 6Z`} fill="#f0a83c" /></g>; })}
    </Sv>
  );
};
