import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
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

/** bunyi titik bertukar jadi pasu bunga; titik berserak dan berkumpul. Teknik: pointillisme. */
const inV = (x: number, y: number): string => { // y 0 atas..1 bawah; bentuk pasu + bunga
  const v = y < 0.42 ? 0 : y; const w = v ? (v < 0.47 ? 0.1 : v < 0.53 ? 0.075 + (v - 0.47) * 0.6 : 0.075 + 0.14 * Math.sin(clamp((v - 0.5) / 0.52) * Math.PI * 0.93 + 0.12)) : 0; if (v && Math.abs(x) < w && v < 0.985) { const b = Math.sin((v - 0.5) * 40) * 0.5 + 0.5; const pt = Math.hypot((x / 0.05) % 2, 0) ; void pt; if ((v > 0.56 && v < 0.58) || (v > 0.86 && v < 0.88)) return '#1f3f8a'; const fx = Math.abs(((x + 1) % 0.11) - 0.055), fy = Math.abs(((v + 1) % 0.1) - 0.05); if (v > 0.6 && v < 0.84 && Math.hypot(fx, fy * 1.0) < 0.026 + b * 0.006) return '#2f5fb8'; return x < -w * 0.45 ? '#ffffff' : x > w * 0.5 ? '#b4c0d4' : '#e6ebf4'; } for (const [a, b, r, k] of [[0, 0.16, 0.085, '#d83a3a'], [-0.14, 0.24, 0.075, '#e8604a'], [0.14, 0.25, 0.078, '#c02f3f'], [-0.07, 0.32, 0.06, '#f08a6a'], [0.08, 0.34, 0.06, '#e8504a'], [-0.2, 0.36, 0.05, '#c02f3f'], [0.21, 0.37, 0.05, '#f08a6a']] as any[]) { const d = Math.hypot(x - a, (y - b) * 1.0), an = Math.atan2(y - b, x - a); if (d < r * (0.82 + 0.18 * Math.cos(an * 7))) return d < r * 0.26 ? '#f4c84a' : d < r * 0.55 ? mix(k, '#5a0f1f', 0.3) : k; } if (y > 0.2 && y < 0.46) { for (const [a, b, r] of [[-0.24, 0.27, 0.5], [0.25, 0.28, -0.5], [-0.1, 0.42, 0.9], [0.14, 0.43, -0.9], [0.02, 0.06 + 0.2, 0]] as any[]) { const X = (x - a) * Math.cos(r) + (y - b) * Math.sin(r), Y = -(x - a) * Math.sin(r) + (y - b) * Math.cos(r); if (Math.abs(X) < 0.026 * (1 - (Y / 0.09) ** 2) && Math.abs(Y) < 0.09) return X > 0 ? '#3f7a4a' : '#5f9a5a'; } if (Math.abs(x - (y - 0.46) * 0.5) < 0.006 || Math.abs(x + (y - 0.46) * 0.5) < 0.006 || Math.abs(x) < 0.006) return '#3f7a4a'; } return ''; };
const PX = (() => { const o: any[] = [], r = mulberry32(3); let n = 0; while (o.length < 9000 && n++ < 90000) { const x = (r() - 0.5) * 0.62, y = 0.04 + r() * 0.95, k = inV(x, y); if (k) o.push([1180 + x * 1000, 60 + y * 900, k, r(), r() * TAU, r()]); } return o; })();
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#f8f3e8', '#e6dcc8')); c.fillStyle = lin(c, 0, 880, 0, H, '#dccdb0', '#c4b08c'); c.fillRect(0, 900, W, 180); sh(c, 1200, 950, 300, 34, 0.3, '#5a4a30'); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .5);
  const nz = 0.5 + 0.5 * Math.cos(TAU * t), s = nz ** 1.5; for (let i = 0; i < PX.length; i++) { const [x, y, k, a, b, d] = PX[i], e = ss(d * 0.35, 0.65 + d * 0.35, nz) , R = (160 + a * 900) * e, w = b + TAU * t * (d > 0.5 ? 1 : -1), px = lerp(x, 760 + 1000 * (fr(a * 17.3) - 0.5) * 1.7 + Math.cos(w) * 50, e) + Math.cos(w) * 3 * (1 - e), py = lerp(y, 540 + 1000 * (fr(d * 11.7) - 0.5) * 0.95 + Math.sin(w) * 50, e); void R; c.fillStyle = mix(k, ['#8a8a90', '#d8d4cc', '#4a4c54'][i % 3], e * 0.72); c.beginPath(); c.arc(px, py, 3.4 + a * 3 - e * 0.8, 0, TAU); c.fill(); } void s;
  for (let i = 0; i < 9; i++) { const on = clamp((1 - nz) * 9 - i + 0.5); circ(c, 180 + i * 56, 940, 15, null, al('#4a4c54', 0.45), 3); circ(c, 180 + i * 56, 940, 15 * on, '#2f5fb8'); }
};
export const Z0522DenoiseVase: React.FC = () => <Scene bg={BG} draw={DR} />;
