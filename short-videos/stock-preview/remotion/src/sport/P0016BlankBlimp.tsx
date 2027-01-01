import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kapal udara kosong gaya poster retro terapung; kipas berputar, bayang meluncur di bukit golf. */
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
const Cl: React.FC<{x: number; y: number; s: number; c: string; d: string}> = ({x, y, s, c, d}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-220 40A60 60 0 0 1 -180 -66A92 92 0 0 1 -20 -104A84 84 0 0 1 120 -62A56 56 0 0 1 210 40Z" fill={c} /><path d="M-220 40A60 60 0 0 1 -228 0Q-100 30 40 14T228 -6A56 56 0 0 1 210 40Z" fill={d} /></g>;

export const P0016BlankBlimp: React.FC = () => {
  const t = useT();
  const by = 400 + 22 * wave(t, 1), br = 1.6 * wave(t, 1, 0.25);
  return (
    <AbsoluteFill style={{background: '#f4e3bf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="e" c={['#fff4d8', '#f2c27a', '#cf6f3c', '#8d3d2c']} o={[0, 0.4, 0.78, 1]} /><clipPath id="en"><path d="M1560 0C1560 92 1300 172 980 172C680 172 440 80 440 0C440 -80 680 -172 980 -172C1300 -172 1560 -92 1560 0Z" /></clipPath><RG id="gr" c={['#00000033', '#00000000']} /></defs>
        <rect width={W} height={H} fill="#f4e3bf" /><g transform={`rotate(${t * 15} 1000 760)`}>{A(24, (i) => <path key={i} d={`M1000 760L${1000 + 1700 * Math.cos((i / 24) * TAU)} ${760 + 1700 * Math.sin((i / 24) * TAU)}L${1000 + 1700 * Math.cos(((i + 0.5) / 24) * TAU)} ${760 + 1700 * Math.sin(((i + 0.5) / 24) * TAU)}Z`} fill="#8fc4bd" opacity={0.6} />)}</g><circle cx={1000} cy={760} r={220} fill="#f7d38a" />
        <Cl x={fr(t + 0.15) * 2500 - 290} y={220} s={0.7} c="#fdf5e2" d="#e6cfa4" /><Cl x={fr(t + 0.62) * 2500 - 290} y={610} s={1} c="#fdf5e2" d="#e6cfa4" />
        <path d={ridge(4, 790, 50)} fill="#5f9d8f" /><path d={ridge(15, 850, 40)} fill="#2f7a6f" />{A(16, (i) => <path key={i} d={blob(i + 2, 60 + i * 124, 850 + 16 * Math.sin(i * 2), 42, 48, 8, 0.3)} fill={i % 2 ? '#1d5a55' : '#256a62'} />)}<path d="M0 930Q500 850 1000 920T1920 900V1080H0Z" fill="#e0a24e" /><path d="M0 940Q500 860 1000 930T1920 910V1080H0Z" fill="#3f8f6c" /><path d={blob(6, 620, 985, 420, 46, 10, 0.25)} fill="#8cc08a" /><path d={blob(2, 1380, 990, 130, 26, 9, 0.35)} fill="#fbe6b6" />
        <ellipse cx={1000 + 90 * wave(t, 1)} cy={1000} rx={330} ry={34} fill="#143f3c" opacity={0.35} /><ellipse cx={690} cy={976} rx={14} ry={5} fill="#143f3c" /><rect x={687} y={830} width={6} height={146} fill="#fdf5e2" /><path d={flagD(84, 48, t, 2, 8)} transform="translate(693 831)" fill="#d4502f" />
        <g transform={`translate(${30 * wave(t, 1, 0.1)} ${by}) rotate(${br} 1000 0)`}>
          <path d="M520 -70L390 -190H330L400 -20ZM520 70L390 190H330L400 20ZM560 0L360 -24V24Z" fill="#a8452c" /><path d="M520 -70L390 -190H360L440 -40ZM560 0L360 -24V0Z" fill="#e07a45" /><path d="M1560 0C1560 92 1300 172 980 172C680 172 440 80 440 0C440 -80 680 -172 980 -172C1300 -172 1560 -92 1560 0Z" fill="url(#e)" />
          <g clipPath="url(#en)" fill="none" stroke="#a8452c" strokeWidth={4} opacity={0.55}>{[-130, -84, -30, 34, 92, 136].map((y) => <path key={y} d={`M430 ${y * 0.1}Q980 ${y * 1.45} 1570 ${y * 0.1}`} />)}{A(9, (i) => <path key={i} d={`M${560 + i * 110} -180q${(i - 4) * 9} 180 0 360`} />)}</g>
          <path d="M700 -84Q1000 -112 1310 -84Q1326 0 1310 84Q1000 112 700 84Q684 0 700 -84Z" fill="#fdf5e2" stroke="#1d5a55" strokeWidth={8} /><path d="M1500 -50Q1566 0 1500 50Q1530 0 1500 -50Z" fill="#fff4d8" />
          <path d="M850 168H1150L1120 224Q1110 236 1090 236H900Q884 236 876 222Z" fill="#1d5a55" />{A(6, (i) => <rect key={i} x={892 + i * 38} y={184} width={26} height={22} rx={5} fill="#f7d38a" />)}
          {[780, 1220].map((x) => <g key={x}><path d={`M${x} 140V190`} stroke="#8d3d2c" strokeWidth={10} /><ellipse cx={x} cy={200} rx={44} ry={19} fill="#a8452c" /><ellipse cx={x - 50} cy={200} rx={6} ry={Math.abs(56 * Math.cos(TAU * 12 * t)) + 4} fill="#1d5a55" /><ellipse cx={x - 50} cy={200} rx={9} ry={58} fill="#1d5a55" opacity={0.16} /></g>)}
          {[-1, 1].map((k) => <path key={k} d={`M${980 + k * 240} -166V-204`} stroke="#8d3d2c" strokeWidth={5} />)}{[-1, 1].map((k) => <path key={k} d={flagD(-70, 36, t, 3, 7, true)} transform={`translate(${980 + k * 240} -206)`} fill="#1d5a55" />)}
        </g>
        <Cl x={2210 - fr(t + 0.4) * 2500} y={720} s={0.5} c="#fdf5e2" d="#e6cfa4" />
      </svg>
    </AbsoluteFill>
  );
};
