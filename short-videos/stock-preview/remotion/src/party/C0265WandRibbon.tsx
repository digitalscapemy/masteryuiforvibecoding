import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** reben pada tongkat melukis spiral udara | reben berpusar mengikut tongkat | pentas kosong | depan | reben 3D canvas | fuchsia, gelap ungu | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const K = 420;
const pos = (v: number) => { const a = TAU * v; return [640 + 330 * Math.cos(a) + 60 * Math.cos(3 * a), 470 + 210 * Math.sin(2 * a) + 60 * Math.sin(a)]; };
const bg = (g: CanvasRenderingContext2D) => { const q = g.createRadialGradient(760, 520, 60, 760, 520, 1200); q.addColorStop(0, '#5a2a8c'); q.addColorStop(0.5, '#2a1254'); q.addColorStop(1, '#0d0524'); g.fillStyle = q; g.fillRect(0, 0, W, H); blob(g, 760, 1040, 900, '#8a4ad0', 0.5, 0.14); };
const draw = (g: CanvasRenderingContext2D, t: number) => { const P = Array.from({length: K}, (_, i) => { const u = i / (K - 1), b = pos(t - u * 0.62), ph = TAU * (u * 11 - t * 4), A = 78 * Math.pow(u, 0.7) * (1 - u * 0.25); return {x: b[0] + Math.cos(ph) * A + u * u * 560, y: b[1] + Math.sin(ph) * A + u * u * 190, z: Math.sin(ph + 0.9), u}; }); const seg1 = (i: number) => { const a = P[i], b = P[i + 1], dx = b.x - a.x, dy = b.y - a.y, w = 15 * (1 - a.u * 0.45), tw = TAU * (a.u * 5.5 - t * 2), l = 0.5 + 0.5 * Math.sin(tw); const nx = Math.cos(tw) * w * 0.8, ny = w; g.fillStyle = l > 0.5 ? mix('#ff3fa0', '#ffd6f0', (l - 0.5) * 1.7) : mix('#7a0f5c', '#ff3fa0', l * 2); g.globalAlpha = Math.min(1, (1 - a.u) * 7); g.beginPath(); g.moveTo(a.x - nx, a.y - ny); g.lineTo(b.x - nx + dx * 0.15, b.y - ny + dy * 0.15); g.lineTo(b.x + nx + dx * 0.15, b.y + ny + dy * 0.15); g.lineTo(a.x + nx, a.y + ny); g.fill(); }; for (let i = K - 2; i >= 0; i--) if (P[i].z < 0) seg1(i); for (let i = K - 2; i >= 0; i--) if (P[i].z >= 0) seg1(i); g.globalAlpha = 1; const h = pos(t), e = pos(t + 0.02), a = -2.5 + 0.5 * Math.sin(TAU * t) + (e[0] - h[0]) * 0.002; g.save(); g.translate(h[0], h[1]); g.rotate(a); const q = g.createLinearGradient(0, -8, 0, 8); q.addColorStop(0, '#fff8e0'); q.addColorStop(0.5, '#e8b64a'); q.addColorStop(1, '#7a5010'); g.fillStyle = q; g.beginPath(); g.roundRect(0, -7, 300, 14, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.fill(); g.restore(); blob(g, h[0], h[1], 130, '#ffc8f0', 0.6); const r = mulberry32(7); for (let i = 0; i < 60; i++) { const b = pos(r()), p = r(), o = Math.max(0, wave(t, 2, p)), s = 2 + r() * 4; g.fillStyle = `rgba(255,214,240,${o})`; g.beginPath(); g.arc(b[0] + (r() - 0.3) * 640, b[1] + (r() - 0.4) * 460 - 40 * md(t * 2 + p), s * o, 0, TAU); g.fill(); } };

export const C0265WandRibbon: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={bg} /><Cv d={draw} t={t} /></AbsoluteFill>;
};
