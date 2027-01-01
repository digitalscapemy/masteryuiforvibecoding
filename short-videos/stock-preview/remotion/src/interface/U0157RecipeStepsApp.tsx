import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon bersandar di dapur, bahan melayang masuk mangkuk. Teknik: retro 50-an. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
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
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));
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

const draw = (c: Ctx, t: number) => {
  BG(c, '#a9dcc8', '#c6e9d9'); A(7, (j) => A(12, (i) => { const x = i * 170 + (j % 2) * 85, y = j * 120 + 40; T(c, x, y, (i + j) * 0.7, 1, () => { if ((i + j) % 3 === 0) { A(4, (k) => L(c, [[0, -24], [0, 24]].map((p) => [p[1] * Math.sin(k * 0.785), p[1] * Math.cos(k * 0.785)]), al('#3a8a78', 0.28), 3)); C(c, 0, 0, 5, al('#e8553f', 0.4)); } else if ((i + j) % 3 === 1) PA(c, 'M0-22C18-6 18 6 0 22C-18 6-18-6 0-22Z', al('#f2b632', 0.3)); else C(c, 0, 0, 13, null, al('#3a8a78', 0.25), 3); }); })); R(c, 0, 760, W, 40, 0, '#fff6e2'); R(c, 0, 800, W, 280, 0, '#e8553f'); R(c, 0, 800, W, 14, 0, '#b83a28'); A(5, (i) => { R(c, 40 + i * 380, 850, 340, 250, 14, '#f06a52'); R(c, 170 + i * 380, 886, 80, 16, 8, '#fff6e2'); }); for (let i = 0; i < 48; i++) R(c, i * 40, 768, 20, 12, 0, '#3a8a78');
  const n = 4, f = fr(t) * n, i0 = Math.floor(f), u = f - i0; SE(c, 1420, 772, 260, 20, 0.35, '#2a4a3f'); P(c, [[1480, 764], [1600, 764], [1530, 420]], '#3a8a78'); T(c, 1400, 430, -0.1, 1, () => PH(c, -200, -330, 400, 650, '#f7efe0', '#fffaf0', () => { const k = ['#e8553f', '#f2b632', '#3a8a78', '#5a9fd0'][i0], k1 = ['#e8553f', '#f2b632', '#3a8a78', '#5a9fd0'][(i0 + 1) % n], v = sm(u, 0.82, 1); A(2, (q) => { const x = (q - v) * 400, kk = q ? k1 : k, id = (i0 + q) % n; R(c, x + 26, 46, 348, 300, 34, kk); C(c, x + 200, 196, 96, al('#ffffff', 0.25)); IC(c, ['drop', 'sun', 'leaf', 'cup'][id], x + 200, 196, 54, '#ffffff', 3); R(c, x + 26, 374, 240, 24, 12, '#3a3a34'); TX(c, x + 26, 416, [330, 290, 310], '#e5d8bd', 13, 28); }); A(n, (q) => R(c, 120 + q * 44, 540, 32, 12, 6, q === (v > 0.5 ? (i0 + 1) % n : i0) ? '#e8553f' : '#e5d8bd')); R(c, 26, 576, 348, 46, 23, '#3a8a78'); R(c, 140, 594, 120, 11, 5, '#ffffff'); }));
  const bx = 640, by = 580; const ing = (i: number, x: number, y: number, r: number, s = 1) => T(c, x, y, r, s, () => { if (i === 0) { C(c, 0, 0, 56, LG(c, -40, -44, 40, 50, '#ff8a6e', '#e8452f', '#b82a1a')); PA(c, 'M0-44C-10-60-34-58-40-46C-24-46-14-40-10-32C-6-40 6-40 10-32C14-40 24-46 40-46C34-58 10-60 0-44Z', '#4f9a4a'); EL(c, -20, -18, 13, 8, al('#ffffff', 0.6), null, 0, -0.5); } else if (i === 1) { PA(c, 'M0-60C34-60 48-8 46 14C44 44 22 56 0 56C-22 56-44 44-46 14C-48-8-34-60 0-60Z', LG(c, -40, -50, 40, 50, '#ffffff', '#f5dfc4', '#dcb890')); EL(c, -14, -22, 10, 18, al('#ffffff', 0.8), null, 0, 0.3); } else if (i === 2) { A(5, (k) => T(c, 0, 20, -0.9 + k * 0.45, 1, () => { L(c, [[0, 20], [0, -50]], '#3f8a4a', 5); [-54, -28, -4].forEach((yy, q) => { EL(c, -12, yy, 15, 9, q % 2 ? '#5fb05a' : '#4a9a4c', null, 0, 0.6); EL(c, 12, yy, 15, 9, q % 2 ? '#4a9a4c' : '#5fb05a', null, 0, -0.6); }); })); } else { R(c, -36, -58, 72, 116, 12, '#dff2fa'); R(c, -36, -16, 72, 74, [0, 0, 12, 12], '#ffffff'); R(c, -28, -76, 56, 24, 8, '#5a9fd0'); R(c, -22, 2, 44, 34, 6, '#5a9fd0'); } });
  A(n, (i) => { const tn = (i - i0 + n) % n; if (tn === 0) { const v = sm(u, 0.1, 0.72), x = lp(200 + i * 0, bx, v), y = lp(690, by + 20, v) - Math.sin(Math.PI * v) * 380; if (v < 0.995) { A(5, (k) => { const vv = cl(v - 0.03 - k * 0.03); C(c, lp(200, bx, vv), lp(690, by + 20, vv) - Math.sin(Math.PI * vv) * 380, 7 - k, al('#ffffff', 0.7)); }); ing(i, x, y, v * 6.28, 1 - 0.25 * sm(v, 0.8, 1)); } } else if (tn === 1) { const v = sm(u, 0.5, 1); ing(i, lp(-90, 200, v), 690 - 30 * Math.abs(Math.sin(v * 9)) * (1 - v), (1 - v) * -3); } }); SE(c, bx, 772, 270, 20, 0.4, '#2a4a3f'); const wb = 0.03 * Math.exp(-Math.max(0, u - 0.7) * 20) * (u > 0.7 ? 1 : 0) * Math.sin(u * 120); T(c, bx, 764, wb, 1, () => { PA(c, 'M-250-190C-244-60-150 0-90 0H90C150 0 244-60 250-190Z', LG(c, -250, 0, 250, 0, '#fff0b8', '#f5c542', '#d99a1f')); A(4, (i) => R(c, -238 + i * 4, -150 + i * 22, 476 - i * 8, 9, 4, al('#ffffff', 0.55))); EL(c, 0, -190, 250, 38, '#fff6d6'); EL(c, 0, -188, 226, 29, '#c9871a'); }); if (u > 0.68 && u < 0.9) A(7, (k) => { const v = (u - 0.68) / 0.22, a = -Math.PI * (k + 0.5) / 7; C(c, bx + Math.cos(a) * (60 + v * 150), by + Math.sin(a) * v * 130 - 10, 11 * (1 - v), ['#e8452f', '#fff6e2', '#5fb05a', '#ffffff'][i0]); }); GR(c, 0.09);
};

export const U0157RecipeStepsApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
