import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App kamera menghadap tasik gunung, bingkai fokus berpindah. Teknik: lukisan lanskap. */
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
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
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

const r0 = mulberry32(58), ST0 = A(260, () => [r0(), r0(), r0()]);
const sc = (c: Ctx, t: number) => { c.fillStyle = LG(c, 0, 0, 0, 600, '#6fb0df', '#b9dcee', '#fbe9cf'); c.fillRect(0, 0, W, 640); A(5, (i) => { const x = fr(t + i * 0.23) * 2700 - 400, y = 120 + i * 50; A(5, (k) => EL(c, x + k * 56, y + 10 * Math.sin(k * 2), 84 - Math.abs(k - 2) * 16, 26, al('#ffffff', 0.5))); }); const mt = (p: Pt[], k: string, k2: string, k3: string) => { P(c, [...p, [1960, 620], [-40, 620]], k); for (let i = 1; i < p.length - 1; i++) if (p[i][1] < p[i - 1][1] && p[i][1] < p[i + 1][1]) { const a = p[i], b = p[i + 1]; P(c, [a, b, [b[0] - 60, 620], [a[0] + 20, 620], [a[0] + 34, a[1] + 120], [a[0] - 12, a[1] + 60]], k2); P(c, [a, [lp(a[0], b[0], 0.42), lp(a[1], b[1], 0.42)], [a[0] + 46, a[1] + 76], [a[0] + 18, a[1] + 60], [a[0] - 10, a[1] + 92], [lp(a[0], p[i - 1][0], 0.34), lp(a[1], p[i - 1][1], 0.34)]], k3); } }; mt([[-40, 480], [160, 300], [330, 420], [560, 190], [780, 400], [1010, 150], [1260, 410], [1440, 260], [1640, 430], [1800, 320], [1960, 440]], '#7f93b5', '#66799e', '#f6f8fb'); mt([[-40, 540], [220, 440], [480, 530], [800, 430], [1120, 540], [1500, 450], [1960, 550]], '#5a7f86', '#4a6c76', '#7f9fa3'); P(c, [[-20, 620], [-20, 566], ...A(65, (i) => [i * 30, 566 - (i % 2) * (26 + ST0[i][0] * 40)]), [1940, 620]], '#2f5a4f'); c.fillStyle = LG(c, 0, 610, 0, H, '#8fc0d6', '#4f93b0', '#1f5f7c'); c.fillRect(0, 610, W, 480); OP(c, 0.35, () => { P(c, [[440, 612], [560, 900], [700, 612]], '#66799e'); P(c, [[860, 612], [1010, 960], [1180, 612]], '#66799e'); P(c, [[1360, 612], [1440, 840], [1540, 612]], '#66799e'); R(c, 0, 610, W, 46, 0, '#2f5a4f'); }); A(90, (i) => { const q = ST0[i], y = 620 + q[1] * 440, w = 30 + (y - 600) * 0.3; L(c, [[q[0] * W + 22 * sn(t, 1, q[2]), y], [q[0] * W + w + 22 * sn(t, 1, q[2]), y]], al(q[2] > 0.4 ? '#ffffff' : '#1f5f7c', 0.28), 4); }); SM(c, [[-60, 1150], [-60, 960], [260, 930], [520, 1010], [700, 1150]], true, '#3f6b4a'); A(40, (i) => { const q = ST0[i + 100], x = q[0] * 560; L(c, [[x, 1000 + q[1] * 60], [x + 8 + 6 * sn(t, 1, q[2]), 940 + q[1] * 60]], i % 2 ? '#6f9a5a' : '#2f5a3f', 6); }); };
const draw = (c: Ctx, t: number) => {
  sc(c, t); OP(c, 0.2, () => { c.fillStyle = '#0f2a3a'; c.fillRect(0, 0, W, H); }); const X = 880, Y = 170, w = 860, h = 640, pz = 1.14 + 0.05 * sn(t); SH(c, X - 130, Y - 24 + 30, 1100, h + 48, 70, 46, 0.5, '#08161f'); R(c, X - 130, Y - 24, 1100, h + 48, 70, LG(c, X, Y, X + w, Y + h, '#4a5260', '#1a1e26')); CP(c, () => c.roundRect(X - 108, Y, 1056, h, 50), () => { c.fillStyle = '#0c0f14'; c.fillRect(X - 110, Y, 1060, h); }); CP(c, () => c.rect(X, Y, w, h), () => T(c, X + w / 2, Y + h / 2, 0, pz, () => { c.translate(-X - w / 2, -Y - h / 2); sc(c, t); c.fillStyle = al('#ffd9a0', 0.1); c.fillRect(0, 0, W, H); }));
  A(2, (i) => { L(c, [[X + (w * (i + 1)) / 3, Y], [X + (w * (i + 1)) / 3, Y + h]], al('#ffffff', 0.35), 2.5); L(c, [[X, Y + (h * (i + 1)) / 3], [X + w, Y + (h * (i + 1)) / 3]], al('#ffffff', 0.35), 2.5); }); const FP0 = [[260, 200], [600, 250], [470, 440], [170, 390]], f = fr(t) * 4, i0 = Math.floor(f), u = f - i0, v = sm(u, 0.62, 0.84), a = FP0[i0], b = FP0[(i0 + 1) % 4], fx = X + lp(a[0], b[0], v), fy = Y + lp(a[1], b[1], v), s = 62 + 26 * Math.sin(Math.PI * v) + 12 * Math.exp(-(((u - 0.92) / 0.05) ** 2)), lk = sm(u, 0.08, 0.16) * (1 - sm(u, 0.58, 0.64)), k = mx('#ffffff', '#ffd23f', lk); for (const p of [-1, 1]) for (const q of [-1, 1]) L(c, [[fx + p * s, fy + q * s * 0.45], [fx + p * s, fy + q * s], [fx + p * s * 0.45, fy + q * s]], k, 7); C(c, fx, fy, 6, k); L(c, [[fx + s + 26, fy - s], [fx + s + 26, fy + s]], al(k, 0.7), 4); IC(c, 'sun', fx + s + 26, fy + 30 * sn(t, 3), 15, k, 3.5);
  const bx = X + w + 46, by = Y + h / 2; C(c, bx, by, 42, null, '#ffffff', 7); C(c, bx, by, 30 * (1 - 0.15 * lk), '#ffffff'); T(c, bx, by, TAU / 6 * lk * 0.9, 1, () => { A(6, (i) => T(c, 0, 0, (i / 6) * TAU, 1, () => L(c, [[10, 16], [30, 4]], '#1a1e26', 4))); P(c, A(6, (i) => [Math.cos(i * TAU / 6) * (10 + 5 * (1 - lk)), Math.sin(i * TAU / 6) * (10 + 5 * (1 - lk))]), '#1a1e26'); }); R(c, bx - 24, by - 170, 48, 48, 14, al('#ffffff', 0.25)); IC(c, 'photo', bx, by - 146, 13, '#ffffff'); IC(c, 'bolt', bx, by + 150, 17, '#ffd23f'); A(3, (i) => R(c, X - 76, Y + 210 + i * 80, 46, i === 1 ? 46 : 12, i === 1 ? 23 : 6, i === 1 ? '#ffd23f' : al('#ffffff', 0.45))); GR(c, 0.09);
};

export const U0172ViewfinderApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
