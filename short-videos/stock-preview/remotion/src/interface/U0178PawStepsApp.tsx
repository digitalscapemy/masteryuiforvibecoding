import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App kiraan langkah, tapak kaki haiwan muncul sepanjang denai salji. Teknik: flat gradien. */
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
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const TR = A(20, (i) => { const u = i / 19, x = 180 + u * 1040 + Math.sin(u * 6) * 90, y = 960 - u * 760 + Math.cos(u * 7) * 70, u2 = u + 0.01, x2 = 180 + u2 * 1040 + Math.sin(u2 * 6) * 90, y2 = 960 - u2 * 760 + Math.cos(u2 * 7) * 70, a = Math.atan2(y2 - y, x2 - x), s = i % 2 ? 1 : -1; return [x - Math.sin(a) * 34 * s, y + Math.cos(a) * 34 * s, a + Math.PI / 2]; });
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#eef7ff', '#d3e6fb', '#b3d0f2'); c.fillRect(0, 0, W, H); A(7, (i) => SM(c, [[-80, 1200], [-80, 150 + i * 150], [400, 90 + i * 160], [1000, 190 + i * 140], [1500, 80 + i * 160], [2000, 170 + i * 150], [2000, 1200]], true, LG(c, 0, 80 + i * 150, 0, 420 + i * 150, al('#ffffff', 0.75), al('#a9c9ef', 0.16)))); A(60, (i) => { const x = (i * 277) % 1920, y = (i * 149) % 1080; P(c, ST(x, y, 7 * os(t, 2, i * 0.17), 4, 0.25), '#ffffff'); }); [[90, 210, 0.9], [330, 130, 0.7], [860, 920, 1.1], [1080, 1010, 0.8], [620, 90, 0.6]].forEach(([x, y, s], i) => { SE(c, x + 50 * s, y + 20 * s, 130 * s, 30 * s, 0.3, '#3f6fb0'); A(3, (k) => { P(c, [[x - (86 - k * 20) * s, y - k * 62 * s], [x, y - (150 + k * 54) * s], [x + (86 - k * 20) * s, y - k * 62 * s]], ['#4f86c9', '#6a9edb', '#8fbbec'][k]); P(c, [[x - (40 - k * 10) * s, y - (90 + k * 56) * s], [x, y - (152 + k * 54) * s], [x + (34 - k * 8) * s, y - (96 + k * 56) * s], [x + 8 * s, y - (84 + k * 56) * s]], '#ffffff'); }); void i; });
  const u = fr(t), g = cl((u - 0.02) / 0.66) * 20, fd = sm(u, 0.82, 0.97); SM(c, TR.map((p, i) => [p[0] + Math.sin(p[2] - Math.PI / 2) * 34 * (i % 2 ? 1 : -1), p[1] - Math.cos(p[2] - Math.PI / 2) * 34 * (i % 2 ? 1 : -1)]), false, null, al('#ffffff', 0.55), 150); TR.forEach((p, i) => { const v = cl(g - i); if (v <= 0) return; const e = v < 1 ? 1 + 0.35 * (1 - v) : 1; OP(c, v * (1 - sm(fd * 1.6 - i * 0.03)), () => T(c, p[0], p[1], p[2], e * 0.95, () => { for (const [ox, oy, k] of [[-3, -4, '#ffffff'], [0, 0, '#7fa8dc']] as [number, number, string][]) { PA(c, `M${ox} ${-8 + oy}C${18 + ox} ${-8 + oy} ${32 + ox} ${14 + oy} ${28 + ox} ${26 + oy}C${22 + ox} ${38 + oy} ${10 + ox} ${30 + oy} ${ox} ${30 + oy}C${-10 + ox} ${30 + oy} ${-22 + ox} ${38 + oy} ${-28 + ox} ${26 + oy}C${-32 + ox} ${14 + oy} ${-18 + ox} ${-8 + oy} ${ox} ${-8 + oy}Z`, k); [[-30, -14, -0.4], [-12, -32, -0.12], [12, -32, 0.12], [30, -14, 0.4]].forEach((q) => EL(c, q[0] + ox, q[1] + oy, 9.5, 14, k, null, 0, q[2])); } })); if (v < 1) A(5, (k) => { const a = -Math.PI * (k + 0.5) / 5; C(c, p[0] + Math.cos(a) * (30 + v * 34), p[1] + Math.sin(a) * v * 34, 7 * (1 - v), '#ffffff'); }); });
  SE(c, 1580, 1000, 260, 30, 0.35, '#2a5590'); const pr = (cl(g / 20)) * (1 - fd); T(c, 1560, 530, 0.05, 1, () => PH(c, -215, -410, 430, 830, '#2f5f9f', LG(c, 0, 0, 0, 830, '#ffffff', '#eaf3ff'), () => { R(c, 34, 54, 180, 24, 12, '#2f5f9f'); R(c, 34, 92, 110, 12, 6, '#c3d8f0'); const X = 215, Y = 340; AR(c, X, Y, 142, Math.PI * 0.72, Math.PI * 2.28, '#dce9f8', 36); if (pr > 0.003) { AR(c, X, Y, 142, Math.PI * 0.72, Math.PI * (0.72 + 1.56 * pr), LG(c, 70, 200, 360, 480, '#ffb08a', '#ff6a5a'), 36); } const a = Math.PI * (0.72 + 1.56 * pr); C(c, X + Math.cos(a) * 142, Y + Math.sin(a) * 142, 27, '#ffffff'); C(c, X + Math.cos(a) * 142, Y + Math.sin(a) * 142, 13, '#ff6a5a'); T(c, X, Y + 4, 0, 1.9 + 0.12 * Math.abs(sn(t, 7)), () => { EL(c, 0, 14, 20, 16, '#2f5f9f'); [[-22, -6, -0.4], [-9, -20, -0.1], [9, -20, 0.1], [22, -6, 0.4]].forEach((q) => EL(c, q[0], q[1], 7, 10, '#2f5f9f', null, 0, q[2])); }); A(7, (i) => { const h = 36 + ((i * 47) % 90), on = i === 6; R(c, 40 + i * 52, 660 - h * (on ? 0.3 + 0.9 * pr : 1), 32, h * (on ? 0.3 + 0.9 * pr : 1), 12, on ? '#ff6a5a' : '#bcd6f3'); R(c, 46 + i * 52, 676, 20, 8, 4, '#c3d8f0'); }); R(c, 34, 724, 362, 60, 30, '#2f5f9f'); R(c, 150, 747, 130, 13, 6, '#ffffff'); })); GR(c, 0.04);
};

export const U0178PawStepsApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.7) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
