import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** tab mandi pintar mengisi sendiri dengan itik dan buih | air, buih naik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const FB = R(4, 44, (r) => ({x: 330 + r() * 740, r: 26 + r() * 44, p: r(), y: r()})).sort((a, b) => a.y - b.y);
const S0: React.FC = () => {
  const t = useT();
const f = trap(t, 0.04, 0.46, 0.6, 0.95), lv = mix(840, 640, f), run = trap(t, 0.01, 0.06, 0.42, 0.48), bob = wave(t, 4) * 7;
return <>
  <Bg c={['#fff6ec', '#fdebdd']} />{[[1500, 300, 430, 260, '#cfe6ef', 4], [300, 240, 420, 230, '#fbd6c4', 8], [1400, 900, 560, 170, '#d5ead9', 12]].map(([x, y, a, b, c, s], i) => <g key={i}><path d={blob(+x, +y, +a, +b, +s, 0.22, t, 12)} fill={c as string} opacity={0.55} /><path d={blob(+x + 30, +y + 10, +a * 0.8, +b * 0.78, +s + 1, 0.28, t, 12)} fill={c as string} opacity={0.5} /></g>)}
  {N(6).flatMap((j) => N(8).map((i) => <rect key={`${i}${j}`} x={120 + i * 138} y={110 + j * 120} width={128} height={110} rx={10} fill="#a9d0de" opacity={0.1 + ((i * 5 + j * 3) % 4) * 0.035} />))}
  <rect x={470} y={130} width={350} height={330} rx={170} fill="#cfe9f5" opacity={0.9} /><path d="M490 400Q560 330 640 380T800 360V300Q790 150 645 150T490 310Z" fill="#f9c9a8" opacity={0.6} /><circle cx={690} cy={260} r={46} fill="#ffdf9e" opacity={0.9} /><rect x={470} y={130} width={350} height={330} rx={170} fill="none" stroke="#8a9fae" strokeWidth={10} />
  <path d={blob(700, 985, 560, 34, 3, 0.08)} fill="#8a7a72" opacity={0.3} />
  <path d="M1010 600V430Q1010 380 960 380H930Q900 380 900 410V440" stroke="#8c98a4" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M1010 590V432Q1010 388 964 386" stroke="#dfe7ec" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={1046} cy={470} r={20} fill={cm('#7fb6d8', '#f2876a', run)} /><rect x={1010} y={462} width={36} height={14} fill="#8c98a4" />
  <defs><clipPath id="tub"><path d="M250 590H1150C1150 800 1100 930 960 940H440C300 930 250 800 250 590Z" /></clipPath></defs>
  <path d="M250 590H1150C1150 800 1100 930 960 940H440C300 930 250 800 250 590Z" fill="#fffdf9" /><g clipPath="url(#tub)"><rect x={886} y={440} width={28} height={(lv - 430) * (run > 0.02 ? 1 : 0)} fill="#8fcbe8" opacity={0.8 * run} /></g>
  {run > 0.02 && <path d={`M888 440h24l4 ${Math.max(0, 590 - 440)}h-32Z`} fill="#8fcbe8" opacity={0.8 * run} />}
  <g clipPath="url(#tub)"><path d={`M200 ${lv + bob * 0.4}Q450 ${lv - 14 - bob} 700 ${lv}T1200 ${lv - bob * 0.4}V960H200Z`} fill="#8fcbe8" opacity={0.85} /><path d={`M200 ${lv + 26 - bob * 0.4}Q450 ${lv + 10 + bob} 700 ${lv + 26}T1200 ${lv + 26}V960H200Z`} fill="#6fb3da" opacity={0.5} />{N(9).map((i) => { const u = mod(t * 4 + i / 9); return <circle key={i} cx={870 + (i * 17) % 70} cy={lv + 20 + u * 130} r={9 * (1 - u) + 3} fill="#fff" opacity={run * (1 - u) * 0.8} />; })}</g>
  <g transform={`translate(520 ${lv - 48 + bob}) rotate(${5 * wave(t, 4, 0.2)})`}><path d="M-86 20C-104 -20 -82 -26 -60 -8C-40 -18 -18 -16 -8 -22C-30 -60 0 -100 40 -92C76 -86 82 -44 60 -24C92 0 76 56 20 58H-30C-60 58 -78 44 -86 20Z" fill="#ffcf4a" /><path d="M-50 14C-36 36 6 34 18 8C-6 18 -30 2 -50 14Z" fill="#f2b02e" /><path d="M74 -58Q112 -60 104 -42Q88 -32 70 -42Z" fill="#f2804f" /><circle cx={46} cy={-62} r={7} fill="#4a3a30" /><path d="M-60 -2Q-20 -14 0 -18" stroke="#fff0b8" strokeWidth={8} strokeLinecap="round" fill="none" /></g>
  <path d="M250 640C256 800 300 930 440 940H960C1100 930 1144 800 1150 640L1150 600H250Z" fill="#f7efe7" opacity={0.22} /><path d="M268 660C280 800 320 900 440 920" stroke="#e3d3c6" strokeWidth={26} fill="none" opacity={0.7} strokeLinecap="round" />
  <path d="M236 576H1164Q1190 576 1190 598T1164 622H236Q210 622 210 598T236 576Z" fill="#ffffff" stroke="#c9b8ac" strokeWidth={6} /><path d="M360 936Q340 990 300 990M1040 936Q1060 990 1100 990" stroke="#c99a5e" strokeWidth={24} fill="none" strokeLinecap="round" />
  {FB.map((b, i) => { const s = ss(0.35, 0.95, f - b.y * 0.15 + 0.1), y = 596 - b.y * 54 * s + wave(t, 2, b.p) * 5; return s > 0.02 ? <g key={i} opacity={0.94}><circle cx={b.x} cy={y} r={b.r * s} fill={i % 3 ? '#ffffff' : '#eef6fb'} stroke="#bcd8e8" strokeWidth={3} /><path d={`M${b.x - b.r * 0.5 * s} ${y - b.r * 0.2 * s}q${b.r * 0.1 * s} ${-b.r * 0.4 * s} ${b.r * 0.5 * s} ${-b.r * 0.4 * s}`} stroke="#f7c9d8" strokeWidth={4} fill="none" strokeLinecap="round" /></g> : null; })}
  {N(10).map((i) => { const u = mod(t + i / 10), x = 380 + (i * 271) % 760 + 40 * Math.sin(u * 8 + i); return <circle key={i} cx={x} cy={560 - u * 480} r={12 + (i % 4) * 7} fill="#dff1fa" fillOpacity={0.35} stroke="#a9cfe4" strokeWidth={4} opacity={Math.sin(Math.PI * u)} />; })}
  <Gr c="#8a5a3a" o={0.07} n={700} />
</>;
};

export const Z0657SelfFillingBath: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
