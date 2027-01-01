import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kayu besi berputar melintasi matahari gergasi; dilambung dan jatuh, burung dan rumput beralun. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
/** Kepala kayu besi (muka menghala kanan), hosel di (0,0) ke atas. */
const IRON = 'M-9 -60L9 -60L10 -6C14 8 30 10 52 2C86 -12 118 -26 134 -22C146 -18 148 10 142 34C136 54 120 62 96 62L10 60C-10 60 -18 48 -16 30Z';

export const P0088TumblingIron: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.5), x = lp(260, 1560, u), y = 960 - 4 * 700 * u * (1 - u), rot = -40 + 360 * 2 * u, o = ss(0, 0.05, u) * (1 - ss(0.95, 1, u));
  return (
    <AbsoluteFill style={{background: '#e8442e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#7a1530', '#d9342e', '#ff7a3a', '#ffc46b']} /><LG id="sn" c={['#fff0b0', '#ffb04a', '#ff7a3a']} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1000} cy={520} r={520 + 14 * wave(t, 1)} fill="#ffcf7a" opacity={0.18} /><circle cx={1000} cy={520} r={400} fill="url(#sn)" />{[690, 752, 804, 850].map((q, i) => <rect key={q} x={560} y={q} width={880} height={9 + i * 6} fill="#ff6a36" opacity={0.75} />)}
        {A(6, (i) => <path key={i} d={blob(i + 41, fr(t + i * 0.19) * 2900 - 490, 180 + i * 84, 340, 15, 11, 0.5)} fill={i % 2 ? '#ffb05c' : '#a82236'} opacity={0.55} />)}{A(7, (i) => { const q = fr(t + i * 0.03 + 0.2) * 2200 - 140, yy = 250 + Math.abs(i - 3) * 26 + 10 * wave(t, 2, i * 0.1), f = 14 * wave(t, 9, i * 0.13); return <path key={i} d={`M${q - 24} ${yy - f}Q${q - 9} ${yy - 8} ${q} ${yy}Q${q + 9} ${yy - 8} ${q + 24} ${yy - f}`} stroke="#3a0d1c" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
        {[5, 4, 3, 2, 1].map((j) => { const v = u - j * 0.012; return v > 0 && <g key={j} transform={`translate(${lp(260, 1560, v)} ${960 - 2800 * v * (1 - v)}) rotate(${-40 + 720 * v})`} opacity={o * (0.16 - j * 0.025)}><path d="M-7 -340H7L5 300H-5Z" fill="#3a0d1c" /><g transform="translate(0 330)"><path d={IRON} fill="#3a0d1c" /></g></g>; })}
        <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} fill="#1f0712"><path d="M-7 -200H7L5 300H-5Z" /><path d="M-12 -360Q0 -370 12 -360L9 -190H-9Z" /><g transform="translate(0 330)"><path d={IRON} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M36 ${14 + k * 9}H${112 - k * 2}`} stroke="#ff7a3a" strokeWidth={2.4} opacity={0.7} />)}</g><path d="M3 -190L3 296" stroke="#ff9a5c" strokeWidth={2.4} /></g>
        <path d={ridge(5, 900, 24)} fill="#4a1022" /><path d={ridge(14, 950, 16)} fill="#2c0a17" /><g fill="#2c0a17"><path d="M1560 950V660H1569V950Z" /><path d={flagD(128, 74, t, 2, 12)} transform="translate(1569 662)" /></g>{[90, 170, 1760, 1850].map((q, i) => <path key={q} d={`M${q - 8} 960Q${q} 840 ${q - 4} 760H${q + 6}Q${q + 2} 840 ${q + 10} 960ZM${q} 560Q${q + 60} 640 ${q + 50} 770Q${q} 800 ${q - 48} 770Q${q - 60} 640 ${q} 560Z`} fill="#2c0a17" />)}<path d={blades(5, 260, -10, 1930, 1010, 110, t, 13, 5, 70)} fill="#1f0712" /><path d={blades(6, 130, -10, 1930, 1095, 170, t, 18, 7)} fill="#12040b" />
      </svg>
    </AbsoluteFill>
  );
};
