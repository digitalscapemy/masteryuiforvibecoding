import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

/** bukit debu emas bergelombang | zarah beralun | ruang | rendah | medan zarah | hitam, emas | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number) => ((v % 1) + 1) % 1;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const draw = (g: CanvasRenderingContext2D, t: number) => { lin(g, [[0, '#050304'], [0.5, '#140b06'], [1, '#060403']]); blob(g, 960, 560, 1100, '#8a5418', 0.42, 0.34); const T = TAU * t, r = mulberry32(11); for (let j = 0; j < 84; j++) { const v = j / 83, z = 7.5 * Math.pow(1 - v, 1.7) + 1, n = 150; for (let i = 0; i < n; i++) { const jx = r(), jz = r(), jp = r(), wx = ((i + jx) / n - 0.5) * 3000 * (0.62 + z * 0.55), x = 960 + wx / z * 1.25, hq = Math.sin(wx * 0.0017 + z * 1.15 + T) * 130 + Math.sin(wx * 0.0036 - z * 1.9 - T + 1) * 62 + Math.sin(wx * 0.0009 + z * 0.6 + T + 2) * 90, y = 500 + (620 - hq * 1.15) / z + jz * 8 / z; if (x < -10 || x > W + 10 || y > H + 20) continue; const c = cl((hq + 220) / 440), tw = Math.pow(Math.max(0, Math.sin(TAU * (t * 2 + jp))), 14), s = (1.5 + jp * 2.6) * (2.2 / (z * 0.55 + 0.75)), a = cl(0.16 + c * 0.75 + tw) * cl(1.25 - z / 8.6); g.fillStyle = rgba(mix('#8a4c10', c > 0.66 ? '#fff0c0' : '#f0b040', c), a); if (s > 3.6) { g.beginPath(); g.arc(x, y, s * 0.72, 0, TAU); g.fill(); } else g.fillRect(x - s / 2, y - s / 2, s, s); if (tw > 0.75 && jz > 0.93) blob(g, x, y, 34, '#fff2c8', tw * 0.9); } } const r2 = mulberry32(3); for (let i = 0; i < 90; i++) { const x = r2() * W, u = md(r2() + t), p = r2(); g.fillStyle = rgba('#ffd98a', Math.sin(u * Math.PI) * 0.5); g.beginPath(); g.arc(x + Math.sin(TAU * (t + p)) * 40, 760 - u * 560, 1 + p * 2.4, 0, TAU); g.fill(); } };

export const C0395GoldDustWaves: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} /></AbsoluteFill>;
};
