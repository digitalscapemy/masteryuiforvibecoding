import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lubang links tepi laut gaya cat air: ombak berlapis menghempas pantai, bunker periuk, rumput dune melentur. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const SP = (() => { const r = mulberry32(21); return A(260, () => [r() * W, r() * H, r() * 2.6 + 0.6, r()]); })();
const shore = (k: number, t: number, off: number) => { const p: number[][] = []; for (let i = 0; i <= 12; i++) { const y = 430 + i * 60, b = 860 - Math.pow(i / 12, 1.25) * 900 + 60 * Math.sin(i * 0.9); p.push([b - off + 26 * Math.sin(TAU * (t + k * 0.3) + i * 0.7), y]); } return p; };

export const P0003LinksSurf: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#dfe7e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#9db6c4', '#cfdcdd', '#f1ece0']} /><LG id="sea" c={['#8fb3bd', '#4f8797', '#2f6678']} /><LG id="l" c={['#a9b878', '#7c9a55', '#55783f']} /><RG id="w" c={['#ffffffaa', '#ffffff00']} /><filter id="p" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves={3} seed={4} /><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.94  0 0 0 1.5 -0.55" /></filter></defs>
        <rect width={W} height={H} fill="url(#s)" />{A(7, (i) => <path key={i} d={blob(i + 40, 200 + i * 290 + 40 * wave(t, 1, i * 0.2), 120 + (i % 3) * 70, 260, 52, 10, 0.5)} fill={i % 2 ? '#f7f5ee' : '#8aa3b0'} opacity={0.35} />)}
        <path d="M0 430H1920V1080H0Z" fill="url(#sea)" />{A(20, (i) => <path key={i} d={`M${(i * 211) % 900 - 60} ${452 + i * 14}q60 ${-8 - i * 0.4} 130 0t130 0`} stroke="#dbe9e8" strokeWidth={2 + i * 0.16} fill="none" opacity={0.35 + 0.3 * wave(t, 1, i * 0.17)} transform={`translate(${14 * wave(t, 1, i * 0.1)} 0)`} />)}
        <path d="M0 436L240 402Q330 388 430 424L470 438Z" fill="#7c93a0" opacity={0.7} />
        {[0, 1, 2, 3].map((k) => { const u = fr(t * 2 + k / 4), q = shore(k, t, 330 * (1 - u)); return <g key={k} opacity={Math.sin(Math.PI * u)}><path d={spl(q)} stroke="#f6faf6" strokeWidth={10 + 22 * u} fill="none" strokeLinecap="round" strokeDasharray="90 14 40 8 130 20" /><path d={spl(q.map(([x, y]) => [x - 26, y + 6]))} stroke="#2b6173" strokeWidth={9} fill="none" opacity={0.35} /></g>; })}
        <path d={`${spl(shore(0, 0, -30))}L1920 1160V420H900Z`} fill="#e6d6ae" /><path d={`${spl(shore(0, 0, -110))}L1920 1160V400Q1300 380 880 428Z`} fill="url(#l)" />
        <path d={blob(5, 1320, 560, 420, 90, 10, 0.3)} fill="#b9c983" opacity={0.75} /><path d={blob(7, 1400, 780, 480, 130, 10, 0.25)} fill="#94b768" /><path d={blob(8, 1400, 772, 400, 98, 10, 0.2)} fill="#a9cf78" /><path d={blob(8, 1330, 752, 260, 50, 10, 0.3)} fill="#c6e096" opacity={0.6} />
        {[[1010, 690, 84], [1120, 905, 104], [1740, 900, 92], [1690, 655, 64]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r * 1.12} ry={r * 0.52} fill="#6a8a48" /><ellipse cx={x} cy={y + 4} rx={r} ry={r * 0.43} fill="#7c6a42" /><path d={`M${x - r} ${y + 4}A${r} ${r * 0.43} 0 0 1 ${x + r} ${y + 4}L${x + r * 0.92} ${y + r * 0.26}A${r * 0.95} ${r * 0.3} 0 0 0 ${x - r * 0.92} ${y + r * 0.26}Z`} fill="#a58c5b" />{A(5, (j) => <path key={j} d={`M${x - r * 0.95} ${y + j * r * 0.055}A${r} ${r * 0.43} 0 0 1 ${x + r * 0.95} ${y + j * r * 0.055}`} stroke="#6b5936" strokeWidth={1.5} fill="none" opacity={0.6} />)}<ellipse cx={x} cy={y + r * 0.26} rx={r * 0.9} ry={r * 0.2} fill="#efe0b6" /></g>)}
        <path d="M1452 762L1600 800" stroke="#5b7f43" strokeWidth={7} opacity={0.5} /><ellipse cx={1450} cy={762} rx={17} ry={6} fill="#2c4526" /><path d={`M1450 762Q1450 620 ${1458 + 5 * wave(t, 2)} 500`} stroke="#fffdf3" strokeWidth={6} fill="none" /><path d={flagD(112, 62, t, 3, 11)} transform={`translate(${1458 + 5 * wave(t, 2)} 502)`} fill="#c8443b" opacity={0.92} />
        <path d={blades(3, 120, 960, 1500, 470, 40, t, 9, 3, 40)} fill="#8a9a58" /><path d={blades(4, 210, 560, 1930, 1040, 130, t, 26, 4, 60)} fill="#8d9a50" /><path d={blades(6, 190, 480, 1930, 1095, 170, t, 34, 5)} fill="#66803f" /><path d={blades(7, 60, 700, 1930, 1090, 200, t, 36, 2.4)} fill="#d9c98c" />
        {A(4, (i) => { const x = fr(t + i * 0.24) * 2100 - 90, y = 250 + i * 46 + 22 * wave(t, 2, i * 0.3), f = 12 * wave(t, 8, i * 0.2); return <path key={i} d={`M${x - 30} ${y - f}Q${x - 12} ${y - 10} ${x} ${y}Q${x + 12} ${y - 10} ${x + 30} ${y - f}`} stroke="#4d5f69" strokeWidth={4.5} fill="none" strokeLinecap="round" />; })}
        {SP.map(([x, y, r, k], i) => <circle key={i} cx={x} cy={y} r={r} fill={k > 0.5 ? '#fff' : '#39525c'} opacity={0.14} />)}<rect width={W} height={H} filter="url(#p)" opacity={0.3} />
      </svg>
    </AbsoluteFill>
  );
};
