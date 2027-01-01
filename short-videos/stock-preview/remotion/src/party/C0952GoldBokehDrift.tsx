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
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bokeh emas bersaiz rawak; melayang dan berdenyut */

export const C0952GoldBokehDrift: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 540, 1150, '0 #4a2c12,0.5 #2c180a,1 #0f0703')); c.globalCompositeOperation = 'lighter'; const r = mulberry32(17), KG = ['#ffc24a', '#ffdc8a', '#f29a2a', '#fff0c0', '#d9822a']; for (let i = 0; i < 130; i++) { const lay2 = i < 46 ? 0 : i < 100 ? 1 : 2, R = [90, 46, 18][lay2] * (0.55 + r() * 0.9), sp = 1, u = mod(r() + t * sp), ang = r() * TAU, side = Math.cos(ang) > 0 ? 1 : -1, ex = 480 + r() * 560, x = 960 + side * ex * (lay2 === 2 ? r() * 1.1 : 1) + 50 * wave(t, 1, r()), y = lerp(H + 160, -160, u), dc = clamp((Math.hypot((x - 960) / 620, (y - 540) / 330) - 0.7) / 0.6), a = (0.3 + 0.7 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))) * (0.14 + 0.86 * dc) * sm(0, 0.12, u) * (1 - sm(0.88, 1, u)) * [0.62, 0.85, 1][lay2], k = KG[i % 5]; E(c, x, y, R, R, rg(c, x, y, R, `0 ${k} ${(a * 0.5).toFixed(3)},0.8 ${k} ${(a * 0.66).toFixed(3)},0.93 ${mix(k, '#ffffff', 0.4)} ${a.toFixed(3)},1 ${k} 0`)); } for (let i = 0; i < 260; i++) { const u = mod(r() + t * (1 + (i % 2))), x = r() * W + 60 * Math.sin(u * 6 + i), y = lerp(H + 30, -30, u), a = pulse(t, r(), 0.05 + r() * 0.06) * Math.sin(u * Math.PI), q = 1.5 + r() * 3.5; if (a < 0.03) continue; E(c, x, y, q * 5, q * 5, rg(c, x, y, q * 5, `0 #ffcf6a ${(a * 0.5).toFixed(3)},1 #ffcf6a 0`)); P(c, star(x, y, q * 3.4, q * 0.6, 4), al('#fff6d8', a)); } c.globalCompositeOperation = 'source-over'; vig(c, 0.5, '#060200', 1150); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
