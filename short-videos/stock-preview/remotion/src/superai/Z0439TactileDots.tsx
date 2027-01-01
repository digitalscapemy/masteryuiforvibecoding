import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** medan titik timbul beralun untuk dibaca sentuhan; titik naik turun ikut gelombang. Teknik: neumorphic. */
const BG = (c: any) => fill(c, lin(c, 0, 0, W, H, '#eceff4', '#d8dde6'));
const DR = (c: any, t: number) => {
  for (let j = 0; j < 15; j++) for (let i = 0; i < 27; i++) { const x = 30 + i * 72, y = 40 + j * 72, d = Math.hypot(i - 17, (j - 8.5) * 1.1), q = Math.sin(TAU * (d / 9 - t * 2)) * Math.exp(-d * 0.045), b = Math.sin(TAU * (i / 13.5 + j / 15 - t)) * 0.4, v = clamp(0.5 + 0.55 * (q + b) * ss(0, 7, j + i * 0.28)), fl = ss(3, 9, j + i * 0.3), h = v * fl, r = 20 + h * 9, k = mix('#e6e9ef', '#ff9a6e', ss(0.55, 1, h));
    if (h < 0.08) { circ(c, x, y, 20, lin(c, x - 20, y - 20, x + 20, y + 20, '#cfd5df', '#f3f5f9')); circ(c, x, y, 17, '#e3e7ee'); continue; }
    sh(c, x + 10 * h + 4, y + 12 * h + 5, r * 1.55, r * 1.55, 0.34 * h + 0.06, '#6f7c94'); c.fillStyle = al('#ffffff', 0.75); c.beginPath(); c.arc(x - 3 - 3 * h, y - 3 - 3 * h, r + 1, 0, TAU); c.fill(); const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, 1, x, y, r); g.addColorStop(0, mix(k, '#ffffff', 0.75)); g.addColorStop(0.6, k); g.addColorStop(1, mix(k, '#8a93a8', 0.3)); circ(c, x, y, r, g); }
};
export const Z0439TactileDots: React.FC = () => <Scene bg={BG} draw={DR} />;
