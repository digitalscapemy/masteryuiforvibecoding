import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Cincin fokus melompat antara medan borang. Teknik: blueprint. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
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

const FD = [[180, 190, 900, 90], [180, 330, 430, 90], [650, 330, 430, 90], [180, 470, 900, 190], [180, 710, 60, 60], [180, 840, 320, 100]];
const draw = (c: Ctx, t: number) => {
  BG(c, '#1a4fa0', '#123a7c'); A(97, (i) => L(c, [[i * 20, 0], [i * 20, H]], al('#ffffff', i % 5 ? 0.05 : 0.13), 1.5)); A(55, (i) => L(c, [[0, i * 20], [W, i * 20]], al('#ffffff', i % 5 ? 0.05 : 0.13), 1.5));
  const w = (p: Pt[], a = 0.9, l = 3.5) => L(c, p, al('#ffffff', a), l), n = FD.length, s = fr(t) * n, i0 = Math.floor(s), u = sm(s - i0, 0.45, 0.95), q = FD[i0].map((v, k) => lp(v, FD[(i0 + 1) % n][k], u)), pd = 16 + 10 * Math.sin(Math.PI * u);
  R(c, 120, 90, 1020, 900, 20, null, al('#ffffff', 0.55), 3); w([[120, 90], [1140, 990]], 0.07, 2); w([[1140, 90], [120, 990]], 0.07, 2); R(c, 180, 126, 300, 26, 13, null, al('#ffffff', 0.8), 3);
  FD.forEach((f, i) => { const on = i === i0 ? 1 - u : i === (i0 + 1) % n ? u : 0; R(c, f[0], f[1], f[2], f[3], i === 5 ? 50 : 12, al('#ffffff', 0.05 + 0.14 * on), al('#ffffff', 0.9), 3.5); if (i === 3) TX(c, f[0] + 28, f[1] + 34, [620 * (0.4 + 0.6 * on), 520 * (0.4 + 0.6 * on), 300 * (0.4 + 0.6 * on)], al('#ffffff', 0.55), 10, 46); else if (i === 4) { if (on > 0.5) IC(c, 'check', f[0] + 30, f[1] + 30, 20, '#ffe14d', 4); R(c, 270, 730, 360, 12, 6, al('#ffffff', 0.5)); } else if (i === 5) { R(c, f[0] + 80, f[1] + 44, 130, 13, 6, al('#ffffff', 0.9)); IC(c, 'arrow', f[0] + 256, f[1] + 50, 16, '#ffffff', 3); } else R(c, f[0] + 28, f[1] + f[3] / 2 - 6, f[2] * (0.25 + 0.3 * on), 12, 6, al('#ffffff', 0.55)); });
  [26, 16, 8].forEach((g, k) => R(c, q[0] - pd, q[1] - pd, q[2] + pd * 2, q[3] + pd * 2, 26, null, al('#ffe14d', [0.1, 0.18, 0.95][k]), g)); const dx = q[0] + q[2] / 2;
  const dim = (x0: number, y0: number, x1: number, y1: number) => { w([[x0, y0], [x1, y1]], 0.8, 2.5); const a = Math.atan2(y1 - y0, x1 - x0); for (const [x, y, b] of [[x0, y0, a], [x1, y1, a + Math.PI]]) { P(c, [[x, y], [x + Math.cos(b - 0.35) * 22, y + Math.sin(b - 0.35) * 22], [x + Math.cos(b + 0.35) * 22, y + Math.sin(b + 0.35) * 22]], '#ffffff'); } };
  dim(q[0], 1030, q[0] + q[2], 1030); w([[q[0], q[1] + q[3] + pd], [q[0], 1045]], 0.3, 2); w([[q[0] + q[2], q[1] + q[3] + pd], [q[0] + q[2], 1045]], 0.3, 2); dim(1215, q[1], 1215, q[1] + q[3]); w([[q[0] + q[2] + pd, q[1]], [1230, q[1]]], 0.3, 2); w([[q[0] + q[2] + pd, q[1] + q[3]], [1230, q[1] + q[3]]], 0.3, 2); R(c, 1246, q[1] + q[3] / 2 - 8, 60, 16, 8, '#ffe14d'); C(c, dx, 1030, 11, '#ffe14d');
  R(c, 1420, 640, 380, 350, 10, null, al('#ffffff', 0.5), 3); A(4, (i) => w([[1420, 710 + i * 70], [1800, 710 + i * 70]], 0.35, 2)); w([[1550, 640], [1550, 990]], 0.35, 2); A(5, (i) => { C(c, 1485, 675 + i * 70, 12, null, al('#ffffff', 0.7), 3); R(c, 1580, 669 + i * 70, 190 - (i * 47) % 90, 11, 5, al('#ffffff', 0.45)); }); R(c, 1440, 480, 160, 100, 14, null, al('#ffffff', 0.8), 3.5); IC(c, 'right', 1500, 530, 22, '#ffffff', 3.5); IC(c, 'right', 1530, 530, 22, '#ffffff', 3.5); w([[1560, 508], [1560, 552]], 0.9, 6); const kp = Math.max(0, Math.sin(Math.PI * u)); R(c, 1440, 480, 160, 100, 14, al('#ffe14d', 0.6 * kp)); GR(c, 0.06);
};

export const U0047FocusRingBlueprint: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
