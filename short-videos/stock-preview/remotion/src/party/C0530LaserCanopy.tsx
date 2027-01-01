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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };

/** Garisan bercahaya: kipas laser hijau membentuk kanopi bergerak dan bersilang di atas dewan gelap. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#020806', '#04140e', '#010504')); for (let i = 0; i < 9; i++) { const x = 960 + (i - 4) * 250; ln(c, [[x, 0], [960 + (i - 4) * 90, 560]], 'rgba(60,255,170,.06)', 2); } for (let i = 0; i < 7; i++) { const u = i / 7, y = 560 * (1 - (1 - u) ** 2); ln(c, [[0, y * 0.9], [W, y * 0.9]], 'rgba(60,255,170,.05)', 2); } rr(c, 0, 900, W, 180, 0, '#010503'); };
const draw = (c: C, t: number) => {
  c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(fld((x, y) => { const T = TAU * t, n = Math.sin(x * 0.004 + 2 * Math.sin(y * 0.006 + T) - T) + Math.sin(y * 0.01 - x * 0.006 + 1.4 * Math.sin(x * 0.005 + T)), a = Math.max(0, n * 0.5 + 0.34) * Math.exp(-(((y - 470) / 330) ** 2)); return [10 * a, 80 * a, 46 * a]; }, 120, 68), 0, 0, W, H); const src = [[120, 900], [540, 900], [960, 900], [1380, 900], [1800, 900]];
  const ray = (x: number, y: number, a: number, L: number, k: number, h: string) => { const X1 = x + Math.cos(a) * L, Y1 = y + Math.sin(a) * L; for (const [w, o] of [[15, 0.045], [6, 0.13], [2, 0.95]]) ln(c, [[x, y], [X1, Y1]], lg(c, x, y, X1, Y1, ca(w < 3 ? mx(h, '#ffffff', 0.5) : h, o * k), ca(h, o * k * 0.55), ca(h, 0)), w); };
  src.forEach(([x, y], i) => { const n = 15, sp = 0.95 + 0.34 * wave(t, 1, i * 0.2), c0 = -Math.PI / 2 + 0.34 * wave(t, 2, i * 0.13); for (let j = 0; j < n; j++) { const u = j / (n - 1) - 0.5, k = 0.45 + 0.55 * Math.max(0, Math.sin(TAU * (t * 4 + j / 8 + i * 0.1))); ray(x, y, c0 + u * sp, 1250, k, i % 2 ? '#3dffb0' : '#2fff6a'); } glow(c, x, y, 130, '#4dffa0', 0.9); glow(c, x, y, 36, '#ffffff', 1); });
  for (const s of [-1, 1]) { const x = s < 0 ? -10 : W + 10; for (let j = 0; j < 13; j++) { const a = (s < 0 ? 0 : Math.PI) + s * (-0.52 + j * 0.075 + 0.14 * wave(t, 1, j * 0.03)) * -1; ray(x, 330, a, 1900, 0.5, '#2fffc0'); } }
  c.restore(); for (const [x, y] of src) { rr(c, x - 44, y + 2, 88, 50, 8, '#0a1a14'); rr(c, x - 44, y + 2, 88, 7, 4, '#1f5a40'); el(c, x, y + 4, 11, 5, '#eafff2'); } for (let i = 0; i < 90; i++) { const u = fr(t + i * 0.618); el(c, ((i * 277) % W) + 24 * Math.sin(u * 7 + i), 880 - 780 * u, 2, 2, `rgba(150,255,205,${0.55 * Math.sin(Math.PI * u)})`); } c.fillStyle = lg(c, 0, 900, 0, H, 'rgba(40,255,150,.14)', 'rgba(0,0,0,0)'); c.fillRect(0, 952, W, 130); vig(c, 0.45, '#000302');
};
export const C0530LaserCanopy: React.FC = () => <Cv draw={draw} bg={bg} />;
