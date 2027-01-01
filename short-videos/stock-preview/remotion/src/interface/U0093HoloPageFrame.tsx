import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Halaman wireframe hologram berputar atas projektor. Teknik: hologram. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const CM = (cx: number, cy: number, rx: number, ry: number, D: number, F: number) => (x: number, y: number, z: number): Pt => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = z * Math.cos(ry) - x * Math.sin(ry), e = y * Math.cos(rx) - b * Math.sin(rx), d = b * Math.cos(rx) + y * Math.sin(rx) + D, s = F / d; return [cx + a * s, cy + e * s, d, s]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#020a16', '#06182c', '#04101f'); const X = 700, B = 900; GL(c, X, 560, 800, '#18b8d8', 0.25); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; L(c, [[X + Math.cos(a) * 250, B + Math.sin(a) * 60], [X + Math.cos(a) * 1500, B + Math.sin(a) * 360]], al('#2fd6f0', 0.07), 2); } A(6, (i) => EL(c, X, B, 340 + i * 150, 82 + i * 36, null, al('#2fd6f0', 0.1), 2));
  EL(c, X, B + 40, 300, 72, '#0a1a2a'); R(c, X - 300, B, 600, 40, 0, LG(c, X - 300, 0, X + 300, 0, '#12304a', '#1f4a68', '#0c2236')); EL(c, X, B, 300, 72, '#14344e', '#2fd6f0', 4); EL(c, X, B, 220, 52, '#06182c', '#7ff0ff', 5); GL(c, X, B, 260, '#4fe6ff', 0.55); P(c, [[X - 200, B], [X + 200, B], [X + 470, 130], [X - 470, 130]], LG(c, 0, B, 0, 130, al('#4fe6ff', 0.3), al('#4fe6ff', 0.02)));
  A(24, (i) => { const a = (i / 24) * TAU + t * TAU / 24 * 4; C(c, X + Math.cos(a) * 262, B + Math.sin(a) * 62, 5, al('#7ff0ff', 0.4 + 0.5 * os(t, 3, i / 24))); });
  const ry = 0.95 * Math.sin(TAU * t), q = CM(X, 470 + 10 * sn(t, 2), 0.1, ry, 1700, 1700), sc = 330 * sn(t, 2, 0.1), box = (x: number, y: number, w: number, h: number, z: number, o: number, f = 0) => { const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map((v) => q(v[0], v[1], z)); const hi = Math.exp(-(((y + h / 2 - sc) / (40 + h / 2)) ** 2)); if (f) P(c, p, al('#4fe6ff', f + hi * 0.2)); P(c, p, null, al('#4fe6ff', 0.14), 9); P(c, p, null, al(mx('#4fe6ff', '#ffffff', hi * 0.7), o), 3); };
  for (const z of [26, 13, 0]) box(-420, -310, 840, 620, z, z ? 0.2 : 0.95, z ? 0 : 0.05); [[-420, -310], [420, -310], [420, 310], [-420, 310]].forEach((p) => L(c, [q(p[0], p[1], 0), q(p[0], p[1], 26)], al('#4fe6ff', 0.5), 3)); const ln = (x: number, y: number, w: number, z: number, o = 0.8, h = 7) => { const hi = Math.exp(-(((y - sc) / 46) ** 2)); L(c, [q(x, y, z), q(x + w, y, z)], al(mx('#4fe6ff', '#ffffff', hi), o), h); }; ln(-420, -250, 840, 0, 0.8, 3); A(3, (i) => { const p = q(-390 + i * 30, -280, 0); C(c, p[0], p[1], 7, '#4fe6ff'); }); ln(200, -280, 50, 0); ln(270, -280, 50, 0); ln(340, -280, 50, 0);
  const lf = -40 - 18 * sn(t, 2); box(-380, -220, 760, 220, lf, 0.9, 0.1); ln(-340, -170, 300, lf - 10, 1, 12); ln(-340, -130, 230, lf - 10, 0.7); ln(-340, -104, 260, lf - 10, 0.7); box(-340, -70, 130, 40, lf - 10, 0.9, 0.35); box(80, -190, 260, 160, lf - 14, 0.9, 0.08); L(c, [q(80, -190, lf - 14), q(340, -30, lf - 14)], al('#4fe6ff', 0.4), 2); L(c, [q(340, -190, lf - 14), q(80, -30, lf - 14)], al('#4fe6ff', 0.4), 2); A(3, (i) => { const z = -30 - 22 * sn(t, 2, 0.15 * (i + 1)); box(-380 + i * 260, 30, 240, 240, z, 0.9, 0.08); box(-360 + i * 260, 50, 200, 100, z - 8, 0.6, 0.14); ln(-360 + i * 260, 180, 170, z - 8, 0.9); ln(-360 + i * 260, 208, 200, z - 8, 0.5); ln(-360 + i * 260, 234, 120, z - 8, 0.5); });
  L(c, [q(-440, sc, 0), q(440, sc, 0)], al('#bff8ff', 0.8), 4); for (let y = 90; y < 860; y += 6) { c.fillStyle = al('#020a16', 0.17); c.fillRect(X - 520, y + (fr(t * 10) * 6), 1040, 2); } A(30, (i) => { const u = fr(t * 2 + i * 0.213), x = X + ((i * 97) % 640) - 320; C(c, x, B - 20 - u * 760, 2 + (i % 3), al('#9ff4ff', 0.7 * Math.sin(Math.PI * u))); }); GR(c, 0.05);
};

export const U0093HoloPageFrame: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
