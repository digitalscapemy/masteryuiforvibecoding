import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bentuk Memphis melantun dengan bayang keras; kayu, tee dan bola di tepi; tengah dibiarkan kosong. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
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
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Lengkung Catmull-Rom melalui titik. */
const spl = (p: number[][], closed = false) => { const n = p.length, g = (i: number) => (closed ? p[((i % n) + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return closed ? d + 'Z' : d; };
/** Bentuk organik tertutup di sekitar (x,y). */
const blob = (s: number, x: number, y: number, rx: number, ry: number, n = 9, j = 0.25) => { const r = mulberry32(s); return spl(A(n, (i) => { const a = (i / n) * TAU, k = 1 - j / 2 + r() * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Kepala driver dari sisi muka, hosel di (0,0). */
const DRIVER = 'M-10 -70L10 -70L13 -14C40 -34 96 -40 140 -20C182 0 190 44 168 70C146 92 70 98 24 86C-14 76 -26 40 -14 6Z';
const SH: [number, number, string, number, number][] = [[200, 180, 'z', 1, 0], [470, 120, 'c', 0.9, 0.2], [1480, 130, 'q', 1, 0.5], [1780, 260, 't', 1, 0.1], [130, 540, 'r', 0.9, 0.35], [1800, 640, 'h', 1, 0.6], [510, 965, 'q', 1, 0.8], [720, 980, 't', 0.8, 0.45], [1060, 90, 'r', 0.7, 0.7], [1240, 980, 'z', 0.9, 0.9], [1660, 950, 'c', 1.1, 0.3], [760, 110, 'h', 0.8, 0.55]];
const Sh: React.FC<{k: string; f: string; g: string}> = ({k, f, g}) => { switch (k) { case 'z': return <path d="M-90 20L-54 -24L-18 20L18 -24L54 20L90 -24" stroke={f} strokeWidth={20} fill="none" strokeLinejoin="round" strokeLinecap="round" />; case 'c': return <g><circle r={56} fill={f} /><circle r={25} fill={g} /></g>; case 'q': return <path d="M-90 0Q-68 -50 -45 0T0 0T45 0T90 0" stroke={f} strokeWidth={18} fill="none" strokeLinecap="round" />; case 't': return <path d="M0 -60L62 48H-62Z" fill={f} />; case 'r': return <g><rect x={-54} y={-54} width={108} height={108} fill={f} />{A(9, (i) => <circle key={i} cx={-32 + (i % 3) * 32} cy={-32 + Math.floor(i / 3) * 32} r={8} fill={g} />)}</g>; default: return <g><path d="M-66 20A66 66 0 0 1 66 20Z" fill={f} />{A(4, (i) => <path key={i} d={`M${-42 + i * 28} 20v-26`} stroke={g} strokeWidth={8} />)}</g>; } };

export const P0174MemphisGolf: React.FC = () => {
  const t = useT();
  const C = ['#ff6fa3', '#ffd23f', '#3f6be0', '#ffffff', '#ff8a4a'], bo = (p: number) => Math.abs(wave(t, 2, p));
  return (
    <AbsoluteFill style={{background: '#a9ecd9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#a9ecd9" />{A(9, (j) => A(16, (i) => <path key={`${i}${j}`} d={(i + j) % 2 ? 'M-9 0H9M0 -9V9' : 'M-8 6L8 -6'} transform={`translate(${i * 128 + (j % 2) * 64} ${j * 130 + 30}) rotate(${(i + j) % 2 ? t * 90 : 0})`} stroke="#57bfa5" strokeWidth={6} strokeLinecap="round" />))}<path d={blob(5, 300, 620, 330, 290, 9, 0.25)} fill="#ffd23f" /><path d={blob(8, 1560, 520, 330, 330, 9, 0.25)} fill="#ff9fc2" />{A(13, (i) => <path key={i} d={`M${1340 + i * 36} 840l90 -150`} stroke="#fff" strokeWidth={9} opacity={0.6} />)}
        {SH.map(([x, y, k, s, p], i) => { const b = bo(p), r = 360 * ss(0, 1, fr(t + p)) * (i % 2 ? 1 : -1) * (k === 'c' ? 0 : 1); return <g key={i}><g transform={`translate(${x + 12} ${y + 14 - 34 * b}) rotate(${r}) scale(${s})`}><Sh k={k} f="#22283f" g="#22283f" /></g><g transform={`translate(${x} ${y - 34 * b}) rotate(${r}) scale(${s})`}><Sh k={k} f={C[i % 5]} g={C[(i + 2) % 5]} /></g></g>; })}
        {['#22283f', ''].map((d, k) => <g key={k} transform={`translate(${d ? 14 : 0} ${d ? 16 : 0})`}><g transform={`translate(1560 560) rotate(${24 + 9 * wave(t, 2)})`}><rect x={-11} y={-440} width={22} height={400} fill={d || '#ffffff'} /><path d="M-15 -440H15V-260H-15Z" fill={d || '#3f6be0'} />{!d && A(6, (i) => <path key={i} d={`M-15 ${-426 + i * 28}L15 ${-414 + i * 28}`} stroke="#ffd23f" strokeWidth={7} />)}<g transform="scale(1.15)"><path d={DRIVER} fill={d || '#ff8a4a'} />{!d && <g>{A(4, (i) => <path key={i} d={`M30 ${2 + i * 15}H140`} stroke="#22283f" strokeWidth={6} strokeLinecap="round" />)}</g>}</g></g><g transform={`translate(300 ${720}) rotate(${6 * wave(t, 2, 0.25)} 0 200)`}><path d="M-92 -60H92Q86 -14 26 4L12 190L0 232L-12 190L-26 4Q-86 -14 -92 -60Z" fill={d || '#ff6fa3'} />{!d && <path d="M-92 -60H92L88 -38H-88Z" fill="#fff" />}{!d && A(4, (i) => <path key={i} d={`M${-16 + i * 1.5} ${40 + i * 34}l${32 - i * 3} 12`} stroke="#22283f" strokeWidth={8} />)}</g>{d ? <circle cx={300} cy={530 - 130 * bo(0.1)} r={124} fill={d} /> : null}</g>)}<Ball x={300} y={530 - 130 * bo(0.1)} r={124} a={t * TAU} c={['#ffffff', '#ffffff', '#e0eef4', '#a9c9e0']} dk="#3f6be0" op={0.5} n={130} />
      </svg>
    </AbsoluteFill>
  );
};
