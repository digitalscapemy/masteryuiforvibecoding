import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Gambar rajah Venn daripada gelang selaput sabun. Teknik: bubble iridescent. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#ffffff', '#f3f5fb', '#e4e9f5'); c.fillRect(0, 0, W, H); const G = [[1120, 400, 0], [1400, 400, 0.33], [1260, 650, 0.66]].map(([x, y, p]) => [x + 26 * sn(t, 1, p), y + 20 * sn(t, 1, p + 0.25), 265 + 8 * sn(t, 2, p), p]), HU = ['#ff8fc4', '#ffd68a', '#a8f0b8', '#7fdcf5', '#a99bff', '#ff9fb8']; G.forEach((g) => { SE(c, g[0] + 50, g[1] + 90, 320, 300, 0.16, '#5a6a9a'); });
  const film = (g: number[], o: number) => { const [x, y, r, p] = g; C(c, x, y, r, al('#ffffff', 0.25)); for (let i = 0; i < 15; i++) { const u = i / 14, yy = y - r + u * r * 2, q = A(17, (k) => [x - r + (k / 16) * r * 2, yy + 26 * Math.sin(k * 0.55 + TAU * (t * 2 + p) + i * 0.7) + 15 * Math.sin(k * 1.1 - TAU * t * 2 + i)]); SM(c, q, false, null, al(HU[(i + Math.round(p * 9)) % 6], o * (0.5 + 0.5 * Math.sin(Math.PI * u))), r * 0.17); } c.fillStyle = RG(c, x, y, r, al('#ffffff', 0), al('#ffffff', 0.08), al('#8f9be6', 0.35)); c.fillRect(x - r, y - r, r * 2, r * 2); }; G.forEach((g) => CP(c, () => c.arc(g[0], g[1], g[2], 0, TAU), () => film(g, 0.32))); [[0, 1], [1, 2], [0, 2]].forEach(([a, b]) => CP(c, () => c.arc(G[a][0], G[a][1], G[a][2], 0, TAU), () => CP(c, () => c.arc(G[b][0], G[b][1], G[b][2], 0, TAU), () => film(G[b], 0.3)))); CP(c, () => c.arc(G[0][0], G[0][1], G[0][2], 0, TAU), () => CP(c, () => c.arc(G[1][0], G[1][1], G[1][2], 0, TAU), () => CP(c, () => c.arc(G[2][0], G[2][1], G[2][2], 0, TAU), () => { c.fillStyle = al('#6a5cf0', 0.28 + 0.1 * sn(t, 2)); c.fillRect(0, 0, W, H); GL(c, 1260, 490, 190, '#ffffff', 0.8 + 0.2 * sn(t, 2)); })));
  G.forEach((g) => { const [x, y, r] = g; C(c, x + 4, y + 7, r, null, al('#5a6a9a', 0.3), 11); C(c, x, y, r, null, LG(c, x - r, y - r, x + r, y + r, '#f4f6fc', '#9aa6c4', '#ffffff', '#7f8bb0'), 11); AR(c, x, y, r - 24, 3.6, 4.5, al('#ffffff', 0.9), 13); AR(c, x, y, r - 24, 0.6, 1.1, al('#ffffff', 0.6), 8); }); [[1010, 330, 0], [1510, 330, 1], [1260, 800, 2]].forEach(([x, y, i]) => R(c, x - 46 + (G[i][0] - [1120, 1400, 1260][i]), y - 9 + (G[i][1] - [400, 400, 650][i]), 92, 18, 9, al('#4a4f8a', 0.55))); P(c, ST(1260, 490, 34, 5, 0.48), '#4a3fd0'); A(12, (i) => { const u = fr(t + i * 0.31), x = 760 + ((i * 173) % 1040); C(c, x + 20 * sn(t, 1, i * 0.2), 1080 - u * 1150, 8 + (i % 4) * 7, al('#ffffff', 0.3), al(HU[i % 6], 0.7 * Math.sin(Math.PI * u)), 3); });
  R(c, 160, 420, 440, 32, 16, '#3a3f7a'); TX(c, 160, 486, [380, 320, 350], al('#3a3f7a', 0.2), 15, 38); GR(c, 0.02);
};

export const U0140SoapFilmVenn: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
