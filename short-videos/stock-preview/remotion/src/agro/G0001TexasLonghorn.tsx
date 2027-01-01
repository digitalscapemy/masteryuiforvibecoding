import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/* ---- Fungsi matematik (dikongsi scene G lain): laluan licin, tiub, IK, langkah, warna, putaran 3D ---- */
/** Laluan licin Catmull-Rom melalui titik rata [x,y,x,y...]. */
export const sm = (p: number[], closed = true, k = 1 / 6) => {
  const n = p.length / 2, g = (i: number) => { const j = closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i)); return [p[j * 2], p[j * 2 + 1]]; };
  let d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += `C${(b[0] + (c[0] - a[0]) * k).toFixed(1)} ${(b[1] + (c[1] - a[1]) * k).toFixed(1)} ${(c[0] - (e[0] - b[0]) * k).toFixed(1)} ${(c[1] - (e[1] - b[1]) * k).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d + (closed ? 'Z' : '');
};
/** Bentuk simetri: separuh kanan [dx,y...] dicermin di cx. */
export const sym = (h: number[], cx = 0) => { const a: number[] = [], b: number[] = []; for (let i = 0; i < h.length; i += 2) { a.push(cx + h[i], h[i + 1]); if (Math.abs(h[i]) > 0.01) b.unshift(cx - h[i], h[i + 1]); } return sm([...a, ...b]); };
/** Tiub menirus sepanjang titik; w = separuh lebar setiap titik. */
export const tube = (p: number[], w: number[]) => {
  const n = p.length / 2, l: number[] = [], r: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = p[b * 2] - p[a * 2], dy = p[b * 2 + 1] - p[a * 2 + 1], m = Math.hypot(dx, dy) || 1, q = w[Math.min(i, w.length - 1)];
    l.push(p[i * 2] - (dy / m) * q, p[i * 2 + 1] + (dx / m) * q); r.unshift(p[i * 2] + (dy / m) * q, p[i * 2 + 1] - (dx / m) * q);
  }
  return sm([...l, ...r]);
};
/** Sendi tengah dua ruas (bend 1/-1). */
export const ik = (x: number, y: number, X: number, Y: number, a: number, b: number, bend: number) => {
  const d = Math.min(Math.hypot(X - x, Y - y), a + b - 0.01), c = (a * a + d * d - b * b) / (2 * a * d), t = Math.atan2(Y - y, X - x) + bend * Math.acos(Math.max(-1, Math.min(1, c)));
  return [x + a * Math.cos(t), y + a * Math.sin(t)];
};
/** Tapak kaki berjalan: fasa p, langkah S, angkat h. Jarak tanah setiap kitaran = S/duty. */
export const gait = (p: number, S: number, h: number, duty = 0.62) => {
  const u = ((p % 1) + 1) % 1;
  if (u < duty) return [S / 2 - (S * u) / duty, 0];
  const v = (u - duty) / (1 - duty), e = v * v * (3 - 2 * v);
  return [-S / 2 + S * e, -Math.sin(Math.PI * v) * h];
};
export const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a: string, b: string, t: number) => { const A = hx(a), B = hx(b), u = Math.max(0, Math.min(1, t)); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
export const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** Naik-tahan-turun berkala: 0 sebelum a, 1 antara b..c, 0 selepas d. */
export const gate = (t: number, a: number, b: number, c: number, d: number) => { const u = ((t % 1) + 1) % 1; return ease((u - a) / (b - a)) * (1 - ease((u - c) / (d - c))); };
export const rot = (v: number[], ay: number, ax = 0) => { const [x, y, z] = v, X = x * Math.cos(ay) + z * Math.sin(ay), Z = -x * Math.sin(ay) + z * Math.cos(ay); return [X, y * Math.cos(ax) - Z * Math.sin(ax), y * Math.sin(ax) + Z * Math.cos(ax)]; };
/** Helaian bulu pendek mengelilingi garis titik (rata). */
export const hairs = (p: number[], n: number, len: number, seed: number, lean = 0, closed = true) => {
  const r = mulberry32(seed), m = p.length / 2; let d = '';
  for (let i = 0; i < n; i++) {
    const u = ((i + r()) / n) * (closed ? m : m - 1), a = Math.floor(u) % m, b = (a + 1) % m, f = u - Math.floor(u), x = p[a * 2] + (p[b * 2] - p[a * 2]) * f, y = p[a * 2 + 1] + (p[b * 2 + 1] - p[a * 2 + 1]) * f;
    const dx = p[b * 2] - p[a * 2], dy = p[b * 2 + 1] - p[a * 2 + 1], q = Math.hypot(dx, dy) || 1, L = len * (0.5 + r() * 0.8);
    d += `M${(x - (dy / q) * -3).toFixed(1)} ${(y - (dx / q) * 3).toFixed(1)}q${((dy / q) * L * 0.5).toFixed(1)} ${((-dx / q) * L * 0.5).toFixed(1)} ${((dy / q) * L + lean * L).toFixed(1)} ${((-dx / q) * L + Math.abs(lean) * L * 0.5).toFixed(1)}`;
  }
  return d;
};
/** Gradien ringkas. s = [offset, warna, opacity?]. */
export const lg = (id: string, s: [number, string, number?][], x2 = 0, y2 = 1) => <linearGradient id={id} x1={0} y1={0} x2={x2} y2={y2}>{s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>;
export const rg = (id: string, s: [number, string, number?][], cx = 0.5, cy = 0.5, r = 0.5) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</radialGradient>;
/** Canvas deterministik w×h, diregang penuh. */
export const Cv: React.FC<{w?: number; h?: number; px?: boolean; draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({w = W * 2, h = H * 2, px, draw, style}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w} height={h} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: px ? 'pixelated' : undefined, ...style}} />;
};
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;

/* ---- Texas Longhorn: potret depan simetri, tanduk merentas bingkai, mesa dan matahari poster ---- */
const SPK = R(5, 46, (r) => [(r() - 0.5) * 300, 520 + r() * 300, 3 + r() * 9]);
const GR = R(9, 150, (r, i) => [i * 13 - 10 + r() * 10, 40 + r() * 100, r()]);
export const G0001TexasLonghorn: React.FC = () => {
  const t = useT(), a = wave(t, 1) * 0.9 + wave(t, 2, 0.1) * 0.25, tilt = wave(t, 1, 0.2) * 1.6, chew = wave(t, 8) * 5, f = (z: number) => a * z;
  const blink = Math.max(0, 1 - Math.abs((t * 2) % 1 - 0.5) / 0.018);
  const mesa = (off: number, y: number, c: string, s: number) => [0, 1].map((k) => <path key={k} transform={`translate(${-((t * 1 * W) % W) * 0 + k * 1100 + off} ${y}) scale(${s})`} d="M-420 200L-330 40L-300 30L-290 -90L-240 -110L-120 -105L-100 -118L60 -112L90 -96L108 20L150 34L260 200Z" fill={c} />);
  const horn = (s: number) => { const q = [s * 60, 505, s * 190, 540, s * 360, 560, s * 540, 520, s * 690, 420, s * 760, 300]; return q.map((v, i) => i % 2 ? v : v + f(18) * (1 - Math.abs(v) / 900)); };
  const ear = (s: number) => { const w = wave(t, 3, s * 0.2) * 14; return sm([s * 92, 560, s * 180, 556 + w * 0.5, s * 268, 612 + w, s * 262, 640 + w, s * 170, 634 + w * 0.5, s * 96, 606]); };
  return (
    <Svg>
      <defs>{lg('sky', [[0, '#0f5b66'], [0.35, '#2f9a93'], [0.62, '#f3c877'], [0.85, '#ef7b3a']])}{lg('fc', [[0, '#b4481f'], [0.6, '#8f3217'], [1, '#6d2413']])}{lg('hn', [[0, '#fff3d6'], [0.6, '#e5c58f'], [1, '#8a5a35']])}
        <clipPath id="hd"><path d={sym([0, 470, 80, 480, 118, 545, 126, 620, 104, 720, 92, 800, 98, 868, 60, 915, 0, 925])} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {R(3, 7, (r, i) => <path key={i} transform={`translate(${((r() + t * (i % 2 ? 1 : 1)) % 1) * 2600 - 340} ${90 + i * 46})`} d="M-150 0C-120 -26 -70 -18 -50 -24C-20 -44 40 -40 60 -20C100 -28 140 -14 160 0Z" fill="#f8e6b8" opacity={0.5 - i * 0.04} />)}
      <g transform="translate(960 640)">{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 15})`} d="M-26 -330L0 -1300L26 -330Z" fill="#fbe3a4" opacity={0.16} />)}<circle r={330} fill="#f9d98c" /><circle r={290} fill="#f7c668" /></g>
      {mesa(300, 620, '#c9683f', 1.1)}{mesa(-80, 680, '#a8472c', 1.5)}
      <rect y={800} width={W} height={280} fill="#7d3320" /><path d="M0 830C400 790 700 850 1000 820S1600 800 1920 840V1080H0Z" fill="#5d2418" />
      <g transform={`translate(960 0) rotate(${tilt} 0 900)`}>
        <path d={sym([0, 640, 190, 650, 330, 730, 400, 880, 410, 1120, 0, 1120])} fill="#55200f" /><path d={sym([0, 860, 120, 850, 200, 940, 170, 1120, 0, 1120])} fill="#f0dfc0" /><path d={sm([-330, 730, -240, 690, -260, 840, -300, 960, -380, 1000])} fill="#f0dfc0" />
        <path d={sm([250, 760, 340, 780, 350, 900, 290, 930, 240, 850])} fill="#f0dfc0" />
        {[-1, 1].map((s) => <g key={s}><path d={tube(horn(s), [44, 42, 36, 28, 18, 4])} fill="url(#hn)" /><path d={tube(horn(s).map((v, i) => i % 2 ? v + 9 : v), [26, 22, 18, 13, 8, 2])} fill="#9a6b42" opacity={0.45} /><path d={tube(horn(s).slice(6), [28, 17, 4])} fill="#4b2c20" opacity={0.8} />
          <path d={ear(s)} fill="#7c2c15" /><path d={ear(s)} fill="#e6a17d" transform={`translate(${s * 40} 142) scale(.76)`} /></g>)}
        <path d={sym([0, 470, 80, 480, 118, 545, 126, 620, 104, 720, 92, 800, 98, 868, 60, 915, 0, 925])} fill="url(#fc)" />
        <g clipPath="url(#hd)">
          <path d={sym([0, 440, 56, 470, 40, 560, 52, 680, 74, 800, 120, 830, 120, 940, 0, 940], f(20))} fill="#f5e7cd" />
          {SPK.map(([x, y, r], i) => <circle key={i} cx={x * 0.8 + f(20)} cy={y} r={r} fill={Math.abs(x) < 50 ? '#a63f1c' : '#f5e7cd'} opacity={0.85} />)}
          <path d="M-140 470H-20C-70 560 -60 800 -70 930H-140Z" fill="#2c0d08" opacity={0.26} />
        </g>
        <path d={sm([-70, 478, -40, 440, 0, 462, 30, 434, 66, 476, 46, 540, 20, 516, 0, 566, -20, 520, -44, 540])} fill="#8b3115" /><path d="M-50 480Q-30 510 -34 530M0 470Q6 510 0 548M40 476Q34 500 36 526" stroke="#d2693a" strokeWidth={5} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 92 + f(14)} 622)`}><ellipse rx={27} ry={22} fill="#3a130a" /><ellipse rx={20} ry={17} fill="#1b0c0a" /><circle cx={-6} cy={-6} r={5} fill="#fff" /><rect x={-28} y={-24} width={56} height={46 * blink} fill="#8f3217" /><path d={`M-30 -12Q0 -34 30 -10`} stroke="#4a180c" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        <g transform={`translate(${f(26)} ${chew * 0.4})`}><path d={sym([0, 800, 84, 806, 108, 860, 84, 908, 0, 924])} fill="#e9a48c" />{[-1, 1].map((s) => <path key={s} d={sm([s * 34, 838, s * 66, 832, s * 76, 856, s * 50, 872])} fill="#5f241c" />)}<path d={`M-60 ${894 + chew}Q0 ${918 + chew} 60 ${894 + chew}`} stroke="#8a3c30" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-50 818Q0 806 50 818" stroke="#fbd3bf" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
      </g>
      {GR.map(([x, h, q], i) => { const s = wave(t, 2, -x / 1600 + q * 0.1) * 16 + (q - 0.5) * 20; return <path key={i} d={`M${x - 6} 1085Q${x} ${1080 - h * 0.6} ${x + s} ${1070 - h}Q${x + 8} ${1080 - h * 0.5} ${x + 8} 1085Z`} fill={['#2b1512', '#3a1a12', '#d98a35'][Math.floor(q * 2.4)]} />; })}
    </Svg>
  );
};
