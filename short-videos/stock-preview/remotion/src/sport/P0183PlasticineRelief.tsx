import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Gaya stop-motion 12 langkah sesaat: bentuk tanah liat bergoyang antara tiga bentuk, cap jari dan kilau tepi. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const sh = (c: string, k: number) => { const n = parseInt(c.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const Cl: React.FC<{d: string; c: string; w?: number}> = ({d, c, w = 11}) => <g strokeLinejoin="round"><path d={d} fill="#1f3a4a" opacity={0.25} transform="translate(9 14)" /><path d={d} fill={sh(c, -0.28)} stroke={sh(c, -0.28)} strokeWidth={w} /><path d={d} fill={sh(c, 0.35)} stroke={sh(c, 0.35)} strokeWidth={w * 0.7} transform="translate(-3 -4)" /><path d={d} fill={c} stroke={c} strokeWidth={w * 0.5} /></g>;
const fp = (x: number, y: number, r: number, a: number) => A(5, (i) => `M${x + Math.cos(a) * (i - 2) * r * 0.28 - Math.sin(a) * r * 0.5} ${y + Math.sin(a) * (i - 2) * r * 0.28 + Math.cos(a) * r * 0.5}q${Math.cos(a) * r * 0.25 + Math.sin(a) * r * 0.5} ${Math.sin(a) * r * 0.25 - Math.cos(a) * r * 0.5} ${Math.sin(a) * r} ${-Math.cos(a) * r}`).join('');

export const P0183PlasticineRelief: React.FC = () => {
  const t = useT();
  const st = Math.floor(t * 120) % 120, v = Math.floor(st / 2) % 3, T = st / 120, j = (k: number) => { const r = mulberry32(v * 31 + k); return (r() - 0.5) * 6; };
  return (
    <AbsoluteFill style={{background: '#7fc4ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#86c9ef" />{A(40, (i) => <path key={i} d={blob(i * 3 + v, (i % 8) * 270 + 20, Math.floor(i / 8) * 170 + 60, 170, 76, 9, 0.3)} fill={i % 2 ? '#7cc0e8' : '#94d3f5'} opacity={0.7} />)}{A(16, (i) => <path key={i} d={fp(120 + ((i * 251) % 1700), 80 + ((i * 97) % 440), 44, i + v * 0.06)} stroke="#6fb0da" strokeWidth={4} fill="none" strokeLinecap="round" />)}
        <g transform={`translate(${440 + j(1)} ${290 + j(2)}) rotate(${T * 360})`}>{A(9, (i) => <g key={i} transform={`rotate(${i * 40 + j(i) * 0.4})`}><Cl d="M-15 -168Q0 -236 15 -168Q10 -146 0 -144Q-10 -146 -15 -168Z" c="#ffb52e" /></g>)}</g><Cl d={blob(4 + v, 440 + j(1), 290 + j(2), 118, 118, 12, 0.07)} c="#ffd23a" /><path d={fp(420, 270, 70, 0.6 + v * 0.05)} stroke="#e0ae1f" strokeWidth={5} fill="none" strokeLinecap="round" />
        {[[900, 200, 0], [1620, 250, 0.5]].map(([x, y, p], i) => { const X = x + 80 * Math.sin(TAU * (T + p)); return <g key={i}><Cl d={`${blob(11 + v + i, X - 70, y + 16, 64, 46, 9, 0.12)}${blob(13 + v + i, X, y - 10, 78, 66, 9, 0.12)}${blob(16 + v + i, X + 78, y + 14, 66, 48, 9, 0.12)}`} c="#ffffff" /></g>; })}
        <Cl d={`M-40 1120V720Q260 ${560 + j(5)} 620 ${680 + j(6)}Q900 ${540 + j(7)} 1260 ${650 + j(8)}Q1600 ${560 + j(9)} 1960 700V1120Z`} c="#4fae6a" />{[[260, 660, 1], [700, 640, 0.8], [1720, 650, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${5 * Math.sin(TAU * (2 * T + i * 0.3))}) scale(${s})`}><Cl d="M-16 20Q-12 -40 -14 -90H14Q12 -40 18 20Z" c="#a8683f" />{[[0, -130, 84], [-46, -110, 54], [48, -112, 56], [0, -196, 58]].map(([a, b, r], k) => <Cl key={k} d={blob(20 + k * 3 + v, a, b, r, r * 0.9, 9, 0.12)} c={['#2f9a58', '#3aa862', '#278a4e', '#43b56c'][k]} />)}</g>)}
        <Cl d={`M-40 1120V880Q400 ${770 + j(11)} 900 ${830 + j(12)}T1960 ${820 + j(13)}V1120Z`} c="#86d15a" /><Cl d={blob(30 + v, 1180, 890, 330, 66, 13, 0.07)} c="#c5f07a" /><Cl d={blob(33 + v, 700, 950, 150, 44, 10, 0.1)} c="#ffe3a0" />{A(12, (i) => <circle key={i} cx={600 + i * 18} cy={940 + ((i * 7) % 4) * 8} r={5} fill="#e0b86a" />)}<ellipse cx={1230} cy={886} rx={42} ry={12} fill="#1f4a2f" /><Cl d={`M1218 884L${1216 + j(14) * 0.5} 470Q1228 456 1240 470L1240 884Z`} c="#fff6e0" w={7} /><Cl d={`M1242 478Q1330 ${450 + 18 * Math.sin(TAU * 2 * T)} 1460 ${530 + 22 * Math.sin(TAU * (2 * T - 0.25))}Q1340 ${590 + 16 * Math.sin(TAU * (2 * T - 0.2))} 1242 612Z`} c="#f0503f" /><path d={fp(1310, 535, 40, 0.3 + v * 0.06)} stroke="#c93a2c" strokeWidth={4} fill="none" strokeLinecap="round" />
        {(() => { const x = 960 + 90 * Math.sin(TAU * T), a = T * TAU; return <g><Cl d={blob(40 + v, x, 850, 48, 47, 11, 0.06)} c="#ffffff" /><path d={dimples(40, a, 0, 34)} transform={`translate(${x} 850)`} fill="#c3d0d8" /></g>; })()}{A(20, (i) => <path key={i} d={fp(80 + ((i * 313) % 1800), 920 + ((i * 41) % 130), 38, i * 0.7 + v * 0.05)} stroke="#68b53f" strokeWidth={4} fill="none" strokeLinecap="round" />)}{A(9, (i) => <g key={i} transform={`translate(${130 + i * 212} ${1010 + (i % 2) * 24}) rotate(${6 * Math.sin(TAU * (2 * T + i * 0.2))})`}>{A(5, (k) => <circle key={k} cx={Math.cos(k * 1.257 + v * 0.05) * 19} cy={-10 + Math.sin(k * 1.257 + v * 0.05) * 19} r={14} fill={['#ff8fb5', '#ffffff', '#c59bff'][i % 3]} stroke="#00000022" strokeWidth={3} />)}<circle cy={-10} r={11} fill="#ffc93a" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
