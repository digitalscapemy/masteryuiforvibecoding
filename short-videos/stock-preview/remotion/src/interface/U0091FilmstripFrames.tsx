import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Jalur filem dengan kad layout melalui projektor. Teknik: vintaj lukis. */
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const ICS: Record<string, string> = {check: 'M-8 0L-2.500 6L8-6', plus: 'M0-8V8M-8 0H8', minus: 'M-8 0H8', x: 'M-6-6L6 6M6-6L-6 6', search: 'M8 8L3.500 3.500M-1.500-7A5.500 5.500 0 1 0-1.500 4A5.500 5.500 0 1 0-1.500-7', right: 'M-3-7L4 0L-3 7', left: 'M3-7L-4 0L3 7', down: 'M-7-3L0 4L7-3', up: 'M-7 3L0-4L7 3', menu: 'M-8-6H8M-8 0H8M-8 6H8', arrow: 'M-8 0H8M2-6L8 0L2 6', sun: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-7M0 9V7M-9 0H-7M9 0H7M-6-6L-5-5M6 6L5 5M6-6L5-5M-6 6L-5 5', mic: 'M0-9A3 3 0 0 0-3-6V-1A3 3 0 0 0 3-1V-6A3 3 0 0 0 0-9M-6-2C-6 7 6 7 6-2M0 5V9M-4 9H4', gear: 'M0-4A4 4 0 1 0 0 4A4 4 0 1 0 0-4M0-9V-6M0 9V6M-9 0H-6M9 0H6M-6.400-6.400L-4.200-4.200M6.400 6.400L4.200 4.200M6.400-6.400L4.200-4.200M-6.400 6.400L-4.200 4.200'};
const IC = (c: Ctx, n: string, x: number, y: number, s: number, k: Paint, w = 2.4, rot = 0) => T(c, x, y, rot, s / 10, () => (ICD[n] ? PA(c, ICD[n], k) : PA(c, ICS[n], null, k, w)));

const KC = ['#e0a04a', '#c9653a', '#7d9a7a', '#d9b87a', '#8f5a3a'];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#2b1c12', '#1c120b', '#0e0805'); c.fillRect(0, 0, W, H); GL(c, 1240, 640, 900, '#ffb65a', 0.3); P(c, [[1180, 560], [1180, 720], [-60, 190], [-60, -240]], LG(c, 1180, 640, 0, 0, al('#ffe0a0', 0.3 + 0.05 * sn(t, 30)), al('#ffe0a0', 0))); A(36, (i) => { const u = fr(t + i * 0.31), x = 1100 - ((i * 89) % 1000), y = 600 - (1180 - x) * 0.42 + 90 * Math.sin(i * 2.1) * ((1180 - x) / 1000) + 20 * sn(t, 1, i * 0.1); C(c, x, y, 1.5 + (i % 3) * 1.3, al('#fff0c8', 0.6 * Math.sin(Math.PI * u))); });
  const reel = (x: number, y: number, r: number, d: number) => { SE(c, x + 24, y + 40, r * 1.1, r * 1.08, 0.6); C(c, x, y, r, LG(c, x - r, y - r, x + r, y + r, '#a57a44', '#5f4020', '#3a2510')); C(c, x, y, r * 0.95, null, '#d9ab66', 5); T(c, x, y, d * t * TAU, 1, () => { A(5, (i) => T(c, 0, 0, (i / 5) * TAU, 1, () => { C(c, r * 0.58, 0, r * 0.25, '#150c06'); C(c, r * 0.58, 0, r * 0.25, null, '#d9ab66', 4); })); A(5, (i) => T(c, 0, 0, (i / 5 + 0.1) * TAU, 1, () => C(c, r * 0.82, 0, 8, '#d9ab66'))); C(c, 0, 0, r * 0.2, '#d9ab66'); P(c, ST(0, 0, r * 0.13, 3, 0.5), '#3a2510'); }); AR(c, x, y, r * 0.88, 3.5, 4.5, al('#ffffff', 0.25), 8); }; reel(1640, 240, 190, 2); reel(1690, 830, 150, 2);
  const st = 300, off = fr(t * 4) * st, path = (d: number) => { const y = 640 + 50 * Math.sin(d / 330 + 1) * sm(Math.abs(d - 1230), 120, 500), y2 = 640 + 50 * Math.sin((d + 8) / 330 + 1) * sm(Math.abs(d + 8 - 1230), 120, 500); return [d, y, Math.atan2(y2 - y, 8)]; }; const fh = 250, band = (o: number, k: string) => { const a = A(66, (i) => { const p = path(-60 + i * 31); return [p[0], p[1] - fh / 2 - o]; }), b = A(66, (i) => { const p = path(-60 + (65 - i) * 31); return [p[0], p[1] + fh / 2 + o]; }); P(c, [...a, ...b], k); }; T(c, 12, 30, 0, 1, () => band(4, al('#000000', 0.45))); band(0, '#22150c');
  for (let i = -1; i < 8; i++) { const d = i * st + off + 80, p = path(d), idx = (((i - Math.floor(t * 4 + 1e-9)) % 5) + 5) % 5, v = (((i - Math.floor(t * 4 + 1e-9)) % 4) + 4) % 4, gl = Math.exp(-(((d - 1230) / 130) ** 2)); T(c, p[0], p[1], p[2], 1, () => { R(c, -132, -88, 264, 176, 12, mx(mx('#f2dcae', '#a8834f', 0.45), '#fff8e0', gl)); const k = mx(mx(KC[v], '#3a2210', 0.35), KC[v], gl); void idx; if (v === 0) { R(c, -112, -68, 224, 70, 6, k); TX(c, -112, 20, [150, 190, 110], al('#3a2210', 0.6), 11, 21); } else if (v === 1) { R(c, -112, -68, 90, 136, 6, k); TX(c, -4, -60, [110, 90, 110, 70, 100], al('#3a2210', 0.6), 11, 28); } else if (v === 2) A(6, (q) => R(c, -112 + (q % 3) * 78, -68 + Math.floor(q / 3) * 72, 68, 62, 6, q % 2 ? k : al('#3a2210', 0.4))); else { C(c, 0, -14, 46, k); IC(c, 'play', 4, -14, 20, '#fff8e0'); R(c, -80, 46, 160, 11, 5, al('#3a2210', 0.6)); } A(6, (q) => { for (const s of [-1, 1]) R(c, -140 + q * 50, s * 107 - 8, 24, 16, 4, '#f2dcae'); }); }); }
  R(c, 1120, 430, 220, 76, 12, LG(c, 0, 430, 0, 506, '#b98a4c', '#5f4020')); R(c, 1120, 774, 220, 76, 12, LG(c, 0, 774, 0, 850, '#8a6434', '#3a2510')); R(c, 1104, 480, 30, 320, 8, LG(c, 1104, 0, 1134, 0, '#d9ab66', '#5f4020')); R(c, 1326, 480, 30, 320, 8, LG(c, 1326, 0, 1356, 0, '#a57a44', '#3a2510')); GL(c, 1230, 640, 260, '#fff0c0', 0.5 + 0.06 * sn(t, 30)); GR(c, 0.13);
};

export const U0091FilmstripFrames: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
