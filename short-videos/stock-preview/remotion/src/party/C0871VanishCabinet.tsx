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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** kabinet silap mata berbintang; pintu membuka, asap dan bintang, kosong */

export const C0871VanishCabinet: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const o = sm(0.08, 0.3, t) * (1 - sm(0.66, 0.88, t)), ps = (d: string, k: string, dx = 8, dy = 12, a = 0.35) => { at(c, dx, dy, 0, 1, 1, () => P(c, d, al('#12041f', a))); P(c, d, k); }; full(c, lg(c, 0, 0, 0, H, '0 #3b1a5e,1 #26103f')); for (let l = 0; l < 4; l++) { const r = 900 - l * 170; ps(`M${1260 - r} 1080V${560 - l * 20}A${r} ${r * 0.86} 0 0 1 ${1260 + r} ${560 - l * 20}V1080Z`, ['#4a2375', '#5b2e8c', '#6d3aa3', '#8149bb'][l], 0, -6, 0.3); } const r = mulberry32(5); for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * 760, s = 7 + r() * 15, g = 0.7 + 0.3 * wave(t, 2, r()); P(c, star(x, y, s * g, s * 0.42 * g, 5, r() * 6), al('#f5c64b', 0.85)); }
    ps('M0 940Q960 890 1920 940V1080H0Z', '#c8862e', 0, -8, 0.4); P(c, 'M0 976Q960 926 1920 976V1080H0Z', '#a3661e'); for (let i = -9; i < 10; i++) L(c, [[960 + i * 90, 940], [960 + i * 170, 1080]], '#7a4712', 3); const X = 1260, Y0 = 210, Y1 = 950; ps(`M${X - 250} ${Y1}V${Y0 + 60}L${X} ${Y0 - 50}L${X + 250} ${Y0 + 60}V${Y1}Z`, '#f5c64b', 16, 18, 0.45); ps(`M${X - 226} ${Y1 - 20}V${Y0 + 76}H${X + 226}V${Y1 - 20}Z`, '#2a0f45', 0, 0, 0); E(c, X, Y0 + 20, 32, 32, '#8149bb'); P(c, star(X, Y0 + 20, 24, 10), '#fff3cf');
    c.save(); c.beginPath(); c.rect(X - 226, Y0 + 76, 452, Y1 - Y0 - 96); c.clip(); full(c, rg(c, X, 560, 430, '0 #ffd56a,0.35 #e0529a,0.75 #4a1a7a,1 #1a0730')); for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16 + (TAU / 16) * 2 * t; P(c, `M${X} 580L${X + 700 * Math.cos(a)} ${580 + 700 * Math.sin(a)}L${X + 700 * Math.cos(a + 0.19)} ${580 + 700 * Math.sin(a + 0.19)}Z`, '#ffffff22'); } c.restore();
    for (let i = 0; i < 24; i++) { const q = mulberry32(i + 40), u = mod(q() + t * 2), a = -Math.PI / 2 + (q() - 0.5) * 3.4, d = u * (240 + q() * 420) * o, x = X + d * Math.cos(a) * 1.15, y = 620 + d * Math.sin(a) - 30 * u, s = Math.sin(u * Math.PI) * (16 + q() * 30) * o; if (s < 0.5) continue; const k = ['#f5c64b', '#ffffff', '#ff8ac0', '#8fe0e8'][i % 4], dd = star(x, y, s, s * 0.44, 5, q() * 6 + u * 4); at(c, 4, 7, 0, 1, 1, () => P(c, dd, '#12041f55')); P(c, dd, k); }
    for (const s of [-1, 1]) { const w = 226 * Math.cos(o * 1.95), sk = Math.sin(o * 1.95) * 44 * s, hx = X + s * 226, x1 = hx - s * w, d = `M${hx} ${Y0 + 76}L${x1} ${Y0 + 76 + Math.abs(sk) * 0.9}V${Y1 - 20 + Math.abs(sk) * 0.9}L${hx} ${Y1 - 20}Z`; at(c, 14 * o * s, 14, 0, 1, 1, () => P(c, d, '#12041f66')); P(c, d, w > 0 ? lg(c, hx, 0, x1, 0, `0 #6d3aa3,1 ${mix('#8149bb', '#2a0f45', o * 0.5)}`) : lg(c, hx, 0, x1, 0, '0 #4a2375,1 #6d3aa3')); const M = (u: number, v: number): [number, number] => [lerp(hx, x1, u), lerp(Y0 + 76, Y1 - 20, v) + Math.abs(sk) * 0.9 * u]; for (let i = 0; i < 9; i++) { const [x, y] = M(0.22 + 0.28 * (i % 3), 0.1 + i * 0.1); if (Math.abs(w) > 24) at(c, x, y, 0, Math.abs(w) / 226, 1, () => P(c, star(0, 0, i % 2 ? 22 : 32, i % 2 ? 9 : 14), i % 2 ? '#fff3cf' : '#f5c64b')); } const [kx, ky] = M(0.9, 0.52); E(c, kx, ky, 11 * Math.max(0.3, Math.abs(w) / 226), 13, '#f5c64b'); }
    // asap kertas
    for (let i = 0; i < 13; i++) { const q = mulberry32(i + 9), u = mod(q() + t), x = X + (i - 6) * 74 + 34 * wave(t, 1, q()), y = 985 - u * 70 * o, R = (64 + q() * 54) * (0.5 + 0.5 * o) * (0.85 + 0.15 * wave(t, 2, q())); at(c, 0, -5, 0, 1, 1, () => E(c, x, y, R + 5, R * 0.72 + 5, '#12041f33')); E(c, x, y, R, R * 0.72, ['#e9dcf7', '#d3bfeb', '#f7f0ff'][i % 3]); }
    for (const s of [-1, 1]) for (let l = 0; l < 4; l++) { const w = [420, 320, 220, 130][l] * (s < 0 ? 0.72 : 0.62) + 12 * wave(t, 1, l * 0.12), e = s < 0 ? 0 : W; ps(`M${e} 0H${e - s * (w + 120)}Q${e - s * w * 1.1} 330 ${e - s * w * 0.42} 560Q${e - s * w * 0.7} 800 ${e - s * w * 0.9} 1080H${e}Z`, ['#a3203f', '#c22c4d', '#d9405f', '#a3203f'][l], -s * 12, 8, 0.4); } for (let i = 0; i < 9; i++) ps(`M${i * 240 - 120} 0H${i * 240 + 120}Q${i * 240} ${190 + 8 * wave(t, 1, i / 9)} ${i * 240 - 120} 0Z`, i % 2 ? '#c22c4d' : '#d9405f', 0, 10, 0.35); B(c, 0, 0, W, 34, 0, '#f5c64b'); grain(c, 0.08);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
