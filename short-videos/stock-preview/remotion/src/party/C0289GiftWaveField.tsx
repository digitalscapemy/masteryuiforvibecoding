import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

/** lautan kubus hadiah beralun | ketinggian bergelombang | tanpa had | isometrik tinggi | 3D unjuran canvas | merah, putih, emas | corak penuh */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** Unjuran isometrik. */
const iso = (x: number, y: number, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const C = ['#e02b3a', '#ffffff', '#e8b23a', '#b8182c', '#f6e6cf'];
const draw = (g: CanvasRenderingContext2D, t: number) => { g.fillStyle = '#4a0a18'; g.fillRect(0, 0, W, H); g.save(); g.translate(960, 540); g.scale(2.3, 2.3); g.translate(-960, -540); const S = 78, G = 84, q = (p: number[][], c: string) => { g.fillStyle = c; g.beginPath(); p.forEach((a, i) => i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.fill(); };
  for (let k = -20; k < 34; k++) for (let j = -14; j < 30; j++) { const i = k - j; if (i < -30 || i > 30) continue; const P = iso(i * G, j * G); const X = 960 + P[0], Y = 120 + P[1]; if (X < -120 || X > W + 120 || Y < -160 || Y > H + 260) continue; const w = Math.sin(TAU * (2 * t - (i + j) * 0.055)) * 0.6 + Math.sin(TAU * (t + (i - j) * 0.07)) * 0.4, h = 74 + w * 62, id = (((i * 2 + j * 3) % 5) + 5) % 5, c = C[id], rb = id === 1 || id === 4 ? '#e02b3a' : id === 2 ? '#ffffff' : '#f0c04a', li = 0.12 * w; const V = (x: number, y: number, z: number) => { const p = iso(x, y, z); return [X + p[0], Y + p[1]]; }, s = S / 2, r = 8, sh = (k2: number) => mix(c, '#4a0a28', k2 - li), rs = (k2: number) => mix(rb, '#4a0a28', k2 - li); const b = 140;
    q([V(-s, s, h), V(s, s, h), V(s, s, h - b), V(-s, s, h - b)], sh(0.2)); q([V(s, -s, h), V(s, s, h), V(s, s, h - b), V(s, -s, h - b)], sh(0.42)); q([V(-r, s, h), V(r, s, h), V(r, s, h - b), V(-r, s, h - b)], rs(0.2)); q([V(s, -r, h), V(s, r, h), V(s, r, h - b), V(s, -r, h - b)], rs(0.42)); q([V(-s, -s, h), V(s, -s, h), V(s, s, h), V(-s, s, h)], mix(c, '#ffffff', cl(0.1 + li * 1.6))); q([V(-r, -s, h), V(r, -s, h), V(r, s, h), V(-r, s, h)], mix(rb, '#ffffff', cl(0.06 + li))); q([V(-s, -r, h), V(s, -r, h), V(s, r, h), V(-s, r, h)], mix(rb, '#ffffff', cl(0.06 + li))); const o = V(0, 0, h + 3); g.fillStyle = rs(0.1); [-1, 1].forEach((m) => { g.beginPath(); g.ellipse(o[0] + m * 13, o[1] - 6, 14, 7.5, m * 0.45, 0, TAU); g.fill(); }); g.fillStyle = rs(0.34); [-1, 1].forEach((m) => { g.beginPath(); g.ellipse(o[0] + m * 14, o[1] - 6, 7, 3.4, m * 0.45, 0, TAU); g.fill(); }); g.fillStyle = mix(rb, '#ffffff', 0.2); g.beginPath(); g.arc(o[0], o[1] - 3, 5.5, 0, TAU); g.fill(); } g.restore(); };

export const C0289GiftWaveField: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} /></AbsoluteFill>;
};
