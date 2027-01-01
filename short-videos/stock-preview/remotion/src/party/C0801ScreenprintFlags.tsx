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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** skuigi mencetak corak atas bendera kain segi tiga; skuigi ditarik, warna muncul */
const K = ['#e4572e', '#17807e'], PX = 1230, PY = 600, GAP = 400;
const PAT = bake((c) => { full(c, lg(c, 0, 0, W, H, '0 #f2c14e,1 #e9ad35')); c.strokeStyle = '#ffffff22'; c.lineWidth = 3; for (let i = -12; i < 40; i++) { c.beginPath(); c.moveTo(i * 60, 0); c.lineTo(i * 60 + 620, H); c.stroke(); } B(c, 0, PY - 250, W, 560, 0, '#00000012'); });
const TRI = `M-170 -190L170 -190L0 190Z`;
const print = (c: C2, k: string, n: number) => { P(c, TRI, k); c.save(); c.clip(new Path2D(TRI)); if (n) for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) E(c, -170 + j * 44 + (i % 2) * 22, -170 + i * 42, 11, 11, '#fff3d6'); else { for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16; P(c, `M0 -70L${260 * Math.cos(a)} ${-70 + 260 * Math.sin(a)}L${260 * Math.cos(a + 0.2)} ${-70 + 260 * Math.sin(a + 0.2)}Z`, '#fff3d6'); } E(c, 0, -70, 52, 52, '#f2c14e', '#fff3d6', 10); } c.restore(); };
export const C0801ScreenprintFlags: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    PAT(c);
    const k = mod(t * 2), n = Math.floor(t * 2), pull = sm(0.04, 0.42, k), back = sm(0.5, 0.8, k), mvx = (n + sm(0.52, 0.94, k)) * GAP, lift = sm(0.42, 0.52, k) * (1 - sm(0.92, 1, k));
    // rantaian bendera
    c.fillStyle = '#00000022'; c.fillRect(0, PY - 196, W, 26);
    for (let i = -3; i < 6; i++) { const x = PX + i * GAP - mvx, done = i < n || (i === n && k >= 0.42), hue = mod(i, 2);
      at(c, x + 10, PY + 16, 0, 1, 1, () => P(c, TRI, '#7a4d0a33'));
      at(c, x, PY, 0, 1, 1, () => { P(c, TRI, '#fff6e2'); if (done) print(c, K[hue], hue); else if (i === n) { c.save(); c.beginPath(); c.rect(-200, -200, 400, 400 * pull); c.clip(); print(c, K[hue], hue); c.restore(); } P(c, 'M-140 -172L140 -172', null, '#d8b98a', 3); }); }
    B(c, -20, PY - 214, W + 40, 32, 4, '#fbe6c0'); c.setLineDash([14, 11]); c.lineDashOffset = mvx; c.beginPath(); c.moveTo(0, PY - 198); c.lineTo(W, PY - 198); c.strokeStyle = '#c98b2b'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
    // bingkai skrin
    const fy = -lift * 26; at(c, PX, PY + fy, 0, 1 + lift * 0.02, 1 + lift * 0.02, () => {
      c.fillStyle = '#5a380822'; c.fillRect(-236 + lift * 30, -262 + lift * 46, 500, 540);
      c.fillStyle = '#ffffff30'; c.fillRect(-210, -236, 420, 470); c.strokeStyle = '#ffffff38'; c.lineWidth = 1; for (let i = 0; i < 42; i++) { c.beginPath(); c.moveTo(-210 + i * 10, -236); c.lineTo(-210 + i * 10, 234); c.moveTo(-210, -236 + i * 11.3); c.lineTo(210, -236 + i * 11.3); c.stroke(); }
      c.lineWidth = 34; c.strokeStyle = '#a8672f'; c.strokeRect(-227, -253, 454, 504); c.lineWidth = 6; c.strokeStyle = '#c98548'; c.strokeRect(-240, -266, 480, 530); c.strokeStyle = '#8a5122'; c.strokeRect(-213, -239, 426, 476);
      const sy = lerp(-196, 196, pull * (1 - back)); const kc = K[mod(back > 0.5 ? n + 1 : n, 2)];
      B(c, -186, sy - 30, 372, 26, 12, kc); c.fillStyle = al(kc, 0.35); c.fillRect(-186, -215, 372, Math.max(0, sy + 195));
      B(c, -198, sy - 6, 396, 52, 10, '#6b3e1c'); B(c, -198, sy - 6, 396, 20, 10, '#955a2b'); B(c, -186, sy - 16, 372, 14, 3, '#3a3a44'); B(c, -60, sy + 6, 120, 74, 30, '#7d4a22'); B(c, -46, sy + 12, 92, 30, 15, '#a5683a'); });
    // balang dakwat
    [[1690, 190, K[0]], [1560, 130, K[1]], [1790, 330, '#35537a']].forEach(([x, y, q], i) => { const a = +x, b = +y; E(c, a + 12, b + 16, 66, 66, '#5a380833'); E(c, a, b, 64, 64, '#fff6e2'); E(c, a, b, 54, 54, q as string); E(c, a - 8 + 5 * wave(t, 1, i / 3), b - 8, 30, 24, al('#ffffff', 0.22)); });
    at(c, 1700, 930, -0.35, 1, 1, () => { B(c, -150, -8, 230, 22, 10, '#5a380830'); B(c, -160, -18, 230, 20, 10, '#d4653b'); B(c, 66, -22, 40, 28, 4, '#c7ccd1'); P(c, 'M106 -24Q160 -18 176 -8Q150 4 106 6Z', K[1]); });
    grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
