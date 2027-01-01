import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** ratusan belon dilepaskan dilihat dari bawah | mengecil ke langit berpusar | langit | cacing | zarah canvas | warna penuh, biru | tengah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const C = ['#f0323c', '#ff8a1f', '#ffd21f', '#3fc552', '#1f9bf0', '#8a4af0', '#ff5cab', '#ffffff'], N = 300;
const B = many(N, 5, (r, i) => ({a: r() * TAU, d: 0.35 + Math.sqrt(r()) * 1.1, u: (i + r()) / N, c: C[Math.floor(r() * 8)], p: r()}));
const sky = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#0f6fd0'], [0.55, '#4bb0f2'], [1, '#bfe9ff']]); blob(g, 960, 470, 760, '#ffffff', 0.9); const r = mulberry32(3); for (let i = 0; i < 90; i++) { const a = r() * TAU, d = 560 + r() * 560; blob(g, 960 + Math.cos(a) * d * 1.3, 520 + Math.sin(a) * d * 0.8, 120 + r() * 150, '#ffffff', 0.32, 0.6); } };
const spr = new Map<string, HTMLCanvasElement>();
const sprite = (c: string) => { let k = spr.get(c); if (!k) { k = document.createElement('canvas'); k.width = k.height = 420; const g = k.getContext('2d')!, q = g.createRadialGradient(165, 150, 10, 210, 200, 205); q.addColorStop(0, mix(c, '#ffffff', 0.6)); q.addColorStop(0.35, c); q.addColorStop(0.8, mix(c, '#160a3a', 0.25)); q.addColorStop(1, mix(c, '#160a3a', 0.5)); g.fillStyle = q; g.beginPath(); g.ellipse(210, 205, 168, 186, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(145, 118, 26, 46, 0.6, 0, TAU); g.fill(); g.fillStyle = mix(c, '#160a3a', 0.55); g.beginPath(); g.arc(214, 226, 15, 0, TAU); g.fill(); spr.set(c, k); } return k; };
const draw = (g: CanvasRenderingContext2D, t: number) => { const L = B.map((b) => ({...b, v: md(b.u - t)})).sort((a, b) => b.v - a.v); for (const b of L) { const z = 0.16 + b.v * 3.2, s = 78 / z * 0.62, al = cl((1 - b.v) * 8) * 1, k = b.d * 430 / z, a = b.a + b.v * 0.9, x = 960 + Math.cos(a) * k * 1.25 + 14 * wave(t, 2, b.p), y = 500 + Math.sin(a) * k * 0.9; const q = s * cl(b.v * 30) * al; if (x < -s || x > W + s || y < -s || y > H + s || q < 1) continue; g.save(); g.translate(x, y); g.rotate(0.2 * wave(t, 2, b.p)); g.strokeStyle = 'rgba(40,60,110,.5)'; g.lineWidth = Math.max(0.6, s * 0.02); g.beginPath(); g.moveTo(0, q * 0.1); g.quadraticCurveTo(Math.cos(a) * q * 0.7 + 6, Math.sin(a) * q * 0.9 + 8, Math.cos(a) * q * 1.7, Math.sin(a) * q * 1.7 + q * 0.3); g.stroke(); g.drawImage(sprite(b.c), -q * 1.1, -q * 1.1, q * 2.2, q * 2.2); g.restore(); } };

export const C0210SkyRelease: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={sky} s={1} /><Cv d={draw} t={t} /></AbsoluteFill>;
};
