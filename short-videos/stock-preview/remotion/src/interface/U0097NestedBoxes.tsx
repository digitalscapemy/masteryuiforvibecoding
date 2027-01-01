import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kotak bersarang, kotak kecil muncul dari kotak besar. Teknik: kraf rakyat lukis. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const BX = [[420, 270, '#c9302c', '#e8b04a'], [320, 210, '#1f7a5c', '#f2c86a'], [232, 156, '#2a4f9c', '#f2a98a'], [154, 108, '#e08a2a', '#fff0c8']] as [number, number, string, string][];
const fl = (c: Ctx, x: number, y: number, s: number, k: string, k2: string) => { A(6, (i) => { const a = (i / 6) * TAU; EL(c, x + Math.cos(a) * 15 * s, y + Math.sin(a) * 15 * s, 13 * s, 8 * s, k, null, 0, a); }); C(c, x, y, 8 * s, k2); };
const draw = (c: Ctx, t: number) => {
  BG(c, '#f5e6c8', '#ecd6ac'); A(8, (j) => A(13, (i) => { const x = i * 160 + (j % 2) * 80, y = j * 150 + 20; OP(c, 0.16, () => { fl(c, x, y, 0.8, '#b0722f', '#b0722f'); PA(c, `M${x + 50} ${y + 50}q24-20 50 0q-24 20-50 0z`, '#7a8a4a'); }); })); P(c, [[0, 850], [W, 850], [W, H], [0, H]], LG(c, 0, 850, 0, H, '#a8622f', '#7a4219')); A(6, (i) => SM(c, A(10, (k) => [k * 220 - 30, 880 + i * 36 + Math.sin(k + i) * 6]), false, null, al('#4f2609', 0.2), 4));
  const u = fr(t), g = A(4, (i) => kf(t, [[0.03 + i * 0.12, 0], [0.17 + i * 0.12, 1], [0.64 + (3 - i) * 0.07, 1], [0.76 + (3 - i) * 0.07, 0]])); void u; const X = 1240, by = 900; let y0 = by; const pos = BX.map((b, i) => { const r = i === 0 ? 1 : g[i - 1], y = i === 0 ? by : lp(y0 - 14, y0 - BX[i - 1][1] * 0.86, sm(r, 0.1, 1)); y0 = y; return y; });
  SE(c, X + 20, by + 6, 300, 34, 0.55, '#2a1204'); const box = (i: number) => { const [w, h, k, k2] = BX[i], y = pos[i], x = X; if (i && g[i - 1] < 0.02) return; const body = () => { R(c, x - w / 2, y - h, w, h, 14, LG(c, x - w / 2, 0, x + w / 2, 0, mx(k, '#ffffff', 0.18), k, mx(k, '#000000', 0.25))); R(c, x - w / 2 + 12, y - h + 14, w - 24, h - 28, 8, null, k2, 5); fl(c, x, y - h / 2, h / 105, k2, '#fffaf0'); for (const s of [-1, 1]) { PA(c, `M${x + s * h * 0.28} ${y - h / 2}q${s * w * 0.1}-${h * 0.22} ${s * w * 0.2} 0q${-s * w * 0.1} ${h * 0.22} ${-s * w * 0.2} 0z`, mx(k2, '#3a7a4a', 0.55)); C(c, x + s * w * 0.4, y - h / 2, h * 0.045, k2); } A(Math.floor(w / 26), (q) => C(c, x - w / 2 + 20 + q * ((w - 40) / (Math.floor(w / 26) - 1)), y - h + 26, 4, '#fffaf0')); }; if (i) CP(c, () => c.rect(0, 0, W, pos[i - 1] - BX[i - 1][1] + 12), body); else body(); }; 
  BX.forEach((b, i) => { const [w, h, k] = b; if (!(i && g[i - 1] < 0.02) && g[i] > 0.02) { const ty = pos[i] - h; EL(c, X, ty + 6, w / 2 - 6, 20, mx(k, '#000000', 0.62)); } }); for (let i = 3; i >= 0; i--) { void i; } BX.forEach((_, i) => { const q = 3 - i; box(q); });
  BX.forEach((b, i) => { const [w, h, k, k2] = b, o = i ? sm(g[i - 1], 0.3, 0.6) : 1; if (o < 0.02 && i) return; const a = g[i], ty = pos[i] - h, s = i % 2 ? 1 : -1, lx = X + s * a * (w * 0.5 + 150 + i * 34), ly = lp(ty, lp(by - 20, ty, 0), sm(a, 0.4, 1)) - Math.sin(Math.PI * a) * 150; const ry = a > 0.98 ? by - 16 : ly; void ry; const dr = (x: number, y: number, r: number) => T(c, x, y, r, 1, () => { R(c, -w / 2 - 12, -26, w + 24, 52, 14, LG(c, 0, -26, 0, 26, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.3))); R(c, -w / 2 - 4, 8, w + 8, 7, 3, k2); A(Math.floor(w / 40), (q) => C(c, -w / 2 + 20 + q * ((w - 40) / Math.max(1, Math.floor(w / 40) - 1)), -6, 6, k2)); C(c, 0, -38, 17, k2); C(c, -5, -43, 5, al('#ffffff', 0.7)); }); if (i && g[i - 1] < 0.999 && a < 0.01) { CP(c, () => c.rect(0, 0, W, pos[i - 1] - BX[i - 1][1] + 12), () => dr(X, ty, 0)); } else { if (a > 0.9) SE(c, lx, by + 4 + i * 30, w * 0.6, 14, 0.4 * (a - 0.9) * 10, '#2a1204'); dr(lx, lp(ly, by - 24 + i * 30, sm(a, 0.5, 1)), s * 0.5 * Math.sin(Math.PI * a)); } });
  const sp = sm(g[3], 0.5, 1); if (sp > 0) { const ty = pos[3] - BX[3][1]; GL(c, X, ty - 20, 190, '#ffe08a', 0.7 * sp); T(c, X, ty - 62 * sp - 8 * os(t, 4), 0.1 * sn(t, 2), sp, () => { PA(c, 'M0 34C-46 2-34-34-14-34C-5-34 0-27 0-21C0-27 5-34 14-34C34-34 46 2 0 34Z', '#d8332e'); EL(c, -14, -18, 7, 5, al('#ffffff', 0.6)); }); } GR(c, 0.09);
};

export const U0097NestedBoxes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
