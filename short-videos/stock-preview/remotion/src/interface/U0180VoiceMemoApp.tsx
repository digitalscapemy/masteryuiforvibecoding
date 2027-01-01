import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App memo suara, bentuk gelombang mengalir dan pita kecil berputar. Teknik: UI gelap. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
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

const AM = (x: number) => 0.14 + 0.5 * Math.abs(Math.sin(x * TAU * 3 + 1) * Math.sin(x * TAU * 7)) + 0.3 * Math.abs(Math.sin(x * TAU * 19 + 2)) * (0.4 + 0.6 * Math.sin(x * TAU * 2) ** 2) + 0.12 * Math.abs(Math.sin(x * TAU * 41));
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#1b1c21', '#121317', '#0b0b0e'); c.fillRect(0, 0, W, H); GL(c, 1180, 560, 900, '#ff3b3b', 0.13); const X = 1180, Y = 540, pw = 500; A(60, (i) => { const x = i * 33 - 10, u = fr((x - X) / 3600 + t), h = AM(u) * 420, d = Math.abs(x - X) / 900; R(c, x - 6, Y - h / 2, 12, h, 6, al(x < X ? '#ff4b45' : '#ffffff', (x < X ? 0.3 : 0.08) * (1 - d * 0.7))); });
  SE(c, X + 20, 1030, 330, 36, 0.6); R(c, X - pw / 2 - 18, 50, pw + 36, 966, 78, LG(c, X - 260, 50, X + 260, 1010, '#4a4c55', '#1f2026', '#33353d')); R(c, X - pw / 2, 68, pw, 930, 62, '#0c0c10'); CP(c, () => c.roundRect(X - pw / 2, 68, pw, 930, 62), () => { const x0 = X - pw / 2; R(c, X - 34, 88, 68, 12, 6, '#26272e'); R(c, x0 + 44, 130, 190, 26, 13, '#ffffff'); R(c, x0 + 44, 172, 120, 13, 6, '#4a4c55'); const ry = 300; R(c, x0 + 44, 222, pw - 88, 170, 30, '#17181d'); [[-96, 1], [96, 1]].forEach(([d]) => { const r = d < 0 ? 62 : 46; C(c, X + d, ry + 6, r, '#26272e'); C(c, X + d, ry + 6, r, null, '#ff4b45', 4); T(c, X + d, ry + 6, -t * TAU * 3, 1, () => { A(3, (i) => T(c, 0, 0, (i / 3) * TAU, 1, () => { PA(c, `M-9 ${-r * 0.3}L-13 ${-r * 0.78}A${r * 0.8} ${r * 0.8} 0 0 1 13 ${-r * 0.78}L9 ${-r * 0.3}Z`, '#3a3c45'); })); C(c, 0, 0, 13, '#ffffff'); }); }); L(c, [[X - 96 - 55, ry + 36], [X - 60, ry + 82], [X + 60, ry + 82], [X + 96 + 42, ry + 30]], '#ff4b45', 3); R(c, X - 14, ry + 70, 28, 22, 5, '#ffffff');
    for (let i = -20; i < 21; i++) { const o = fr(t * 90) * 0, x = X + i * 14 + o, w = ((x - X) / 14) * 0.004, sh = 0; void sh; const h = AM(fr(w + t)) * 250; R(c, x - 4, 560 - h / 2, 8, h, 4, i < 0 ? '#ff4b45' : al('#ffffff', 0.28)); } A(18, (i) => { const x = X + (i - 9) * 30 - fr(t * 14) * 30; R(c, x, 716, 3, i % 4 ? 12 : 22, 1, '#3a3c45'); }); L(c, [[X, 424], [X, 700]], '#ffffff', 4); C(c, X, 422, 9, '#ffffff'); C(c, X, 702, 9, '#ffffff'); c.fillStyle = LG(c, x0, 0, x0 + 90, 0, '#0c0c10', al('#0c0c10', 0)); c.fillRect(x0, 420, 90, 320); c.fillStyle = LG(c, x0 + pw - 90, 0, x0 + pw, 0, al('#0c0c10', 0), '#0c0c10'); c.fillRect(x0 + pw - 90, 420, 90, 320); const p = os(t, 5); C(c, X, 860, 84 + 14 * p, al('#ff4b45', 0.18 * (1 - p * 0.6))); C(c, X, 860, 70, null, '#ffffff', 6); C(c, X, 860, 55, '#ff4b45'); R(c, X - 20, 840, 40, 40, 9, '#ffffff'); C(c, X - 152, 860, 36, '#1f2026'); IC(c, 'flag', X - 150, 860, 15, '#ffffff'); C(c, X + 152, 860, 36, '#1f2026'); IC(c, 'check', X + 152, 860, 16, '#ffffff', 4); });
  C(c, 190, 440, 13, mx('#5a1f1f', '#ff4b45', os(t, 5))); R(c, 222, 427, 260, 26, 13, '#ffffff'); TX(c, 178, 486, [380, 320, 240], al('#ffffff', 0.15), 14, 36); GR(c, 0.05);
};

export const U0180VoiceMemoApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
