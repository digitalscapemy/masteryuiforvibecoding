import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** rantai skarf sutera keluar dari silinder silap mata; ditarik keluar tanpa henti */

export const C0867SilkScarves: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #120a1e,0.7 #241033,1 #0c0614')); for (let i = 0; i < 14; i++) { c.fillStyle = lg(c, i * 146 - 20, 0, i * 146 + 126, 0, '0 #08040e 0.7,0.5 #4a1a4f 0.35,1 #08040e 0.7'); c.fillRect(i * 146 - 20, 0, 147, 820); } P(c, 'M0 820H1920V1080H0Z', lg(c, 0, 820, 0, 1080, '0 #3a1a2e,1 #0e0610')); for (const [x, k] of [[420, '#ffe0a8'], [1500, '#a8c8ff']] as [number, string][]) { c.fillStyle = lg(c, x, 0, x, 1000, `0 ${k} 0.26,1 ${k} 0.02`); P(c, `M${x - 30} 0H${x + 30}L${x + 330 + 40 * wave(t, 1)} 980H${x - 330 + 40 * wave(t, 1)}Z`, c.fillStyle as unknown as string); E(c, x + 40 * wave(t, 1), 930, 360, 60, al(k, 0.16)); }
    const KS = ['#e0264f', '#ff8a1f', '#f7cf2e', '#1fa86a', '#1f78d8', '#8a3fd0'], N = 330, SL = 1 / 3, pt = (u: number) => { const a = clamp(u), e = a * a * (3 - 2 * a); return {x: 430 + 1660 * Math.pow(a, 0.92), y: 470 - 250 * Math.sin(Math.PI * Math.pow(a, 0.6)) * (1 - a * 0.4) + e * 380 + 54 * a * Math.sin(TAU * (a * 1.7 - t * 2)), w: 40 + 118 * Math.pow(a, 0.5)}; }; const sh = t * 6; soft(c, (o) => { for (let i = 0; i < 60; i++) { const p = pt(i / 60); E(o, p.x + 30, 960 + p.y * 0.05, 60 + p.w * 0.6, 22, '#000000'); } }, 6, 8, 'source-over', 0.4);
    for (let i = N; i >= 0; i--) { const u = i / N, p = pt(u), q = pt(u + 1.35 / N), s = (u / SL - sh), id = Math.floor(s + 1e-9), f = mod(s), kn = Math.pow(Math.abs(Math.cos(f * Math.PI)), 9), w = (sub: number) => p.w * (1 - kn * 0.8) * (1 + 0.15 * Math.sin(f * 14 + sub)), k = KS[mod(id, 6)], n = 11, tw = 0.5 * Math.sin(TAU * (u * 1.3 - t)); for (let j = 0; j < n; j++) { const a = j / n, b = (j + 1) / n, fo = Math.sin(a * 11 + u * 16 - TAU * t * 2 + tw * 3) * 0.5 + 0.5 * Math.sin(a * 23 - u * 9 + TAU * t), lit = clamp(0.5 + fo * 0.42), kk = mix(mix(k, '#0a0414', 0.6), mix(k, '#ffffff', 0.55), lit), W0 = w(0), yy = (e: number) => (e - 0.5) * 2 * W0, off = (e: number) => 16 * Math.sin(e * 9 + u * 18 - TAU * t * 2) * (1 - kn); L(c, [[p.x + off(a), p.y + yy(a)], [q.x + off(a), q.y + yy(a)], [q.x + off(b), q.y + yy(b)], [p.x + off(b), p.y + yy(b)]], kk, 1.2, true, kk); } }
    at(c, 330, 500, -0.5, 1, 1, () => { const g = lg(c, 0, -110, 0, 110, '0 #12121c,0.25 #5a5a74,0.5 #1c1c2a,1 #050509'); P(c, 'M-330 -98H120V98H-330Z', g); E(c, -330, 0, 34, 98, '#1c1c2a'); for (const x of [-300, 78]) { P(c, `M${x} -102H${x + 46}V102H${x}Z`, lg(c, 0, -102, 0, 102, '0 #8a5a14,0.25 #fff0b0,0.5 #e0a83a,1 #6a3f0c')); } for (let i = 0; i < 4; i++) P(c, star(-196 + i * 74, 0, 30, 12), '#e8b84a'); c.save(); c.beginPath(); c.rect(96, -130, 60, 260); c.clip(); c.lineWidth = 15; c.strokeStyle = '#e0a83a'; c.beginPath(); c.ellipse(124, 0, 32, 96, 0, Math.PI / 2, -Math.PI / 2); c.stroke(); c.restore(); });
    c.globalCompositeOperation = 'lighter'; const r = mulberry32(14); for (let i = 0; i < 60; i++) { const u = mod(r() + t * 2), a = -0.5 + (r() - 0.5) * 1.3, d = u * (260 + r() * 560), x = 440 + d * Math.cos(a), y = 440 + d * Math.sin(a) + u * u * 180, s = Math.sin(u * Math.PI) * (10 + r() * 18); P(c, star(x, y, s, s * 0.14, 4), al(i % 2 ? '#ffe9a8' : '#ffffff', 0.9)); } c.globalCompositeOperation = 'source-over'; vig(c, 0.45, '#04020a'); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
