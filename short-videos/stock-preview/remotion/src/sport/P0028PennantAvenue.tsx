import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Jalan masuk dengan 18 tiang panji warna polos diunjur perspektif; kain berkibar beralun berantai. */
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
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const C = cam(0, 2.1, 0, 0, -0.05, 1080, W / 2, 700);
const COL = ['#ef4b4b', '#ffb52e', '#33b679', '#2f8fe0', '#8e5bd6', '#ff7bac', '#19b5b0', '#f26b21', '#f4f6f8'];

export const P0028PennantAvenue: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#7cc8ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#2f93d8', '#8ed0f0', '#e9f7f8']} /><LG id="l" c={['#8fd474', '#3c9e58']} /><LG id="rd" c={['#cfd6dc', '#8d99a6']} /></defs><rect width={W} height={H} fill="url(#s)" />
        {[[0.1, 180, 1.2], [0.5, 320, 0.7], [0.8, 120, 0.9]].map(([p, y, s], i) => <path key={i} transform={`translate(${fr(p + t) * 2600 - 340} ${y}) scale(${s})`} d="M-180 30C-230 30 -226 -24 -172 -26C-160 -80 -84 -88 -58 -50C-30 -112 64 -106 76 -44C128 -68 184 -30 166 4C206 12 194 30 166 30Z" fill="#fff" opacity={0.92} />)}
        {A(24, (i) => <path key={i} d={blob(i + 4, i * 86 - 30, 690, 74, 74, 8, 0.3)} fill={i % 2 ? '#3f8f62' : '#4a9d6c'} />)}
        <path d="M0 740H1920V1080H0Z" fill="url(#l)" />{(() => { const a = C(-2.4, 0, 2.4), b = C(2.4, 0, 2.4), d = C(2.4, 0, 60), e = C(-2.4, 0, 60); return <g><path d={`M${a[0]} ${a[1] + 100}L${e[0]} ${e[1]}L${d[0]} ${d[1]}L${b[0]} ${b[1] + 100}Z`} fill="url(#rd)" />{A(13, (i) => { const z = 2.4 * Math.pow(1.27, i), z2 = z * 1.12, p = C(-0.07, 0, z), q = C(0.07, 0, z2); return <path key={i} d={`M${p[0]} ${p[1]}H${2 * 960 - p[0]}L${q[0]} ${q[1]}H${2 * 960 - q[0]}Z`} fill="#fff" opacity={0.8} />; })}</g>; })()}
        <g transform="translate(960 748)"><path d="M-210 0V-86H210V0Z" fill="#fdf7ea" /><path d="M-240 -84L-150 -140H150L240 -84Z" fill="#b8503f" /><path d="M-70 -84L0 -150L70 -84Z" fill="#fdf7ea" stroke="#b8503f" strokeWidth={9} />{A(6, (i) => <rect key={i} x={-64 + i * 24} y={-82} width={8} height={82} fill="#d8cdb8" />)}{[-180, -140, -100, 84, 124, 164].map((x) => <path key={x} d={`M${x} -14V-52a9 9 0 0 1 18 0V-14Z`} fill="#3f6f92" />)}<rect x={-3} y={-206} width={6} height={60} fill="#fff" /><path d={flagD(44, 24, t, 2, 5)} transform="translate(3 -205)" fill="#33b679" /></g>
        {A(9, (k) => 8 - k).map((k) => { const z = 4.2 + k * 3.3, m = 1080 / (z * Math.cos(-0.05)); return <g key={k}>{[-1, 1].map((s) => { const b = C(s * 3.5, 0, z), p = C(s * 3.5, 5.6, z), fw = 1.95 * m * -s, fh = 1.2 * m, c = COL[(k + (s > 0 ? 4 : 0)) % 9], ph = -k * 0.09 + (s > 0 ? 0.07 : 0), hd = C(s * 4.7, 0.9, z); return <g key={s}><path d={blob(k + 3, hd[0], hd[1], 1.1 * m, 0.85 * m, 9, 0.12)} fill={k % 2 ? '#2f7f55' : '#388c5f'} /><path d={blob(k + 3, hd[0] - 0.2 * m, hd[1] - 0.25 * m, 0.7 * m, 0.45 * m, 9, 0.2)} fill="#5fb377" opacity={0.7} /><ellipse cx={b[0] + s * 0.9 * m} cy={b[1]} rx={1 * m} ry={0.06 * m} fill="#1f6a43" opacity={0.3} /><rect x={b[0] - 0.045 * m} y={p[1]} width={0.09 * m} height={b[1] - p[1]} fill="#f7fafb" /><rect x={b[0] + 0.005 * m} y={p[1]} width={0.04 * m} height={b[1] - p[1]} fill="#b9c7d0" /><circle cx={b[0]} cy={p[1]} r={0.1 * m} fill="#ffcf4a" /><path d={flagD(-fw, fh, t, 2, 0.17 * m, false, ph)} transform={`translate(${b[0] + s * 0.05 * m} ${p[1] + 0.12 * m})`} fill={c} />{[0.25, 0.6].map((u) => <path key={u} d={`M${b[0] - fw * u} ${p[1] + 0.12 * m + 0.17 * m * Math.pow(u, 0.8) * Math.sin(TAU * (2 * t - u * 1.15 + ph))}q${0.1 * m} ${fh * 0.5} 0 ${fh * 0.94}`} stroke="#14304a" strokeWidth={0.13 * m} fill="none" opacity={0.12} />)}</g>; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
