import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Green akhir dikelilingi grandstand ladam kuda yang kosong, bendera berkibar, bayang awan lalu. */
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
const Cloud: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 30C-190 30 -190 -20 -140 -22C-130 -70 -70 -82 -44 -50C-20 -96 60 -92 70 -40C110 -60 160 -30 146 2C180 10 170 30 146 30Z" fill="#fff" /><path d="M-150 30C-180 30 -186 6 -170 -8C-110 14 60 16 150 4C176 12 170 30 146 30Z" fill="#d5ebf7" /></g>;
/** Blok grandstand: sudut a0..a1 keliling elips, baris naik ke luar. */
const Seat: React.FC<{a0: number; a1: number; i: number}> = ({a0, a1, i}) => { const p = (a: number, k: number, up: number): string => `${(960 + Math.cos(a) * (610 + k * 300)).toFixed(1)} ${(650 - Math.sin(a) * (150 + k * 90) - up).toFixed(1)}`; const n = 9; return <g><path d={`M${p(a0, 1, 190)}L${p(a1, 1, 190)}L${p(a1, 1, 0)}L${p(a0, 1, 0)}Z`} fill="#274b63" />{A(n, (j) => { const k = 1 - j / n, k2 = 1 - (j + 1) / n, u = 190 * k, u2 = 190 * k2; return <g key={j}><path d={`M${p(a0, k, u)}L${p(a1, k, u)}L${p(a1, k2, u2 + 6)}L${p(a0, k2, u2 + 6)}Z`} fill={(i + j) % 2 ? '#2f9e6d' : '#37ad79'} /><path d={`M${p(a0, k2, u2 + 6)}L${p(a1, k2, u2 + 6)}L${p(a1, k2, u2)}L${p(a0, k2, u2)}Z`} fill="#e9f4ee" /></g>; })}<path d={`M${p(a0, 0, 34)}L${p(a1, 0, 34)}L${p(a1, 0, -26)}L${p(a0, 0, -26)}Z`} fill="#f5f8f4" /><path d={`M${p(a0, 0, 34)}L${p(a1, 0, 34)}`} stroke="#ffcf3f" strokeWidth={7} /></g>; };

export const P0002FinalGreenStands: React.FC = () => {
  const t = useT();
  const seg = A(11, (i) => i).sort((a, b) => Math.abs(b - 5) * -1 + Math.abs(a - 5) * 1);
  return (
    <AbsoluteFill style={{background: '#7cc4ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#3f9fdc', '#a7dcf4', '#e6f6fb']} /><LG id="g" c={['#63bf5c', '#2f9148']} /><LG id="gr" c={['#a6e07c', '#6cc35a']} /><clipPath id="c"><path d="M0 640H1920V1080H0Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#s)" />{[[0, 150, 1.1], [0.37, 260, 0.7], [0.7, 110, 0.85]].map(([p, y, s], i) => <Cloud key={i} x={fr(p + t) * 2500 - 290} y={y} s={s} />)}
        {A(26, (i) => <path key={i} d={blob(i + 3, i * 80 - 20, 500 + (i % 3) * 8, 74, 90, 8, 0.3)} fill={i % 2 ? '#2b7a57' : '#338a60'} />)}
        <rect y={560} width={W} height={520} fill="url(#g)" />
        {seg.map((i) => <Seat key={i} i={i} a0={0.1 + i * 0.268} a1={0.1 + (i + 0.93) * 0.268} />)}
        {A(11, (i) => { const a = 0.1 + (i + 0.46) * 0.268, x = 960 + Math.cos(a) * 905, y = 650 - Math.sin(a) * 238 - 186; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-3} y={-96} width={6} height={100} fill="#eef5f6" /><path d={flagD(62, 34, t, 2, 7, true, i * 0.13)} transform="translate(3 -94)" fill={['#ffcf3f', '#f2594b', '#ffffff'][i % 3]} /></g>; })}
        <path d="M0 720Q960 590 1920 720V1080H0Z" fill="#54b457" /><ellipse cx={960} cy={830} rx={700} ry={170} fill="#4aa64f" /><ellipse cx={960} cy={818} rx={640} ry={148} fill="url(#gr)" />
        {A(9, (i) => <path key={i} d={`M${420 + i * 135} ${680}Q${400 + i * 140} 820 ${360 + i * 150} 970`} stroke="#b9ea8f" strokeWidth={44} opacity={0.28} clipPath="url(#e)" fill="none" />)}<clipPath id="e"><ellipse cx={960} cy={818} rx={640} ry={148} /></clipPath>
        <g clipPath="url(#e)">{[0, 0.5].map((p) => <ellipse key={p} cx={fr(p + t) * 2500 - 290} cy={810} rx={260} ry={60} fill="#2f8a4a" opacity={0.28} />)}</g>
        {[[250, 880, 190, 48, 6], [1690, 900, 210, 52, 9]].map(([x, y, a, b, s], i) => <g key={i}><path d={blob(s, x, y, a, b, 9, 0.3)} fill="#3d8f45" /><path d={blob(s, x, y + 7, a * 0.92, b * 0.84, 9, 0.3)} fill="#f3e0ae" /><path d={blob(s, x + 8, y + 16, a * 0.7, b * 0.5, 9, 0.3)} fill="#fbedc6" /></g>)}
        <ellipse cx={1100} cy={800} rx={27} ry={9} fill="#143f22" /><path d="M1100 800L1330 838" stroke="#2c7c3f" strokeWidth={8} opacity={0.5} /><rect x={1095} y={440} width={9} height={362} fill="#fff" /><rect x={1095} y={440} width={4} height={362} fill="#ffdf7a" /><path d={flagD(190, 112, t, 2, 17)} transform="translate(1104 448)" fill="#f2453d" /><path d={flagD(190, 34, t, 2, 17)} transform="translate(1104 448)" fill="#ff7566" />
        <ellipse cx={790} cy={869} rx={26} ry={7} fill="#2c7c3f" opacity={0.6} /><circle cx={786} cy={855} r={16} fill="#fff" /><path d="M772 862A16 16 0 0 0 802 860A20 20 0 0 1 772 862Z" fill="#b9cdd0" />
      </svg>
    </AbsoluteFill>
  );
};
