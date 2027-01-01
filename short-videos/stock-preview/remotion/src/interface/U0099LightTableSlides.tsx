import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Slaid lutsinar atas meja cahaya, loupe melintas. Teknik: fotografik lukis. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const pic = (c: Ctx, v: number, w: number, h: number) => { const K = [['#ff9a5a', '#ffd98a', '#7a3f6b', '#4a2a55'], ['#5fb8e8', '#d8f2ff', '#3f8a5a', '#2a6a48'], ['#2b3f8a', '#8a6fd0', '#1f2a55', '#141c3c'], ['#ffc2d0', '#fff0e8', '#d97a8a', '#a8506a'], ['#8fd6c4', '#f4f9dc', '#3f9aa8', '#2a7488']][v % 5]; c.fillStyle = LG(c, 0, -h / 2, 0, h / 2, K[0], K[1]); c.fillRect(-w / 2, -h / 2, w, h); C(c, w * (v % 2 ? 0.22 : -0.2), -h * 0.14, h * 0.13, al('#fffbe8', 0.95)); P(c, [[-w / 2, h / 2], [-w / 2, h * 0.14], [-w * 0.2, -h * 0.12], [w * 0.04, h * 0.18], [w * 0.28, -h * 0.02], [w / 2, h * 0.2], [w / 2, h / 2]], K[2]); P(c, [[-w / 2, h / 2], [-w / 2, h * 0.34], [-w * 0.1, h * 0.2], [w * 0.2, h * 0.36], [w / 2, h * 0.28], [w / 2, h / 2]], K[3]); if (v % 3 === 0) A(4, (i) => P(c, [[-w * 0.4 + i * w * 0.2, h * 0.42], [-w * 0.35 + i * w * 0.2, h * 0.2], [-w * 0.3 + i * w * 0.2, h * 0.42]], mx(K[3], '#000000', 0.3))); };
const draw = (c: Ctx, t: number) => {
  BG(c, '#17181c'); R(c, 60, 50, 1800, 980, 30, '#2a2c33'); R(c, 84, 74, 1752, 932, 16, '#fffaf0'); c.fillStyle = RG(c, 960, 540, 1050, '#ffffff', '#fff8ea', '#efe4cd'); c.fillRect(84, 74, 1752, 932); A(4, (i) => R(c, 84, 74 + i * 233 + 90, 1752, 40, 0, al('#ffffff', 0.5)));
  const sl = A(12, (i) => { const r = Math.floor(i / 4), k = i % 4, d = r % 2 ? -1 : 1, x = 240 + k * 262 + 34 * sn(t, 1, r * 0.33) * d, y = 210 + r * 285; return {x, y, a: 0.06 * Math.sin(i * 2.7) + 0.015 * sn(t, 1, i * 0.1), v: i}; }), one = (q: (typeof sl)[0], s = 1) => T(c, q.x, q.y, q.a, s, () => { SH(c, -112 + 4, -112 + 8, 224, 224, 14, 12, 0.3, '#5a4a2a'); R(c, -112, -112, 224, 224, 14, '#fbfbf9'); R(c, -112, -112, 224, 224, 14, null, '#d9d4c8', 3); c.save(); c.beginPath(); c.roundRect(-90, -64, 180, 124, 8); c.clip(); pic(c, q.v, 180, 124); c.restore(); R(c, -90, -64, 180, 124, 8, null, al('#3a3428', 0.5), 3); R(c, -60, 78, 120, 9, 4, '#cfc8b8'); C(c, -84, -90, 7, ['#e0503a', '#3f8fd0', '#4fa86a'][q.v % 3]); });
  sl.forEach((q) => one(q)); const a = TAU * t, lx = 640 + 400 * Math.cos(a), ly = 495 + 260 * Math.sin(a * 2), R0 = 158; SE(c, lx + 30, ly + 44, 215, 205, 0.45, '#3a2c10'); C(c, lx, ly, R0 + 30, LG(c, lx - 130, ly - 150, lx + 130, ly + 150, '#5a5f6b', '#17181c', '#3a3e48')); CP(c, () => c.arc(lx, ly, R0, 0, TAU), () => { c.fillStyle = '#fffaf0'; c.fillRect(lx - R0, ly - R0, R0 * 2, R0 * 2); T(c, lx, ly, 0, 1.75, () => { c.translate(-lx, -ly); sl.filter((q) => Math.hypot(q.x - lx, q.y - ly) < 300).forEach((q) => one(q)); }); c.fillStyle = RG(c, lx, ly, R0, al('#000000', 0), al('#000000', 0), al('#1a1408', 0.45)); c.fillRect(lx - R0, ly - R0, R0 * 2, R0 * 2); EL(c, lx - 60, ly - 84, 62, 26, al('#ffffff', 0.35), null, 0, -0.6); }); C(c, lx, ly, R0, null, '#c9a24f', 7); AR(c, lx, ly, R0 + 20, 3.4, 4.6, al('#ffffff', 0.4), 8);
  T(c, 1560, 560, 0.5, 1, () => { SH(c, -30, -250, 60, 500, 30, 16, 0.3, '#3a2c10'); R(c, -26, -250, 52, 420, 26, '#22242b'); P(c, [[-26, 170], [26, 170], [0, 262]], '#e0b86a'); R(c, -26, 130, 52, 40, 0, '#d9442f'); L(c, [[-12, -230], [-12, 120]], al('#ffffff', 0.25), 7); }); GR(c, 0.05);
};

export const U0099LightTableSlides: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
