import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Atom, molekul, organisma UI bersambung jadi kad. Teknik: ilustrasi sains. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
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

const AT = [['photo', 0, -170, 150, '#3f87d9'], ['star', -90, 40, 52, '#f2913d'], ['minus', 70, 30, 60, '#3a5a80'], ['minus', 60, 90, 44, '#8fa9c4'], ['heart', -110, 190, 50, '#e25f5f'], ['arrow', 60, 190, 74, '#38a58a']] as [string, number, number, number, string][], HMP = [[520, 260], [360, 620], [820, 190], [1180, 260], [540, 890], [1260, 820]];
const draw = (c: Ctx, t: number) => {
  BG(c, '#f8f2e3', '#efe5cd'); A(60, (i) => C(c, (i * 283) % 1920, (i * 179) % 1080, 3, al('#8fa9c4', 0.3))); A(4, (i) => C(c, 840, 540, 180 + i * 130, null, al('#8fa9c4', 0.18), 2.5)); const g = kf(t, [[0.1, 0], [0.4, 1], [0.66, 1], [0.94, 0]]), cd = sm(g, 0.82, 1), X = 840, Y = 540;
  const pos = AT.map((a, i) => { const q = sm(g, i * 0.05, 0.62 + i * 0.05), w = 26 * (1 - q); return [lp(HMP[i][0] + w * sn(t, 1, i * 0.17), X + a[1], q), lp(HMP[i][1] + w * sn(t, 2, i * 0.13), Y + a[2], q), q]; });
  if (cd > 0) OP(c, cd, () => { SE(c, X + 16, Y + 330, 270, 36, 0.3, '#3a2f16'); R(c, X - 220, Y - 310, 440, 590, 40, '#ffffff'); R(c, X - 220, Y - 310, 440, 590, 40, null, '#3a5a80', 5); });
  [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [0, 2]].forEach(([a, b], i) => { const p = pos[a], q = pos[b], d = Math.hypot(p[0] - q[0], p[1] - q[1]), o = sm(1 - d / 560, 0.05, 0.45) * (1 - cd); OP(c, o, () => { const nx = -(q[1] - p[1]) / d * 7, ny = (q[0] - p[0]) / d * 7; L(c, [[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny]], '#3a5a80', 5); if (i % 2 === 0) L(c, [[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny]], '#3a5a80', 5); }); });
  AT.forEach((a, i) => { const [x, y] = pos[i], r = lp(62 + (i % 3) * 14, 0, cd), sq = sm(g, 0.7, 1), k = a[4]; A(2, (n) => OP(c, 1 - sq, () => { const an = t * TAU * (n ? -2 : 1) + i; c.beginPath(); c.ellipse(x, y, 108 + n * 18, 40 + n * 6, an * 0 + i + n * 1.1, 0, TAU); c.strokeStyle = al(k, 0.5); c.lineWidth = 3; c.stroke(); const ca = Math.cos(an * 2), sa = Math.sin(an * 2), rt = i + n * 1.1, ex = (108 + n * 18) * ca, ey = (40 + n * 6) * sa; C(c, x + ex * Math.cos(rt) - ey * Math.sin(rt), y + ex * Math.sin(rt) + ey * Math.cos(rt), 9, k); })); const w = lp(r, [190, 46, 84, 64, 46, 90][i], sq), h = lp(r, [100, 46, 11, 9, 46, 34][i], sq), rd = lp(r, [24, 23, 11, 9, 23, 34][i], sq); SE(c, x + 6, y + h + 8, w, 14, 0.25 * (1 - sq), '#3a2f16'); R(c, x - w, y - h, w * 2, h * 2, rd, LG(c, x - w, y - h, x + w, y + h, mx(k, '#ffffff', 0.38), k, mx(k, '#000000', 0.12))); if (i !== 2 && i !== 3) IC(c, a[0], x, y, lp(26, [42, 20, 0, 0, 20, 18][i], sq), '#ffffff', 3); else if (sq < 1) OP(c, 1 - sq, () => R(c, x - 24, y - 5, 48, 10, 5, '#ffffff')); EL(c, x - w * 0.35, y - h * 0.55, w * 0.26, h * 0.14, al('#ffffff', 0.5 * (1 - sq)), null, 0, -0.5); });
  [[1490, 300, 0], [1490, 520, 0.4], [1490, 740, 0.9]].forEach(([x, y, th], i) => { const on = sm(g, th - 0.05, th + 0.1) * (i < 2 ? 1 - sm(g, [0.3, 0.8][i], [0.45, 0.95][i]) : 1); C(c, x, y, 46, mx('#f8f2e3', '#f2913d', on), '#3a5a80', 4); A(i + 1, (n) => C(c, x + (n - i / 2) * 22, y + (n === 1 && i === 2 ? -12 : 6), 9, mx('#3a5a80', '#ffffff', on))); TX(c, x + 76, y - 18, [220 - i * 20, 150 + i * 16], al('#3a5a80', 0.4 + 0.5 * on), 12, 28); if (i < 2) IC(c, 'down', x, y + 110, 16, '#3a5a80', 3.5); }); GR(c, 0.07);
};

export const U0059AtomicComponents: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
