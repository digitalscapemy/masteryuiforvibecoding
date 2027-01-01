import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Fairway gurun berliku antara kaktus saguaro; bayang awan menyapu dan tumbleweed berguling. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Cac: React.FC<{x: number; y: number; s: number; f?: boolean}> = ({x, y, s, f}) => <g transform={`translate(${x} ${y}) scale(${f ? -s : s} ${s})`}><ellipse cx={60} cy={2} rx={110} ry={12} fill="#9c4a2c" opacity={0.45} /><g fill="none" strokeLinecap="round"><path d="M0 0V-330M0 -130H-62Q-82 -130 -82 -152V-226M0 -90H58Q80 -90 80 -114V-250" stroke="#1f6b4c" strokeWidth={52} /><path d="M-8 0V-330M0 -136H-62Q-88 -136 -88 -152V-226M0 -96H58Q74 -96 74 -114V-250" stroke="#37966a" strokeWidth={30} /><path d="M-14 -4V-326M4 -4V-330M-92 -156V-222M70 -118V-246" stroke="#7cc793" strokeWidth={4} strokeDasharray="16 9" /></g>{[[-4, -360], [-84, -254], [80, -278]].map(([a, b], i) => <g key={i}><circle cx={a - 9} cy={b} r={9} fill="#ff8fa0" /><circle cx={a + 9} cy={b} r={9} fill="#ff6f88" /><circle cx={a} cy={b - 7} r={9} fill="#fff0f0" /></g>)}</g>;

export const P0005SaguaroFairway: React.FC = () => {
  const t = useT();
  const tw = fr(t) * 2300 - 190, hop = Math.abs(Math.sin(TAU * t * 3)) * 70;
  return (
    <AbsoluteFill style={{background: '#ffd9a8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#5cc0d8', '#ffe3b0', '#ffc98a']} /><LG id="m1" c={['#e8825c', '#b9503c']} /><LG id="m2" c={['#d2603f', '#983a2b']} /><LG id="d" c={['#f4b06e', '#dd8248']} /><LG id="f" c={['#8fd06a', '#3fa056']} /><clipPath id="fc"><path d="M1180 560C1420 575 1390 625 1180 655C860 700 720 740 860 830C980 905 1180 960 1120 1080H560C560 950 420 870 480 770C540 680 900 640 1020 610C1090 590 1100 575 1060 560Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#s)" /><circle cx={1500} cy={210} r={86} fill="#fff6d8" /><circle cx={1500} cy={210} r={128 + 10 * wave(t, 1)} fill="#fff6d8" opacity={0.3} />
        <path d="M0 560V420L120 410L150 330L380 322L410 420L560 440L600 520L720 560Z" fill="url(#m1)" /><path d="M150 330L380 322L388 352L142 358ZM120 410L410 420L424 446L110 440Z" fill="#f6a077" opacity={0.7} /><path d="M1240 560L1290 470L1330 350L1560 340L1590 440L1700 450L1740 380L1860 376L1920 470V560Z" fill="url(#m1)" /><path d="M1330 350L1560 340L1570 372L1320 380ZM1740 380L1860 376L1876 404L1726 408Z" fill="#f6a077" opacity={0.7} /><path d="M640 560L690 480L880 474L930 560Z" fill="url(#m2)" opacity={0.8} />
        <rect y={552} width={W} height={528} fill="url(#d)" /><path d="M0 640Q500 590 1000 640T1920 620V700Q1400 740 900 700T0 730Z" fill="#f8c084" opacity={0.6} /><path d="M1180 560C1420 575 1390 625 1180 655C860 700 720 740 860 830C980 905 1180 960 1120 1080H560C560 950 420 870 480 770C540 680 900 640 1020 610C1090 590 1100 575 1060 560Z" fill="url(#f)" stroke="#c9913f" strokeWidth={8} />
        <g clipPath="url(#fc)">{A(13, (i) => <path key={i} d={`M300 ${575 + i * i * 3.2}H1500V${582 + i * i * 3.2 + i * 2.4}H300Z`} fill="#b7e68a" opacity={0.3} />)}{[0, 0.5].map((p) => <ellipse key={p} cx={fr(p + t) * 2600 - 340} cy={800} rx={330} ry={90} fill="#1f6b4c" opacity={0.25} />)}</g>
        {[0, 0.5].map((p) => <ellipse key={p} cx={fr(p + t) * 2600 - 340} cy={800} rx={330} ry={90} fill="#8f3d22" opacity={0.14} />)}
        <ellipse cx={1140} cy={574} rx={88} ry={13} fill="#a8e07c" /><rect x={1147} y={470} width={5} height={104} fill="#fff" /><path d={flagD(66, 36, t, 2, 7)} transform="translate(1152 471)" fill="#e2352f" />
        <path d={blob(4, 1290, 738, 130, 30, 9, 0.35)} fill="#fff0cc" stroke="#cf9a55" strokeWidth={6} /><path d={blob(8, 380, 950, 130, 38, 9, 0.35)} fill="#fff0cc" stroke="#cf9a55" strokeWidth={6} />
        {A(34, (i) => { const x = (i * 283) % W, y = 660 + ((i * 97) % 400); return Math.abs(x - 850) < 480 ? null : <g key={i} fill={i % 2 ? '#8a9a4f' : '#b06b3a'}><path d={`M${x} ${y}l-16 -26l10 20l-2 -34l10 30l12 -28l-6 30l16 -16l-12 24Z`} /></g>; })}
        <Cac x={250} y={800} s={0.72} f /><Cac x={1430} y={700} s={0.42} /><Cac x={720} y={628} s={0.2} /><Cac x={1700} y={960} s={1.12} /><Cac x={90} y={1010} s={0.9} />
        <ellipse cx={tw + 20} cy={1004} rx={70 - hop * 0.3} ry={10} fill="#8f3d22" opacity={0.4} /><g transform={`translate(${tw} ${950 - hop}) rotate(${t * 1080})`} fill="none" stroke="#8a5a2c" strokeWidth={4}>{A(9, (i) => <ellipse key={i} rx={56 - (i % 3) * 5} ry={22 + (i % 4) * 8} transform={`rotate(${i * 20})`} />)}{A(12, (i) => <path key={i} d={`M0 0L${Math.cos(i * 0.52) * 58} ${Math.sin(i * 0.52) * 58}`} strokeWidth={2.5} stroke="#b07a42" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
