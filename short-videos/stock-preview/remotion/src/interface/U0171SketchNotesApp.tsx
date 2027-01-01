import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App nota, stilus melukis gunung lalu kosong. Teknik: lakaran pensel. */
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
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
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
const SK = (c: Ctx, p: Pt[], k: Paint, w = 3, sd = 1, j = 4) => { for (let n = 0; n < 2; n++) { const q = mulberry32(sd * 17 + n), o: Pt[] = []; for (let i = 0; i < p.length - 1; i++) { const d = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), m = Math.max(1, Math.round(d / 70)); for (let s = i ? 1 : 0; s <= m; s++) o.push([lp(p[i][0], p[i + 1][0], s / m) + (q() - 0.5) * j, lp(p[i][1], p[i + 1][1], s / m) + (q() - 0.5) * j]); } L(c, o, k, w * (n ? 0.6 : 1)); } };

const S0: [Pt[], string, number][] = [[[[60, 560], [180, 380], [250, 300], [300, 350], [360, 250], [430, 360], [480, 330], [590, 560]], '#3a4250', 6], [[[250, 300], [262, 360], [290, 380], [284, 420]], '#3a4250', 4], [[[360, 250], [352, 310], [376, 346], [360, 400], [384, 440]], '#3a4250', 4], [[[325, 300], [345, 330], [362, 312], [382, 340], [398, 308]], '#5f8fd0', 5], [[[40, 580], [180, 566], [320, 584], [460, 564], [610, 580]], '#3a4250', 5], [[[120, 570], [120, 500], [92, 540], [120, 484], [148, 540], [120, 500]], '#3f8a5c', 5], [[[180, 566], [180, 510], [158, 546], [180, 494], [202, 546]], '#3f8a5c', 5], [[[520, 568], [520, 496], [490, 544], [520, 476], [550, 544], [520, 496]], '#3f8a5c', 5], [A(19, (i) => [480 + Math.cos(i / 18 * TAU) * 44, 190 + Math.sin(i / 18 * TAU) * 44]), '#e8963a', 6], [[[150, 210], [172, 196], [190, 212], [210, 194], [234, 208]], '#3a4250', 4], [[[90, 640], [200, 632], [300, 646], [420, 634]], '#5f8fd0', 4], [[[220, 690], [330, 682], [450, 694], [560, 684]], '#5f8fd0', 4]];
const LN = S0.map((s) => s[0].slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - s[0][i][0], p[1] - s[0][i][1]), 0) + 90), TT = LN.reduce((a, b) => a + b, 0), cut = (s: Pt[], d: number) => { const o = [s[0]]; for (let i = 1; i < s.length && d > 0; i++) { const l = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]), u = Math.min(1, d / l); o.push([lp(s[i - 1][0], s[i][0], u), lp(s[i - 1][1], s[i][1], u)]); d -= l; } return o; };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#f3e9d8', '#e6d6bb', '#d6c19e'); c.fillRect(0, 0, W, H); A(14, (i) => SM(c, A(12, (q) => [q * 180 - 30, i * 82 + Math.sin(q * 0.9 + i) * 9]), false, null, al('#a8895a', 0.1), 5)); const X = 860, Y = 70; SH(c, X - 20 + 10, Y - 20 + 34, 760, 980, 56, 46, 0.4, '#5a4320'); R(c, X - 20, Y - 20, 760, 980, 56, LG(c, X, Y, X + 700, Y + 940, '#4a5060', '#22262f')); R(c, X, Y, 720, 940, 38, '#fffdf6'); CP(c, () => c.roundRect(X, Y, 720, 940, 38), () => { for (let j = 0; j < 30; j++) for (let i = 0; i < 24; i++) { c.fillStyle = '#e5dcc6'; c.fillRect(X + 18 + i * 30, Y + 110 + j * 30, 3, 3); } R(c, X, Y, 720, 84, 0, '#f6eedd'); IC(c, 'left', X + 44, Y + 42, 12, '#8a7a58', 4); R(c, X + 80, Y + 32, 190, 20, 10, '#8a7a58'); ['#3a4250', '#5f8fd0', '#3f8a5c', '#e8963a'].forEach((k, i) => C(c, X + 480 + i * 54, Y + 42, 17, k)); });
  const u = fr(t), fd = 1 - sm(u, 0.84, 0.95); let d = cl((u - 0.03) / 0.72) * TT, tip: Pt = [780, 700], on = false; const rs: Pt = [800, 560]; T(c, X + 32, Y + 130, 0, 1.02, () => S0.forEach(([s, k, w], i) => { if (d > 0) { const q = cut(s, d); OP(c, fd, () => { SK(c, q, al(k, 0.85), w, i + 2, 3); if (i === 0 && d > LN[0]) A(12, (m) => SK(c, [[300 + m * 11, 368 + (m % 3) * 20 + Math.abs(m - 6) * 12], [286 + m * 11, 430 + (m % 3) * 20 + Math.abs(m - 6) * 12]], al('#3a4250', 0.25), 4, m + 40, 3)); }); if (d < LN[i]) { on = true; const L0 = LN[i] - 90, e = q[q.length - 1]; if (d <= L0) tip = e; else { const nx = S0[i + 1] ? S0[i + 1][0][0] : rs, v = (d - L0) / 90; tip = [lp(e[0], nx[0], v), lp(e[1], nx[1], v) - 20 * Math.sin(Math.PI * v)]; } } } d -= LN[i]; })); if (!on) { const e = u < 0.1 ? S0[0][0][0] : rs, v = u < 0.1 ? sm(u, 0, 0.03) : 1; tip = [lp(rs[0], e[0], v), lp(rs[1], e[1], v)]; }
  const px = X + 32 + tip[0] * 1.02, py = Y + 130 + tip[1] * 1.02, pen = (ox: number, oy: number, s: boolean) => T(c, px + ox, py + oy, -0.8 + 0.02 * sn(t, 30), 1, () => { const z = (k: Paint) => (s ? al('#3a2a10', 0.2) : k); P(c, [[0, 0], [46, -13], [46, 13]], z('#3a4250')); R(c, 44, -17, 470, 34, [4, 17, 17, 4], z(LG(c, 0, -17, 0, 17, '#ffffff', '#e5e7ec', '#b5bac4'))); if (!s) { R(c, 110, -10, 76, 9, 4, '#c3c8d2'); R(c, 440, -17, 12, 34, 0, '#8f97a5'); } }); pen(26, 40, true); pen(0, 0, false); R(c, 200, 420, 360, 26, 13, al('#8a7a58', 0.4)); TX(c, 200, 476, [300, 260, 180], al('#8a7a58', 0.2), 14, 36); GR(c, 0.08);
};

export const U0171SketchNotesApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, (t + 0.74) % 1);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
