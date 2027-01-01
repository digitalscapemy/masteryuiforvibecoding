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
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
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

/** mesin kapsul kejutan; tombol dipusing, kapsul bergolek keluar */
const KG = ['#ff5fa2', '#3fd0ff', '#ffd24a', '#8f6bff', '#5fe0a0', '#ff8a4a'], CPS = (() => { const r = mulberry32(31), o: {x: number; y: number; a: number; k: string; p: number}[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) { const x = (i - 4) * 92 + (j % 2) * 46 + (r() - 0.5) * 16, y = 210 - j * 78 + (r() - 0.5) * 12; if (Math.hypot(x, y) < 286 && y > -190 + r() * 60) o.push({x, y, a: r() * 6, k: KG[Math.floor(r() * 6)], p: r()}); } return o; })();
const cap = (c: C2, R: number, k: string) => { E(c, 0, 0, R, R, rg(c, 0, 0, R * 1.05, '0 #ffffff 0.85,0.7 #dff2ff 0.55,1 #9fc8f0 0.9', -R * 0.3, -R * 0.35)); E(c, 0, R * 0.1, R * 0.3, R * 0.3, mix(k, '#ffffff', 0.4)); c.beginPath(); c.arc(0, 0, R, 0, Math.PI); c.closePath(); c.fillStyle = lg(c, -R, 0, R, R, `0 ${mix(k, '#ffffff', 0.4)},0.5 ${k},1 ${mix(k, '#1a0a3a', 0.45)}`); c.fill(); B(c, -R, -R * 0.09, R * 2, R * 0.18, 3, mix(k, '#1a0a3a', 0.2)); E(c, -R * 0.38, -R * 0.45, R * 0.24, R * 0.15, '#ffffff', undefined, 0, -0.6); };
export const C0885GachaCapsules: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0e0828'); for (let i = 0; i < 7; i++) { const x = i * 300 - 60, o = 0.5 + 0.5 * wave(t, 1, i / 7); B(c, x, 90, 240, 980, 26, lg(c, x, 0, x + 240, 0, '0 #1a1044,0.5 #2a1a66,1 #140a36')); B(c, x + 26, 130, 188, 300, 20, null, al(i % 2 ? '#ff5fa2' : '#3fd0ff', 0.3 + 0.5 * o), 7); E(c, x + 120, 540, 44, 44, '#3a2580'); B(c, x + 70, 690, 100, 120, 14, '#0a051c'); } soft(c, (o) => { for (let i = 0; i < 7; i++) { const q = 0.5 + 0.5 * wave(t, 1, i / 7); B(o, i * 300 - 34, 130, 188, 300, 20, null, al(i % 2 ? '#ff5fa2' : '#3fd0ff', q), 20); } }, 6, 6, 'lighter', 0.6); c.fillStyle = '#0e0828aa'; c.fillRect(0, 0, W, H); const X = 960, tk = mod(t * 2), turn = sm(0.06, 0.34, tk) * TAU, sh = Math.sin(Math.PI * clamp((tk - 0.06) / 0.34)), out = (tk - 0.4) / 0.5;
    soft(c, (o) => { E(o, X, 400, 420, 400, '#8f4fff'); E(o, X, 1010, 520, 60, '#3fd0ff'); }, 9, 8, 'lighter', 0.5); P(c, `M${X - 300} 640H${X + 300}L${X + 340} 1060H${X - 340}Z`, lg(c, X - 340, 0, X + 340, 0, '0 #8a1a5f,0.25 #ff6fb4,0.55 #e0388a,1 #6a1048')); P(c, `M${X - 300} 640H${X + 300}L${X + 304} 690H${X - 304}Z`, '#ffd24a'); for (let i = 0; i < 13; i++) { const on = mod(Math.floor(t * 20 + 1e-9) + i, 3) === 0; E(c, X - 270 + i * 45, 665, 10, 10, on ? '#ffffff' : '#c98a1e'); if (on) E(c, X - 270 + i * 45, 665, 30, 30, rg(c, X - 270 + i * 45, 665, 30, '0 #fff6c0 0.8,1 #fff6c0 0')); }
    E(c, X, 360, 322, 322, rg(c, X, 360, 322, '0 #5a3fb0,0.8 #2a1a66,1 #1a1044')); c.save(); c.beginPath(); c.arc(X, 360, 318, 0, TAU); c.clip(); CPS.forEach((q, i) => { const jx = sh * 22 * Math.sin(tk * 70 + q.p * 20) + sh * 14 * Math.sin(q.p * 9), jy = -sh * 26 * Math.abs(Math.sin(tk * 46 + q.p * 12)); at(c, X + q.x + jx, 360 + q.y + jy, q.a + (i % 2 ? 1 : -1) * sm(0.06, 0.45, tk) * TAU, 1, 1, () => cap(c, 50, q.k)); }); c.restore(); E(c, X, 360, 322, 322, rg(c, X, 360, 322, '0 #ffffff 0,0.82 #ffffff 0.02,1 #bfe6ff 0.5'), '#cfeaff', 6); c.lineWidth = 20; c.strokeStyle = '#ffffff88'; c.beginPath(); c.arc(X, 360, 284, 3.5, 4.5); c.stroke(); c.beginPath(); c.arc(X, 360, 284, 4.66, 4.8); c.stroke(); B(c, X - 190, 18, 380, 52, 24, lg(c, 0, 18, 0, 70, '0 #ffe9a8,0.5 #ffc93a,1 #a86a10')); E(c, X, 14, 34, 26, '#ff5fa2');
    at(c, X - 120, 800, turn, 1, 1, () => { E(c, 0, 0, 78, 78, lg(c, -78, -78, 78, 78, '0 #ffffff,0.5 #b9c4d8,1 #5a6484')); E(c, 0, 0, 60, 60, '#8a94b0'); B(c, -66, -17, 132, 34, 15, lg(c, 0, -17, 0, 17, '0 #ffffff,1 #9aa6c4'), '#4a5474', 3); E(c, 52, 0, 7, 7, '#ff5fa2'); }); B(c, X + 26, 744, 196, 200, 26, '#3a0828'); B(c, X + 40, 758, 168, 172, 20, '#14020e'); c.save(); c.beginPath(); c.rect(X + 40, 758, 168, 172); c.clip(); const kk = KG[Math.floor(mod(t * 2, 2)) * 3 + 1]; if (out > 0 && out < 0.3) { const f = out / 0.3; at(c, X + 124, 720 + f * f * 150, f * 2, 1, 1, () => cap(c, 52, kk)); } c.restore(); if (out >= 0.3 && out < 1.2) { const f = (out - 0.3) / 0.7, fx = Math.min(1, f), y = 870 + Math.min(1, f * 2.2) * 110, x = X + 124 + fx * fx * 900; shadow(c, x + 10, y + 56, 64, 14, 0.5); at(c, x, y - Math.abs(Math.sin(Math.min(1, f * 2) * Math.PI)) * 30 * (1 - f), 2 + fx * fx * 15, 1, 1, () => cap(c, 54, kk)); } P(c, `M${X + 34} 930H${X + 214}L${X + 232} 960H${X + 16}Z`, '#ff8fc4');
    c.fillStyle = lg(c, 0, 1036, 0, H, '0 #3a2580,1 #0e0828'); c.fillRect(0, 1046, W, 34); vig(c, 0.45, '#05020f'); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
