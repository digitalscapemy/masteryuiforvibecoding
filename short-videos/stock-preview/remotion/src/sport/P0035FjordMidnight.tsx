import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tee di tebing fjord: air terjun mengalir, matahari tengah malam melintas rendah, feri kecil bergerak. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const cliff = (s: number, x0: number, x1: number, y0: number, y1: number) => { const r = mulberry32(s), n = 16, p: string[] = []; for (let i = 0; i <= n; i++) { const u = i / n; p.push(`${(x0 + (x1 - x0) * u).toFixed(0)} ${(y0 + (y1 - y0) * Math.pow(u, 1.4) + (r() - 0.5) * 60 * (1 - u)).toFixed(0)}`); } return p.join('L'); };
const Fall: React.FC<{x: number; y: number; h: number; w: number; t: number}> = ({x, y, h, w, t}) => <g><path d={`M${x - w * 0.3} ${y}H${x + w * 0.3}L${x + w * 0.5} ${y + h}H${x - w * 0.5}Z`} fill="#dbe9ff" opacity={0.75} />{A(7, (i) => <path key={i} d={`M${x + (i - 3) * w * 0.09} ${y}L${x + (i - 3) * w * 0.15} ${y + h}`} stroke={i % 2 ? '#fff' : '#9fb6e6'} strokeWidth={w * 0.07} strokeDasharray={`${h * 0.14} ${h * 0.06}`} strokeDashoffset={-t * h * 0.2 * (6 + (i % 3))} fill="none" />)}{A(5, (i) => { const u = fr(t * 3 + i / 5); return <ellipse key={i} cx={x + (i - 2) * w * 0.3} cy={y + h - u * 26} rx={w * (0.3 + u * 0.5)} ry={w * (0.12 + u * 0.2)} fill="#f4f8ff" opacity={0.45 * Math.sin(Math.PI * u)} />; })}</g>;

export const P0035FjordMidnight: React.FC = () => {
  const t = useT();
  const sx = 960 + 90 * wave(t, 1), sy = 404 + 16 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#4a3a78'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#2f2a66', '#7a4a90', '#ef8a6c', '#ffd27e']} /><RG id="sn" c={['#fffbe0', '#ffe08acc', '#ffb45e00']} /><LG id="w" c={['#ffc07a', '#a8648e', '#37306e', '#1c1b4a']} /><LG id="c1" c={['#8a6aa6', '#4f4286']} /><LG id="c2" c={['#5d4a8c', '#2f2a66']} /><LG id="c3" c={['#3f3a78', '#1b1a48']} /><LG id="gr" c={['#a9cf62', '#3f7d4c']} /></defs>
        <rect width={W} height={600} fill="url(#s)" /><circle cx={sx} cy={sy} r={330} fill="url(#sn)" /><circle cx={sx} cy={sy} r={54} fill="#fffdf0" />{A(6, (i) => <path key={i} d={blob(i + 13, fr(t + i * 0.18) * 2700 - 390, 110 + i * 46, 280, 13, 11, 0.5)} fill={i % 2 ? '#ffb38a' : '#5b3f80'} opacity={0.5} />)}
        <path d={`M560 560L${cliff(5, 620, 960, 330, 556)}L${cliff(8, 960, 1300, 556, 320).split('L').join('L')}L1400 560Z`} fill="url(#c1)" opacity={0.8} /><rect y={552} width={W} height={528} fill="url(#w)" />
        {A(46, (i) => { const u = i / 46, y = 560 + u * u * 480, w = 40 + 190 * u * (0.4 + Math.abs(Math.sin(i * 2.1))); return <path key={i} d={`M${sx - w / 2 + 34 * u * wave(t, 2, i * 0.13)} ${y}h${w}`} stroke="#ffe6a4" strokeWidth={2 + u * 5} strokeLinecap="round" opacity={0.75 - u * 0.5} />; })}
        <path d={`M-20 1090V210L${cliff(3, -20, 760, 190, 640)}L760 650Q400 680 200 1090Z`} fill="url(#c2)" /><path d={`M1940 1090V120L${cliff(7, 1940, 1120, 130, 620).split('L').join('L')}L1120 626Q1480 660 1700 1090Z`} fill="url(#c2)" />
        <path d="M-20 210L60 190L150 260L100 330L190 380L120 470L-20 440ZM240 270L330 330L300 400L390 440L330 520L230 430Z" fill="#8a6aa6" opacity={0.35} /><path d="M1940 130L1820 170L1760 260L1830 330L1740 400L1800 490L1940 470ZM1640 280L1560 360L1600 420L1500 480L1620 540L1690 420Z" fill="#a8749c" opacity={0.4} />{[[60, 190], [1820, 170]].map(([x, y], i) => <path key={i} d={`M${x - 70} ${y + 14}L${x} ${y - 20}L${x + 60} ${y + 30}L${x + 30} ${y + 24}L${x} ${y + 56}L${x - 30} ${y + 26}Z`} fill="#f4ecff" opacity={0.85} />)}
        <Fall x={420} y={392} h={256} w={34} t={t} /><Fall x={1560} y={360} h={290} w={44} t={t} /><Fall x={1330} y={520} h={104} w={20} t={t} />
        {(() => { const u = fr(t + 0.2), x = lp(700, 1240, u), o = Math.min(1, u * 8, (1 - u) * 8); return <g opacity={o} transform={`translate(${x} ${640 + 2 * wave(t, 3)})`}><path d="M-60 0H60L46 20H-48Z" fill="#fff4ea" /><path d="M-34 -18H30V0H-34ZM-20 -32H8V-18H-20Z" fill="#fff4ea" /><path d="M-60 0H60L56 7H-56Z" fill="#d9483b" />{A(5, (i) => <rect key={i} x={-28 + i * 12} y={-13} width={6} height={7} fill="#ffc76b" />)}<path d="M-70 24Q-140 28 -210 22M-66 28Q-120 36 -180 36" stroke="#ffe6c4" strokeWidth={3} fill="none" opacity={0.6} /></g>; })()}
        <path d="M-20 1090V760Q220 700 560 742L700 776L660 830L720 900L650 980L690 1090Z" fill="url(#c3)" /><path d="M560 760L700 776L660 830L720 900L650 980L690 1090H560L600 960L550 880Z" fill="#6c5796" opacity={0.6} /><path d="M-20 760Q220 690 560 738L702 778Q520 820 300 818T-20 850Z" fill="url(#gr)" /><path d="M120 756Q320 716 540 756Q420 796 260 790Q160 784 120 756Z" fill="#cbe884" />
        {[[190, 764], [470, 772]].map(([x, y]) => <g key={x}><ellipse cx={x + 12} cy={y + 3} rx={32} ry={7} fill="#2c5a3c" opacity={0.5} /><path d={`M${x - 20} ${y}a20 24 0 0 1 40 0Z`} fill="#ff6b57" /><path d={`M${x - 12} ${y - 10}q3 -10 12 -12`} stroke="#ffd0bd" strokeWidth={4} fill="none" /></g>)}<path d="M318 708H346L336 722L334 764H330L328 722Z" fill="#ffe6b8" /><Ball x={332} y={684} r={26} a={0.5} c={['#fffdf4', '#ffe9cf', '#c9a8b8', '#7a6a9c']} />
        <path d={blades(5, 130, -10, 640, 850, 40, t, 6, 3, 20)} fill="#2c5a3c" />{A(5, (i) => { const u = fr(t + i * 0.06), x = 2000 - u * 2100, y = 250 + i * 30 + 16 * wave(t, 2, i * 0.2), f = 11 * wave(t, 8, i * 0.17); return <path key={i} d={`M${x - 24} ${y - f}Q${x - 8} ${y - 8} ${x} ${y}Q${x + 8} ${y - 8} ${x + 24} ${y - f}`} stroke="#2a2258" strokeWidth={4} fill="none" />; })}
      </svg>
    </AbsoluteFill>
  );
};
