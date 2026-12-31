import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: tanduk kemewahan dengan buah tuaian, cahaya pagi melintasi setiap keping kaca. */
type Pt = [number, number];
const LEAD = '#15121c';
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const glass = (c: string, k: number) => { const a = hx(c), q = Math.max(0, Math.min(1, k)); return `rgb(${a.map((v) => Math.round(q < 0.5 ? v * (0.46 + q * 1.08) : v + (255 - v) * (q - 0.5) * 1.05)).join(',')})`; };
const li = (x: number, y: number, t: number) => 0.42 + 0.34 * Math.exp(-(((((((x + y * 0.55) / 3000 - t + 2.5) % 1) - 0.5) / 0.13)) ** 2)) + 0.07 * wave(t, 2, x / 700 + y / 900);
// latar Voronoi: potong segi empat dengan setengah satah
const CELLS = (() => { const r = mulberry32(495), P: Pt[] = []; for (let i = 0; i < 11; i++) for (let j = 0; j < 7; j++) P.push([(i + 0.15 + r() * 0.7) * (W / 11), (j + 0.15 + r() * 0.7) * (H / 7)]); return P.map((p, k) => { let q: Pt[] = [[-10, -10], [W + 10, -10], [W + 10, H + 10], [-10, H + 10]]; P.forEach((o, m) => { if (m === k || Math.hypot(o[0] - p[0], o[1] - p[1]) > 640) return; const mx = (p[0] + o[0]) / 2, my = (p[1] + o[1]) / 2, nx = o[0] - p[0], ny = o[1] - p[1], f = (v: Pt) => (v[0] - mx) * nx + (v[1] - my) * ny, n: Pt[] = []; q.forEach((v, i) => { const w = q[(i + 1) % q.length], a = f(v), b = f(w); if (a <= 0) n.push(v); if (a * b < 0) { const s = a / (a - b); n.push([v[0] + (w[0] - v[0]) * s, v[1] + (w[1] - v[1]) * s]); } }); q = n; }); const d = Math.hypot(p[0] - 1180, p[1] - 330), c = d < 330 ? ['#ffe08a', '#ffcf5c', '#fff0b8'] : d < 640 ? ['#f7a94c', '#ffc766', '#f28e4a'] : p[1] > 830 ? ['#2f7a5c', '#3f9468', '#256350'] : ['#3f7fc4', '#5a9fd9', '#2f63a8', '#6fb8d9', '#7a6fc4']; return {p, d: 'M' + q.map((v) => v.map((z) => z.toFixed(1)).join(' ')).join('L') + 'Z', c: c[Math.floor(r() * c.length)]}; }); })();
const Pc: React.FC<{d: string; c: string; x: number; y: number; t: number; w?: number}> = ({d, c, x, y, t, w = 9}) => <path d={d} fill={glass(c, li(x, y, t))} stroke={LEAD} strokeWidth={w} strokeLinejoin="round" />;
const arc = (x: number, y: number, r: number, a: number, b: number, r0 = 0) => { const p = (q: number, k: number) => `${(x + Math.cos(q) * k).toFixed(1)} ${(y + Math.sin(q) * k).toFixed(1)}`; return `M${p(a, r0)}L${p(a, r)}A${r} ${r} 0 0 1 ${p(b, r)}L${p(b, r0)}${r0 ? `A${r0} ${r0} 0 0 0 ${p(a, r0)}` : ''}Z`; };
const Round: React.FC<{x: number; y: number; r: number; c: string[]; t: number; o?: number}> = ({x, y, r, c, t, o = 0}) => <g>{c.map((q, i) => { const a = o + (i / c.length) * TAU, b = o + ((i + 1) / c.length) * TAU, m = (a + b) / 2; return <Pc key={i} d={arc(x, y, r, a, b, r * 0.38)} c={q} x={x + Math.cos(m) * r} y={y + Math.sin(m) * r} t={t} w={7} />; })}<circle cx={x} cy={y} r={r * 0.38} fill={glass(c[0], li(x, y, t) + 0.16)} stroke={LEAD} strokeWidth={7} /><circle cx={x} cy={y} r={r} fill="none" stroke={LEAD} strokeWidth={11} /></g>;
const Lf: React.FC<{x: number; y: number; a: number; s: number; t: number; c?: [string, string]}> = ({x, y, a, s, t, c = ['#6fbf4a', '#2f8a4a']}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><Pc d="M0 0C30 -50 90 -60 140 -10C100 -14 50 -6 0 0Z" c={c[0]} x={x} y={y - 30} t={t} /><Pc d="M0 0C40 46 100 40 140 -10C100 -14 50 -6 0 0Z" c={c[1]} x={x} y={y + 30} t={t} /></g>;

export const F495Cornucopia: React.FC = () => {
  const t = useT();
  // tanduk: jalur antara dua lengkung
  const N = 9, o = (u: number): [Pt, Pt] => { const a = Math.PI * (1.02 - 0.86 * u) + 0.25, cx = 620, cy = 640, rr = 300 - 60 * u, x = cx + Math.cos(-a) * rr * 1.05 + u * 190, y = cy + Math.sin(-a) * rr * 0.95 + u * u * 230, w = 14 + 172 * u ** 1.15, q = a - Math.PI / 2 - 0.5 * u; const nx = Math.cos(-q - Math.PI / 2), ny = Math.sin(-q - Math.PI / 2); return [[x + nx * w, y + ny * w], [x - nx * w, y - ny * w]]; };
  const S = Array.from({length: N + 1}, (_, i) => o(i / N)), H1 = ['#c9772c', '#e8a044', '#a8541f', '#f2bd5c'];
  const [ma, mb] = S[N], mx = (ma[0] + mb[0]) / 2, my = (ma[1] + mb[1]) / 2, ml = Math.hypot(ma[0] - mb[0], ma[1] - mb[1]) / 2, ang = (Math.atan2(mb[1] - ma[1], mb[0] - ma[0]) * 360) / TAU;
  const f = (x: number, y: number) => [mx + x, my + y] as const;
  const G = (x: number, y: number, n: number[][], c: string[]) => n.map(([a, b], i) => { const [p, q] = f(x + a, y + b); return <g key={`${x}${i}`}><circle cx={p} cy={q} r={33} fill={glass(c[i % c.length], li(p, q, t))} stroke={LEAD} strokeWidth={9} /><path d={`M${p - 17} ${q - 8}A20 20 0 0 1 ${p - 4} ${q - 19}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.55} /></g>; });
  const pu = (x: number, y: number) => { const [p, q] = f(x, y); return <g>{[[-92, 48, '#d9641e'], [92, 48, '#c9541a'], [-50, 52, '#f28a2e'], [50, 52, '#e87a24'], [0, 50, '#ffb04a']].map(([dx, rx, c], i) => <ellipse key={i} cx={p + (dx as number)} cy={q} rx={rx as number} ry={104} fill={glass(c as string, li(p + (dx as number), q, t))} stroke={LEAD} strokeWidth={10} />)}<Pc d={`M${p - 16} ${q - 96}C${p - 22} ${q - 140} ${p + 4} ${q - 158} ${p + 30} ${q - 152}L${p + 24} ${q - 126}C${p + 12} ${q - 128} ${p + 12} ${q - 112} ${p + 16} ${q - 96}Z`} c="#5f8f3a" x={p} y={q - 120} t={t} /></g>; };
  const wh = (x: number, y: number, a: number) => { const [p, q] = f(x, y); return <g transform={`translate(${p} ${q}) rotate(${a + 1.4 * wave(t, 1, a / 90)})`}><path d="M0 0V-190" stroke={LEAD} strokeWidth={16} /><path d="M0 0V-190" stroke={glass('#e8b03a', li(p, q, t))} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => [-1, 1].map((d) => <Pc key={`${i}${d}`} d={`M0 ${-130 - i * 34}C${d * 8} ${-160 - i * 34} ${d * 32} ${-176 - i * 34} ${d * 38} ${-182 - i * 34}C${d * 42} ${-150 - i * 34} ${d * 24} ${-132 - i * 34} 0 ${-130 - i * 34}Z`} c={d < 0 ? '#ffd35c' : '#e8a83a'} x={p + a * 3} y={q - 150 - i * 34} t={t} w={7} />))}<Pc d="M0 -290C-20 -314 -16 -344 0 -364C16 -344 20 -314 0 -290Z" c="#ffd35c" x={p} y={q - 330} t={t} w={7} /></g>; };
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="tx" width="90" height="90" patternUnits="userSpaceOnUse">{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 37) % 90} ${(i * 61) % 90}q8 -6 16 0`} stroke={i % 2 ? '#fff' : '#000'} strokeWidth={2.4} fill="none" opacity={0.1} />)}</pattern><radialGradient id="vg" cx="0.55" cy="0.42" r="0.8"><stop offset="0.45" stopColor="#0c0a18" stopOpacity="0" /><stop offset="1" stopColor="#0c0a18" stopOpacity="0.6" /></radialGradient></defs>
        {CELLS.map((c, i) => <Pc key={i} d={c.d} c={c.c} x={c.p[0]} y={c.p[1]} t={t} />)}
        {/* sinar kaca */}
        {Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU + 0.13; return <path key={i} d={`M${1180 + Math.cos(a) * 118} ${330 + Math.sin(a) * 118}L${1180 + Math.cos(a) * 330} ${330 + Math.sin(a) * 330}`} stroke={LEAD} strokeWidth={8} />; })}<Round x={1180} y={330} r={118} c={['#fff3b8', '#ffe27a', '#fff3b8', '#ffd95c', '#fff3b8', '#ffe27a', '#fff3b8', '#ffd95c']} t={t} />
        {wh(-40, -40, -34)}{wh(60, -70, -10)}{wh(150, -40, 16)}
        {/* tanduk */}
        {Array.from({length: N}, (_, i) => { const [a, b] = S[i], [c, d] = S[i + 1], m0: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m1: Pt = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2]; return <g key={i}><Pc d={`M${a}L${c}L${m1}L${m0}Z`} c={H1[i % 4]} x={a[0]} y={a[1]} t={t} /><Pc d={`M${m0}L${m1}L${d}L${b}Z`} c={H1[(i + 2) % 4]} x={b[0]} y={b[1]} t={t} /></g>; })}
        <g transform={`translate(${mx} ${my}) rotate(${ang})`}><ellipse rx={ml + 14} ry={74} fill={glass('#7a3a1c', 0.4)} stroke={LEAD} strokeWidth={14} /><ellipse rx={ml + 14} ry={74} fill="none" stroke={glass('#ffce6b', li(mx, my, t))} strokeWidth={7} /></g>
        <Lf x={f(60, 180)[0]} y={f(60, 180)[1]} a={150} s={1.3} t={t} /><Lf x={f(420, 170)[0]} y={f(420, 170)[1]} a={20} s={1.4} t={t} />
        {pu(260, 60)}
        <Round x={f(70, 30)[0]} y={f(70, 30)[1]} r={78} c={['#e23b3b', '#c92a3a', '#f2604a', '#d93a34', '#b8202e']} t={t} o={0.3} /><Lf x={f(72, -46)[0]} y={f(72, -46)[1]} a={-40} s={0.6} t={t} />
        <Round x={f(150, 158)[0]} y={f(150, 158)[1]} r={66} c={['#ff9a2e', '#ffb54a', '#f28a1e', '#ffc266', '#ff9a2e', '#f7a43a']} t={t} />
        {G(430, 40, [[0, 0], [60, 4], [-30, 50], [30, 54], [88, 52], [0, 104], [58, 106], [28, 156]], ['#8a4ac4', '#a862d9', '#6a2fa8', '#7a3ab8'])}<Lf x={f(462, -20)[0]} y={f(462, -20)[1]} a={-24} s={0.85} t={t} />
        <Round x={f(290, 176)[0]} y={f(290, 176)[1]} r={60} c={['#a9d94a', '#8cc43a', '#c4e86a', '#7ab52e', '#a9d94a']} t={t} o={0.8} />{G(12, 130, [[0, 0], [40, 44]], ['#e23b6a', '#c92a5a'])}
        <rect width={W} height={H} fill="url(#tx)" /><rect width={W} height={H} fill="url(#vg)" /><rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={LEAD} strokeWidth={34} /><rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke="#5a5470" strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
