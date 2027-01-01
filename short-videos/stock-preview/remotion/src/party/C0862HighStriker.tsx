import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** menara ujian kuasa; cakera meluru ke loceng, lampu naik */

export const C0862HighStriker: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #0e1440,0.6 #2b2470,1 #5a2a72')); for (let i = 0; i < 20; i++) { const a = (i * TAU) / 20 + (TAU / 20) * 2 * t; P(c, `M1300 150L${1300 + 1900 * Math.cos(a)} ${150 + 1900 * Math.sin(a)}L${1300 + 1900 * Math.cos(a + TAU / 40)} ${150 + 1900 * Math.sin(a + TAU / 40)}Z`, '#ffffff0b'); } const r = mulberry32(7); for (let i = 0; i < 60; i++) { const g = 0.5 + 0.5 * wave(t, 2, r()); E(c, r() * W, r() * 620, 2 + g * 1.6, 2 + g * 1.6, al('#ffe9a8', 0.25 + 0.5 * g)); } P(c, 'M0 1080V930L120 880L190 800L260 880L330 930L480 900L560 850L640 900L700 940H1920V1080Z', '#1a1246'); P(c, 'M190 800V760l26 10l-26 10M560 850V812l24 9l-24 9', '#e8413c', '#1a1246', 4); c.fillStyle = '#120c34'; c.fillRect(0, 985, W, 95);
    const u = mod(t * 2), hitU = 0.16, v = (u - hitU) / 0.2, fall = (u - 0.44) / 0.3, pk = u < hitU ? 0 : v < 1 ? 1 - (1 - v) ** 2 : fall < 0 ? 1 - 0.03 * Math.sin((v - 1) * 8) : fall < 1 ? 1 - fall * fall : 0.05 * Math.max(0, Math.sin((fall - 1) * 9)) * Math.max(0, 2 - fall), X = 1300, y0 = 850, y1 = 250, ring = u > 0.36 && u < 0.8 ? Math.exp(-(u - 0.36) * 7) : 0;
    B(c, X - 118, 190, 236, 740, 20, '#0a0728'); B(c, X - 108, 180, 216, 740, 18, lg(c, X - 108, 0, X + 108, 0, '0 #b3242e,0.3 #f2544c,1 #8a1624')); B(c, X - 76, 214, 152, 680, 10, '#fff0cc'); for (let i = 0; i < 9; i++) { const y = 846 - i * 74, q = i / 8, on = pk > q - 0.03 ? 1 : 0, k = ['#3fb8c8', '#3fb8c8', '#5fd08a', '#5fd08a', '#f7d046', '#f7d046', '#f79a36', '#f2544c', '#ff5f9a'][i]; B(c, X - 66, y - 30, 132, 62, 6, mix(mix(k, '#fff0cc', 0.5), k, 0.3 + on * 0.7)); P(c, star(X - 42, y, 15, 6.5), on ? '#ffffff' : '#ffffff77'); P(c, star(X + 42, y, 15, 6.5), on ? '#ffffff' : '#ffffff77'); } B(c, X - 11, 206, 22, 700, 11, '#2a1a5a'); B(c, X - 7, 206, 6, 700, 3, '#5a4aa0');
    for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const y = 900 - i * 46, on = ring > 0.05 ? 0.5 + 0.5 * wave(t, 24, i / 2) : clamp(pulse(mod(t * 2), 0.2 + i * 0.011, 0.05) + (pk > i / 15 - 0.04 ? 0.7 : 0.15)); E(c, X + s * 92, y, 30, 30, rg(c, X + s * 92, y, 30, `0 #ffe08a ${(0.9 * on).toFixed(3)},1 #ffb03a 0`)); E(c, X + s * 92, y, 9, 9, mix('#9a5a2a', '#fffbe0', on)); }
    const sw = ring * 0.22 * Math.sin(u * 130); at(c, X, 96, sw, 1, 1, () => { E(c, 0, 24, 34, 30, '#8a5a14'); P(c, 'M-74 92C-70 36 -58 4 0 0C58 4 70 36 74 92Q84 104 92 112H-92Q-84 104 -74 92Z', lg(c, -92, 0, 92, 0, '0 #a8701a,0.3 #fff0b0,0.6 #f2b83a,1 #8a5610')); E(c, 0, 112, 92, 13, '#8a5610'); E(c, 0, 126, 20, 20, '#6a3f0c'); E(c, 0, -8, 15, 15, '#f2b83a'); }); if (ring > 0.03) { for (let j = 0; j < 3; j++) { const q = clamp((u - 0.36) / 0.3 - j * 0.16); if (q > 0 && q < 1) E(c, X, 150, 110 + q * 240, 110 + q * 240, null, al('#ffe9a8', (1 - q) * 0.9), 11 * (1 - q) + 0.1); } for (let i = 0; i < 22; i++) { const q = clamp((u - 0.36) / 0.42), a = i * 0.2856 + 0.1, d = q * (210 + (i % 5) * 50), x = X + d * Math.cos(a) * 1.3, y = 150 + d * Math.sin(a) + q * q * 200; P(c, star(x, y, 22 * (1 - q), 9 * (1 - q), 5, q * 6 + i), ['#ffe08a', '#ff5f9a', '#5fd0e0', '#ffffff'][i % 4]); } }
    const py = lerp(y0, y1, pk); if (v > 0 && v < 1) { c.fillStyle = lg(c, 0, py, 0, py + 220, '0 #ffe08a 0.8,1 #ffe08a 0'); c.fillRect(X - 26, py, 52, 220); } B(c, X - 42, py - 21, 84, 42, 12, lg(c, 0, py - 21, 0, py + 21, '0 #ffe9a8,0.5 #f2a92a,1 #a8600e'), '#5a2f08', 4);
    // tapak + tukul
    P(c, `M${X - 190} 985L${X - 150} 905H${X + 150}L${X + 190} 985Z`, lg(c, 0, 905, 0, 985, '0 #f2b83a,1 #b3761a')); const pd = u > hitU && u < 0.3 ? 12 : 0; B(c, X - 320, 944 + pd, 150, 20, 8, '#e8413c'); B(c, X - 320, 962 + pd * 0.5, 150, 24 - pd * 0.5, 4, '#8a1624'); const ma = u < hitU ? lerp(-0.25, 0.62, (u / hitU) ** 2) - 0.5 * Math.sin((u / hitU) * Math.PI) * 0.6 : lerp(0.62, -0.25, sm(0.3, 0.8, u)); at(c, X - 560, 985, ma + 0.25, 1, 1, () => { B(c, -12, -330, 24, 330, 10, lg(c, -12, 0, 12, 0, '0 #b07a3a,0.5 #e8b878,1 #7a4a1a')); B(c, -84, -412, 168, 100, 18, lg(c, 0, -412, 0, -312, '0 #ffdf8a,0.5 #e8a42a,1 #9a5a10')); for (const s of [-1, 1]) B(c, s * 76 - 11, -418, 22, 112, 6, '#e8413c'); }); grain(c, 0.1); vig(c, 0.4, '#060420', 1200, 480);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
