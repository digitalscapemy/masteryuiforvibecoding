import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** bulu burung unta putih jatuh | jatuh beralun berputar | ruang gelap | depan | line halus canvas | hitam, putih | kanan */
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
const FT = [[330, 0, 1.2, 0.1, 3], [820, 0.2, 0.8, 0.5, 5], [560, 0.42, 1.5, 0.75, 7], [180, 0.62, 0.75, 0.3, 9], [980, 0.6, 0.55, 0.9, 11], [720, 0.82, 1, 0.6, 13], [1380, 0.3, 0.4, 0.2, 15], [1640, 0.75, 0.45, 0.7, 17], [380, 0.3, 0.45, 0.85, 19]];
const draw = (g: CanvasRenderingContext2D, t: number) => { lin(g, [[0, '#101014'], [1, '#050507']]); blob(g, 560, 480, 980, '#4a4a58', 0.5); g.lineCap = 'round'; for (const [x0, p, s, q, sd] of [...FT].sort((a, b) => a[2] - b[2])) { const u = md(p + t), a = wave(t, 1, q) * 0.7 + (sd % 3) * 1.4 - 1, r = mulberry32(sd); g.save(); g.translate(x0 + wave(t, 1, q) * 130, -420 + u * 1920); g.rotate(a); g.scale(s, s); const bd = wave(t, 2, q) * 16, px = (v: number) => Math.sin(v * 2.4) * 60 + bd * v * v, py = (v: number) => 250 - v * 480; for (let sdn = -1; sdn <= 1; sdn += 2) for (let i = 0; i < 120; i++) { const v = 0.1 + (i / 120) * 0.9, l = 150 * Math.pow(Math.sin(Math.min(1, v * 0.96) * Math.PI * 0.86 + 0.22), 0.8) * (0.8 + r() * 0.35), x = px(v), y = py(v), dr = (r() - 0.5) * 26, sw = wave(t, 2, q - v * 0.4) * 9, e = 0.5 + 0.5 * Math.sin(v * 6 + sdn + TAU * (t + q)); for (let k = 0; k < 2; k++) { g.strokeStyle = rgba(mix('#8f8fa4', '#ffffff', cl(e * 0.7 + (sdn < 0 ? 0.35 : 0.05))), k ? 0.35 : 0.8); g.lineWidth = k ? 1.6 : 2.8; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + sdn * l * 0.4, y - 34 + k * 8, x + sdn * l * 0.85, y - 22 + dr + sw, x + sdn * l, y + 26 + dr + sw + k * 14); g.stroke(); } } g.strokeStyle = '#fffdf6'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 20; i++) { const v = -0.08 + (i / 20) * 1.02; i ? g.lineTo(px(v), py(v)) : g.moveTo(px(v), py(v)); } g.stroke(); g.restore(); } const r = mulberry32(2); for (let i = 0; i < 60; i++) { const x = r() * W, u = md(r() + t), p = r(); g.fillStyle = rgba('#ffffff', 0.35 * Math.sin(u * Math.PI)); g.beginPath(); g.arc(x + wave(t, 1, p) * 30, u * H, 1 + r() * 2, 0, TAU); g.fill(); } };

export const C0363PlumeFall: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} /></AbsoluteFill>;
};
