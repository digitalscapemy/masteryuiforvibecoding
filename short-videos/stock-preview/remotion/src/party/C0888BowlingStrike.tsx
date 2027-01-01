import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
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

/** bola boling menjatuhkan pin belang; bola bergolek, pin terpelanting, tersusun semula */
const INK = '#16132a', PN = 'M0 -170C22 -170 32 -148 27 -122C22 -96 22 -84 34 -50C50 -8 46 52 26 88H-26C-46 52 -50 -8 -34 -50C-22 -84 -22 -96 -27 -122C-32 -148 -22 -170 0 -170Z', PO = [[0, 0], [-62, -34], [62, -34], [-124, -68], [0, -68], [124, -68]];
const pin = (c: C2, i: number) => { P(c, PN, '#fffdf2', INK, 9); c.save(); c.clip(new Path2D(PN)); const k = ['#ff3b4e', '#1f9be8', '#ff3b4e'][i % 3]; c.fillStyle = k; c.fillRect(-60, -112, 120, 13); c.fillRect(-60, -92, 120, 13); P(c, 'M14 -180Q60 -20 20 100H70V-180Z', '#16132a22'); c.restore(); P(c, 'M-26 -30Q-34 10 -24 52', null, '#16132a33', 6); P(c, PN, null, INK, 9); };
export const C0888BowlingStrike: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#ffd51f'); const X = 620, Y = 560; for (let i = 0; i < 22; i++) { const a = (i * TAU) / 22 + (TAU / 22) * 2 * t; if (i % 2) P(c, `M${X} ${Y}L${X + 2000 * Math.cos(a)} ${Y + 2000 * Math.sin(a)}L${X + 2000 * Math.cos(a + TAU / 22)} ${Y + 2000 * Math.sin(a + TAU / 22)}Z`, '#ff9d1f'); } c.fillStyle = '#ff5a1f'; c.beginPath(); for (let y = 0; y < 34; y++) for (let x = 0; x < 58; x++) { const px = x * 34 + (y % 2) * 17, py = y * 33, q = 15 * clamp((Math.hypot(px - X, (py - Y) * 1.2) - 420) / 900); if (q > 1) { c.moveTo(px + q, py); c.arc(px, py, q, 0, TAU); } } c.fill(); P(c, `M${X - 190} 660L${X + 190} 660L${X + 560} 1090H${X - 560}Z`, '#f7c48a', INK, 11); for (let i = 1; i < 8; i++) L(c, [[X - 190 + i * 47.5, 664], [X - 560 + i * 140, 1086]], '#c9843f', 5); for (const s of [-1, 1]) P(c, `M${X + s * 190} 660L${X + s * 560} 1090H${X + s * 700}L${X + s * 240} 660Z`, '#3a3470', INK, 9); B(c, X - 330, 90, 660, 30, 8, '#1f9be8', INK, 9);
    const u = mod(t * 2 + 0.06), hit = 0.3, g = (u - hit) / 0.34, rs = (u - 0.72) / 0.2, r = mulberry32(5), ord = [3, 4, 5, 1, 2, 0]; if (u < hit || rs > 0) { const lift = u < hit ? 0 : 1 - sm(0, 1, rs), sh = u > hit - 0.03 && u < hit ? 1 : 0; void sh; ord.forEach((i) => at(c, X + PO[i][0], 600 + PO[i][1] - lift * 640, 0, 0.94 + PO[i][1] * 0.0022, 0.94 + PO[i][1] * 0.0022, () => { E(c, 10, 92, 42, 11, '#16132a44'); pin(c, i); })); if (rs > 0 && rs < 1.2) { const y = 600 - lift * 640 - 250; B(c, X - 200, Math.max(60, y), 400, 46, 12, '#1f9be8', INK, 9); } }
    if (g > 0 && g < 1.3) { const b = clamp(1 - g * 1.5); P(c, star(X, 540, 480 * (0.5 + 0.5 * Math.min(1, g * 5)) * (0.4 + 0.6 * b), 300 * b, 15, 0.1), '#ffffff', INK, 11); P(c, star(X, 540, 350 * (0.5 + 0.5 * Math.min(1, g * 5)) * b, 200 * b, 15, 0.3), '#ff3b4e', INK, 8); P(c, star(X, 540, 200 * b, 110 * b, 11, 0.1), '#ffd51f'); PO.forEach((p, i) => { const a = -Math.PI / 2 + (i - 2.5) * 0.5 + (r() - 0.5) * 0.3, v = 900 + r() * 420, x = X + p[0] + Math.cos(a) * v * g, y = 590 + p[1] + Math.sin(a) * v * g + 900 * g * g, s = 1 + g * 0.55; at(c, x, y, (r() - 0.4) * 11 * g, s, s, () => pin(c, i)); }); for (let i = 0; i < 14; i++) { const a = r() * TAU, d = 240 + g * 620, l = 90 * (1 - g); if (l > 0) L(c, [[X + d * Math.cos(a), 540 + d * 0.8 * Math.sin(a)], [X + (d + l) * Math.cos(a), 540 + (d + l) * 0.8 * Math.sin(a)]], INK, 10); } }
    if (u < hit + 0.05) { const f = clamp(u / hit), z = 1 / lerp(1, 3.1, f), q = (z - 1 / 3.1) / (1 - 1 / 3.1), R = lerp(62, 200, q), y = lerp(650, 1010, q), x = X + 60 * (1 - f) * Math.sin(f * 4); E(c, x + R * 0.1, y + R * 0.2, R * 1.1, R * 0.24, '#16132a55'); at(c, x, y - R * 0.75, 0, R / 100, R / 100, () => { E(c, 0, 0, 100, 100, rg(c, 0, 0, 104, '0 #8fd8ff,0.4 #1f9be8,1 #0d4f9a', -30, -36), INK, 7); const ro = f * 9; for (let i = 0; i < 3; i++) { const a = ro + i * 0.28 - 0.3, yy = -Math.cos(a) * 84, zz = Math.sin(a + 0.6); if (zz > 0) E(c, (i - 1) * 26, yy, 11, 11 * Math.max(0.25, zz), INK); } P(c, 'M-78 -28A82 82 0 0 1 -30 -74', null, '#ffffff', 13); E(c, -12, -82, 7, 5, '#fff'); }); for (let i = 0; i < 4; i++) L(c, [[x - R * 1.2 - i * 20, y - R * (0.2 + i * 0.36)], [x - R * 1.6 - i * 20 - 40, y - R * (0.1 + i * 0.36)]], INK, 8 * q + 2); } c.strokeStyle = INK; c.lineWidth = 22; c.strokeRect(11, 11, W - 22, H - 22); grain(c, 0.07);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
