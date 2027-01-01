import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Nota berpindah lajur di papan kanban gabus. Teknik: kolaj kertas. */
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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

const r0 = mulberry32(51), SPK = A(900, () => [r0() * W, r0() * H, 2 + r0() * 7, r0(), r0() * 3]), NT = A(8, (i) => ({k: ['#ffe27a', '#ff9fb5', '#9fdcf0', '#b9e59a'][i % 4], r: (r0() - 0.5) * 0.14, n: ['check', 'star', 'chat', 'bolt', 'heart', 'photo', 'leaf', 'flag'][i]}));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#d9a970', '#c69058', '#b07c48'); c.fillRect(0, 0, W, H); SPK.forEach((s) => EL(c, s[0], s[1], s[2], s[2] * 0.6, al(['#7a4c22', '#f0c894', '#95602f'][Math.floor(s[3] * 3)], 0.38), null, 0, s[4]));
  const CX = [330, 960, 1590]; CX.forEach((x, i) => { P(c, [[x - 262, 212], [x + 268, 206], [x + 266, 1040], [x - 268, 1046]].map((p) => [p[0] + 8, p[1] + 12]), al('#4a2a10', 0.28)); P(c, [[x - 262, 212], [x + 268, 206], [x + 266, 1040], [x - 268, 1046]], ['#f8f1e3', '#f3ead8', '#f8f1e3'][i]); P(c, [[x - 230, 236], [x + 232, 230], [x + 226, 304], [x - 226, 310]], ['#e8654a', '#3f78c9', '#3fa06b'][i]); R(c, x - 90, 262, 180, 18, 9, '#ffffff'); });
  const n = 8, f = fr(t) * n, st = (i: number) => { const v = f - i; return v; }, slot = (col: number, k: number) => [CX[col] - 118 + (k % 2) * 236, 430 + Math.floor(k / 2) * 224], note = (x: number, y: number, r: number, k: string, ic: string, l: number, s = 1) => T(c, x, y, r, s * (1 + l * 0.08), () => { P(c, [[-96, -92], [96, -92], [96, 92], [-96, 92]].map((p) => [p[0] + 6 + l * 22, p[1] + 10 + l * 40]), al('#4a2a10', 0.28)); P(c, [[-96, -92], [96, -92], [96, 62], [66, 92], [-96, 92]], LG(c, 0, -92, 0, 92, mx(k, '#ffffff', 0.2), k)); P(c, [[96, 62], [66, 92], [64, 60]], mx(k, '#000000', 0.16)); IC(c, ic, -58, -46, 19, al('#3a3326', 0.8), 3); TX(c, -24, -56, [88, 60], al('#3a3326', 0.45), 10, 22); TX(c, -72, 4, [140, 110, 128], al('#3a3326', 0.28), 8, 20); if (l < 0.4) { C(c, 3, -84, 12, al('#4a2a10', 0.3)); C(c, 0, -88, 12, RG(c, -4, -92, 14, '#ffb0a0', '#e04434', '#a82a1e')); } });
  void st; const mv = A(n, (i) => { const u = fr(t - i / n) * n; return u; });
  NT.slice().map((q, i) => ({q, i})).sort((a, b) => (mv[a.i] % 8 < 1 ? 1 : 0) - (mv[b.i] % 8 < 1 ? 1 : 0)).forEach(({q, i}) => { const p = fr(t + i / n) * n, sl = i % 4; const k = Math.floor(p), v = sm(p - k, 0.15, 0.85); const seg = k < 2 ? [0, 0] : k === 2 ? [0, 1] : k < 5 ? [1, 1] : k === 5 ? [1, 2] : [2, 2]; const a = slot(seg[0], sl), b = slot(seg[1], sl), m = seg[0] !== seg[1], l = m ? Math.sin(Math.PI * v) : 0; const s = k === 0 ? sm(p, 0.1, 0.7) : k === 7 ? 1 - sm(p - 7, 0.3, 0.95) : 1; if (s > 0.02) note(m ? lp(a[0], b[0], v) : a[0], (m ? lp(a[1], b[1], v) : a[1]) - l * 70, q.r + l * 0.1, q.k, k >= 6 ? 'check' : q.n, l, s); });
  T(c, 170, 110, -0.06, 1, () => { R(c, -150, -34, 520, 78, 4, al('#4a2a10', 0.2)); R(c, -156, -42, 520, 78, 4, '#fffaf0'); R(c, -120, -14, 330, 20, 10, '#4b4a45'); }); GR(c, 0.09);
};

export const U0055CorkKanban: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
