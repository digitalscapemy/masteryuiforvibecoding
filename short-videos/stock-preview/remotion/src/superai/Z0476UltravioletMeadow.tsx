import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** padang bunga bertukar dari warna biasa ke ultraungu; tirai cahaya menyapu, bunga bergoyang. Teknik: flat gradient. */
const FL = Array.from({length: 62}, (_, i) => { const r = mulberry32(i * 5 + 3), z = i / 62; return [r() * 1960 - 20, 520 + z * 560, 0.45 + z * 1.25, Math.floor(r() * 4), r()]; });
const fw = (c: any, uv: boolean, t: number) => {
  fill(c, uv ? lin(c, 0, 0, 0, H, '#0a0428', [0.5, '#2a0a5a'], '#12052e') : lin(c, 0, 0, 0, H, '#8fd4f0', [0.5, '#f4f4d0'], '#a8d060')); circ(c, 1520, 190, 84, uv ? '#c89aff' : '#fff3b0'); if (uv) glow(c, 1520, 190, 300, '#9a5aff', 0.7); hills(c, 500, 50, 1.5, 1, uv ? '#1f0a4a' : '#a4cf7a', 4); hills(c, 560, 34, 2.5, 3, uv ? '#1a083f' : '#86bd5c', 7); c.fillStyle = lin(c, 0, 560, 0, H, uv ? '#180838' : '#7ab54f', uv ? '#090318' : '#4a8a34'); c.fillRect(0, 590, W, 500);
  FL.forEach(([x, y, s, k, q]) => { const sw = 9 * wave(t, 1, x / 1920 + q * 0.1) * s, h = 150 * s, X = x + sw, Y = y - h; path(c, `M${x} ${y + 60} Q${x + sw * 0.2} ${y - h * 0.5} ${X} ${Y}`, null, uv ? '#3a1a7a' : '#4f8f3a', 7 * s); at(c, lerp(x, X, 0.4), y - h * 0.35, 0, s, () => { path(c, 'M0 0 Q40 -40 76 -22 Q44 10 0 0Z', uv ? '#34166e' : '#5fa344'); }); const n = [8, 12, 5, 6][k], R = [46, 50, 52, 44][k] * s; at(c, X, Y, q * 2 + 0.06 * wave(t, 1, q), [1, 0.86], () => { for (let i = 0; i < n; i++) { c.rotate(TAU / n); const col = uv ? ['#e04aff', '#7a5aff', '#4ae0ff', '#ff5ac0'][k] : ['#ffd83a', '#ffffff', '#ffb52a', '#fff06a'][k]; ell(c, 0, -R * 0.62, R * (n > 9 ? 0.15 : 0.3), R * 0.44, 0, col); if (uv) { ell(c, 0, -R * 0.42, R * (n > 9 ? 0.1 : 0.2), R * 0.24, 0, '#1a0440'); line(c, [[0, -R * 0.5], [0, -R * 0.94]], '#ffffff', 2.6 * s); } } circ(c, 0, 0, R * 0.3, uv ? '#1a0440' : '#e08a1a'); if (uv) for (let i = 0; i < 7; i++) circ(c, Math.cos(i * 0.9) * R * 0.2, Math.sin(i * 0.9) * R * 0.2, 3 * s, '#fff07a'); }); });
  for (let i = 0; i < 4; i++) { const a = TAU * (t + i / 4), x = 960 + Math.cos(a) * (430 + i * 90), y = 430 + Math.sin(a * 2) * 130 + i * 20, d = -Math.sin(a) > 0 ? 1 : -1; at(c, x, y, 0, [d, 1], () => { const q = Math.abs(Math.sin(TAU * t * 30 + i)); ell(c, -4, -24, 24, 13 + 9 * q, -0.5, al(uv ? '#b0e0ff' : '#ffffff', 0.75)); ell(c, 0, 0, 28, 18, 0, uv ? '#5ae0d0' : '#f4b82a'); for (const m of [-12, 2, 14]) rr(c, m, -16, 7, 32, 3, uv ? '#14062e' : '#3a2a1a'); circ(c, 26, -2, 11, uv ? '#14062e' : '#3a2a1a'); }); }
};
const BG = (c: any) => fill(c, '#8fd4f0');
const DR = (c: any, t: number) => { fw(c, false, t); const a = fr(t + 0.28), x0 = lerp(-260, W + 260, ss(0, 0.5, a)), x1 = lerp(-260, W + 260, ss(0.5, 1, a)), ed = (x: number) => { const p: any[] = []; for (let y = 0; y <= H; y += 30) p.push([x + 60 * Math.sin(y * 0.006 + TAU * t) + 30 * Math.sin(y * 0.013 - TAU * t * 2), y]); return p; }; const E0 = ed(x0), E1 = ed(x1); clip(c, () => { c.beginPath(); [...E0, ...E1.slice().reverse()].forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); }, () => fw(c, true, t)); for (const E of [E0, E1]) { line(c, E, al('#d8a0ff', 0.35), 34); line(c, E, '#ffffff', 7); } };
export const Z0476UltravioletMeadow: React.FC = () => <Scene bg={BG} draw={DR} />;
