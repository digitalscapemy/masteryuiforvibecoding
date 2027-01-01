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
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

/** roda hadiah berwarna; berpusing, lidah menampar paku */
const KW = ['#ff4d5e', '#ff8a3c', '#ffc93a', '#6fce5a', '#22b8a8', '#3f9ff0', '#6a6ff0', '#b45fe8', '#ff5fb0', '#ff4d5e', '#ff8a3c', '#ffc93a'], IC = [(c: C2) => P(c, star(0, 0, 40, 18), '#fff'), (c: C2) => { B(c, -32, -20, 64, 48, 6, '#fff'); B(c, -38, -32, 76, 20, 5, '#fff'); c.fillStyle = '#00000022'; c.fillRect(-7, -32, 14, 60); E(c, -14, -42, 14, 10, null, '#fff', 7); E(c, 14, -42, 14, 10, null, '#fff', 7); }, (c: C2) => P(c, 'M0 34C-52 0 -44 -38 -20 -38C-8 -38 0 -28 0 -20C0 -28 8 -38 20 -38C44 -38 52 0 0 34Z', '#fff'), (c: C2) => { E(c, 0, -12, 27, 32, '#fff'); P(c, 'M0 20L-9 30H9ZM0 30Q12 40 0 54', '#fff', '#fff', 3); }];
export const C0884PrizeWheel: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #0d1038,0.7 #1f2470,1 #0a0c2c')); const X = 660, Y = 520, R = 400; for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24 - (TAU / 24) * 2 * t; P(c, `M${X} ${Y}L${X + 1900 * Math.cos(a)} ${Y + 1900 * Math.sin(a)}L${X + 1900 * Math.cos(a + TAU / 48)} ${Y + 1900 * Math.sin(a + TAU / 48)}Z`, '#5f6af022'); } full(c, rg(c, X, Y, 820, '0 #8f6bff 0.55,1 #8f6bff 0')); c.fillStyle = lg(c, 0, 960, 0, H, '0 #3a3fa8,1 #10123c'); c.fillRect(0, 960, W, 120); P(c, `M${X - 60} ${Y + 200}L${X - 190} 985H${X + 190}L${X + 60} ${Y + 200}Z`, lg(c, X - 190, 0, X + 190, 0, '0 #b36a1a,0.4 #ffd97a,1 #8a4a10')); B(c, X - 260, 965, 520, 44, 14, lg(c, 0, 965, 0, 1009, '0 #ffe9a8,1 #b36a1a')); soft(c, (o) => E(o, X + 26, Y + 36, R + 50, R + 50, '#04051c'), 6, 6, 'source-over', 0.6);
    const rot = TAU * (t * 2 + 0.24 * Math.sin(TAU * t) / 1.2), vel = 2 + 0.24 * TAU * Math.cos(TAU * t) / 1.2; E(c, X, Y, R + 46, R + 46, lg(c, X - R, Y - R, X + R, Y + R, '0 #ffe9a8,0.3 #e0982a,0.6 #ffd97a,1 #8a4a10')); E(c, X, Y, R + 30, R + 30, '#8a1a3a'); at(c, X, Y, rot, 1, 1, () => { for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12, b = a + TAU / 12, m = (a + b) / 2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R, a, b); c.closePath(); c.fillStyle = rg(c, 0, 0, R, `0 ${mix(KW[i], '#ffffff', 0.5)},0.5 ${KW[i]},1 ${mix(KW[i], '#1a0a3a', 0.25)}`); c.fill(); c.strokeStyle = '#fff6e0'; c.lineWidth = 6; c.stroke(); at(c, 276 * Math.cos(m), 276 * Math.sin(m), m + Math.PI / 2, 1.05, 1.05, () => { at(c, 3, 5, 0, 1, 1, () => { c.globalAlpha = 0.2; IC[i % 4](c); c.globalAlpha = 1; }); IC[i % 4](c); }); } for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24; E(c, (R - 8) * Math.cos(a), (R - 8) * Math.sin(a), 10, 10, '#fff6e0', '#8a4a10', 3); } });
    c.save(); c.beginPath(); c.arc(X, Y, R, 0, TAU); c.clip(); P(c, `M${X - 420} ${Y - 60}C${X - 200} ${Y - 220} ${X + 200} ${Y - 220} ${X + 420} ${Y - 60}V${Y - 460}H${X - 420}Z`, '#ffffff1c'); c.restore(); for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24, on = mod(Math.floor(t * 40 + 1e-9) + i, 4) < 2 ? 1 : 0.2, x = X + (R + 30) * Math.cos(a), y = Y + (R + 30) * Math.sin(a); E(c, x, y, 36, 36, rg(c, x, y, 36, `0 #ffe9a8 ${0.9 * on},1 #ffb03a 0`)); E(c, x, y, 11, 11, mix('#a8602a', '#fffbe6', on)); }
    E(c, X, Y, 84, 84, lg(c, X - 80, Y - 80, X + 80, Y + 80, '0 #ffe9a8,0.5 #e0982a,1 #8a4a10')); E(c, X, Y, 64, 64, rg(c, X, Y, 66, '0 #ff8aa8,0.6 #e0265a,1 #8a0c34', X - 20, Y - 22)); P(c, star(X, Y, 38, 17), '#fff6e0'); const ph = mod((rot / TAU) * 24), fl = -0.5 * Math.pow(ph, 1.6) * clamp(vel / 2); at(c, X, Y - R - 66, fl, 1, 1, () => { at(c, 8, 12, 0, 1, 1, () => P(c, 'M-34 -20Q0 -46 34 -20L8 86Q0 96 -8 86Z', '#04051c77')); P(c, 'M-34 -20Q0 -46 34 -20L8 86Q0 96 -8 86Z', lg(c, -34, 0, 34, 0, '0 #ff8a9a,0.5 #e0264a,1 #8a0c2a'), '#fff6e0', 5); E(c, 0, -12, 12, 12, '#ffe9a8', '#8a4a10', 3); });
    const r = mulberry32(6); for (let i = 0; i < 60; i++) { const u = mod(r() + t * (1 + (i % 2))), x = r() * W, y = -40 + u * 1160, a = r() * 6 + u * TAU * 2; at(c, x + 30 * wave(t, 2, r()), y, a, 1, Math.cos(u * 20 + i), () => B(c, -12, -6, 24, 12, 2, al(KW[i % 9], 0.85))); } grain(c, 0.04); vig(c, 0.35, '#04051c', 760, 540);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
