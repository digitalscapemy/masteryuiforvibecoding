import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** kerak bumi berlapis dengan plat menyelam dan magma | arus perolakan */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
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

const V = [1290, 520];
const S0: React.FC = () => {
  const t = useT();
const fl = (d: string, c: string, w: number, n: number, k = 1) => <path d={d} stroke={c} strokeWidth={w} fill="none" strokeDasharray={`${n * 0.55} ${n * 0.45}`} strokeDashoffset={-t * n * k} strokeLinecap="round" />;
const slab = 'M-40 560C300 560 560 556 700 600C860 660 960 800 1080 1000L1160 1140';
return <>
  <Bg c={['#cfe6ee', '#f6e6cf', '#f6e6cf']} /><circle cx={330} cy={250} r={70} fill="#fff6dc" />
  {N(5).map((i) => { const u = mod(t * 2 + i / 5); return <path key={i} d={blob(V[0] + u * 190, 330 - u * 250, 40 + u * 110, 30 + u * 62, 30 + i, 0.16, t)} fill={cm('#6b5650', '#cbb7aa', u)} opacity={Math.min(1, (1 - u) * 2, u * 9) * 0.85} />; })}
  <rect y={690} width={W} height={400} fill="#a3301f" /><Bg id="mt" c={['#a3301f00', '#a3301f00', '#a3301f00', '#d8502a', '#f2913a']} />
  {[0, 1, 2].map((i) => <g key={i} opacity={0.55}>{fl(`M${180 + i * 40} ${1060 - i * 50}C${160 + i * 60} ${800 + i * 40} ${560 - i * 40} ${760 + i * 50} ${680 - i * 30} ${900 + i * 20}S${420 - i * 20} ${1120} ${180 + i * 40} ${1060 - i * 50}`, '#ffb45e', 12 - i * 2, 120, 4)}{fl(`M${1860 - i * 40} ${1050 - i * 40}C${1880 - i * 50} ${800 + i * 40} ${1500 + i * 20} ${780 + i * 50} ${1420 + i * 30} ${900 + i * 20}S${1640} ${1130} ${1860 - i * 40} ${1050 - i * 40}`, '#ffb45e', 12 - i * 2, 120, 4)}</g>)}
  <path d="M660 560C760 560 820 500 960 500L1180 470L1250 300L1330 300L1420 470L1940 440V760C1700 790 1420 800 1120 830C1010 800 900 640 660 560Z" fill="#8a5a3b" />
  <path d="M960 500L1180 470L1250 300L1330 300L1420 470L1940 440V500L1440 530C1300 560 1100 560 860 560Z" fill="#6f9a4e" /><path d="M1180 470L1250 300H1330L1420 470L1380 520H1210Z" fill="#6b5246" /><path d="M1250 300H1330L1350 344L1318 332L1296 352L1262 330L1236 340Z" fill="#e9703a" />
  {[620, 690].map((y, i) => <path key={i} d={`M${880 + i * 90} ${y}C1200 ${y - 10} 1500 ${y - 30} 1940 ${y - 46}`} stroke={i ? '#70452c' : '#a77350'} strokeWidth={26} fill="none" />)}
  <path d={`M1270 300V560C1270 660 1190 700 1180 800Q1180 850 1220 860H1380Q1420 840 1400 790C1380 700 1310 660 1310 560V300Z`} fill="#ff7a2e" />{fl('M1290 826C1290 760 1290 620 1290 300', '#ffe08a', 16, 90, 8)}
  {N(12).map((i) => { const u = mod(t * 4 + i / 12), a = (i * 2.4) % 1.6 - 0.8; return <circle key={i} cx={V[0] + a * 190 * u} cy={300 - 210 * u + 300 * u * u} r={9 * (1 - u) + 3} fill="#ffb02e" opacity={Math.min(1, u * 9, (1 - u) * 4)} />; })}
  <path d={`M-20 ${470}${N(18).map((i) => `q22 ${-10 - 6 * wave(t, 2, i / 6)} 44 0`).join('')}L820 530C740 560 700 570 660 566L-20 540Z`} fill="#2f83a8" opacity={0.92} />
  <path d={slab} stroke="#3d2c2a" strokeWidth={120} fill="none" /><path d={slab} stroke="#5d4740" strokeWidth={104} fill="none" /><path d={slab} stroke="#7d6258" strokeWidth={30} fill="none" transform="translate(0 -34)" />{[[-20, 9, 30], [-6, 14, 70], [10, 8, 44], [24, 16, 90], [36, 7, 36]].map(([o, w, g], i) => <path key={i} d={slab} stroke={i % 2 ? '#49352f' : '#6e544b'} strokeWidth={w} fill="none" strokeDasharray={`${g * 0.5} ${g * 1.3} ${g * 0.2} ${g * 2}`} strokeDashoffset={-t * g * 4 * Math.round(160 / g) + o} strokeLinecap="round" transform={`translate(${-o * 0.3} ${o})`} />)}
  {N(3).map((i) => { const u = mod(t * 3 + i / 3); return <circle key={i} cx={960} cy={800} r={20 + u * 130} fill="none" stroke="#fff3d0" strokeWidth={7} opacity={0.8 * (1 - u) * Math.min(1, u * 8)} />; })}
  <Gr c="#2a120a" o={0.14} n={600} />
</>;
};

export const Z0631TectonicTwin: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
