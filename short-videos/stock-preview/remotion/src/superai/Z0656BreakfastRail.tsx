import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** dapur automatik: telur, roti, kopi atas rel | tuang, lompat */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const clay = (d: string, c: string, i?: number | string) => <g key={i}><path d={d} fill={sh(c, -0.25)} transform="translate(5 8)" /><path d={d} fill={c} /><path d={d} fill="none" stroke={sh(c, 0.35)} strokeWidth={6} strokeDasharray="60 400" opacity={0.7} /></g>;
const ro = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}Z`;
const S0: React.FC = () => {
  const t = useT();
const SP = 480, k = mod(t * 4), mv = Math.floor(t * 4) + ss(0.62, 0.98, k), off = mv * SP, up = k < 0.5 ? Math.sin(Math.PI * k / 0.5) : 0, pour = trap(k, 0.08, 0.16, 0.44, 0.54);
return <>
  <Bg c={['#d8f5e6', '#b4e6d0']} />{N(60).map((i) => <rect key={i} x={(i % 12) * 164 - 20} y={Math.floor(i / 12) * 130 + 10} width={152} height={118} rx={14} fill="#c6eedb" opacity={0.8} />)}
  <rect y={650} width={W} height={440} fill="#f6d38a" /><rect y={650} width={W} height={22} fill="#fbe3ad" />
  {clay(ro(150, 690, 330, 16, 8), '#8a98a6', 'h0')}
  {clay(ro(120, 400, 340, 250, 60), '#f2785c', 't')}{clay(ro(170, 384, 240, 30, 14), '#5b4640', 't2')}{N(2).map((i) => <g key={i} transform={`translate(${200 + i * 96} ${380 - 190 * up}) rotate(${(i ? 9 : -9) * up})`}>{clay('M0 0C-22 -14 -18 -64 14 -66C30 -82 62 -82 76 -66C108 -64 110 -14 88 0V60H0Z', '#e0a04e')}<path d="M10 -6C-4 -18 2 -50 24 -50C38 -62 54 -62 66 -50C86 -50 90 -18 78 -6V60H10Z" fill="#f7cf8c" /></g>)}<path d={ro(120, 412, 340, 238, 60)} fill="#f2785c" /><circle cx={290} cy={560} r={30} fill="#fff3df" /><path d={`M290 560L${290 + 20 * Math.sin(TAU * k)} ${560 - 20 * Math.cos(TAU * k)}`} stroke="#5b4640" strokeWidth={8} strokeLinecap="round" /><rect x={172} y={462 + 60 * (1 - up) * 0} width={18} height={70} rx={9} fill="#c8553d" />
  {clay(ro(700, 560, 420, 90, 26), '#5f6f80', 's')}<circle cx={760} cy={606} r={16} fill="#ffcf4d" /><circle cx={820} cy={606} r={16} fill="#ffcf4d" />{N(5).map((i) => <path key={i} d={`M${840 + i * 36} 560q-14 -18 0 -${30 + 8 * wave(t, 12, i / 5)}q14 14 0 ${30 + 8 * wave(t, 12, i / 5)}`} fill="#ff9a3c" />)}
  <g transform={`rotate(${-8 * pulse(k, 0.04, 0.05) + 4 * pulse(k, 0.5, 0.04)} 1120 520)`}>{clay('M800 490H1040Q1034 540 990 540H850Q806 540 800 490Z', '#3e4650', 'p')}{clay(ro(1036, 484, 170, 26, 12), '#8a5a3c', 'ph')}</g>
  <g transform={`translate(920 ${486 - 250 * up}) rotate(${360 * ss(0, 0.5, k)})`}><path d={blob(0, 0, 92, 22, 7, 0.12, t)} fill="#fff8ea" /><path d={blob(0, 4, 92, 18, 7, 0.12, t)} fill="#efe2c8" opacity={0.6} /><ellipse cx={4} cy={-9} rx={32} ry={17} fill="#ffb52e" /><ellipse cx={-4} cy={-14} rx={10} ry={5} fill="#ffe08a" /></g>
  {clay(ro(1410, 330, 330, 320, 50), '#4aa8a0', 'c')}<rect x={1470} y={430} width={210} height={220} rx={24} fill="#2b6a68" />{clay(ro(1540, 420, 70, 44, 12), '#f4f0e6', 'n')}<rect x={1566} y={462} width={18} height={140 * pour} rx={8} fill="#6b3f26" />{clay(ro(1516, 566, 118, 84, 24), '#fff3df', 'm')}<path d="M1634 586q34 2 26 30q-6 16 -28 12" stroke="#fff3df" strokeWidth={13} fill="none" />{N(3).map((i) => { const u = mod(t * 4 + i / 3); return <path key={i} d={`M${1550 + i * 24} ${556 - u * 70}q10 -12 0 -24t0 -24`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * u)} />; })}<circle cx={1460} cy={380} r={15} fill={cm('#ffcf4d', '#ff6a4d', pour)} />
  <rect y={850} width={W} height={60} fill="#5f6f80" /><path d={`M0 880H${W}`} stroke="#8a98a6" strokeWidth={16} strokeDasharray="70 50" strokeDashoffset={-off} />
  {N(7).map((i) => { const x = i * SP - SP * 2 + 290 + mod(off, SP) + Math.floor(off / SP) * 0, a = x > 560, b = x > 1180; return <g key={i} transform={`translate(${x} 850)`}><ellipse cy={6} rx={170} ry={16} fill="#2f3a45" opacity={0.35} /><path d="M-160 -34H160Q140 0 90 0H-90Q-140 0 -160 -34Z" fill="#e6eef0" /><ellipse cy={-34} rx={160} ry={28} fill="#ffffff" /><ellipse cy={-34} rx={118} ry={18} fill="#eef4f4" />{a && <><path d="M-118 -42C-126 -66 -104 -78 -66 -74H10C22 -62 18 -44 4 -38H-100Z" fill="#e0a04e" /><path d="M-104 -46C-108 -62 -92 -68 -60 -66H0C8 -58 4 -48 -4 -44H-92Z" fill="#f7cf8c" /></>}{b && <><ellipse cx={58} cy={-42} rx={78} ry={17} fill="#fff8ea" /><ellipse cx={60} cy={-50} rx={28} ry={14} fill="#ffb52e" /></>}</g>; })}
  <rect y={910} width={W} height={180} fill="#e0b665" /><Gr c="#7a5a2a" o={0.08} n={500} />
</>;
};

export const Z0656BreakfastRail: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
