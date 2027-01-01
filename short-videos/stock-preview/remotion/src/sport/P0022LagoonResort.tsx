import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lagun tropika gaya gouache: nyiur melentur, air berkilau, ikan berenang, pondok rumbia dan green pasir. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Palm: React.FC<{x: number; y: number; h: number; b: number; t: number; p: number; s?: number}> = ({x, y, h, b, t, p, s = 1}) => { const w = 16 * wave(t, 1, p), X = x + b + w, Y = y - h; return <g><path d={`M${x - 15 * s} ${y}Q${x + b * 0.1} ${y - h * 0.5} ${X - 8 * s} ${Y}H${X + 8 * s}Q${x + b * 0.1 + 26 * s} ${y - h * 0.5} ${x + 15 * s} ${y}Z`} fill="#8a5b3c" />{A(12, (i) => { const u = (i + 1) / 13, k = (1 - u) * (1 - u), m = 2 * u * (1 - u), xx = k * x + m * (x + b * 0.1 + 12 * s) + u * u * X, yy = y - h * (u * u + m * 0.5); return <path key={i} d={`M${xx - 11 * s} ${yy}q${11 * s} 7 ${22 * s} 0`} stroke="#c59468" strokeWidth={4 * s} fill="none" />; })}{A(9, (i) => { const g = -Math.PI * 1.12 + (i / 8) * Math.PI * 1.24, L = (190 + (i % 3) * 22) * s, ex = X + Math.cos(g) * L + w, ey = Y + Math.sin(g) * L * 0.55 + 86 * s * Math.abs(Math.cos(g)) + 10, mx = X + Math.cos(g) * L * 0.55, my = Y + Math.sin(g) * L * 0.75 - 34 * s; return <g key={i}><path d={`M${X} ${Y}Q${mx} ${my} ${ex} ${ey}Q${mx + 4} ${my + 44 * s} ${X} ${Y}Z`} fill={['#1f7f5c', '#2f9d6a', '#55b96f'][i % 3]} /><path d={`M${X} ${Y}Q${mx} ${my + 10} ${ex} ${ey}`} stroke="#a9dc8a" strokeWidth={3} fill="none" opacity={0.7} /></g>; })}<circle cx={X - 11 * s} cy={Y + 13 * s} r={13 * s} fill="#7a4a2c" /><circle cx={X + 12 * s} cy={Y + 14 * s} r={13 * s} fill="#945d39" /></g>; };

export const P0022LagoonResort: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#49c9c6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#4db4dd', '#b9e6e6', '#fff1d4']} /><LG id="w" c={['#8fe6d8', '#3ecbc6', '#1596b0', '#0d6d97']} /><LG id="sd" c={['#fff4d6', '#ecd09a']} /></defs><rect width={W} height={520} fill="url(#s)" />
        {A(6, (i) => { const x = fr(t + i * 0.19) * 2700 - 390; return <g key={i} fill="#fffaf0" opacity={0.9}><path d={blob(i + 3, x, 250 + (i % 3) * 66, 220, 44, 11, 0.45)} /><path d={blob(i + 23, x - 20, 222 + (i % 3) * 66, 120, 44, 10, 0.4)} /></g>; })}
        <path d="M0 470Q120 430 300 452L420 470ZM1380 470Q1560 408 1760 440L1920 456V480H1380Z" fill="#4f9d8f" /><rect y={466} width={W} height={614} fill="url(#w)" />
        {A(90, (i) => { const y = 480 + Math.pow(i / 90, 1.5) * 590, x = (i * 389) % W, w = 24 + (y - 470) * 0.24; return <path key={i} d={`M${x + 22 * wave(t, 1, i * 0.13) - w} ${y}q${w * 0.5} ${-w * 0.16} ${w} 0t${w} 0`} stroke="#f2fffb" strokeWidth={2 + (y - 470) / 190} fill="none" strokeLinecap="round" opacity={0.2 + 0.35 * Math.max(0, wave(t, 2, i * 0.27))} />; })}
        {[[240, 760, 150, 40, 3], [420, 960, 210, 54, 8], [1760, 800, 190, 46, 12]].map(([x, y, a, b, k], i) => <path key={i} d={blob(k, x, y, a, b, 11, 0.5)} fill="#0e7f96" opacity={0.5} />)}
        {A(7, (i) => { const g = fr(t + i * 0.06), x = 130 + g * 620, y = 880 + 30 * Math.sin(g * TAU * 2 + i) + (i % 3) * 24; return <path key={i} d={`M${x} ${y}q-18 -13 -38 0l-15 -10l3 10l-3 10l15 -10q20 13 38 0Z`} fill={i % 2 ? '#ffb347' : '#ff7a59'} opacity={0.85 * Math.sin(Math.PI * g)} />; })}
        <path d={blob(5, 1210, 742, 600, 142, 12, 0.18)} fill="#bff3e4" opacity={0.7 + 0.15 * wave(t, 2)} /><path d={blob(5, 1210, 728, 565, 124, 12, 0.18)} fill="url(#sd)" /><path d={blob(8, 1200, 708, 470, 92, 11, 0.2)} fill="#4caa63" /><path d={blob(9, 1130, 704, 340, 62, 10, 0.2)} fill="#8ad27a" /><path d={blob(4, 1090, 694, 190, 24, 9, 0.3)} fill="#b5e695" opacity={0.7} />
        <g><path d="M1470 690V620M1560 704V620M1680 690V620M1740 676V620" stroke="#6d4630" strokeWidth={13} /><path d="M1440 618H1770V640H1440Z" fill="#a9744a" /><path d="M1480 510H1730V620H1480Z" fill="#d9a66c" />{A(10, (i) => <path key={i} d={`M${1492 + i * 25} 512V618`} stroke="#a9744a" strokeWidth={4} />)}<path d="M1568 540H1642V620H1568Z" fill="#4a2f26" /><path d="M1420 526Q1540 470 1605 356Q1670 470 1792 526Q1605 560 1420 526Z" fill="#c9953f" />{A(13, (i) => <path key={i} d={`M1605 366Q${1560 + i * 7.6} 460 ${1436 + i * 28} ${530 + Math.sin((i / 12) * Math.PI) * 14}`} stroke={i % 2 ? '#8d6227' : '#edc36f'} strokeWidth={5} fill="none" />)}</g>
        <path d="M760 1080L1000 810L1030 806L900 1080Z" fill="#b57f52" />{A(12, (i) => { const u = i / 12; return <path key={i} d={`M${lp(764, 1002, u)} ${lp(1075, 812, u)}L${lp(896, 1028, u)} ${lp(1075, 810, u)}`} stroke="#7d5235" strokeWidth={7 - 5 * u} />; })}
        <ellipse cx={1050} cy={698} rx={17} ry={6} fill="#174a33" /><rect x={1047} y={452} width={6} height={246} fill="#fffaf0" /><path d={flagD(110, 64, t, 2, 10)} transform="translate(1053 454)" fill="#ff6a50" /><circle cx={1200} cy={712} r={11} fill="#fff" /><path d="M1190 716q10 9 21 0" stroke="#b9d9c0" strokeWidth={4} fill="none" />
        <Palm x={1370} y={716} h={330} b={70} t={t} p={0} /><Palm x={1420} y={726} h={240} b={-60} t={t} p={0.3} s={0.8} /><Palm x={860} y={728} h={210} b={-70} t={t} p={0.6} s={0.7} /><Palm x={-20} y={1100} h={690} b={150} t={t} p={0.15} s={1.7} />
      </svg>
    </AbsoluteFill>
  );
};
