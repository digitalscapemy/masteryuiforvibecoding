import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Panel dashboard lengkap mod gelap, carta kemas kini berperingkat. Teknik: UI gelap. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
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
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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

const r0 = mulberry32(3), HS = A(8, () => [r0(), r0(), r0()]), ny = (x: number, t: number, o: number) => 0.5 + 0.2 * Math.sin(TAU * (x * 1 - t) + o) + 0.13 * Math.sin(TAU * (x * 3 - t * 2) + o * 2) + 0.07 * Math.sin(TAU * (x * 6 - t * 3) + o);
const draw = (c: Ctx, t: number) => {
  BG(c, '#0d1222', '#0a0e1b'); const cd = (x: number, y: number, w: number, h: number) => { R(c, x, y, w, h, 24, LG(c, x, y, x, y + h, '#18203a', '#131a30')); R(c, x + 1, y + 1, w - 2, h - 2, 23, null, al('#8fa4ff', 0.1), 2); R(c, x + 28, y + 28, 120, 14, 7, al('#ffffff', 0.55)); R(c, x + 28, y + 52, 76, 9, 4, al('#ffffff', 0.18)); };
  R(c, 0, 0, 104, H, 0, '#11172b'); R(c, 28, 30, 48, 48, 14, LG(c, 28, 30, 76, 78, '#2ee6c5', '#7c5cff')); ['home', 'bars', 'chat', 'bell', 'photo', 'gear'].forEach((k, i) => { if (i === 1) R(c, 20, 130 + i * 86 - 28, 64, 56, 16, al('#7c5cff', 0.25)); IC(c, k, 52, 130 + i * 86, 15, i === 1 ? '#a892ff' : '#566084', 3); });
  A(4, (i) => { const x = 136 + i * 446, k = ['#2ee6c5', '#7c5cff', '#ff7aa8', '#ffc35a'][i]; cd(x, 32, 420, 170); R(c, x + 28, 92, 150 + 50 * sn(t, 1, i * 0.2), 30, 10, k); R(c, x + 28, 142, 90, 12, 6, al(k, 0.35)); const p = A(21, (j) => [x + 230 + j * 8.4, 168 - 92 * ny(j / 20 * 0.6, t, HS[i][0] * 6)]); P(c, [...p, [x + 398, 176], [x + 230, 176]], LG(c, 0, 80, 0, 176, al(k, 0.35), al(k, 0))); L(c, p, k, 4); });
  cd(136, 232, 1120, 480); A(5, (i) => L(c, [[168, 340 + i * 78], [1226, 340 + i * 78]], al('#ffffff', 0.06), 2)); [['#7c5cff', 2.1, 0.75], ['#2ee6c5', 0.3, 1]].forEach(([k, o, a], n) => { const p = A(107, (j) => [168 + j * 10, 660 - 330 * ny(j / 106, t, o as number) * (a as number)]); P(c, [...p, [1228, 668], [168, 668]], LG(c, 0, 330, 0, 668, al(k as string, 0.38), al(k as string, 0))); L(c, p, al(k as string, 0.25), 14); L(c, p, k as string, 5); if (n) { const h = Math.floor(30 + 60 * os(t, 1)), q = p[h]; L(c, [[q[0], 330], [q[0], 668]], al('#ffffff', 0.25), 2); C(c, q[0], q[1], 20, al('#2ee6c5', 0.25)); C(c, q[0], q[1], 9, '#ffffff'); R(c, q[0] - 60, q[1] - 76, 120, 46, 12, '#2a3560'); R(c, q[0] - 40, q[1] - 58, 80, 10, 5, '#ffffff'); } });
  cd(1286, 232, 594, 480); const seg = [0.42 + 0.06 * sn(t), 0.28 + 0.04 * sn(t, 1, 0.3), 0.18]; let a = -Math.PI / 2; [...seg, 1 - seg[0] - seg[1] - seg[2]].forEach((s, i) => { const b = a + s * TAU; AR(c, 1490, 496, 118, a + 0.07, b - 0.07, ['#2ee6c5', '#7c5cff', '#ff7aa8', '#ffc35a'][i], 40); a = b; }); R(c, 1448, 480, 84, 18, 9, '#ffffff'); R(c, 1462, 508, 56, 10, 5, al('#ffffff', 0.3)); A(4, (i) => { C(c, 1676, 400 + i * 62, 9, ['#2ee6c5', '#7c5cff', '#ff7aa8', '#ffc35a'][i]); R(c, 1698, 394 + i * 62, 100 - i * 12, 12, 6, al('#ffffff', 0.4)); });
  cd(136, 742, 720, 306); A(18, (i) => { const h = 40 + 150 * ny(i / 18, t * 1, 1.2), h2 = 30 + 100 * ny(i / 18, t, 4); R(c, 170 + i * 37, 1018 - h, 13, h, 6, '#7c5cff'); R(c, 186 + i * 37, 1018 - h2, 13, h2, 6, '#2ee6c5'); }); cd(886, 742, 480, 306); A(5, (j) => A(12, (i) => R(c, 918 + i * 35, 836 + j * 37, 29, 30, 7, mx('#1e2747', '#2ee6c5', os(t, 1, i * 0.09 + j * 0.17) ** 1.6)))); cd(1396, 742, 484, 306); A(4, (i) => { const y = 838 + i * 50; C(c, 1442, y, 15, mx('#26305a', ['#2ee6c5', '#ff7aa8', '#ffc35a', '#7c5cff'][i], 0.8)); R(c, 1474, y - 12, 130, 10, 5, al('#ffffff', 0.45)); R(c, 1474, y + 5, 340, 8, 4, al('#ffffff', 0.08)); R(c, 1474, y + 5, 340 * (0.45 + 0.35 * sn(t, 1, i * 0.27)), 8, 4, ['#2ee6c5', '#ff7aa8', '#ffc35a', '#7c5cff'][i]); }); GR(c, 0.03);
};

export const U0101NightAnalytics: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
