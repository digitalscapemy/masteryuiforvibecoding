import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Mikroskop gradien: titis bulat, sporangia lemon bertangkai memancar zoospora berflagela bergelung. */
const r = mulberry32(89), ZO = R(54, (i) => ({g: i % 5, p: r(), a: r() * TAU, q: r(), s: 0.7 + r() * 0.6, k: 1 + Math.floor(r() * 2)})), SPG: [number, number, number, number][] = [[520, 360, -24, 1.1], [900, 520, 18, 1.25], [430, 740, -60, 1], [820, 850, 130, 0.9], [1010, 250, 40, 0.85]];
export const G0789BlightZoospores: React.FC = () => {
  const t = useT();
  const CX = 720, CY = 560;
  return (
    <Sv bg="#0e5f9a">
      <defs><G id="b" r c={['#d3f7e0', '#6fd3d0 1 .35', '#1f8fc4 1 .68', '#0b3f78']} u="0.37 0.5 0.85" /><G id="dp" r c={['#f9ffe0 .75', '#d9fbd0 .4 .6', '#a3ecd9 .3 .9', '#ffffff .85 .985', '#ffffff .2']} /><G id="sp" r c={['#f9ffc4', '#c4ec4a 1 .4', '#7cb82c 1 .8', '#4f8a1f']} u="0.4 0.35 0.75" /><G id="zo" r c={['#fbffd9', '#c9f03c 1 .5', '#6fa81c']} u="0.4 0.35 0.7" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(18, (i) => <circle key={i} cx={(i * 353 + 1000) % W} cy={(i * 217) % H + 14 * wave(t, 1, i * 0.2)} r={24 + (i % 5) * 21} fill="#fff" opacity={0.07} />)}
      <circle cx={CX} cy={CY} r={505 + 4 * wave(t, 2)} fill="url(#dp)" />
      {/* hifa */}
      {SPG.map(([x, y, a, s], i) => { const A = (a + 90) * Math.PI / 180, bx = x + Math.cos(A) * 120 * s, by = y + Math.sin(A) * 120 * s, k = 15 * wave(t, 1, i * 0.2); return <g key={i} fill="none" strokeLinecap="round"><path d={`M${bx} ${by}Q${mix(bx, 660, 0.5) + k} ${mix(by, 1080, 0.4)} ${560 + i * 70} 1100`} stroke="#8fc44a" strokeWidth={24} /><path d={`M${bx} ${by}Q${mix(bx, 660, 0.5) + k} ${mix(by, 1080, 0.4)} ${560 + i * 70} 1100`} stroke="#dff79a" strokeWidth={11} /></g>; })}
      {SPG.map(([x, y, a, s], i) => { const g = 3 * wave(t, 2, i * 0.2); return <g key={i} transform={`translate(${x} ${y}) rotate(${a + g}) scale(${s})`}><path d="M-13 -116C-13 -90 -84 -76 -84 0C-84 76 -24 110 0 124C24 110 84 76 84 0C84 -76 13 -90 13 -116Q0 -126 -13 -116Z" fill="url(#sp)" stroke="#3f7a1c" strokeWidth={6} /><path d="M-56 -30Q-66 10 -46 50" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />{R(9, (k) => { const u = fr(t * 2 + k / 9 + i * 0.2), b = k * 2.4, q = 46 * (1 - ss(0.5, 1, u)) * (0.4 + (k % 3) * 0.3); return <ellipse key={k} cx={Math.cos(b + u * 2) * q} cy={Math.sin(b + u * 2) * q + mix(20, -112, ss(0.5, 1, u))} rx={15} ry={19} fill="#f2ffb0" stroke="#7cb82c" strokeWidth={4} opacity={Math.min(1, u * 7)} />; })}<ellipse cy={-118} rx={17} ry={7} fill="#3f7a1c" /></g>; })}
      {/* zoospora */}
      {ZO.map((z, i) => { const [sx, sy, sa, ss2] = SPG[z.g], u = fr(t * z.k + z.p), A = (sa - 90) * Math.PI / 180, x0 = sx + Math.cos(A) * 130 * ss2, y0 = sy + Math.sin(A) * 130 * ss2, f = (v: number) => { const th = A + (z.q - 0.5) * 2.6 * v + 0.9 * Math.sin(v * 9 + z.a), L = 330 * v ** 0.8 * (0.5 + 0.6 * z.q); let x = x0 + Math.cos(th) * L, y = y0 + Math.sin(th) * L; const d = Math.hypot(x - CX, y - CY); if (d > 440) { const m = (440 + 30 * Math.tanh((d - 440) / 90)) / d; x = CX + (x - CX) * m; y = CY + (y - CY) * m; } return [x, y]; }, p = f(u), p2 = f(Math.min(1, u + 0.01)), an = Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 57.3, w = TAU * (14 * t + z.a); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${an}) scale(${z.s})`} opacity={Math.min(1, u * 9, (1 - u) * 6)}><path d={'M-9 9' + R(7, (k) => `L${-20 - k * 13} ${13 + 13 * Math.sin(w - k * 0.9) * (k / 6)}`).join('')} stroke="#f9ffe0" strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={'M9 9' + R(7, (k) => `L${20 + k * 11} ${13 + 11 * Math.sin(w - k * 0.9) * (k / 6)}`).join('')} stroke="#f9ffe0" strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M24 2C24 -18 -10 -22 -22 -6C-28 8 -10 18 0 12C10 20 24 16 24 2Z" fill="url(#zo)" stroke="#4f8a1f" strokeWidth={4} /><circle cx={-2} cy={-4} r={5} fill="#4f8a1f" opacity={0.7} /></g>; })}
      <path d={`M${CX - 400} ${CY - 220}Q${CX - 330} ${CY - 370} ${CX - 170} ${CY - 430}`} stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.85} /><circle cx={CX - 104} cy={CY - 455} r={14} fill="#fff" opacity={0.85} /><path d={`M${CX + 330} ${CY + 340}Q${CX + 420} ${CY + 250} ${CX + 455} ${CY + 130}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.5} />
    </Sv>
  );
};
