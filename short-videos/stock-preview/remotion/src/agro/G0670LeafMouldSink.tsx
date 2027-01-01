import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Kolaj: daun turun satu kala penuh; saiz mengecil dan warna gelap ikut kedalaman, jadi serpih humus. */
const r = mulberry32(20), LV = R(170, (i) => ({x: r() * 1260 - 20, p: i / 170, a: r() * 360, s: 0.75 + r() * 0.7, k: Math.floor(r() * 4), c: Math.floor(r() * 5), h: R(5, () => [(r() - 0.5) * 70, (r() - 0.5) * 90, 8 + r() * 14])}));
const SH = ['M0 -78C-40 -60 -52 -10 -34 30C-22 58 -8 66 0 84C8 66 22 58 34 30C52 -10 40 -60 0 -78Z', 'M0 -84L-16 -46L-54 -58L-40 -22L-76 -4L-40 14L-46 46L-10 34L0 84L10 34L46 46L40 14L76 -4L40 -22L54 -58L16 -46Z', 'M0 -84C-22 -76 -18 -56 -34 -50C-52 -42 -40 -22 -50 -10C-60 4 -44 16 -46 32C-40 50 -16 40 0 84C16 40 40 50 46 32C44 16 60 4 50 -10C40 -22 52 -42 34 -50C18 -56 22 -76 0 -84Z', 'M0 -80C-64 -60 -62 20 0 84C62 20 64 -60 0 -80Z'];
const CL = [[9, 74, 50], [28, 84, 52], [42, 84, 54], [18, 66, 42], [350, 60, 42]];
export const G0670LeafMouldSink: React.FC = () => {
  const t = useT();
  const items = LV.map((l) => ({...l, u: fr(l.p + t * 1)})).sort((a, b) => b.u - a.u);
  return (
    <Sv bg="#efe3cb">
      <rect width={W} height={H} fill="#f1e6cf" />{R(60, (i) => <path key={i} d={`M${(i * 211) % W} ${(i * 137) % H}l${16 + (i % 4) * 8} ${(i % 5) - 2}`} stroke="#d9c8a6" strokeWidth={3} opacity={0.7} />)}
      {/* lapisan belakang koyak */}
      {[[300, '#c98a4c'], [470, '#8f5a32'], [650, '#5d3a24'], [830, '#33211a']].map(([y, c], i) => { const e = (x: number) => +y + 10 * Math.sin(x / 33 + i * 2) + 6 * Math.sin(x / 11 + i) + 18 * Math.sin(x / 190 + i), xr = (yy: number) => 1290 + 24 * Math.sin(yy / 40 + i) + 9 * Math.sin(yy / 13); const d = wl(-20, 1290, 90, e) + R(20, (k) => { const yy = +y + ((1100 - +y) * (k + 1)) / 20; return `L${xr(yy).toFixed(1)} ${yy.toFixed(1)}`; }).join('') + 'H-20Z'; return <g key={i}><path d={d} fill="#2a1810" opacity={0.22} transform="translate(10 -6)" /><path d={d} fill="#fffaf0" transform="translate(5 -8)" /><path d={d} fill={c as string} /></g>; })}
      {/* daun turun */}
      {items.map((l, i) => { const u = l.u, y = -130 + u * 1330, dc = ss(0.28, 0.85, u), [h, s, li] = CL[l.c], k = l.s * (1.25 - 0.85 * dc), x = l.x + (u < 0.3 ? 30 * Math.sin(u * 22 + l.c) * (1 - u / 0.3) : 0), a = l.a + (u < 0.3 ? 60 * Math.sin(u * 15 + l.k) * (1 - u / 0.3) : 0), col = `hsl(${mix(h > 180 ? h - 360 : h, 20, dc)} ${mix(s, 36, dc)}% ${mix(li, 15, dc)}%)`; return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${k} ${k * (1 - 0.35 * dc)})`}><path d={SH[l.k]} fill="#1c0f0a" opacity={0.3} transform="translate(7 9)" /><path d={SH[l.k]} fill={col} stroke={dc < 0.6 ? '#fff6e6' : 'none'} strokeWidth={4 * (1 - dc)} /><path d="M0 96V-60M0 -24L-26 -42M0 -24L26 -42M0 12L-28 -8M0 12L28 -8M0 44L-18 30M0 44L18 30" stroke={`hsl(${h} 50% ${mix(li + 26, 9, dc)}%)`} strokeWidth={4.5} fill="none" strokeLinecap="round" />{l.h.map((q, j) => <circle key={j} cx={q[0]} cy={q[1] * 0.7} r={q[2] * ss(0.35 + j * 0.06, 0.75, u)} fill={u > 0.6 ? '#33211a' : '#5d3a24'} />)}</g>; })}
      {/* humus bawah + hifa */}
      <path d={wl(-20, 1300, 70, (x) => 990 + 12 * Math.sin(x / 50)) + 'V1100H-20Z'} fill="#1f130e" />{R(90, (i) => <circle key={i} cx={(i * 131) % 1290} cy={960 + ((i * 47) % 120)} r={4 + (i % 5) * 3} fill={i % 3 ? '#2e1d14' : '#4f3626'} />)}
      {R(9, (i) => <path key={i} d={`M${40 + i * 140} 1060q${40 + (i % 3) * 20} ${-60 - (i % 2) * 40} ${90} ${-80}t60 -50`} stroke="#fff3d6" strokeWidth={4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={0.5 - 0.5 * wave(t, 1, i * 0.13)} opacity={0.75} />)}
    </Sv>
  );
};
