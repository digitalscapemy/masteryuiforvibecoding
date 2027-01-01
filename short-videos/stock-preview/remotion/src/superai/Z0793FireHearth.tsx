import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** api ditahan gelang batu memanaskan perkampungan | api, asap */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const wash = (x: number, y: number, rx: number, ry: number, c: string, s: number, o: number) => <g key={`${x}${s}`}>{N(3).map((j) => <path key={j} d={blob(x, y, rx * (1 - j * 0.16), ry * (1 - j * 0.16), s + j, 0.22)} fill={c} opacity={o} />)}</g>, FL = (sc: number, c: string, sd: number, o: number) => { const w = (k: number, p: number) => 15 * sc * wave(t, k, p + sd * 0.17), h = 400 * sc + 18 * wave(t, 5, sd * 0.3); return <path d={`M${960 - 150 * sc} 790C${960 - 210 * sc + w(4, 0)} ${790 - h * 0.35} ${960 - 110 * sc + w(5, 0.2)} ${790 - h * 0.5} ${960 - 90 * sc + w(4, 0.5)} ${790 - h * 0.78}C${960 - 50 * sc} ${790 - h * 0.62} ${960 - 30 * sc + w(6, 0.1)} ${790 - h * 0.8} ${960 + 10 * sc + w(4, 0.8)} ${790 - h}C${960 + 50 * sc + w(5, 0.3)} ${790 - h * 0.72} ${960 + 70 * sc} ${790 - h * 0.66} ${960 + 100 * sc + w(6, 0.6)} ${790 - h * 0.7}C${960 + 120 * sc + w(4, 0.4)} ${790 - h * 0.45} ${960 + 200 * sc} ${790 - h * 0.3} ${960 + 150 * sc} 790Q960 ${790 + 46 * sc} ${960 - 150 * sc} 790Z`} fill={c} opacity={o} />; };
return <>
  <rect width={W} height={H} fill="#26306a" />{wash(300, 200, 620, 330, '#3a4a98', 3, 0.3)}{wash(1500, 160, 700, 320, '#4a3f8f', 7, 0.3)}{wash(960, 420, 900, 260, '#5a5aa8', 11, 0.22)}{R(4, 70, (r) => [r() * 1920, r() * 480, 1.5 + r() * 3, r()]).map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff4d8" opacity={0.45 + 0.4 * wave(t, 2, s[3])} />)}
  {N(15).map((i) => { const x = i * 142 - 30, h = 260 + (i * 83) % 190, s = 4 * wave(t, 1, i * 0.13); return <g key={i} opacity={0.9}>{N(4).map((j) => <path key={j} d={`M${x - 92 + j * 15} ${720 - j * h * 0.21}Q${x + s * j * 0.5} ${660 - j * h * 0.21} ${x + 92 - j * 15} ${720 - j * h * 0.21}L${x + s} ${720 - h * 0.4 - j * h * 0.21}Z`} fill={['#1a2458', '#202c66', '#18204e'][i % 3]} opacity={0.85} />)}</g>; })}
  <path d="M-20 720Q500 670 960 700T1940 690V1100H-20Z" fill="#2c3a5c" />{wash(960, 880, 900, 170, '#8a5a4a', 21, 0.28)}<Gl x={960} y={740} r={900 + 20 * wave(t, 4)} ry={420} c="#ff9a4a" o={0.5 + 0.05 * wave(t, 5)} />
  <g><path d="M1310 800L1500 500L1700 800Z" fill="#d9734a" /><path d="M1310 800L1500 500L1470 800Z" fill="#f2a05a" /><path d="M1500 500L1700 800L1800 770L1590 490Z" fill="#8f4a52" /><path d="M1440 800L1498 610L1550 800Z" fill="#3a2440" /><path d="M1440 800L1498 610L1480 800Z" fill="#f7c98a" />{wash(1480, 700, 110, 90, '#ffd9a0', 31, 0.14)}<path d="M1500 500V470M1310 800L1270 822M1700 800L1740 824" stroke="#f7e0c0" strokeWidth={5} /></g>
  <g transform="translate(470 800)"><path d="M-150 -30C-150 -50 150 -50 150 -30V20C150 40 -150 40 -150 20Z" fill="#7a4a34" /><ellipse cx={150} cy={-5} rx={22} ry={36} fill="#d9a06a" /><ellipse cx={150} cy={-5} rx={12} ry={21} fill="none" stroke="#9a6440" strokeWidth={4} /><path d="M-120 -20H90M-90 4H110" stroke="#5a3226" strokeWidth={5} strokeLinecap="round" /><path d="M-60 -48h54v-44h-54ZM-6 -82q24 2 22 18t-22 14" fill="#5fb0c0" stroke="#dff2f2" strokeWidth={5} />{N(2).map((i) => <path key={i} d={`M${-46 + i * 22} -104q${10 * wave(t, 2, i * 0.3)} -20 0 -36t0 -34`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} />)}</g>
  <ellipse cx={960} cy={850} rx={330} ry={76} fill="#2a1e30" opacity={0.7} />{N(9).map((i) => { const a = Math.PI + (i + 0.5) / 9 * Math.PI, x = 960 + Math.cos(a) * 280, y = 830 + Math.sin(a) * 52; return <path key={i} d={blob(x, y, 42, 31, i + 40, 0.16)} fill={cm('#6a6a86', '#c98a6a', 0.5)} />; })}
  <path d="M840 830L1090 770M1080 832L830 768M960 840V760" stroke="#5a3226" strokeWidth={34} strokeLinecap="round" /><path d="M846 822L1084 765M1072 824L836 764" stroke="#a8643c" strokeWidth={9} strokeLinecap="round" />
  {FL(1.06, '#ff7a3a', 0, 0.35)}{FL(0.94, '#ff8a3a', 1, 0.75)}{FL(0.72, '#ffb040', 2, 0.85)}{FL(0.48, '#ffdc70', 3, 0.9)}{FL(0.26, '#fff8d8', 4, 0.95)}
  {N(10).map((i) => { const a = (i + 0.5) / 10 * Math.PI, x = 960 + Math.cos(a) * 300, y = 846 + Math.sin(a) * 64, c = ['#8a8aa6', '#75759a', '#9a93a8'][i % 3]; return <g key={i}><path d={blob(x, y, 56, 42, i + 60, 0.15)} fill={c} /><path d={blob(x - (x - 960) * 0.06, y - 15, 36, 18, i + 80, 0.2)} fill="#ffb98a" opacity={0.55 + 0.1 * wave(t, 5, i * 0.2)} /><path d={blob(x + 6, y + 18, 40, 15, i + 90, 0.2)} fill="#3a3a60" opacity={0.35} /></g>; })}
  {N(22).map((i) => { const u = mod(t * 3 + i / 22); return <circle key={i} cx={960 + (mod(i * 0.618) - 0.5) * 220 + 50 * Math.sin(u * 7 + i) * u} cy={640 - u * 520} r={6 * (1 - u) + 1.5} fill="#ffcf7a" opacity={Math.sin(Math.PI * u)} />; })}<Gr c="#fff" o={0.05} n={700} />
</>;
};

export const Z0793FireHearth: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
