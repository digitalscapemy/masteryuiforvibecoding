import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Basikal awam meluncur keluar dari dok telefon. Teknik: poster Swiss geometri. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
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

const bike = (c: Ctx, x: number, y: number, s: number, rot: number, k: string, D: string) => T(c, x, y, 0, s, () => { const r = 92, a: Pt = [-132, 0], f: Pt = [140, 0], bb: Pt = [-20, 8], st: Pt = [-58, -128], ht: Pt = [98, -138], hb: Pt = [110, -98]; for (const w of [a, f]) { C(c, w[0], w[1], r, null, D, 13); C(c, w[0], w[1], r - 11, null, '#ffffff', 5); T(c, w[0], w[1], rot, 1, () => { A(12, (i) => { const g = (i / 12) * TAU; L(c, [[0, 0], [Math.cos(g) * (r - 12), Math.sin(g) * (r - 12)]], al(D, 0.65), 2.5); }); P(c, [[24, -4], [r - 14, -7], [r - 14, 7], [24, 4]], k); }); C(c, w[0], w[1], 13, D); } const cr = rot * 0.5; T(c, bb[0], bb[1], cr + Math.PI, 1, () => { L(c, [[0, 0], [44, 0]], '#7a7468', 9); }); T(c, bb[0] + Math.cos(cr + Math.PI) * 44, bb[1] + Math.sin(cr + Math.PI) * 44, 0, 1, () => R(c, -18, -5, 36, 10, 4, '#7a7468')); L(c, [a, bb], k, 13); L(c, [a, [-50, -104]], k, 10); L(c, [bb, st], k, 14); L(c, [bb, hb], k, 17); L(c, [[-50, -104], [100, -130]], k, 13); L(c, [ht, hb], k, 17); SM(c, [hb, [118, -60], [126, -28], f], false, null, k, 12); L(c, [[bb[0], bb[1] - 25], [a[0], a[1] - 13]], D, 4); L(c, [[bb[0], bb[1] + 25], [a[0], a[1] + 13]], D, 4); C(c, bb[0], bb[1], 25, '#ffffff', D, 8); T(c, bb[0], bb[1], cr, 1, () => L(c, [[0, 0], [44, 0]], D, 11)); T(c, bb[0] + Math.cos(cr) * 44, bb[1] + Math.sin(cr) * 44, 0, 1, () => R(c, -19, -6, 38, 12, 4, D)); L(c, [st, [-66, -156]], D, 9); PA(c, 'M-108-166Q-104-178-80-174L-24-168Q-22-158-40-156L-84-150Q-106-150-108-166Z', D); L(c, [ht, [92, -172]], D, 10); SM(c, [[92, -172], [124, -182], [138, -166], [120, -148]], false, null, D, 10); L(c, [[120, -148], [98, -150]], D, 14); PA(c, 'M122-120H178L168-70H132Z', D); L(c, [[118, -96], [136, -96]], D, 7); AR(c, a[0], a[1], r + 15, -2.9, -0.9, k, 9); AR(c, f[0], f[1], r + 15, -2.5, -0.7, k, 9); });
const draw = (c: Ctx, t: number) => {
  const D = '#1b1a18', Rd = '#e1341e', Cr = '#f3ead8', Y = 800; c.fillStyle = Cr; c.fillRect(0, 0, W, H); C(c, 1500, 330, 250, '#f2b52b'); P(c, [[0, 1080], [0, Y + 92], [W, Y + 92], [W, 1080]], Rd); P(c, [[900, Y + 92], [1180, 420], [1460, Y + 92]], '#2b6f8a'); P(c, [[1180, 420], [1460, Y + 92], [1180, Y + 92]], '#1f566c'); P(c, [[1330, Y + 92], [1640, 540], [1960, Y + 92]], '#3f8fa8'); P(c, [[1640, 540], [1960, Y + 92], [1640, Y + 92]], '#2b6f8a'); A(9, (i) => { const x = i * 220 + 20; R(c, x, 980, 130, 16, 0, Cr); }); R(c, 90, 84, 300, 22, 0, D); R(c, 90, 126, 190, 22, 0, Rd); const px = 330, pw = 440; R(c, px - 20 + 22, 190, pw + 20, 702, 50, al(D, 0.25)); R(c, px - 20, 176, pw + 20, 716, 54, D); R(c, px + 6, 204, pw - 32, 660, 34, Cr); CP(c, () => c.roundRect(px + 6, 204, pw - 32, 660, 34), () => { c.fillStyle = Rd; c.fillRect(px, 204, pw, 190); IC(c, 'pin', px + 92, 300, 50, Cr); R(c, px + 170, 268, 190, 24, 0, Cr); R(c, px + 170, 310, 120, 16, 0, al(Cr, 0.7)); R(c, px + 6, 836, pw, 40, 0, Rd); }); const un = kf(t, [[0, 0], [0.05, 0], [0.09, 1], [0.8, 1], [0.86, 0]]); T(c, px + 204, 486, 0, 1, () => { C(c, 0, 0, 62, mx(D, '#2f9a5f', un)); R(c, -25, -6, 50, 38, 5, Cr); T(c, 0, -4 - 9 * un, 0, 1, () => { AR(c, 0, -7, 17, Math.PI, TAU, Cr, 8); L(c, [[-17, -7], [-17, 6]], Cr, 8); L(c, [[17, -7], [17, 6 - 14 * un]], Cr, 8); }); });
  const dist = 1900, u = sm(t, 0.1, 0.66), x = 545 + u * dist, bt = (v: number) => (v * dist) / 92, nw = sm(t, 0.72, 0.96), x2 = 545 - (1 - nw) * 900, rot = bt(u), sc = 1.0; if (u < 1) bike(c, x, Y, sc, rot, Rd, D); if (nw > 0) CP(c, () => c.rect(-500, 0, 3000, H), () => bike(c, x2, Y, sc, -(1 - nw) * 900 / 92, Rd, D)); R(c, px + 130, Y + 56, 54, 42, 4, D); R(c, px + 146, Y - 4 + 30, 22, 40, 4, D); if (u > 0.02 && u < 0.98) A(4, (i) => R(c, x - 330 - i * 26 - 60 * Math.sin(Math.PI * u), Y - 130 + i * 52, 90 * Math.sin(Math.PI * u), 9, 0, D)); GR(c, 0.1);
};

export const U0199BikeShareApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
