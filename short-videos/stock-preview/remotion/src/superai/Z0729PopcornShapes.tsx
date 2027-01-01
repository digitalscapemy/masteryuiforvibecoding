import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** mesin popkorn meletupkan bentuk idea | letup, jatuh */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const PO = R(14, 26, (r, i) => ({p: r(), vx: (r() - 0.35) * 620, vy: 620 + r() * 300, k: i % 6, r: r() * 360, s: 0.75 + r() * 0.5, c: ['#ff6b57', '#ffc93f', '#3fbfae', '#5f8ff0', '#b06bf0', '#ff8fc0'][Math.floor(r() * 6)]}));
const Sp: React.FC<{k: number; c: string}> = ({k, c}) => { const st = (n: number, a: number, b: number) => sm(N(n * 2).map((i) => { const q = (i / (n * 2)) * TAU - TAU / 4, r = i % 2 ? b : a; return [Math.cos(q) * r, Math.sin(q) * r]; }), true), d = k === 0 ? st(5, 44, 24) : k === 1 ? 'M0 34C-52 0 -44 -40 -18 -38C-6 -38 0 -28 0 -20C0 -28 6 -38 18 -38C44 -40 52 0 0 34Z' : k === 2 ? 'M-30 -30Q0 -38 30 -30Q38 0 30 30Q0 38 -30 30Q-38 0 -30 -30Z' : k === 3 ? 'M0 -40Q10 -34 38 28Q34 38 0 36Q-34 38 -38 28Q-10 -34 0 -40Z' : k === 4 ? 'M0 -36A36 36 0 1 1 -.1 -36Z' : 'M-14 -38H14V-14H38V14H14V38H-14V14H-38V-14H-14Z'; return <g><path d={d} fill={sh(c, -0.3)} transform="translate(5 7)" /><path d={d} fill={c} /><path d="M-18 -16Q-10 -26 4 -26" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} /></g>; };
const S0: React.FC = () => {
  const t = useT();
const CX = 640;
return <>
  <Bg c={['#fff0c2', '#ffdc8a', '#ffc565']} />{N(14).map((i) => <path key={i} d={`M640 500L${640 + Math.cos(i * TAU / 14 + TAU * t / 14) * 1700} ${500 + Math.sin(i * TAU / 14 + TAU * t / 14) * 1700}L${640 + Math.cos((i + 0.5) * TAU / 14 + TAU * t / 14) * 1700} ${500 + Math.sin((i + 0.5) * TAU / 14 + TAU * t / 14) * 1700}Z`} fill="#fff6d8" opacity={0.35} />)}<rect y={930} width={W} height={160} fill="#e88a4a" /><rect y={930} width={W} height={16} fill="#ffb078" /><Sd x={CX + 20} y={952} rx={400} ry={36} c="#5a2410" o={0.6} />
  <rect x={380} y={690} width={520} height={250} rx={26} fill="#a82a24" transform="translate(10 8)" /><rect x={380} y={690} width={520} height={250} rx={26} fill="#e5433a" />{N(6).map((i) => <path key={i} d={`M${410 + i * 84} 700h40v232h-40Z`} fill="#fff3e0" opacity={0.95} />)}<rect x={480} y={770} width={320} height={110} rx={20} fill="#ffc93f" /><circle cx={550} cy={825} r={24} fill="#e5433a" /><circle cx={640} cy={825} r={24} fill="#fff" /><circle cx={730} cy={825} r={24} fill="#3fbfae" />
  <rect x={400} y={260} width={480} height={440} rx={20} fill="#fff" opacity={0.5} /><defs><clipPath id="bx"><rect x={408} y={268} width={464} height={428} rx={16} /></clipPath></defs><g clipPath="url(#bx)">{R(5, 46, (r, i) => ({x: 420 + r() * 440, y: 690 - r() * 130 * (1 - Math.abs(i / 23 - 1) * 0.2), k: i % 6, r: r() * 360, p: r(), c: ['#ff6b57', '#ffc93f', '#3fbfae', '#5f8ff0', '#b06bf0', '#ff8fc0'][Math.floor(r() * 6)]})).sort((a, b) => a.y - b.y).map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y - 14 * Math.abs(wave(t, 5, q.p))}) rotate(${q.r + 12 * wave(t, 5, q.p)}) scale(0.86)`}><Sp k={q.k} c={q.c} /></g>)}</g>
  <g transform={`rotate(${3 * wave(t, 10)} ${CX} 300)`}><path d={`M${CX} 250V300`} stroke="#8a97a3" strokeWidth={14} /><path d={`M${CX - 110} 310H${CX + 110}L${CX + 84} 410H${CX - 84}Z`} fill="#b9c4cd" /><path d={`M${CX - 110} 310H${CX - 50}L${CX - 40} 410H${CX - 84}Z`} fill="#eef3f6" /><ellipse cx={CX} cy={310} rx={110} ry={18} fill="#7f8c98" /></g>
  {PO.map((q, i) => { const u = mod(t * 2 + q.p), T = u * 1.5, x = CX + q.vx * T, y = 300 - q.vy * T + 620 * T * T, s = q.s * Math.min(1, u * 9); return y < 1150 ? <g key={i} transform={`translate(${x} ${y}) rotate(${q.r + u * 500}) scale(${s})`} opacity={1 - ss(0.9, 1, u)}><Sp k={q.k} c={q.c} /></g> : null; })}
  <path d="M376 262H904L870 180H410Z" fill="#e5433a" opacity={0} /><rect x={400} y={260} width={480} height={440} rx={20} fill="none" stroke="#e5433a" strokeWidth={20} /><path d="M440 320V560" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.75} />{N(3).map((i) => <path key={i} d={`M${CX} 250l${[-60, 0, 60][i]} -${60 + 14 * wave(t, 10, i / 3)}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5 + 0.4 * wave(t, 10, i / 3)} />)}
</>;
};

export const Z0729PopcornShapes: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
