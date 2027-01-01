import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const CX = 960, CY = 640, A = 560, B = 230;
const P = (u: number) => { const a = TAU * u; return [CX + A * Math.sin(a), CY + B * Math.sin(2 * a)]; };
const LN = (o: number) => poly(seq(241).map((i) => { const u = i / 240, p = P(u), q = P(u + 0.002), L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] - ((q[1] - p[1]) / L) * o, p[1] + ((q[0] - p[0]) / L) * o]; }));
const L1 = LN(-7), L2 = LN(7), L3 = LN(0);
const BOOT = 'M-52 -36C-50 -80 -56 -130 -62 -176Q-34 -190 6 -180C4 -140 10 -110 30 -92C60 -78 92 -74 104 -50C108 -40 106 -36 102 -34H-52Z';
const Skate: React.FC<{c: string}> = ({c}) => <g strokeLinejoin="round" strokeLinecap="round"><path d={BOOT} fill="#ffffff" stroke={c} strokeWidth={6} /><path d="M-62 -176Q-34 -190 6 -180L4 -158Q-30 -166 -60 -156Z" fill="#dcebf6" stroke={c} strokeWidth={5} /><path d="M-52 -50C-20 -46 60 -50 102 -42" stroke="#b9d3e6" strokeWidth={6} fill="none" /><path d="M8 -150L34 -140M8 -130L38 -118M14 -112L46 -98M26 -98L56 -84" stroke="#e5596a" strokeWidth={5} /><path d="M34 -140Q60 -160 62 -138Q56 -126 34 -138Q28 -116 44 -112" stroke="#e5596a" strokeWidth={4.5} fill="none" /><path d="M-52 -34H102V-24H-52Z" fill={c} /><path d="M-36 -24V-8M-10 -24V-8M50 -24V-8M78 -24V-8" stroke={c} strokeWidth={8} /><path d="M-62 -6H96Q116 -8 120 -22Q124 0 104 4H-58Q-66 2 -62 -6Z" fill="#9fb4c6" stroke={c} strokeWidth={4} /></g>;
export const X0138IceSkates: React.FC = () => {
  const t = useT();

  const c = '#1f3a5f', sk = (u: number, k: number) => { const p = P(u), q = P(u + 0.003), dx = q[0] - p[0], dy = q[1] - p[1], sp = Math.hypot(dx, dy), d = dx >= 0 ? 1 : -1, nx = -dy / sp, ny = dx / sp, l = 22 * wave(t, 8, k * 0.5), s = 0.94 + ((p[1] - CY) / B) * 0.16, ln = (-dy / sp) * 12 * d, w = Math.max(0.3, Math.abs(dx) / sp); return {x: p[0] + nx * (k ? 26 : -26) + nx * l * 0.3, y: p[1] + ny * (k ? 26 : -26) * 0.7, d, s, ln, w, lift: Math.max(0, l)}; };
  const S2 = [sk(mod(t), 0), sk(mod(t - 0.02), 1)].sort((a, b) => a.y - b.y), hd = mod(t);
  return (
    <Svg bg="#e3eff7">
      <defs><LG id="b" c={['#c6def0', '#e9f3f9 .42', '#f6fafd .6', '#d3e5f2']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><path d="M0 330C240 270 420 320 640 300C900 270 1200 322 1480 296C1680 280 1820 310 1920 300V380H0Z" fill="#ffffff" stroke={c} strokeWidth={3.5} opacity={0.9} />{[[120, 312, 1], [230, 308, 0.7], [420, 314, 0.9], [1460, 302, 1.1], [1610, 300, 0.75], [1760, 306, 1], [1860, 306, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeWidth={4} fill="#eaf4fa" strokeLinejoin="round" opacity={0.85}><path d="M0 -190L34 -120H18L50 -56H26L62 6H-62L-26 -56H-50L-18 -120H-34Z" /><path d="M0 -190L34 -120Q0 -108 -34 -120Z" fill="#fff" /></g>)}
      {seq(7).map((i) => <path key={i} d={`M${300 + i * 220} 250Q${410 + i * 220} 300 ${520 + i * 220} 250`} stroke={c} strokeWidth={2.4} fill="none" opacity={i > 0 && i < 5 ? 0.6 : 0} />)}{seq(21).map((i) => { const u = i / 20, x = 520 + u * 880, y = 250 + Math.abs(Math.sin(u * Math.PI * 4)) * 25, k = 0.5 + 0.5 * wave(t, 3, i * 0.25); return <circle key={i} cx={x} cy={y} r={7} fill={mix('#ffdf9a', '#ffb04a', k)} stroke={c} strokeWidth={2} />; })}
      <ellipse cx={CX} cy={670} rx={900} ry={360} fill="#f7fbfe" stroke={c} strokeWidth={4} /><ellipse cx={CX} cy={672} rx={876} ry={340} fill="none" stroke="#b9d3e6" strokeWidth={3} strokeDasharray="60 20 20 30" />
      {rg(4, 46, (r, i) => { const a = r() * TAU, d = Math.sqrt(r()), x = CX + Math.cos(a) * d * 780, y = 680 + Math.sin(a) * d * 290, L = 50 + r() * 150; return <path key={i} d={`M${x - L / 2} ${y}q${L / 2} ${(r() - 0.5) * 40} ${L} ${(r() - 0.5) * 20}`} stroke="#c9deec" strokeWidth={2.4} fill="none" strokeLinecap="round" />; })}
      <path d={L3} stroke="#dcebf6" strokeWidth={34} fill="none" opacity={0.8} />{[L1, L2].map((d, i) => <g key={i}><path d={d} stroke="#a9c9de" strokeWidth={4} fill="none" opacity={0.6} /><path d={d} pathLength={1} stroke="#3f7fb0" strokeWidth={5.5} fill="none" strokeLinecap="round" strokeDasharray="0.3 0.7" strokeDashoffset={0.3 - hd} /><path d={d} pathLength={1} stroke="#1f5a8f" strokeWidth={6.5} fill="none" strokeLinecap="round" strokeDasharray="0.12 0.88" strokeDashoffset={0.12 - hd} /></g>)}
      {S2.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y})`}><ellipse cx={10} cy={6} rx={88 * s.s * s.w} ry={11} fill="#7fa9c9" opacity={0.4} /><g transform={`translate(0 ${-s.lift * 0.6}) scale(${s.d * s.s * 1.1 * Math.max(0.45, s.w)} ${s.s * 1.1}) rotate(${s.ln})`}><Skate c={c} /></g></g>)}
      {rg(7, 36, (r, i) => { const p = mod(r() + t * 12), q = P(mod(t - 0.005 - p * 0.03)); return <circle key={i} cx={q[0] + (r() - 0.5) * 70} cy={q[1] - p * 50 * r() - 4} r={(3 + r() * 6) * (1 - p)} fill="#fff" stroke="#9fc3dc" strokeWidth={1.6} opacity={1 - p} />; })}
      <Snow t={t} n={70} s={3} r={[2.5, 6]} c="#ffffff" />
    </Svg>
  );
};
