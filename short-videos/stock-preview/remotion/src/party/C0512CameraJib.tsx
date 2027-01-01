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
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };

/** Siluet berlapis: kren kamera siaran berayun merentas dewan, lampu tally merah menyala. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, H, '#3a1458', '#a8346a', '#ff8a4a', '#ffc46a')); glow(c, 620, 560, 760, '#ffe0a0', 0.5); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 7; i++) beam(c, 120 + i * 290, -40, (i - 3) * -0.06 + 0.22 * wave(t, 1, i * 0.15), 1000, 16, 150, i % 2 ? '#ffd08a' : '#ff8ac0', 0.26); const L = ['#8a2c6a', '#5f1f58', '#3a1446', '#1f0a30']; c.fillStyle = L[0]; for (let i = 0; i < 12; i++) { const x = i * 180 - 40; rr(c, x, 250, 26, 640, 0, L[0]); c.beginPath(); c.moveTo(x + 26, 360); c.quadraticCurveTo(x + 103, 250, x + 180, 360); c.lineTo(x + 180, 250); c.lineTo(x + 26, 250); c.fillStyle = L[0]; c.fill(); } rr(c, 0, 224, W, 30, 0, L[0]); rr(c, 130, 420, 980, 300, 8, '#ffd99a'); rr(c, 130, 420, 980, 300, 8, 'rgba(255,255,255,.3)'); rs(c, 130, 420, 980, 300, 8, L[1], 12); for (let i = 0; i < 3; i++) { const u = fr(t + i / 3); rr(c, 150 + 940 * u - 60, 432, 60, 276, 0, `rgba(255,255,255,${0.34 * Math.sin(Math.PI * u)})`); } rr(c, 60, 740, 1120, 54, 4, L[1]); for (const x of [90, 1100]) for (let k = 0; k < 6; k++) { rr(c, x, 330 + k * 58, 74, 52, 5, L[1]); el(c, x + 37, 356 + k * 58, 15, 15, L[0]); }
  rr(c, 0, 800, W, 300, 0, L[2]); for (let j = 0; j < 2; j++) for (let i = 0; i < 24; i++) rr(c, i * 86 - 30 + j * 43, 790 + j * 64, 66, 90, [24, 24, 0, 0], j ? '#2c0f3a' : L[2]);
  const px0 = 1420, py = 560, a = -0.2 + 0.3 * wave(t, 1), yaw = 0.86 + 0.14 * wave(t, 1, 0.25), LA = 1020 * yaw, bx = px0 - Math.cos(a) * LA, byy = py + Math.sin(a) * LA, cx = px0 + Math.cos(a) * 330 * yaw, cy = py - Math.sin(a) * 330 * yaw, D = L[3]; for (const [x, w] of [[px0 - 210, 22], [px0 + 210, 22], [px0 + 20, 18]]) ln(c, [[px0, 740], [x, 1010]], D, w); rr(c, px0 - 270, 1000, 540, 24, 8, D); for (const x of [px0 - 230, px0 + 230]) { el(c, x, 1036, 32, 32, D); el(c, x, 1036, 11, 11, '#5f1f58'); } rr(c, px0 - 27, py, 54, 210, 8, D); el(c, px0, py, 46, 46, D); el(c, px0, py, 17, 17, '#a8346a');
  const nx = Math.sin(a), ny = Math.cos(a), off = (x: number, y: number, k: number) => [x - nx * 0 + 0, y - k * ny]; for (const k of [24, -14]) ln(c, [off(bx, byy, k * 0.5), off(px0, py, k), off(cx, cy, k)], D, 12); for (let i = 0; i < 17; i++) { const u = i / 16, v = (i + 0.5) / 16, X0 = bx + (px0 - bx) * u, Y0 = byy + (py - byy) * u, X1 = bx + (px0 - bx) * Math.min(1, v), Y1 = byy + (py - byy) * Math.min(1, v); ln(c, [[X0, Y0 - 12 - 12 * u], [X1, Y1 + 7 + 7 * u], [bx + (px0 - bx) * Math.min(1, u + 1 / 16), byy + (py - byy) * Math.min(1, u + 1 / 16) - 12 - 12 * u]], D, 5); } ln(c, [[bx, byy - 10], [px0, py - 130], [cx, cy - 20]], D, 5); ln(c, [[px0, py - 130], [px0, py]], D, 11); rr(c, cx - 30, cy - 62, 96, 124, 10, D); for (let i = 0; i < 4; i++) ln(c, [[cx - 20 + i * 22, cy - 54], [cx - 20 + i * 22, cy + 54]], '#3a1446', 4);
  at(c, bx, byy, 0, 1, () => { ln(c, [[0, 0], [0, 66]], D, 17); at(c, 0, 108, 0.34 * wave(t, 1, 0.3), 1, () => { rr(c, -44, -52, 118, 92, 12, D); rr(c, -108, -36, 72, 60, 8, D); rr(c, -136, -44, 34, 76, 6, D); rr(c, -8, -82, 70, 34, 6, D); rr(c, 74, -30, 36, 46, 6, D); el(c, -134, -6, 9, 29, '#ffb46a'); const on = 0.6 + 0.4 * wave(t, 4); glow(c, 26, -66, 90, '#ff2f3f', 0.9 * on); el(c, 26, -66, 8, 8, '#ff7a80'); }); }); for (let i = 0; i < 6; i++) { const x = 200 + i * 330; rr(c, x - 10, 960, 20, 130, 5, D); rr(c, x - 100, 1034, 200, 60, [30, 30, 0, 0], D); } for (let i = 0; i < 40; i++) { const u = fr(t + i * 0.618); el(c, ((i * 283) % W) + 30 * Math.sin(u * 6 + i), 860 - 820 * u, 2.6, 2.6, `rgba(255,232,190,${0.7 * Math.sin(Math.PI * u)})`); }
};
export const C0512CameraJib: React.FC = () => <Cv draw={draw} bg={bg} />;
