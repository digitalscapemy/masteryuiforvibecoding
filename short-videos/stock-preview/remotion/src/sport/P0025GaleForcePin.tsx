import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lakaran dakwat ribut: tiang melengkung, bendera merah mengibas, hujan serong, rumput rebah. */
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
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
const hat = (s: number, n: number, x0: number, x1: number, y0: number, y1: number, l: number, a: number, sh: number) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + fr(r() + sh) * (x1 - x0), y = y0 + r() * (y1 - y0), k = l * (0.5 + r()); d += `M${x.toFixed(0)} ${y.toFixed(0)}l${(k * Math.cos(a)).toFixed(0)} ${(k * Math.sin(a)).toFixed(0)}`; } return d; };

export const P0025GaleForcePin: React.FC = () => {
  const t = useT();
  const g = 0.5 + 0.3 * wave(t, 2) + 0.2 * wave(t, 5, 0.2), bd = 190 + 90 * g, tx = 860 + bd, ty = 250 + bd * 0.28;
  return (
    <AbsoluteFill style={{background: '#e6e3da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="v" r={0.75} c={['#f3f0e8', '#d9d6cc', '#a9a89f']} /><LG id="w" c={['#4a5560', '#8f979c00']} /></defs><rect width={W} height={H} fill="url(#v)" />
        {A(9, (i) => { const x = fr(t * (1 + (i % 2)) + i * 0.13) * 3100 - 590; return <g key={i}><path d={blob(i + 2, x, 70 + (i % 4) * 70, 420, 64, 12, 0.5)} fill="#59636c" opacity={0.26} /><path d={blob(i + 2, x - 20, 76 + (i % 4) * 70, 380, 50, 12, 0.5)} fill="none" stroke="#1d2226" strokeWidth={3} strokeDasharray="90 20 14 16" opacity={0.6} /></g>; })}<rect width={W} height={460} fill="url(#w)" opacity={0.5} />
        <path d={ridge(11, 640, 40)} fill="#aaada8" stroke="#1d2226" strokeWidth={4} /><path d={hat(3, 160, 0, 1900, 640, 720, 46, 0.9, 0)} stroke="#1d2226" strokeWidth={2} opacity={0.35} />
        <path d="M0 790Q480 690 1000 760T1920 720V1080H0Z" fill="#cfd0c6" stroke="#1d2226" strokeWidth={5} /><path d={blob(6, 920, 860, 560, 90, 11, 0.2)} fill="#e9e7dd" stroke="#1d2226" strokeWidth={4} /><path d={hat(5, 190, 420, 1400, 890, 950, 60, 0.12, 0)} stroke="#1d2226" strokeWidth={2} opacity={0.4} />
        <ellipse cx={1560} cy={900} rx={190} ry={54} fill="#f6f4ec" stroke="#1d2226" strokeWidth={5} /><path d={hat(7, 90, 1380, 1620, 862, 900, 60, 1.2, 0)} stroke="#1d2226" strokeWidth={2.5} opacity={0.6} /><path d="M1372 890Q1560 790 1748 890" stroke="#1d2226" strokeWidth={9} fill="none" />
        {A(26, (i) => { const k = fr(t * 3 + i * 0.137), y = 380 + ((i * 97) % 600), x = k * 2500 - 300; return <path key={i} d={`M${x} ${y}q90 ${-20 - (i % 3) * 8} 190 0t160 -6`} stroke="#1d2226" strokeWidth={2 + (i % 3)} fill="none" strokeLinecap="round" opacity={0.28 * Math.sin(Math.PI * k)} />; })}
        <ellipse cx={860} cy={852} rx={26} ry={9} fill="#1d2226" /><path d={`M860 852C862 640 ${872 + bd * 0.1} 430 ${tx} ${ty}`} stroke="#1d2226" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M860 852C862 640 ${872 + bd * 0.1} 430 ${tx} ${ty}`} stroke="#f6f4ec" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="70 26" />
        <g transform={`translate(${tx} ${ty}) rotate(${34 - 20 * g + 14})`}><path d={flagD(300, 126, t, 6, 30)} fill="#c62c2c" stroke="#1d2226" strokeWidth={7} strokeLinejoin="round" /><path d={flagD(296, 40, t, 6, 30)} fill="#1d2226" opacity={0.22} transform="translate(0 78)" />{[40, 74].map((y) => <path key={y} d={`M20 ${y}q60 ${14 * wave(t, 6)} 120 0t110 0`} stroke="#1d2226" strokeWidth={4} fill="none" opacity={0.5} />)}</g>
        <g transform={`translate(${1130 + 6 * wave(t, 5)} 872)`}><circle r={23} fill="#fbfaf4" stroke="#1d2226" strokeWidth={5} />{A(7, (i) => <circle key={i} cx={-9 + (i % 3) * 9} cy={-9 + Math.floor(i / 3) * 9} r={2.4} fill="#1d2226" />)}</g>
        {[[7, 250, 800, 120, 5, 30], [9, 260, 950, 170, 7, 40]].map(([s, n, y, h, w, sp], i) => <path key={i} d={(() => { const r = mulberry32(s); let d = ''; for (let k = 0; k < n; k++) { const x = r() * 2100 - 120, yy = y + 20 + r() * 110 + (i ? 0 : 0), l = h * (0.6 + r() * 0.6), b = l * (0.75 + 0.2 * Math.sin(TAU * (3 * t - x / 700 + r() * 0.1))); if (!i && Math.abs(x - 920) < 540) continue; d += `M${x.toFixed(0)} ${yy.toFixed(0)}Q${(x + b * 0.25).toFixed(0)} ${(yy - l * 0.5).toFixed(0)} ${(x + b).toFixed(0)} ${(yy - l * 0.42 + b * 0.1 + sp * 0.2).toFixed(0)}`; } return d; })()} stroke={i ? '#1d2226' : '#3c444a'} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" />)}
        {[0, 1, 2].map((i) => <path key={i} d={hat(20 + i, 120, -300, 2300, -60, 1080, 60 + i * 26, 1.0, t * (2 + i))} stroke={i === 2 ? '#1d2226' : '#5a646c'} strokeWidth={1.6 + i * 0.9} strokeLinecap="round" opacity={0.5} />)}
        {A(22, (i) => { const k = fr(t * 4 + i * 0.37), x = (i * 283) % W, y = 830 + ((i * 71) % 230); return <path key={i} d={`M${x - 14 * k} ${y - 12 * k}l-7 -9M${x} ${y - 16 * k}v-11M${x + 14 * k} ${y - 12 * k}l9 -9`} stroke="#1d2226" strokeWidth={3} strokeLinecap="round" opacity={(1 - k) * 0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
