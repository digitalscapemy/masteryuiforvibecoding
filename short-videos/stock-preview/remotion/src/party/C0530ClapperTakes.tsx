import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Garisan bercahaya: papan klap filem kosong mengetuk berulang, percikan dan jalur filem bergerak. */
const bg = (c: C) => { full(c, rg(c, 1280, 560, 1400, '#123038', '#0a1a22', '#04090d')); for (let i = 0; i < 25; i++) ln(c, [[i * 80, 0], [i * 80, H]], 'rgba(90,200,210,.035)', 1.5); for (let i = 0; i < 14; i++) ln(c, [[0, i * 80], [W, i * 80]], 'rgba(90,200,210,.035)', 1.5); };
const draw = (c: C, t: number) => {
  const A = '#ffb53a', T = '#3ad8d0', gl = (p: number[][], h: string, w: number, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; for (const [k, o] of [[6, 0.07], [3, 0.16], [1, 0.95]]) ln(c, p, ca(k === 1 ? mx(h, '#ffffff', 0.35) : h, o * a), w * k); c.restore(); };
  const fy = (x: number) => 250 + 560 * (x / W) * 0.5 + 70 * Math.sin((x / W) * TAU + TAU * t), o = fr(t * 4) * 120; for (const d of [-88, 88]) gl(arr(49, (i) => [i * 40, fy(i * 40) + d]), T, 3, 0.42); for (let i = -1; i < 18; i++) { const x = i * 120 + 120 - o; for (const d of [-68, 68]) gl([[x - 17, fy(x - 17) + d - 9], [x + 17, fy(x + 17) + d - 9], [x + 17, fy(x + 17) + d + 9], [x - 17, fy(x - 17) + d + 9], [x - 17, fy(x - 17) + d - 9]], T, 2.2, 0.36); } for (let i = -1; i < 10; i++) { const x = i * 240 + 240 - fr(t * 2) * 240; gl([[x, fy(x) - 48], [x, fy(x) + 48]], T, 2.6, 0.4); }
  const X = 930, Y = 470, w = 680, q = fr(t * 4 + 0.35), an = q < 0.7 ? 0.5 * sm(0.12, 0.62, q) : 0.5 * (1 - ((q - 0.7) / 0.06) ** 2 * (q < 0.76 ? 1 : 0)) * (q < 0.76 ? 1 : 0), hit = q >= 0.76 ? (q - 0.76) / 0.59 : q < 0.35 ? (q + 0.24) / 0.59 : 1, sk = hit < 1 ? 7 * Math.exp(-hit * 9) * Math.sin(hit * 50) : 0; at(c, 0, sk, 0, 1, () => {
    const fp = (p: number[][], f: string) => pg(c, p, f); fp([[X, Y + 84], [X + w, Y + 84], [X + w, Y + 480], [X, Y + 480]], 'rgba(5,16,22,.92)'); fp([[X, Y], [X + w, Y], [X + w, Y + 84], [X, Y + 84]], 'rgba(5,16,22,.92)'); gl([[X, Y], [X + w, Y], [X + w, Y + 480], [X, Y + 480], [X, Y]], A, 5, 1); gl([[X, Y + 84], [X + w, Y + 84]], A, 4, 1); const stripe = (s: number) => { for (let i = 0; i < 6; i++) { const a = 26 + i * 110, p = s > 0 ? [[a + 46, 0], [a + 104, 0], [a + 58, 84], [a, 84]] : [[a, 0], [a + 58, 0], [a + 104, 84], [a + 46, 84]], r = p.map((v) => [Math.min(w, v[0]), v[1]]); pg(c, r, ca(A, 0.2)); gl([...r, r[0]], A, 2.6, 0.8); } }; at(c, X, Y, 0, 1, () => stripe(1)); at(c, X + 22, Y, -an, 1, () => at(c, -22, -90, 0, 1, () => { fp([[0, 0], [w, 0], [w, 84], [0, 84]], 'rgba(5,16,22,.95)'); gl([[0, 0], [w, 0], [w, 84], [0, 84], [0, 0]], A, 5, 1); stripe(-1); })); for (const [x, y] of [[X + 22, Y - 2], [X + 22, Y + 42]]) { el(c, x, y, 13, 13, '#0a1a22'); gl(arr(25, (i) => [x + Math.cos((i / 24) * TAU) * 13, y + Math.sin((i / 24) * TAU) * 13]), T, 3, 1); } for (const [a, b] of [[[0, 210], [w, 210]], [[0, 330], [w, 330]], [[226, 84], [226, 330]], [[452, 84], [452, 330]]]) gl([[X + a[0], Y + a[1]], [X + b[0], Y + b[1]]], T, 2.8, 0.75); for (let i = 0; i < 3; i++) gl([[X + 40, Y + 366 + i * 34], [X + [560, 470, 330][i], Y + 366 + i * 34]], T, 2.2, 0.35 + 0.2 * wave(t, 2, i * 0.2)); star(c, X + 600, Y + 412, 32, 0.47, 5, 0.3 * wave(t, 2), ca(A, 0.9)); glow(c, X + 600, Y + 412, 110, A, 0.5); });
  if (hit < 1) { const u = hit, f = (1 - u) ** 2; glow(c, X + w, Y, 380, A, 0.8 * f * Math.min(1, u * 30)); for (let i = 0; i < 34; i++) { const a = -Math.PI * 0.62 + (((i * 37) % 100) / 100) * Math.PI * 1.15, s = (150 + ((i * 61) % 260)) * (1 - (1 - u) ** 2.4), x = X + w * (0.45 + 0.55 * (((i * 53) % 100) / 100)), y = Y - 4, p0 = [x + Math.cos(a) * s, y + Math.sin(a) * s + 110 * u * u], p1 = [x + Math.cos(a) * (s + 34 * f), y + Math.sin(a) * (s + 34 * f) + 110 * u * u]; gl([p0, p1], i % 3 ? A : T, 3.4, f * Math.min(1, u * 30)); } for (let k = 0; k < 2; k++) { const R = 60 + (300 + k * 110) * (1 - (1 - u) ** 2); es(c, X + w, Y, R, R, ca(A, 0.4 * f * Math.min(1, u * 20)), 4, 0, -2.3, 0.5); } }
  for (let i = 0; i < 40; i++) { const u = fr(t + i * i * 0.137); glow(c, (i * 463) % W, H - 1080 * u, 12, i % 3 ? T : A, 0.5 * Math.sin(Math.PI * u)); } vig(c, 0.35, '#02060a');
};
export const C0530ClapperTakes: React.FC = () => <Cv draw={draw} bg={bg} />;
