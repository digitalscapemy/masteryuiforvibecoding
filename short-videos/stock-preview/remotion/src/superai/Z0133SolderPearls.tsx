import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola pateri mencair dan menjajarkan cip: bola berkilat membulat, cip turun. Teknik: makro realistik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#2a0f12', '#4a1a1a', '#1c0a0c'); const h = os(t, 1); G(c, 960, 200, 1000, '#ff5a2e', 0.16 + 0.3 * h); for (let i = 0; i < 20; i++) C(c, (i * 331) % W, (i * 117) % 460, 40 + (i * 53) % 110, '#ff9a6a0d'); for (let i = 0; i < 7; i++) { R(c, 90 + i * 260, 30, 190, 22, 11, M('#5a1c14', '#ff8a4a', h)); G(c, 185 + i * 260, 42, 190, '#ff7a3a', 0.5 * h); } const m = sm(h * 1.7 - 0.45), PY = 860, n = 8, gap = 196, dx = (1 - m) * 46, tl = (1 - m) * 0.022, CY1 = mx(560, 622, m); P(c, [[-20, PY], [W + 20, PY], [W + 20, H + 20], [-20, H + 20]], LG(c, 0, PY, 0, H, '#1f5a40', '#0c2a1e')); L(c, [[0, PY], [W, PY]], '#5fc494', 5);
  const px = (i: number) => 274 + i * gap; for (let i = 0; i < n; i++) { P(c, [[px(i) - 62, PY - 12], [px(i) + 62, PY - 12], [px(i) + 70, PY + 6], [px(i) - 70, PY + 6]], LG(c, px(i) - 62, 0, px(i) + 62, 0, '#b8742e', '#ffd9a0', '#c9843a')); L(c, [[px(i), PY + 10], [px(i) + (i - 3.5) * 30, H + 10]], '#3f9a70', 12); } const cw1 = 820; T(c, 960 + dx, CY1, tl, 1, () => { R(c, -cw1 + 16, -174, cw1 * 2, 176, 12, '#00000044'); R(c, -cw1, -190, cw1 * 2, 176, 12, LG(c, 0, -190, 0, -14, '#4a4f5c', '#22252d', '#15171c'), '#0a0b0e', 4); R(c, -cw1 + 20, -178, cw1 * 2 - 40, 8, 4, '#ffffff44'); R(c, -cw1, -14, cw1 * 2, 16, 4, '#2f7d5a'); for (let i = 0; i < 9; i++) R(c, -700 + i * 160, -118, 70 + (i % 3) * 26, 9, 4, '#ffffff14'); });
  for (let i = 0; i < n; i++) { const tx = 960 + dx + Math.cos(tl) * (px(i) - 960), ty = CY1 + Math.sin(tl) * (px(i) - 960) + 2, by = PY - 12, r = 82, wob = 3 * wave(t, 5, i * 0.13) * m, x0 = px(i), mid = (ty + by) / 2, wt = mx(46, 64, m), wm = mx(r + 6, r - 2, m) + wob, wb = mx(40, 64, m); const pth = `M${tx - wt} ${ty}C${mx(tx, x0, 0.25) - wm * 1.12} ${mx(ty, by, 0.22)} ${mx(tx, x0, 0.75) - wm * 1.12} ${mx(ty, by, 0.78)} ${x0 - wb} ${by}H${x0 + wb}C${mx(tx, x0, 0.75) + wm * 1.12} ${mx(ty, by, 0.78)} ${mx(tx, x0, 0.25) + wm * 1.12} ${mx(ty, by, 0.22)} ${tx + wt} ${ty}Z`, cx = (tx + x0) / 2; E(c, x0, PY + 4, 92, 12, 0, '#00000066'); Q(c, pth, LG(c, cx - r, 0, cx + r, 0, M('#3a3f4a', '#5a4a4a', m), M('#8f98a8', '#c9c4c8', m), '#ffffff', M('#a8b0be', '#e0d4d0', m), M('#2c3038', '#4a3430', m))); c.save(); c.clip(new Path2D(pth)); c.fillStyle = LG(c, 0, ty, 0, by, '#1a1c2288', '#ffffff22', '#ff6a3a22', '#ff8a4a88'); c.fillRect(cx - 120, ty, 240, by - ty); E(c, cx - 26, mid - 46, 18, 30, 0.3, '#ffffffdd'); E(c, cx + 34, mid + 40, 9, 22, 0.3, M('#ffffff44', '#ffb08a', m).slice(0, 7) + 'aa'); E(c, cx, by - 14, 50, 9, 0, `rgba(255,160,90,${0.6 * h})`); c.restore(); if (m > 0.05 && m < 0.95) for (let k = 0; k < 3; k++) { const u = fr(t * 6 + k / 3 + i * 0.2); C(c, x0 - 70 + k * 70 + 12 * Math.sin(u * 7), PY - 40 - u * 150, (6 + u * 16) * Math.sin(u * Math.PI), '#ffd0b018'); } } if (m < 0.999) for (const d of [0]) { void d; L(c, [[960 + dx, CY1 - 250], [960 + dx, CY1 - 210]], '#ffb08a88', 5); } GR(c, 0.06);
};

export const Z0133SolderPearls: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
