import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Cendawan hutan dengan gelembung petunjuk timbul. Teknik: ilustrasi buku cerita. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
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
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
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

const M0 = [[330, 880, 1.15, '#e04a3c', 0], [760, 930, 0.8, '#f0a63a', 0.2], [1150, 870, 1.35, '#d8433f', 0.4], [1600, 920, 0.95, '#b86ad0', 0.6], [1380, 965, 0.5, '#f0a63a', 0.8]] as [number, number, number, string, number][];
const draw = (c: Ctx, t: number) => {
  BG(c, '#163f3a', '#2f6a4d', '#8fb867'); GL(c, 1000, 380, 900, '#fff2a8', 0.42); A(4, (i) => P(c, [[700 + i * 160, -20], [780 + i * 160, -20], [500 + i * 260, 900], [300 + i * 260, 900]], al('#fff6c0', 0.045 + 0.03 * os(t, 1, i * 0.25))));
  for (let l = 0; l < 3; l++) A(9 - l * 2, (i) => { const x = (i + 0.3 * l) * (230 + l * 70) - 30, w = 50 + l * 36; SM(c, [[x - w * 0.5, -60], [x - w * 0.4, 500], [x - w, 900 + l * 40], [x + w, 900 + l * 40], [x + w * 0.4, 500], [x + w * 0.5, -60]], true, ['#3f7a5a', '#2b5f4a', '#1b463b'][l]); if (l > 0) A(4, (k) => AR(c, x, 200 + k * 160, w * 0.2, 0.4, 2.2, al('#0e2a24', 0.4), 5)); });
  SM(c, [[-60, 1200], [-60, 830], [400, 790], [1000, 840], [1500, 790], [2000, 830], [2000, 1200]], true, '#4f8a4a');
  A(34, (i) => { const x = i * 60 - 10, y = 850 + Math.sin(i * 1.3) * 26; L(c, [[x, y + 40], [x + 10 + 5 * sn(t, 1, i * 0.07), y - 26 - (i % 4) * 12]], i % 2 ? '#3c7540' : '#6aa552', 9); });
  M0.slice().sort((a, b) => a[1] - b[1]).forEach((m, i) => { const [x, y, s, k, p] = m, o = kf(t, [[p + 0.02, 0], [p + 0.07, 1.12], [p + 0.1, 1], [p + 0.24, 1], [p + 0.3, 0]].map((v) => [fr(v[0]), v[1]]).sort((a, b) => a[0] - b[0])), b = 1 - 0.13 * pulse(t, fr(p + 0.03), 0.018) + 0.06 * pulse(t, fr(p + 0.065), 0.02), sw = 0.02 * sn(t, 1, p);
    SE(c, x, y + 10, 150 * s, 26 * s, 0.4, '#12301c'); T(c, x, y, sw, s, () => {
      PA(c, 'M-44 0C-50-90-32-170-30-200H30C32-170 50-90 44 0C20 14-20 14-44 0Z', LG(c, -44, 0, 44, 0, '#fff3dc', '#dcc09a')); PA(c, 'M-62-178C-30-150 30-150 62-178L40-196H-40Z', '#e8cfa8'); EL(c, 0, -196, 150, 30, '#a8783f'); A(15, (q) => L(c, [[-130 + q * 18.6, -194], [-52 + q * 7.4, -176]], al('#f4dcb4', 0.5), 3));
      PA(c, 'M-172-196C-168-330-80-392 0-392C80-392 168-330 172-196C100-172-100-172-172-196Z', LG(c, -120, -380, 120, -180, mx(k, '#ffffff', 0.3), k, mx(k, '#2a0a10', 0.35))); [[-90, -268, 27], [-16, -336, 30], [70, -286, 34], [6, -236, 21], [126, -224, 17], [-136, -216, 15]].forEach((q) => EL(c, q[0], q[1], q[2], q[2] * 0.82, '#fff6e6')); SM(c, [[-130, -290], [-98, -340], [-50, -368]], false, null, al('#ffffff', 0.5), 12);
    }, s * b);
    if (o > 0.02) T(c, x, y - 400 * s * b - 12 + 5 * sn(t, 3, p), sw * 2, o * (0.62 + s * 0.3), () => { R(c, -148, -154, 300, 130, 34, al('#0e2a24', 0.3)); P(c, [[-26, -40], [26, -40], [0, 2]], '#fffaf0'); R(c, -152, -164, 304, 132, 34, '#fffaf0'); C(c, -94, -98, 37, k); IC(c, ['star', 'leaf', 'heart', 'bolt', 'drop'][i], -94, -98, 19, '#fffaf0'); TX(c, -36, -122, [150, 104], '#5f7a63', 15, 32); });
  });
  A(26, (i) => { const x = (i * 311) % 1900, y = 300 + (i * 173) % 560; GL(c, x + 30 * sn(t, 1, i * 0.1), y + 24 * sn(t, 2, i * 0.17), 22, '#fff6a0', os(t, 3, i * 0.21)); });
  SM(c, [[-60, 1200], [-60, 1010], [500, 980], [1100, 1020], [1700, 975], [2000, 1010], [2000, 1200]], true, '#28583a'); A(30, (i) => T(c, i * 68, 1020, -1.57 + Math.sin(i * 2.1) * 0.6 + 0.05 * sn(t, 1, i * 0.1), 1, () => PA(c, 'M0 0C30-20 80-20 120 0C80 18 30 16 0 0Z', i % 2 ? '#1f4a33' : '#3d7748'))); GR(c, 0.08);
};

export const U0029MushroomTooltips: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
