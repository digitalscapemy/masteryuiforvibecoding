import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pas acara keluar dari telefon, sinar imbasan lalu. Teknik: flat gradien. */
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
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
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
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#2a1068', '#6a1f9a', '#d93f8f'); c.fillRect(0, 0, W, H); A(6, (i) => { const x = 200 + i * 320, a = Math.PI / 2 + 0.34 * sn(t, 1, i * 0.17); P(c, [[x, -30], [x + Math.cos(a - 0.1) * 1400, -30 + Math.sin(a - 0.1) * 1400], [x + Math.cos(a + 0.1) * 1400, -30 + Math.sin(a + 0.1) * 1400]], LG(c, x, 0, x + Math.cos(a) * 1200, 1200, al(['#ffe08a', '#ff9ad0', '#9fd0ff'][i % 3], 0.34), al('#ffffff', 0))); }); A(44, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.137), x = (i * 197) % 1920 + 30 * Math.sin(u * 9 + i); T(c, x, u * 1180 - 50, u * 12 + i, 1, () => R(c, -9, -6, 18, 12, 2, al(['#ffe08a', '#ffffff', '#ff9ad0', '#8fe0ff'][i % 4], 0.75)), Math.cos(u * 20 + i) * 0.6 + 0.4); });
  const X = 1240, e = kf(t, [[0.03, 0], [0.24, 1], [0.7, 1], [0.92, 0]]), ok = kf(t, [[0.5, 0], [0.56, 1], [0.7, 1], [0.78, 0]]); SE(c, X + 20, 1030, 320, 34, 0.5, '#14063a'); const ty = lp(300, -10, e); T(c, X, ty, 0, 1, () => { const w = 360, h = 620; c.beginPath(); c.moveTo(-w / 2 + 34, 0); c.lineTo(w / 2 - 34, 0); c.arcTo(w / 2, 0, w / 2, 34, 34); c.lineTo(w / 2, 348); c.arc(w / 2, 376, 28, -Math.PI / 2, Math.PI / 2, true); c.lineTo(w / 2, h); c.lineTo(-w / 2, h); c.lineTo(-w / 2, 404); c.arc(-w / 2, 376, 28, Math.PI / 2, -Math.PI / 2, true); c.lineTo(-w / 2, 34); c.arcTo(-w / 2, 0, -w / 2 + 34, 0, 34); c.closePath(); c.fillStyle = LG(c, -180, 0, 180, 620, '#ffffff', '#fff0f8'); c.fill(); R(c, -w / 2 + 24, 24, w - 48, 200, 22, LG(c, -150, 24, 150, 224, '#ffb84a', '#ff5f8f', '#7a3ff0')); A(9, (i) => { const hh = 34 + 84 * Math.abs(Math.sin(i * 1.1 + TAU * t * 3)); R(c, -132 + i * 30, 206 - hh, 20, hh, 8, al('#ffffff', 0.8)); }); R(c, -w / 2 + 28, 250, 210, 26, 13, '#3a1a7a'); R(c, -w / 2 + 28, 292, 150, 14, 7, '#d3c3ea'); R(c, 60, 292, 90, 14, 7, '#d3c3ea'); A(14, (i) => R(c, -142 + i * 21, 372, 11, 7, 3, '#cdbbe6')); const q = mulberry32(5); A(9, (j) => A(9, (i) => { const f = (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5); if (!f && q() > 0.48) R(c, -63 + i * 14, 428 + j * 14, 13, 13, 2, '#3a1a7a'); })); [[-63, 428], [21, 428], [-63, 512]].forEach(([x, y]) => { R(c, x, y, 41, 41, 6, '#3a1a7a'); R(c, x + 7, y + 7, 27, 27, 4, '#ffffff'); R(c, x + 13, y + 13, 15, 15, 3, '#3a1a7a'); }); });
  const sy = ty + 428 + 64 * (1 - Math.cos(TAU * t * 5)), so = sm(e, 0.95, 1) * (1 - ok); OP(c, so, () => { c.fillStyle = LG(c, 0, sy - 46, 0, sy + 46, al('#35f0c0', 0), al('#35f0c0', 0.35), al('#35f0c0', 0)); c.fillRect(X - 220, sy - 46, 440, 92); L(c, [[X - 220, sy], [X + 220, sy]], '#35f0c0', 6); }); if (ok > 0) { C(c, X, ty + 491, 84 * ok, '#1fc98f'); OP(c, ok, () => IC(c, 'check', X, ty + 491, 40, '#ffffff', 4.5)); C(c, X, ty + 491, 84 + 60 * ok, null, al('#1fc98f', 0.5 * (1 - ok)), 8); }
  const py = 470; PH(c, X - 225, py + 150, 450, 620, '#1c0a4a', LG(c, 0, 0, 0, 560, '#3a1a86', '#22104f'), () => { c.fillStyle = '#12062f'; c.fillRect(0, 0, 450, 54); c.fillStyle = LG(c, 0, 54, 0, 110, al('#000000', 0.5), al('#000000', 0)); c.fillRect(0, 54, 450, 56); R(c, 40, 130, 210, 26, 13, '#ffffff'); R(c, 40, 174, 140, 14, 7, al('#ffffff', 0.4)); A(3, (i) => { R(c, 40, 220 + i * 84, 370, 66, 20, al('#ffffff', 0.1)); C(c, 78, 253 + i * 84, 19, ['#ffb84a', '#ff5f8f', '#35f0c0'][i]); R(c, 114, 242 + i * 84, 190 - i * 34, 12, 6, al('#ffffff', 0.7)); }); }, 16, 56); R(c, X - 195, py + 172, 390, 15, 7, '#05020f'); P(c, [[X - 180, py + 179], [X + 180, py + 179], [X + 180, py + 120], [X - 180, py + 120]], al('#14063a', 0)); CP(c, () => c.rect(X - 260, py + 100, 520, 78), () => R(c, X - 241, py + 134, 482, 140, 72, 'rgba(0,0,0,0)')); GR(c, 0.05);
};

export const U0182EventPassApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
