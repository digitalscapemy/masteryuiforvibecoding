import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gelendong bekerjasama menganyam renda; gelendong berselang-seli, renda turun. Teknik: sulaman. */
const BG = (c: any) => { fill(c, '#3a5a86'); for (let i = 0; i < 540; i++) line(c, [[i * 4, 0], [i * 4 - 0, H]], al(i % 2 ? '#2f4a72' : '#4a6c9a', 0.4), 1.6); for (let i = -70; i < 480; i++) line(c, [[i * 8 - 560, 0], [i * 8, H]].map((p) => [p[0] * 0.55 + 200, p[1]]), al('#dfe8f4', 0.05), 2); circ(c, 640, 560, 470, 'rgba(10,24,50,0.35)'); circ(c, 630, 540, 462, rad(c, 560, 420, 620, '#5f86b4', '#34567f')); for (let i = 0; i < 20; i++) circ(c, 630 + Math.cos((i / 20) * TAU) * 440, 540 + Math.sin((i / 20) * TAU) * 440, 7, '#dfe8f4'); };
const DR = (c: any, t: number) => {
  const X = 630, N = 8, TP = 556, SP = 62, sc = t * 4 * 60 / 1, RW = 60; c.save(); c.beginPath(); c.rect(X - 300, -10, 600, TP + 10); c.clip(); // renda turun ke atas (ulangan 60px)
  const P = (i: number) => X - 217 + i * SP; for (let pass = 0; pass < 2; pass++) for (let r = -2; r < 13; r++) { const y = TP - r * RW - (sc % (RW * 2)), ro = ((r + Math.floor(sc / RW / 2) * 0) % 2 + 2) % 2; for (let i = 0; i < N; i++) { const j = (i % 2 === ro) ? i + 1 : i - 1; if (j < 0 || j >= N) { const o = i === 0 ? -1 : 1; path(c, `M${P(i)} ${y} q${o * 44} ${-RW / 2} 0 ${-RW}`, null, pass ? '#ffffff' : 'rgba(10,24,50,0.35)', 7); circ(c, P(i) + o * 36, y - RW / 2, 9, null, pass ? '#ffffff' : 'rgba(10,24,50,0.35)', 5); continue; } const dy = pass ? 0 : 6; path(c, `M${P(i)} ${y + dy} C${P(i)} ${y - RW * 0.5 + dy} ${P(j)} ${y - RW * 0.5 + dy} ${P(j)} ${y - RW + dy}`, null, pass ? (i % 2 ? '#ffffff' : '#e4ecf6') : 'rgba(10,24,50,0.35)', 7); } if (pass) for (let i = ro; i < N - 1; i += 2) { const mx = (P(i) + P(i + 1)) / 2, my = y - RW / 2; if (((i >> 1) + r) % 2 === 0) for (let m = 0; m < 4; m++) { const a = (m / 4) * TAU + Math.PI / 4; ell(c, mx + Math.cos(a) * 13, my + Math.sin(a) * 13, 11, 6, a, '#ffffff', '#b8c8dc', 1.5); } circ(c, mx, my, 5, '#dfe8f4'); } } c.restore();
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const y = TP - 20 - i * 120 - 0 * sc; if (y > -20) { circ(c, X + s * 270 + 3, y + 5, 7, 'rgba(10,24,50,0.4)'); circ(c, X + s * 270, y, 7, rad(c, X + s * 270 - 2, y - 3, 8, '#ffffff', '#e8a83a')); } } 
  // gelendong: bertukar jiran setiap langkah
  const q = t * 4, k = Math.floor(q * 2), e = ss(0.12, 0.88, q * 2 - k), sl = (i: number, kk: number) => { const ro = kk % 2; const j = (i % 2 === ro) ? i + 1 : i - 1; return j < 0 || j >= N ? i : j; }; const at_: number[] = []; for (let i = 0; i < N; i++) { let p = i; for (let m = 0; m < k; m++) p = sl(p, m); at_.push(p); } const B = at_.map((p, i) => { const n = sl(p, k), d = Math.sign(n - p), x = lerp(p, n, e), u = (x - 3.5) / 3.5; return {i, d, lift: d > 0 ? Math.sin(e * Math.PI) : 0, a: -u * 0.62, tx: X - 217 + x * SP, len: 250 - 30 * u * u + (d > 0 ? -26 : 14) * Math.sin(e * Math.PI) * (d ? 1 : 0)}; }); B.sort((m, n) => m.lift - n.lift).forEach((b) => { const ty = TP, ex = b.tx - Math.sin(b.a) * b.len * 0.75, ey = ty + Math.cos(b.a) * b.len * 0.62; line(c, [[b.tx + 3, ty + 5], [ex + 8, ey + 12]], 'rgba(10,24,50,0.3)', 4); line(c, [[b.tx, ty], [ex, ey]], '#ffffff', 4.5); at(c, ex + 10 + b.lift * 12, ey + 16 + b.lift * 18, b.a, 1, () => rr(c, -15, 0, 30, 196, 14, 'rgba(10,24,50,0.34)')); at(c, ex, ey, b.a, 1 + 0.08 * b.lift, () => { const wd = lin(c, -16, 0, 16, 0, '#7a4a24', [0.35, '#d8a468'], '#6a3c1a'); rr(c, -13, 0, 26, 12, 5, wd); rr(c, -11, 12, 22, 46, 6, '#ffffff'); for (let m = 0; m < 6; m++) line(c, [[-11, 18 + m * 7], [11, 15 + m * 7]], '#c4d2e4', 2); rr(c, -14, 58, 28, 10, 5, wd); path(c, 'M-8 68 Q-15 110 -11 150 Q-9 172 0 176 Q9 172 11 150 Q15 110 8 68Z', wd, '#5a3214', 2); for (const y of [92, 124]) rr(c, -13, y, 26, 7, 3, ['#e8a83a', '#8ab4e0', '#ffffff', '#3a5a86'][Math.min(b.i, 7 - b.i)]); circ(c, 0, 186, 12, rad(c, -3, 182, 13, '#ffffff', ['#8ab4e0', '#e8a83a', '#ffffff', '#5a86b8'][Math.min(b.i, 7 - b.i)], '#2a4468')); }); }); B.forEach((b) => circ(c, b.tx, TP, 5.5, '#ffd88a'));
};
export const Z0588LaceBobbins: React.FC = () => <Scene bg={BG} draw={DR} />;
