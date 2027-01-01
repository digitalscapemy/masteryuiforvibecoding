import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Jari emas kad masuk ke slot: kad turun, kilat menyapu jari emas. Teknik: render produk. */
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
  BG(c, '#1b2a26', '#22362f', '#111b18'); G(c, 900, 200, 1000, '#5fae8a', 0.28); for (let i = 0; i < 18; i++) C(c, (i * 331) % W, (i * 147) % 560, 40 + (i * 53) % 110, i % 3 ? '#8fe0b80b' : '#ffd98a0d'); const pp = os(t, 1), e = sm(pp * 1.5 - 0.25), y0 = mx(-190, 32, e), K = '#0c1311'; P(c, [[0, 790], [W, 790], [W, H], [0, H]], LG(c, 0, 790, 0, H, '#1f5a44', '#0f3528')); for (let i = 0; i < 16; i++) { L(c, [[i * 126 - 20, 800], [i * 138 - 110, H]], '#2f7d60', 5); C(c, i * 124 + 30, 1010 + (i % 3) * 16, 9, '#d9b04a', '#0f3528', 4); }
  const X0 = 230, X1 = 1690, nk = 1180; P(c, [[X0 - 70, 790], [X1 + 70, 790], [X1 + 110, 850], [X0 - 110, 850]], '#2a2f38'); P(c, [[X0 - 110, 850], [X1 + 110, 850], [X1 + 110, 960], [X0 - 110, 960]], LG(c, 0, 850, 0, 960, '#3a414d', '#191d24'), K, 4); P(c, [[X0 - 16, 802], [X1 + 16, 802], [X1 + 26, 832], [X0 - 26, 832]], '#06080b'); c.save(); c.beginPath(); c.rect(0, -400, W, 1224); c.clip(); const pcb = `M${X0} ${y0 - 500}H${X1}V${y0 + 730}L${X1 - 16} ${y0 + 752}V${y0 + 850}H${nk + 26}V${y0 + 770}A26 26 0 0 0 ${nk - 26} ${y0 + 770}V${y0 + 850}H${X0 + 16}V${y0 + 752}L${X0} ${y0 + 730}Z`; c.save(); c.translate(18, 14); Q(c, pcb, '#00000055'); c.restore(); Q(c, pcb, LG(c, X0, y0, X1, y0 + 800, '#2f9a70', '#1f7a56', '#145a3e'), '#8fe0b8', 4);
  for (let i = 0; i < 5; i++) { const x = X0 + 90 + i * 272, y = y0 + 210; R(c, x + 7, y + 11, 214, 270, 10, '#00000044'); R(c, x, y, 214, 270, 10, LG(c, x, y, x + 214, y + 270, '#3a3f4a', '#16191f'), '#0a0c10', 4); R(c, x + 16, y + 16, 182, 5, 2, '#ffffff2a'); C(c, x + 30, y + 238, 10, '#5a6070'); for (let k = 0; k < 8; k++) for (const s of [-1, 1]) R(c, x + 16 + k * 24, s < 0 ? y - 15 : y + 270, 13, 15, 2, '#c9ced8'); } for (let i = 0; i < 46; i++) { const x = X0 + 40 + i * 30.6, a = y0 + 500, b = y0 + 690; if (Math.abs(x - nk) < 34) continue; L(c, [[x - 14 + (i % 5) * 7, a], [x - 14 + (i % 5) * 7, a + 60 + (i % 4) * 22], [x, a + 90 + (i % 4) * 22], [x, b + 30]], '#5fc494', 5); } for (let i = 0; i < 14; i++) { const x = X0 + 70 + i * 102; R(c, x, y0 + 522 + (i % 2) * 40, 34, 18, 3, '#d8c8a0', '#3a2f18', 2); R(c, x, y0 + 522 + (i % 2) * 40, 8, 18, 2, '#e8ecf0'); R(c, x + 26, y0 + 522 + (i % 2) * 40, 8, 18, 2, '#e8ecf0'); }
  const sw = fr(t * 2) * 2300 - 300; for (let i = 0; i < 46; i++) { const x = X0 + 40 + i * 30.6; if (Math.abs(x - nk) < 42) continue; const g = Math.exp(-(((x - sw) / 90) ** 2)); R(c, x - 10.5, y0 + 722, 21, 118, 5, LG(c, 0, y0 + 722, 0, y0 + 840, M('#ffe28a', '#ffffff', g), M('#d9a030', '#fff3c0', g), M('#b87c1c', '#ffe28a', g)), '#7a5210', 2); R(c, x - 7, y0 + 728, 4, 100, 2, M('#fff3c0', '#ffffff', g)); if (g > 0.3) G(c, x, y0 + 780, 70, '#fff0b0', 0.35 * g); } c.restore(); P(c, [[X0 - 110, 850], [X1 + 110, 850], [X1 + 92, 826], [X0 - 92, 826]], '#3a414d', K, 3); for (let i = 0; i < 46; i++) { const x = X0 + 40 + i * 30.6; R(c, x - 6, 868, 12, 66, 3, '#10141a'); const on = e > 0.92 ? 1 : 0; if (on) R(c, x - 6, 868, 12, 66, 3, `rgba(255,216,120,${sm((e - 0.92) * 12) * (0.25 + 0.6 * os(t, 6, i * 0.03))})`); } for (const d of [0, 1]) { const x = d ? X1 + 110 : X0 - 110; T(c, x, 850, (d ? 1 : -1) * mx(0.6, 0, e), 1, () => { R(c, -24, -150, 48, 200, 10, '#e8ecf0', '#8a929e', 4); R(c, -34, -168, 68, 34, 10, '#c9ced8', '#8a929e', 4); }); } const fl = Math.exp(-(((e - 0.97) / 0.05) ** 2)); G(c, 960, 826, 900, '#ffe6a0', 0.2 * fl); GR(c, 0.05);
};

export const Z0132EdgeConnector: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
