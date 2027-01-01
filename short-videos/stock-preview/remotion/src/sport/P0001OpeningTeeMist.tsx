import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tee pembukaan: bola atas tee kayu antara penanda, kabus subuh bergolek, embun berkilau. */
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
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const DEW = (() => { const r = mulberry32(3); return A(70, () => [r() * W, 850 + r() * 220, r(), 2 + r() * 4]); })();
const Pine: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => <path transform={`translate(${x} ${y}) scale(${s})`} fill={c} d="M-5 0L-4 -40C-60 -34 -62 -50 -20 -78C-54 -74 -50 -92 -14 -116C-40 -114 -34 -130 -9 -150L0 -190L9 -150C34 -130 40 -114 14 -116C50 -92 54 -74 20 -78C62 -50 60 -34 4 -40L5 0Z" />;

export const P0001OpeningTeeMist: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfe0c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#7fb0c9', '#f3d9b8', '#ffe9c9']} /><RG id="sun" c={['#fffbe8', '#ffe2a8cc', '#ffd59000']} /><LG id="g1" c={['#8fb583', '#4f8f4e']} /><LG id="g2" c={['#5ea552', '#1f5a2e']} /><LG id="tee" x={1} y={0} c={['#f6dca9', '#e0b273', '#9c6a35']} /><LG id="mk" x={1} y={0} c={['#ff7b5e', '#d93a2c', '#8c1b1d']} /><RG id="fog" c={['#fff6e8dd', '#fff6e877', '#fff6e800']} /></defs>
        <rect width={W} height={H} fill="url(#s)" /><circle cx={560} cy={430} r={560} fill="url(#sun)" /><circle cx={560} cy={430} r={62} fill="#fffdf2" />
        <path d={ridge(4, 500, 34)} fill="#a9c3bd" />{A(30, (i) => <Pine key={i} x={(i * 173) % 1980 - 20} y={575 + (i % 4) * 7} s={0.5 + ((i * 37) % 50) / 90} c={i % 2 ? '#7fa396' : '#8fb0a2'} />)}
        <path d={ridge(9, 590, 16)} fill="url(#g1)" />{[0, 1, 2].map((i) => <ellipse key={i} cx={fr(t + i / 3) * 3300 - 690} cy={590 + i * 26} rx={620} ry={60} fill="url(#fog)" />)}
        {A(9, (i) => <Pine key={i} x={[60, 190, 300, 1420, 1540, 1640, 1740, 1830, 1900][i]} y={690 + (i % 3) * 12} s={1.1 + (i % 4) * 0.22} c={i % 2 ? '#3f6e58' : '#4b7c62'} />)}
        <path d={`M0 690Q960 640 1920 700V1080H0Z`} fill="url(#g2)" /><path d="M700 672Q980 655 1240 676L1500 800H420Z" fill="#8cc46a" opacity={0.4} />
        {[0, 1].map((i) => <ellipse key={i} cx={2520 - fr(t + i / 2) * 3120} cy={720} rx={560} ry={54} fill="url(#fog)" />)}
        <path d={blades(5, 260, -10, 1930, 850, 60, t, 7, 4, 60)} fill="#3f8a3f" /><ellipse cx={1130} cy={958} rx={150} ry={20} fill="#12381e" opacity={0.45} />
        {[[420, 930, 1], [1590, 915, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={50} cy={4} rx={120} ry={18} fill="#12381e" opacity={0.5} /><path d="M-62 0C-66 -70 -40 -112 0 -112C40 -112 66 -70 62 0C30 14 -30 14 -62 0Z" fill="url(#mk)" /><path d="M-36 -74C-26 -96 -10 -102 4 -102" stroke="#ffd0bd" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} /><path d="M-62 -14C-30 0 30 0 62 -14L62 0C30 14 -30 14 -62 0Z" fill="#fff2dd" /></g>)}
        <path d="M1066 792Q1120 812 1174 792L1136 832Q1128 900 1124 1000L1116 1000Q1112 900 1104 832Z" fill="url(#tee)" /><Ball x={1120} y={690} r={112} a={0.5} c={['#ffffff', '#fdf3e4', '#c9c7c0', '#7d8a86']} /><path d="M1014 720A112 112 0 0 0 1226 722A150 150 0 0 1 1014 720Z" fill="#7fb35f" opacity={0.28} />
        <path d={blades(8, 300, -10, 1930, 960, 90, t, 10, 5, 110)} fill="#2f7a37" /><path d={blades(12, 170, -10, 1930, 1085, 130, t, 14, 7)} fill="#17502a" />
        {DEW.map(([x, y, p, q], i) => <circle key={i} cx={x} cy={y} r={q * (0.6 + 0.4 * wave(t, 1 + (i % 3), p))} fill="#fffbe6" opacity={0.3 + 0.6 * Math.max(0, wave(t, 2, p))} />)}
      </svg>
    </AbsoluteFill>
  );
};
