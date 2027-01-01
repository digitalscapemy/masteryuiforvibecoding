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
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** anak panah makin rapat ke pusat sasaran; anak panah tiba berturut. Teknik: flat vektor. */
const AR = Array.from({length: 14}, (_, i) => { const r = mulberry32(i * 11 + 3), a = r() * TAU, d = 300 * Math.exp(-i * 0.27) * (0.6 + r() * 0.5) + 10 * r(); return [Math.cos(a) * d, Math.sin(a) * d, i % 3]; });
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, 760, '#9fdcf0', '#e8f6e8')); for (let i = 0; i < 3; i++) hills(c, 620 + i * 60, 60 - i * 10, 1 + i, i * 2, ['#b4dca0', '#94c97f', '#74b562'][i], i + 2); c.fillStyle = '#5fa350'; c.fillRect(0, 800, W, 280); for (let i = 0; i < 9; i++) { c.fillStyle = al('#ffffff', 0.1); poly(c, [[960 - 1700 + i * 380, H], [960 - 1500 + i * 380, H], [960 - 190 + i * 48, 800], [960 - 214 + i * 48, 800]], al('#ffffff', 0.09)); } for (const [x, s] of [[1540, 1], [1700, 0.8], [1820, 1.1]]) { rr(c, x - 9, 690, 18, 110, 4, '#7a5234'); circ(c, x, 640, 84 * s, '#4f9a58'); circ(c, x - 30, 664, 52 * s, '#62b069'); } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .66);
  const X = 690, Y = 470, n = AR.length, TE = 0.8; for (const s of [-1, 1]) line(c, [[X + s * 70, Y + 200], [X + s * 230, 960]], '#8a5a34', 32); line(c, [[X, Y], [X + 20, 930]], '#6a4226', 26); ell(c, X + 20, 962, 320, 24, 0, al('#1f4a24', 0.3)); const hits = AR.map((_, i) => (i / n) * TE + 0.03), sk = AR.reduce((s, _, i) => { const q = t - hits[i]; return s + (q > 0 && q < 0.06 ? Math.sin(q * 260) * Math.exp(-q * 70) : 0); }, 0); at(c, X + sk * 5, Y, sk * 0.012, 1, () => { circ(c, 14, 10, 352, '#d8b070'); circ(c, 0, 0, 352, '#f2d79a'); [[330, '#ffffff'], [264, '#2b3040'], [198, '#2f8fd8'], [132, '#e8443a'], [66, '#ffd23a']].forEach(([r, k]: any) => { circ(c, 0, 0, r, k); circ(c, 0, 0, r - 33, null, al(k === '#2b3040' ? '#ffffff' : '#2b3040', 0.22), 3); }); circ(c, 0, 0, 9, '#2b3040');
    const out = ss(0.9, 0.985, t); AR.forEach(([ax, ay, k], i) => { const q = (t - hits[i]) / 0.03 + 1; if (q < 0) return; const e = Math.min(1, q), z = 1 - e, px = ax + z * 900, py = ay + z * 420 - 140 * Math.sin(z * Math.PI), vb = q > 1 ? 0.09 * Math.sin((q - 1) * 9) * Math.exp(-(q - 1) * 0.9) : 0, h = ['#e8443a', '#2f8fd8', '#3fae5a'][k]; at(c, px + out * 300, py + out * 150, 0.44 + vb, 1 + z * 1.5, () => { c.globalAlpha = 1 - out; if (q >= 1) ell(c, 4, 5, 13, 9, 0, 'rgba(0,0,0,0.35)'); line(c, [[0, 0], [132, 0]], '#f8e8c8', 8); line(c, [[0, 3], [132, 3]], '#c9a870', 3); poly(c, [[92, -3], [106, -19], [146, -19], [132, -3]], h); poly(c, [[92, 3], [106, 19], [146, 19], [132, 3]], mix(h, '#000000', 0.2)); circ(c, 134, 0, 5, '#2b3040'); if (e < 1) poly(c, [[0, -9], [-24, 0], [0, 9]], '#5a606c'); c.globalAlpha = 1; }); }); });
  // jejari taburan mengecil
  const k = clamp(t / TE) * n, rs = lerp(300, 26, 1 - Math.exp(-k * 0.28)) * (1 - ss(0.9, 0.99, t)) + 300 * ss(0.9, 0.99, t); circ(c, X, Y, rs + 20, null, '#ffffff', 7); circ(c, X, Y, rs + 20, null, al('#2b3040', 0.5), 2); for (let i = 0; i < n; i++) { const on = ss(hits[i], hits[i] + 0.03, t) * (1 - ss(0.9, 0.985, t)), h = 200 * (1 - Math.min(0.97, Math.hypot(AR[i][0], AR[i][1]) / 320)); rr(c, 1260 + i * 40, 560 - 200, 27, 200, 8, al('#ffffff', 0.45)); rr(c, 1260 + i * 40, 560 - h * on, 27, h * on, 8, ['#e8443a', '#2f8fd8', '#3fae5a'][AR[i][2] as number]); }
};
export const Z0539ArrowCluster: React.FC = () => <Scene bg={BG} draw={DR} />;
