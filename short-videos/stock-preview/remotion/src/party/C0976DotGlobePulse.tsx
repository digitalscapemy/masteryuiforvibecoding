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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** sfera titik berdenyut; berputar dan pecah halus */
const FP = (() => { const r = mulberry32(8), n = 3400; return Array.from({length: n}, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y); return {x: q * Math.cos(a), y, z: q * Math.sin(a), h: r(), p: r()}; }); })();
export const C0976DotGlobePulse: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1150, '0 #142a54,0.5 #0a142e,1 #03060f')); const S = 330, D = 4.2, ca = Math.cos(TAU * t), sa = Math.sin(TAU * t), tl = 0.36, ct = Math.cos(tl), st = Math.sin(tl), bp = pulse(t, 0.3, 0.1) + pulse(t, 0.8, 0.1); c.globalCompositeOperation = 'lighter'; E(c, 960, 540, 620, 620, rg(c, 960, 540, 620, `0 #ffb84a ${(0.12 + 0.12 * bp).toFixed(3)},0.5 #2f7ae8 ${(0.16 + 0.08 * bp).toFixed(3)},1 #2f7ae8 0`)); const pa: Path2D[] = Array.from({length: 8}, () => new Path2D()); for (const p of FP) { const w = 0.05 * Math.sin(p.y * 9 - TAU * t * 3) + 0.04 * Math.sin(Math.atan2(p.z, p.x) * 4 + TAU * t * 2), R = 1 + w + bp * (p.h > 0.55 ? 0.12 + 0.75 * (p.h - 0.55) * (p.h - 0.55) * 4 : 0.03) + 0.02 * wave(t, 2, p.p), x = (p.x * ca + p.z * sa) * R, z0 = (-p.x * sa + p.z * ca) * R, y0 = p.y * R, y = y0 * ct - z0 * st, z = y0 * st + z0 * ct, f = D / (D - z), X = 960 + x * S * f, Y = 540 - y * S * f, d = clamp((z + 1.3) / 2.6), q = (1.3 + 3.4 * d * d) * f * (0.8 + 0.4 * p.p), b = (p.h > 0.52 ? 4 : 0) + Math.min(3, Math.floor(d * 4)); pa[b].moveTo(X + q, Y); pa[b].arc(X, Y, q, 0, TAU); } c.globalCompositeOperation = 'source-over'; pa.forEach((g, i) => { const d = (i % 4) / 3; c.fillStyle = al(i > 3 ? mix('#a85a10', '#ffbe3a', d) : mix('#1f4fa8', '#5fa8ff', d), 0.3 + 0.65 * d); c.fill(g); }); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const u = mod(t * 2 + i / 3 + 0.4); c.save(); c.translate(960, 540); c.rotate(-0.25); E(c, 0, 0, 380 + u * 420, (380 + u * 420) * 0.3, null, al(i % 2 ? '#ffc85a' : '#5aa8ff', (1 - u) * 0.45), 2.5); c.restore(); } for (let i = 0; i < 30; i++) { const p = FP[(i * 113) % FP.length], a = pulse(t, p.p, 0.05), x = p.x * ca + p.z * sa, z0 = -p.x * sa + p.z * ca, y = p.y * ct - z0 * st, z = p.y * st + z0 * ct; if (z < 0 || a < 0.05) continue; const f = D / (D - z), X = 960 + x * S * f * 1.05, Y = 540 - y * S * f * 1.05; E(c, X, Y, 36 * a, 36 * a, rg(c, X, Y, 36 * a, '0 #ffe9b0 0.9,1 #ffb84a 0')); } c.globalCompositeOperation = 'source-over'; grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
