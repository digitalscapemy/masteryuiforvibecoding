import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const hatch = (c: any, x: number, y: number, w: number, h: number, a: number, g: number, s: any, lw: number, wob = 0) => at(c, x + w / 2, y + h / 2, a, 1, () => { const R = Math.hypot(w, h) / 2; c.beginPath(); for (let v = -R; v < R; v += g) { c.moveTo(-R, v); if (wob) for (let u = -R; u <= R; u += 40) c.lineTo(u, v + Math.sin(u * 0.03 + v * 0.7) * wob); else c.lineTo(R, v); } paint(c, null, s, lw); });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bukti geometri dilukis sendiri dengan kapur; garis dan bulatan dilukis, dipadam. Teknik: papan kapur. */
const chk = (c: any, p: any[], k: number, h: string, w = 6, sd = 1) => { if (k <= 0) return; const n = Math.max(2, Math.ceil((p.length - 1) * k) + 1), q = p.slice(0, n); line(c, q, al(h, 0.5), w); const r = mulberry32(sd); for (let i = 0; i < q.length - 1; i++) { const L = Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]), m = Math.ceil(L / 7); for (let j = 0; j < m; j++) { const u = j / m; c.fillStyle = al(h, 0.25 + r() * 0.65); c.fillRect(lerp(q[i][0], q[i + 1][0], u) + (r() - 0.5) * w - 1.5, lerp(q[i][1], q[i + 1][1], u) + (r() - 0.5) * w - 1.5, 2 + r() * 3, 2 + r() * 3); } } };
const seg = (a: any, b: any, n = 30) => Array.from({length: n + 1}, (_, i) => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]);
const cir = (x: number, y: number, r: number, a = -Math.PI / 2, b = TAU * 1.0) => Array.from({length: 81}, (_, i) => [x + Math.cos(a + (i / 80) * b) * r, y + Math.sin(a + (i / 80) * b) * r]);
const BG = (c: any) => { fill(c, '#1f4636'); const r = mulberry32(3); for (let i = 0; i < 90; i++) ell(c, r() * W, r() * H, 160 + r() * 320, 30 + r() * 60, -0.35 + r() * 0.3, al('#cfe6d8', 0.022)); grain(c, 9000, '#e8f4ea', 0.14, 2); rr(c, 0, 0, W, H, 0, null, '#7a4e2c', 44); rr(c, 22, 22, W - 44, H - 44, 0, null, '#4f3018', 5); rr(c, 560, 1018, 800, 34, 6, '#8f5f38'); rr(c, 640, 1004, 110, 18, 8, '#f6f4ea'); rr(c, 780, 1006, 70, 16, 8, '#f4d06a'); rr(c, 1120, 984, 150, 38, 6, '#3a3a40'); rr(c, 1120, 1008, 150, 14, 4, '#c9b48f'); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + 0.68);
  const X = 690, Y = 530, R = 340, s = (a: number, b: number) => ss(a, b, t), P = Array.from({length: 6}, (_, i) => [X + Math.cos((i * TAU) / 6 - Math.PI / 2) * R, Y + Math.sin((i * TAU) / 6 - Math.PI / 2) * R]), fade = 1 - ss(0.86, 0.97, t); c.globalAlpha = fade;
  chk(c, cir(X, Y, R), s(0.01, 0.16), '#f6f4ea', 7, 1); P.forEach((p, i) => { const k = s(0.14 + i * 0.022, 0.22 + i * 0.022); chk(c, cir(p[0], p[1], R, Math.atan2(Y - p[1], X - p[0]) - 1.047, 2.094), k, '#8fd0e8', 4, i + 3); });
  P.forEach((p, i) => { chk(c, seg(p, P[(i + 1) % 6]), s(0.36 + i * 0.016, 0.41 + i * 0.016), '#f6f4ea', 8, i + 11); chk(c, seg(p, P[(i + 3) % 6]), s(0.48 + i * 0.014, 0.54 + i * 0.014), '#f4d06a', 7, i + 21); });
  const k = s(0.6, 0.72); if (k > 0) for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6 - Math.PI / 2, A = [X, Y], B = [X + Math.cos(a) * R * 0.577 * 1, Y + Math.sin(a) * R * 0.577]; const B2 = [X + Math.cos(a + TAU / 12) * R * 0.577, Y + Math.sin(a + TAU / 12) * R * 0.577], C2 = [X + Math.cos(a - TAU / 12) * R * 0.577, Y + Math.sin(a - TAU / 12) * R * 0.577]; clip(c, () => { c.beginPath(); [A, C2, [X + Math.cos(a) * R, Y + Math.sin(a) * R], B2].forEach((p, j) => (j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); }, () => { if (i % 2) hatch(c, X - R, Y - R, 2 * R, 2 * R * k, 0.8, 17, al('#f09a8a', 0.75), 5, 2); }); chk(c, seg(A, B2, 16), s(0.56 + i * 0.01, 0.62 + i * 0.01), '#f6f4ea', 5, i + 31); void B; }
  P.concat([[X, Y]]).forEach((p, i) => { const q = s(0.16 + i * 0.03, 0.18 + i * 0.03); circ(c, p[0], p[1], 11 * q, '#f6f4ea'); }); for (let j = 0; j < 4; j++) { const y = 300 + j * 130, q = s(0.3 + j * 0.13, 0.38 + j * 0.13); chk(c, [ngon(1290, y, [24, 6, 3, 4][j], 34, -Math.PI / 2), [ngon(1290, y, [24, 6, 3, 4][j], 34, -Math.PI / 2)[0]]].flat().flatMap((p, i, a) => (i ? seg(a[i - 1], p, 4) : [p])), q, ['#8fd0e8', '#f6f4ea', '#f4d06a', '#f09a8a'][j], 6, j + 51); chk(c, seg([1350, y], [1400, y], 8), s(0.34 + j * 0.13, 0.37 + j * 0.13), '#f6f4ea', 6, 61 + j); } const tick = s(0.8, 0.84); chk(c, [...seg([1460, 690], [1490, 724], 8), ...seg([1490, 724], [1560, 640], 14)], tick, '#9fe08a', 12, 71); c.globalAlpha = 1;
  // pemadam lalu
  const w = ss(0.84, 0.99, t); if (w > 0 && w < 1) { const x = 260 + w * 1400, y = 540 + 300 * Math.sin(w * TAU * 2.5); at(c, x, y, 0.3, 1, () => { rr(c, -110, -40, 220, 80, 10, '#3a3a40'); rr(c, -110, 10, 220, 34, 6, '#d9c9a4'); }); for (let i = 0; i < 24; i++) { const r = mulberry32(i); circ(c, x - 90 + r() * 180, y + 60 + r() * 90, 2 + r() * 4, al('#f6f4ea', 0.5)); } }
};
export const Z0446ChalkProof: React.FC = () => <Scene bg={BG} draw={DR} />;
