import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon sebagai tingkap cuaca, cerah ke hujan ke pelangi. Teknik: papercut. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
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

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#fdf1dc', '#f7e2bf'); c.fillRect(0, 0, W, H); const s = fr(t) * 4, w = (k: number) => { const d = Math.abs(((s - k + 6) % 4) - 2); return sm(1 - d, 0.35, 0.65) ; }, su = w(0.5), cd = Math.max(w(1.5), w(2.5)), rn = w(2.5), rb = w(3.5); const ppr = (p: Pt[], k: Paint, d = 8) => { P(c, p.map((v) => [v[0] + d * 0.7, v[1] + d * 1.2]), al('#5a4a2c', 0.2)); P(c, p, k); }, cir = (x: number, y: number, r: number, k: string, d = 8) => { C(c, x + d * 0.7, y + d * 1.2, r, al('#5a4a2c', 0.2)); C(c, x, y, r, k); };
  A(5, (i) => SM(c, [[-60, 1150], [-60, 800 + i * 60], [500, 740 + i * 76], [1100, 830 + i * 56], [2000, 730 + i * 80], [2000, 1150]], true, ['#f4d9a8', '#edc98c', '#e5b873', '#d9a65c', '#cf9449'][i])); const X = 640, Y = 70, PW = 480, PHH = 900; R(c, X - 24 + 22, Y - 24 + 32, PW + 48, PHH + 48, 74, al('#5a4a2c', 0.3)); R(c, X - 24, Y - 24, PW + 48, PHH + 48, 74, '#2f4a6b'); CP(c, () => c.roundRect(X, Y, PW, PHH, 52), () => {
    const sky0 = mx(mx('#7fcdf0', '#9fb3c4', cd), '#a8dff2', rb), sky1 = mx(mx('#d6f2fb', '#c9d3db', cd), '#e9fbf4', rb); c.fillStyle = LG(c, 0, Y, 0, Y + PHH, sky0, sky1); c.fillRect(X, Y, PW, PHH); const sy = lp(Y + 640, Y + 260, Math.max(su, rb * 0.55)); T(c, X + 250, sy, t * TAU / 6 * 1, 1, () => ppr(A(24, (i) => { const a = (i / 24) * TAU, r = i % 2 ? 116 : 164; return [Math.cos(a) * r, Math.sin(a) * r]; }), '#ffb82e')); cir(X + 250, sy, 104, '#ffd24f'); cir(X + 250, sy, 74, '#ffe07a', 5);
    if (rb > 0.01) { ['#f2675c', '#f7a04a', '#ffd95a', '#6fc47f', '#4fa6e0', '#8f7ad6'].forEach((k, i) => { const r = 330 - i * 27; c.lineCap = 'butt'; AR(c, X + 240 + 5, Y + 760 + 8, r, Math.PI, Math.PI + Math.PI * sm(rb), al('#5a4a2c', 0.13), 27); AR(c, X + 240, Y + 760, r, Math.PI, Math.PI + Math.PI * sm(rb), k, 27); c.lineCap = 'round'; }); }
    const cl2 = (x: number, y: number, z: number, k: string) => { const q = [[0, 0, 62], [66, -36, 78], [146, -18, 70], [204, 8, 50]]; q.forEach((v) => C(c, x + v[0] * z + 7, y + v[1] * z + 12, v[2] * z, al('#5a4a2c', 0.16))); R(c, x - 20 * z + 7, y + 12, 240 * z, 60 * z, 28 * z, al('#5a4a2c', 0.16)); q.forEach((v) => C(c, x + v[0] * z, y + v[1] * z, v[2] * z, k)); R(c, x - 30 * z, y, 260 * z, 60 * z, 30 * z, k); }; const ck = mx('#ffffff', '#7f92a6', rn); cl2(lp(X - 400, X + 40, cd) + 12 * sn(t, 2), Y + 210, 1, mx(ck, '#5a6b80', 0.2)); cl2(lp(X + 620, X + 210, cd) + 12 * sn(t, 2, 0.3), Y + 300, 1.15, ck);
    if (rn > 0.01) A(34, (i) => { const u = fr(t * 8 + i * 0.37), x = X + 30 + ((i * 53) % 420), y = Y + 370 + u * 420; OP(c, rn * Math.min(1, (1 - u) * 6, u * 6), () => PA(c, `M${x} ${y - 24}C${x + 9} ${y - 4} ${x + 12} ${y + 2} ${x + 12} ${y + 8}A12 12 0 0 1 ${x - 12} ${y + 8}C${x - 12} ${y + 2} ${x - 9} ${y - 4} ${x} ${y - 24}Z`, '#3f8fd0')); });
    ppr([[X - 10, Y + PHH + 10], [X - 10, Y + 740], [X + 110, Y + 690], [X + 250, Y + 750], [X + 390, Y + 680], [X + 500, Y + 730], [X + 500, Y + PHH + 10]], mx('#6fbf73', '#5a9a72', rn)); ppr([[X - 10, Y + PHH + 10], [X - 10, Y + 810], [X + 180, Y + 780], [X + 360, Y + 830], [X + 500, Y + 790], [X + 500, Y + PHH + 10]], mx('#4fa05c', '#3f7f5c', rn)); const hx0 = X + 340, hy = Y + 776; ppr([[hx0 - 50, hy], [hx0 - 50, hy - 60], [hx0 + 50, hy - 60], [hx0 + 50, hy]], '#fff6e4', 5); ppr([[hx0 - 66, hy - 56], [hx0, hy - 112], [hx0 + 66, hy - 56]], '#e8654a', 5); R(c, hx0 - 14, hy - 38, 28, 38, 3, '#2f4a6b'); A(3, (i) => { const x = X + 90 + i * 54, y = Y + 790 - (i % 2) * 14; ppr([[x - 26, y], [x, y - 84], [x + 26, y]], '#2f7a4f', 5); }); R(c, X + 40, Y + 60, 190, 22, 11, al('#ffffff', 0.9)); R(c, X + 40, Y + 96, 110, 13, 6, al('#ffffff', 0.6)); });
  A(4, (i) => { const x = 1350, y = 210 + i * 180, on = [su, w(1.5), rn, rb][i]; const k = ['#ffb82e', '#8fa3b5', '#3f8fd0', '#e8654a'][i]; ppr([[x, y - 60], [x + 330, y - 60], [x + 330, y + 60], [x, y + 60]].map((v) => [v[0] - on * 20, v[1] - on * 6]), mx('#fffaf0', k, 0.14 * on), 7 + on * 9); cir(x + 66 - on * 20, y - on * 6, 36, k, 5); IC(c, ['sun', 'cloud', 'drop', 'star'][i], x + 66 - on * 20, y - on * 6, 18, '#ffffff', 3); R(c, x + 126 - on * 20, y - 22 - on * 6, 150, 16, 8, mx('#dcc79c', k, on)); R(c, x + 126 - on * 20, y + 8 - on * 6, 96, 10, 5, '#eadcbc'); }); GR(c, 0.08);
};

export const U0156WeatherCardApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
