import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };
/** Kain licin: f(u,v) → [x,y,z]; lajur nipis dengan gradien menegak ikut cerun; col(cerahan 0..1). */
const cloth = (c: C, f: (u: number, v: number) => number[], nx: number, ny: number, col: (l: number, u: number, v: number) => string, gain: number) => { let A = arr(ny + 1, (j) => f(0, j / ny)); const e: number[][][] = [A]; for (let i = 1; i <= nx; i++) { const B = arr(ny + 1, (j) => f(i / nx, j / ny)), y0 = A[0][1], y1 = A[ny][1], g = c.createLinearGradient((A[0][0] + B[0][0]) / 2, y0, (A[ny][0] + B[ny][0]) / 2, y1 + 0.01); let last = 0; for (let j = 0; j <= ny; j++) { const dx = Math.hypot(B[j][0] - A[j][0], B[j][1] - A[j][1]) || 1, s = (B[j][2] - A[j][2]) / dx, k = Math.max(last, Math.min(1, (A[j][1] - y0) / (y1 - y0 || 1))); last = k; g.addColorStop(k, col(Math.max(0, Math.min(1, 0.5 + s * gain)), i / nx, j / ny)); } c.beginPath(); A.forEach((p, j) => (j ? c.lineTo(p[0] - 0.5, p[1]) : c.moveTo(p[0] - 0.5, p[1]))); for (let j = ny; j >= 0; j--) c.lineTo(B[j][0] + 0.5, B[j][1]); c.closePath(); c.fillStyle = g; c.fill(); A = B; if (i === nx || i % 6 === 0) e.push(A); } return e; };

/** Tekstil: deretan panji polos berwarna pada tiang putih berkibar dalam gelombang angin. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#3f8fd8', '#9fd0f0', '#e9f6fa')); c.drawImage(fld((x, y) => { const n = Math.sin(x * 0.004 + 2 * Math.sin(y * 0.008 + 1)) + Math.sin(x * 0.009 + y * 0.011 + 2) * 0.6 + Math.sin(x * 0.021 - y * 0.03) * 0.25, a = Math.max(0, n - 0.5) * 210 * Math.max(0, 1 - Math.abs(y - 330) / 460); return [255, 255, 255, Math.min(235, a)]; }), 0, 0, W, H); for (let i = 0; i < 11; i++) { const h = 90 + ((i * 61) % 110); rr(c, i * 184 - 20, 1010 - h, 176, h + 80, 0, i % 2 ? '#b9d4e2' : '#c9e0ea'); } rr(c, 0, 1000, W, 80, 0, '#dfe8ec'); rr(c, 0, 1000, W, 6, 0, '#ffffff'); };
const CO = [['#f0604a', '#a82c24', '#ffb09a'], ['#fdfaf2', '#b9b4a8', '#ffffff'], ['#1fa39a', '#0c5a58', '#8fe6da'], ['#f2b32e', '#a86a0e', '#ffe9a0'], ['#2f5fb8', '#142c66', '#9fc0f6']];
const draw = (c: C, t: number) => {
  for (let L = 0; L < 2; L++) { const n = L ? 5 : 7; for (let i = 0; i < n; i++) { const s = L ? 1 : 0.56, x = L ? 130 + i * 380 : 90 + i * 290, y0 = L ? 96 : 330, FH = 610 * s, FW = 236 * s, k = CO[(i * 2 + L) % 5], ph = -x / 1500 - L * 0.3; rr(c, x - 7 * s, y0 - 20 * s, 14 * s, 1050 - y0, 4, lg(c, x - 7 * s, 0, x + 7 * s, 0, '#a9b6c0', '#ffffff', '#8f9ca8')); el(c, x, y0 - 24 * s, 13 * s, 13 * s, lg(c, x - 13, 0, x + 13, 0, ...GOLD)); rr(c, x - 2, y0, FW + 12 * s, 8 * s, 4, '#dfe6ea'); const NX = 20, NY = 13, f = (a: number, b: number) => { const u = a / NX, v = b / NY, am = u ** 0.9 * (0.35 + 0.65 * v) * 40 * s, z = Math.sin(u * 5.2 + v * 2.4 - TAU * (2 * t + ph)) + 0.4 * Math.sin(u * 9.4 - v * 3 - TAU * (3 * t + ph)); const tail = b === NY ? (1 - Math.abs(2 * u - 1)) * -70 * s : 0; return [x + 7 * s + u * FW * (1 - 0.07 * v * (0.5 + 0.5 * z)) + am * 0.34 * z, y0 + 5 * s + v * FH + am * 0.5 * Math.cos(u * 5.2 + v * 2.4 - TAU * (2 * t + ph)) * v + tail * (v ** 6), z * am]; }; const G = arr(NX + 1, (a) => (a === 0 || a === NX ? arr(NY + 1, (b) => f(a, b)) : [])); cloth(c, (u, v) => f(u * NX, v * NY), L ? 90 : 44, 26, (l) => { const h = l < 0.5 ? mx(k[1], k[0], l * 2) : mx(k[0], k[2], (l - 0.5) * 1.8); return L ? h : mx(h, '#cfe6f4', 0.42); }, 0.75); ln(c, arr(NY + 1, (b) => G[NX][b]), 'rgba(0,0,0,.14)', 2.5); for (let b = 0; b <= 3; b++) { const p = G[0][Math.round((b * NY) / 3.2)]; if (p) es(c, x + 3 * s, p[1], 8 * s, 6 * s, '#8f9ca8', 3 * s); } } }
};
export const C0518PlainPennants: React.FC = () => <Cv draw={draw} bg={bg} />;
