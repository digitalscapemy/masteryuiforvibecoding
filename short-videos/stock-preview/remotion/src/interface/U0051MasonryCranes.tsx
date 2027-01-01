import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Layout kad masonry dibina oleh kren. Teknik: kartun industri. */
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
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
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

const COL = [[170, 120, 190], [130, 210, 140], [210, 150, 120], [140, 120, 220]], KC = ['#ff7a5c', '#3d8bf2', '#2fb98f', '#f6b93b', '#a06be8', '#ff9fb8'];
const draw = (c: Ctx, t: number) => {
  BG(c, '#a8dcf7', '#e6f6fb'); C(c, 1640, 190, 84, '#fff2b0'); A(5, (i) => { const x = fr(t + i * 0.21) * 2500 - 300, y = 110 + (i * 97) % 230; R(c, x, y, 210, 46, 23, al('#ffffff', 0.85)); C(c, x + 74, y, 44, al('#ffffff', 0.85)); C(c, x + 128, y + 4, 32, al('#ffffff', 0.85)); });
  A(11, (i) => { const h = 120 + (i * 73) % 210; R(c, i * 190 - 40, 900 - h, 150, h, 6, '#bfe0ee'); A(6, (k) => R(c, i * 190 - 22 + (k % 2) * 56, 920 - h + Math.floor(k / 2) * 46, 36, 22, 4, '#d8eef6')); }); R(c, 0, 890, W, 190, 0, '#d9b98a'); R(c, 0, 890, W, 14, 0, '#c29c68'); A(40, (i) => EL(c, (i * 211) % 1920, 930 + (i * 67) % 130, 16 + (i % 4) * 6, 6, al('#a67f4c', 0.5)));
  const x0 = 470, cw = 230, gp = 20, base = 884, S: number[][] = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) S.push([k, r]); const n = 12, f = fr(t) * 15, out = sm(f, 13.6, 14.9);
  R(c, x0 - 30, base, 4 * cw + 3 * gp + 60, 12, 4, '#8a95a0'); for (let i = 0; i < 5; i++) L(c, [[x0 - 10 + i * (cw + gp), base], [x0 - 10 + i * (cw + gp), 150]], al('#7e97a6', 0.35), 5); 
  const card = (k: number, r: number, x: number, y: number, h: number) => { const q = KC[(k * 2 + r * 3) % 6]; R(c, x + 6, y + 8, cw, h, 16, al('#23455a', 0.2)); R(c, x, y, cw, h, 16, '#ffffff'); R(c, x + 12, y + 12, cw - 24, h - 62, 10, LG(c, x, y, x + cw, y + h, mx(q, '#ffffff', 0.25), q)); if (h > 130) IC(c, ['photo', 'star', 'leaf', 'heart', 'play'][(k + r) % 5], x + cw / 2, y + (h - 50) / 2 + 6, 24, al('#ffffff', 0.9)); R(c, x + 16, y + h - 38, cw * 0.6, 11, 5, '#4a6273'); R(c, x + 16, y + h - 20, cw * 0.38, 8, 4, '#b9c9d2'); };
  const pos = (i: number) => { const [k, r] = S[i], h = COL[k][r]; let y = base - h; for (let j = 0; j < r; j++) y -= COL[k][j] + gp; return [x0 + k * (cw + gp), y, h]; };
  const act: number[][] = []; S.forEach(([k, r], i) => { const u = f - i * 1.08, p = pos(i); if (u <= 0) return; const q = sm(u, 0.1, 1.9); if (q < 1) { act.push([p[0] + cw / 2 + (1 - q) * (i % 2 ? 380 : -380) , lp(150, p[1], sm(u, 0.7, 1.9)), i]); } else OP(c, 1 - out, () => card(k, r, p[0], p[1] - out * 60 * (r + 1), p[2])); });
  const crane = (cx: number, d: number, ty: number, hx: number, hy: number) => { R(c, cx - 70, 872, 140, 26, 6, '#6b7a86'); for (let y = ty; y < 870; y += 56) { L(c, [[cx - 26, y], [cx + 26, y + 56]], '#d9981a', 7); L(c, [[cx + 26, y], [cx - 26, y + 56]], '#e8ab2a', 7); } L(c, [[cx - 28, ty], [cx - 28, 872]], '#f6b93b', 12); L(c, [[cx + 28, ty], [cx + 28, 872]], '#f6b93b', 12); const e = cx + d * 900, b = cx - d * 190; for (let i = 0; i < 16; i++) { const a = cx + d * (20 + i * 55); L(c, [[a, ty - 10], [a + d * 27, ty - 46], [a + d * 55, ty - 10]], '#e8ab2a', 6); } L(c, [[b, ty - 8], [e, ty - 8]], '#f6b93b', 13); L(c, [[cx, ty - 48], [e - d * 30, ty - 46]], '#f6b93b', 8); L(c, [[b, ty - 12], [cx, ty - 130], [e - d * 200, ty - 48]], '#8a6a22', 4); L(c, [[cx - 20, ty - 10], [cx, ty - 130], [cx + 20, ty - 10]], '#f6b93b', 10); R(c, b - (d > 0 ? 0 : 76), ty - 6, 76, 62, 6, '#6b7a86'); R(c, cx - 36 + d * 46, ty + 4, 72, 62, 10, '#ff7a5c'); R(c, cx - 24 + d * 52, ty + 14, 46, 30, 6, '#d5eef8'); R(c, hx - 30, ty - 4, 60, 20, 5, '#566772'); L(c, [[hx, ty + 10], [hx, hy - 34]], '#44535e', 4); };
  const s = (o: number) => { const q = act.find((a) => a[2] % 2 === o); return q ? [q[0], q[1]] : [o ? 1220 : 720, 240]; }, a = s(0), b = s(1); crane(330, 1, 150, cl(a[0], 420, 1180), a[1]); crane(1600, -1, 118, cl(b[0], 760, 1500), b[1]);
  act.forEach((q) => { const p = pos(q[2]), x = q[0] - cw / 2; L(c, [[x + 24, q[1]], [q[0], q[1] - 36], [x + cw - 24, q[1]]], '#44535e', 4); card(S[q[2]][0], S[q[2]][1], x, q[1], p[2]); C(c, q[0], q[1] - 36, 9, '#ff7a5c'); });
  A(4, (i) => { const x = 60 + i * 590; P(c, [[x - 24, 1010], [x + 24, 1010], [x + 7, 940], [x - 7, 940]], '#ff7a35'); R(c, x - 15, 968, 30, 12, 2, '#ffffff'); R(c, x - 32, 1006, 64, 12, 4, '#d9581f'); }); GR(c, 0.05); void n;
};

export const U0051MasonryCranes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.82) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
