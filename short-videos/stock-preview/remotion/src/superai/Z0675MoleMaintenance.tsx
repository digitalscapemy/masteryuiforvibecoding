import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** robot tikus tanah membaiki paip bawah jalan | gali, lampu kepala */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const RK = R(5, 70, (r) => [r() * 1920, 540 + r() * 530, 8 + r() * 22, r()]);
const S0: React.FC = () => {
  const t = useT();
const k = trap(t, 0.06, 0.4, 0.66, 0.96), X = mix(300, 1120, k), Y = 740 + 20 * Math.sin(k * 9), dir = 1 - 2 * ss(0.61, 0.65, t) + 2 * ss(0.965, 0.998, t), fix = ss(0.42, 0.56, t) * (1 - ss(0.93, 1, t)), work = trap(t, 0.4, 0.43, 0.56, 0.6), dig = trap(t, 0.06, 0.1, 0.36, 0.41) + trap(t, 0.66, 0.7, 0.92, 0.96);
return <>
  <Bg c={['#a9dcf0', '#dff2f5', '#fff3dc']} />{N(6).map((i) => <g key={i}><path d={`M${40 + i * 330} 400V${190 + (i * 67) % 110}h${120 + (i % 3) * 40}V400Z`} fill={['#f2b48a', '#8fc0d8', '#f6d68a'][i % 3]} />{N(6).map((j) => <rect key={j} x={62 + i * 330 + (j % 3) * 38} y={220 + (i * 67) % 110 + Math.floor(j / 3) * 54} width={24} height={32} fill="#fff8e6" />)}</g>)}
  {N(3).map((i) => { const x = mod(i * 760 + 2280 * t, 2280) - 200; return <g key={i} transform={`translate(${x} 396)`}><path d="M-90 0V-26Q-90 -44 -68 -46L-40 -84H36L66 -46Q92 -42 92 -24V0Z" fill={['#e8604c', '#f4f6f4', '#3f8f9a'][i]} /><path d="M-30 -74H-4V-46H-50ZM6 -74H30L52 -46H6Z" fill="#26404f" /><circle cx={-50} r={18} fill="#26303a" /><circle cx={54} r={18} fill="#26303a" /></g>; })}
  <rect y={410} width={W} height={34} fill="#56616b" /><path d="M0 427H1920" stroke="#ffd45a" strokeWidth={6} strokeDasharray="60 50" /><rect y={444} width={W} height={60} fill="#a98a66" /><rect y={504} width={W} height={600} fill="#7a5233" /><path d={`M0 660Q480 620 960 670T1920 650V1100H0Z`} fill="#684327" /><path d="M0 900Q480 860 960 910T1920 880V1100H0Z" fill="#543319" />{RK.map((q, i) => <ellipse key={i} cx={q[0]} cy={q[1]} rx={q[2]} ry={q[2] * 0.7} fill={q[3] > 0.5 ? '#936a46' : '#4a2c16'} opacity={0.7} />)}
  <path d={sm([[190, 760], [420, 748], [720, 744], [1010, 742], [1180, 740]])} stroke="#2f1c0e" strokeWidth={210} fill="none" strokeLinecap="round" /><path d="M150 760V430H230V700" fill="#2f1c0e" /><rect x={150} y={424} width={84} height={320} fill="#2f1c0e" /><rect x={136} y={404} width={112} height={14} rx={6} fill="#ffb02e" />
  <path d="M-10 590H1330V1110M1330 590H1940" stroke="#2c5a78" strokeWidth={74} fill="none" /><path d="M-10 590H1330V1110M1330 590H1940" stroke="#4f8fb5" strokeWidth={56} fill="none" /><path d="M-10 574H1940M1314 620V1110" stroke="#8fc6e2" strokeWidth={9} fill="none" /><path d="M-10 596H1330V1110M1330 596H1940" stroke="#bfeaff" strokeWidth={9} fill="none" strokeDasharray="44 36" strokeDashoffset={-t * 80 * 10} />{[200, 600, 1000, 1330, 1700].map((x) => <rect key={x} x={x - 20} y={546} width={40} height={88} rx={8} fill="#2c5a78" />)}
  <g opacity={1 - fix}><path d="M1140 606L1166 620L1152 632L1184 634" stroke="#163042" strokeWidth={9} fill="none" />{N(12).map((i) => { const u = mod(t * 8 + i / 12); return <path key={i} d={`M${1160 + (i - 6) * 9 * u} ${634 + 170 * u * u + 20 * u}v16`} stroke="#bfeaff" strokeWidth={8} strokeLinecap="round" opacity={1 - u} />; })}</g><g opacity={fix}><rect x={1106} y={548} width={112} height={84} rx={12} fill="#ffb02e" /><path d="M1122 566H1202M1122 614H1202" stroke="#b36a10" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" /></g>
  <g transform={`translate(${X} ${Y}) scale(${dir} 1)`}><g transform="translate(0 0)"><path d="M150 -20L470 -110V90Z" fill="#fff0b0" opacity={0.28} /><ellipse cx={-10} cy={92} rx={170} ry={14} fill="#000" opacity={0.3} /><path d="M-170 30C-170 -60 -90 -96 0 -92C90 -90 140 -40 168 0C178 16 168 34 140 42C80 76 -60 86 -120 72Q-170 62 -170 30Z" fill="#8b97a3" /><path d="M-170 30C-170 -60 -90 -96 0 -92C40 -90 70 -80 94 -62C20 -66 -90 -60 -110 74Q-170 62 -170 30Z" fill="#a9b5c0" /><path d="M-70 -74C-50 -140 50 -140 70 -74Z" fill="#ffb02e" /><path d="M-90 -74H96V-60H-90Z" fill="#e08a14" /><circle cx={60} cy={-92} r={17} fill="#fffbe0" /><Gl x={62} y={-92} r={80} c="#fff0b0" /><circle cx={80} cy={-24} r={17} fill="#16222c" /><circle cx={85} cy={-29} r={6} fill="#7df0ff" /><circle cx={172} cy={12} r={19} fill="#ff7f7a" />{[[-90, 74, 0], [90, 60, 0.5]].map(([x, y, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i ? 26 : 16) * wave(t, 20, p) * Math.min(1, dig) - (i ? 50 * work + 10 * work * wave(t, 20) : 0)})`}><path d="M-22 -10H26L62 10L30 14L60 30L24 30L44 46L-10 36Z" fill="#5f6c78" /></g>)}<path d="M-168 30Q-210 20 -216 -8" stroke="#8b97a3" strokeWidth={13} strokeLinecap="round" fill="none" /></g></g>
  {N(14).map((i) => { const u = mod(t * 14 + i / 14); return <circle key={i} cx={X + dir * (170 - u * 130) + (i % 5) * 9} cy={Y + 50 - Math.sin(u * Math.PI) * (60 + (i % 4) * 20)} r={5 + i % 4 * 3} fill="#936a46" opacity={Math.min(1, dig) * (1 - u)} />; })}{N(8).map((i) => { const a = i * 0.8 + t * 90; return <path key={i} d={`M1160 640l${Math.cos(a) * 60} ${Math.abs(Math.sin(a)) * 50}`} stroke="#ffe27a" strokeWidth={5} strokeLinecap="round" opacity={work * (0.5 + 0.5 * wave(t, 30, i / 8))} />; })}
</>;
};

export const Z0675MoleMaintenance: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
