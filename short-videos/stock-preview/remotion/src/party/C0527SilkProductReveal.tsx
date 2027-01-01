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
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Kamera 3D: yaw, pitch, jarak, fokus, pusat skrin → [x, y, skala, kedalaman]. */
const cam = (yaw: number, pitch: number, dist: number, f: number, cx: number, cy: number) => { const a = Math.cos(yaw), b = Math.sin(yaw), p = Math.cos(pitch), q = Math.sin(pitch); return (x: number, y: number, z: number) => { const X = a * x + b * z, Z = -b * x + a * z, Y = p * y - q * Z, D = q * y + p * Z + dist, s = f / D; return [cx + X * s, cy - Y * s, s, D]; }; };

/** Kain sutera 3D merah jambu melayang beralun di atas kiub misteri dan terangkat mendedahkan cahaya. */
const X = 690; const bg = (c: C) => { full(c, rg(c, X, 480, 1300, '#8a5ac8', '#4f2c94', '#24104f')); pf(c, 'M0 850C500 826 1500 826 1920 850L1920 1080L0 1080Z', lg(c, 0, 830, 0, H, '#6a3fb0', '#2c1460')); glow(c, X, 940, 620, '#c99aff', 0.34); sh(c, X, 965, 430, 48, 0.6, '#12052e'); };
const draw = (c: C, t: number) => {
  lathe(c, X, [[300, 800], [300, 950]], ['#3a1c78', [0.14, '#8a5ad0'], [0.32, '#e6d0ff'], [0.5, '#a878e6'], [0.8, '#5a349c'], '#2c1460'], 0.15); el(c, X, 800, 300, 45, lg(c, X - 300, 0, X + 300, 0, '#a47ae0', '#f2e6ff', '#c9a4f4')); es(c, X, 800, 300, 45, 'rgba(255,255,255,.7)', 3); const o = sm(0.06, 0.94, 0.5 - 0.5 * Math.cos(TAU * t)), up = 330 * o; glow(c, X, 690, 420, '#ffd6f4', 0.5 * o); el(c, X, 804, 230, 31, 'rgba(60,20,110,.42)');
  // kiub kaca bercahaya
  const P = cam(0.62 + 0.3 * wave(t, 1), -0.2, 1600, 1500, X, 690), s = 112, V = [[-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s], [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s]].map((v) => P(v[0], v[1], v[2])), FS = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7]]; const cz = (f: number[]) => { const a = V[f[0]], b = V[f[1]], d = V[f[2]]; return (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]); }; FS.filter((f) => cz(f) < 0).forEach((f, i) => { const p = f.map((k) => V[k]); pg(c, p, lg(c, p[3][0], p[3][1], p[1][0], p[1][1], ['#ffe6f8', '#e08ae6', '#b45ad6'][i % 3], ['#c96ae0', '#7a34b8', '#ffc4ee'][i % 3]), 'rgba(255,255,255,.85)', 3); }); glow(c, X, 690, 190, '#ffffff', 0.5 * o);
  // kain: kubah terlipat; radius kepada bentuk kubus bila turun
  const R0 = 236, f = (u: number, v: number) => { const a = u * TAU * 0.999 + Math.PI / 2, top = 0.52; const hang = v > top ? (v - top) / (1 - top) : 0, rr0 = v < top ? (v / top) : 1, flare = 1 + hang * (0.16 + 0.5 * o) + 0.06 * o, n = 9, amp = (9 + 42 * hang) * (0.6 + 0.9 * o), w = Math.sin(a * n + 1.3 * Math.sin(a * 2 + TAU * t) - 0.6 * hang); const R = R0 * rr0 * flare + amp * w * rr0, x = Math.cos(a) * R, z = Math.sin(a) * R, y = 250 - 26 * (rr0 ** 3) * (1 - o) - 70 * o * rr0 ** 2 - hang * (300 - 60 * o) + 12 * wave(t, 2, rr0 * 0.3 + Math.cos(a) * 0.1) * (0.3 + o) + 12 * hang * Math.cos(a * n * 1.0 + 1); return [x, y + up, z, w]; };
  const nu = 150, nv = 14, G = arr(nu + 1, (i) => arr(nv + 1, (j) => f(i / nu, j / nv))), C2 = cam(0.1 * wave(t, 1), -0.24, 1700, 1600, X, 800), Q = G.map((col) => col.map((p) => C2(p[0], p[1], p[2]))); const order = arr(nu, (i) => i).sort((a, b) => Q[b][nv][3] - Q[a][nv][3]); for (const i of order) { const a = ((i + 0.5) / nu) * TAU + Math.PI / 2, back = Math.sin(a) > 0.0; const A = Q[i], B = Q[i + 1], g = c.createLinearGradient((A[0][0] + B[0][0]) / 2, Math.min(A[0][1], A[nv][1] - 1), (A[nv][0] + B[nv][0]) / 2, A[nv][1] + 1); for (let j = 0; j <= nv; j++) { const dw = (G[i + 1][j][3] - G[i][j][3]) * 2.1, hang = Math.max(0, (j / nv - 0.52) / 0.48), l = Math.max(0, Math.min(1, 0.6 + dw * (0.5 + hang) * 1.1 - 0.16 * Math.cos(a) - 0.14 * hang)); const k = Math.max(0, Math.min(1, (A[j][1] - A[0][1]) / Math.max(1, A[nv][1] - A[0][1]))); const h = back ? mx('#5a1450', '#c9488f', l) : l < 0.5 ? mx('#9a1f6a', '#f0609f', l * 2) : mx('#f0609f', '#ffe0ee', (l - 0.5) * 1.8); g.addColorStop(k, h); } c.beginPath(); A.forEach((p, j) => (j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); for (let j = nv; j >= 0; j--) c.lineTo(B[j][0], B[j][1]); c.closePath(); c.fillStyle = g; c.fill(); c.strokeStyle = g; c.lineWidth = 1.2; c.stroke(); }
  for (let i = 0; i < 34; i++) { const u = fr(t + i * 0.618); glow(c, X + Math.sin(i * 2.4) * 420, 900 - 820 * u, 14 + (i % 3) * 8, i % 2 ? '#ffd0f0' : '#d8b8ff', 0.55 * Math.sin(Math.PI * u)); }
};
export const C0527SilkProductReveal: React.FC = () => <Cv draw={draw} bg={bg} />;
