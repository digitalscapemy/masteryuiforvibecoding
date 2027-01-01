import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App jaga pokok, pokok tumbuh keluar dari skrin. Teknik: flat botani. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const mon = (c: Ctx, x: number, y: number, a: number, s: number, k: string) => { if (s < 0.02) return; T(c, x, y, a, s, () => { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-120, -20, -150, -150, -90, -230); c.bezierCurveTo(-50, -270, -20, -280, 0, -290); c.bezierCurveTo(20, -280, 50, -270, 90, -230); c.bezierCurveTo(150, -150, 120, -20, 0, 0); c.fillStyle = k; c.fill(); for (const d of [-1, 1]) A(3, (i) => PA(c, `M${d * 150} ${-84 - i * 62}L${d * 44} ${-98 - i * 52}L${d * 150} ${-112 - i * 62}Z`, '#f6ead2')); L(c, [[0, 0], [0, -262]], mx(k, '#ffffff', 0.35), 6); for (const d of [-1, 1]) A(4, (i) => L(c, [[0, -40 - i * 52], [d * 62, -76 - i * 52]], mx(k, '#ffffff', 0.25), 3.5)); }); };
const draw = (c: Ctx, t: number) => {
  BG(c, '#f6ead2', '#f2dfbd'); R(c, 150, 60, 560, 700, 20, '#ffffff'); R(c, 176, 86, 508, 648, 8, LG(c, 0, 86, 0, 734, '#aadcf0', '#e6f5ea')); SM(c, [[176, 734], [176, 620], [330, 580], [520, 630], [684, 590], [684, 734]], true, '#a8d49a'); C(c, 570, 210, 54, '#fff0a8'); const cx = fr(t) * 900 - 60; CP(c, () => c.rect(176, 86, 508, 648), () => { [[0, 0, 40], [50, -18, 50], [108, 0, 38]].forEach((q) => C(c, cx + q[0], 300 + q[1], q[2], '#ffffff')); R(c, cx - 20, 300, 148, 38, 19, '#ffffff'); }); R(c, 420, 86, 20, 648, 0, '#ffffff'); R(c, 176, 400, 508, 18, 0, '#ffffff'); P(c, [[880, 0], [1400, 0], [1000, 860], [480, 860]], al('#ffffff', 0.22)); R(c, 0, 860, W, 46, 0, '#c9824f'); R(c, 0, 906, W, 174, 0, '#e3c69a'); R(c, 0, 906, W, 14, 0, al('#8a5a30', 0.3));
  const X = 1060, Y = 490, g = 0.72 + 0.28 * sm(0.5 - 0.5 * Math.cos(TAU * t)), sw = (p: number) => 0.045 * sn(t, 1, p); SE(c, X + 10, 866, 300, 22, 0.35, '#5a3415'); PH(c, X - 215, 130, 430, 725, '#2f4a3c', '#fdf8ea', () => { R(c, 30, 48, 170, 22, 11, '#2f4a3c'); R(c, 30, 82, 110, 12, 6, '#d5ccb0'); C(c, 385, 62, 20, '#f2a63a'); IC(c, 'sun', 385, 62, 10, '#ffffff', 3); R(c, 30, 560, 370, 130, 26, '#e5f0dc'); IC(c, 'drop', 72, 606, 20, '#3f9fd6'); R(c, 110, 594, 260, 24, 12, '#ffffff'); R(c, 110, 594, 260 * (0.2 + 0.7 * sm(fr(t), 0.1, 0.62) * (1 - sm(fr(t), 0.8, 1))), 24, 12, '#3f9fd6'); IC(c, 'leaf', 72, 654, 18, '#4f9a5c'); R(c, 110, 642, 260, 24, 12, '#ffffff'); R(c, 110, 642, 260 * g * 0.9, 24, 12, '#4f9a5c'); });
  const stem = (x: number, y: number, k: string, w: number) => SM(c, [[X, 600], [lp(X, x, 0.35), lp(600, y, 0.55)], [x, y]], false, null, k, w); const LV = [[-250, -210, -1.05, 0.98, '#3f8a54', 0.1], [250, -190, 1.0, 1, '#35784a', 0.3], [-130, -360, -0.5, 0.94, '#57a566', 0.5], [140, -380, 0.45, 0.98, '#4a9a5c', 0.7], [0, -250, 0.02, 1.06, '#63b372', 0.9], [-290, -20, -1.6, 0.7, '#35784a', 0.2], [300, 0, 1.6, 0.72, '#57a566', 0.6]] as [number, number, number, number, string, number][]; LV.forEach((l) => { const s = sm(g, 0.68, 1) * 0.28 + 0.72, a = sw(l[5]), x = X + l[0] * 0.55 * s + a * 100, y = 590 + l[1] * 0.62 * s; stem(x, y, '#3f7a4a', 11); mon(c, x, y, l[2] + a, l[3] * s, l[4]); }); R(c, X - 118, 560, 236, 36, 8, '#e88a5f'); P(c, [[X - 104, 596], [X + 104, 596], [X + 80, 690], [X - 80, 690]], LG(c, X - 104, 0, X + 104, 0, '#e07a4f', '#c05f38')); R(c, X - 104, 596, 208, 12, 0, al('#7a3014', 0.3));
  A(5, (i) => { const u = fr(t * 2 + i / 5), x = X - 130 + i * 66, y = lp(20, 430 + (i % 3) * 50, u * u); OP(c, 1 - sm(u, 0.9, 1), () => { PA(c, `M${x} ${y - 30}C${x + 12} ${y - 6} ${x + 17} ${y + 2} ${x + 17} ${y + 11}A17 17 0 0 1 ${x - 17} ${y + 11}C${x - 17} ${y + 2} ${x - 12} ${y - 6} ${x} ${y - 30}Z`, '#4fb0e0'); EL(c, x - 6, y + 8, 4, 7, al('#ffffff', 0.8)); }); }); P(c, [[1560, 862], [1540, 740], [1700, 740], [1680, 862]], '#5f8fb0'); R(c, 1530, 726, 180, 24, 8, '#7fabc9'); A(7, (i) => T(c, 1620, 735, -1.2 + i * 0.4 + sw(i * 0.1), 1, () => PA(c, `M0 0C-16-70-10-150 0-${190 + (i % 2) * 40}C10-150 16-70 0 0Z`, i % 2 ? '#4a9a5c' : '#7fbf6f'))); GR(c, 0.07);
};

export const U0160PlantCareApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
