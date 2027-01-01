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
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };

/** Guilloche: roset dan bingkai sijil halus berputar dan melukis dirinya sendiri, ruang kosong di tengah. */
const bg = (c: C) => { full(c, rg(c, 960, 540, 1150, '#ffffff', '#f3faf5', '#d8ece2')); };
const draw = (c: C, t: number) => {
  const T = TAU * t, L = (n: number, f: (u: number) => number[], col: string, w: number) => { c.beginPath(); for (let i = 0; i <= n; i++) { const p = f(i / n); c.lineTo(p[0], p[1]); } c.strokeStyle = col; c.lineWidth = w; c.stroke(); }; for (let k = 0; k < 26; k++) L(150, (u) => [u * W, 60 + k * 38 + 26 * Math.sin(u * TAU * 3 + k * 0.5 + T) + 13 * Math.sin(u * TAU * 7 - k * 0.3 - T)], 'rgba(90,170,140,.17)', 1.4); const ros = (x: number, y: number, R: number, q: number, m: number, cs: string[], d: number) => { for (let k = 0; k < q; k++) { const ph = (k / q) * TAU; L(560, (u) => { const a = u * TAU, r = R * (0.66 + 0.2 * Math.sin(m * a + ph + d * T) + 0.13 * Math.sin((m / 2) * a - ph * 2 + d * T)); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }, cs[k % cs.length], 1.5); } for (let k = 0; k < 8; k++) L(240, (u) => { const a = u * TAU, r = R * (0.3 + 0.1 * Math.sin(m * a + (k / 8) * TAU - d * T)); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }, cs[(k + 1) % cs.length], 1.3); };
  for (const [x, y, d] of [[190, 190, 1], [W - 190, 190, -1], [190, H - 190, -1], [W - 190, H - 190, 1]]) { el(c, x, y, 166, 166, 'rgba(246,252,248,.95)'); } const bx = 190, by = 190; for (const [p0, p1, v] of [[[bx, by - 62], [W - bx, by - 62], 0], [[bx, H - by + 62], [W - bx, H - by + 62], 0], [[bx - 62, by], [bx - 62, H - by], 1], [[W - bx + 62, by], [W - bx + 62, H - by], 1]] as [number[], number[], number][]) for (let k = 0; k < 14; k++) { const ln0 = v ? p1[1] - p0[1] : p1[0] - p0[0], cy = ln0 / (v ? 100 : 110), n = Math.round(ln0 / 7); L(n, (u) => { const o = 48 * Math.sin(u * TAU * Math.round(cy / 1) * 0.5 + (k / 14) * TAU + T * 2) * (0.62 + 0.38 * Math.cos(u * TAU * Math.round(cy) - T)); return v ? [p0[0] + o, p0[1] + u * ln0] : [p0[0] + u * ln0, p0[1] + o]; }, k % 3 === 0 ? 'rgba(200,150,50,.75)' : k % 3 === 1 ? 'rgba(40,140,110,.6)' : 'rgba(50,100,170,.5)', 1.5); } for (const [x, y, d] of [[190, 190, 1], [W - 190, 190, -1], [190, H - 190, -1], [W - 190, H - 190, 1]]) { el(c, x, y, 152, 152, '#f4fbf7'); ros(x, y, 158, 16, 12, ['rgba(40,140,110,.75)', 'rgba(200,150,50,.8)', 'rgba(50,100,170,.6)'], d); }
  rs(c, 24, 24, W - 48, H - 48, 6, '#c8963a', 7); rs(c, 40, 40, W - 80, H - 80, 4, '#2f8a6e', 2.5); rs(c, 252, 252, W - 504, H - 504, 4, '#c8963a', 4); rs(c, 264, 264, W - 528, H - 528, 4, 'rgba(47,138,110,.7)', 1.8); el(c, 960, 540, 620, 250, 'rgba(255,255,255,.55)'); const sx = 1480, sy = 690; void sx; void sy; for (let i = 0; i < 5; i++) { const a = Math.max(0, wave(t, 1, i * 0.2)) ** 8; spk(c, [190, W - 190, W - 190, 190, 960][i], [190, 190, H - 190, H - 190, 128][i], 60, '#ffe9b0', a * 0.8); }
};
export const C0580GuillocheCertificate: React.FC = () => <Cv draw={draw} bg={bg} />;
