import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta Gantt sebagai landasan selari, kereta api tugas ikut jadual. Teknik: peta metro flat. */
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
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#1f4a42', '#18403a'); A(140, (i) => { const x = (i * 173) % 1920, y = (i * 97) % 1080; L(c, [[x, y], [x + 9, y - 13]], al(i % 2 ? '#3f7a66' : '#2f6656', 0.5), 4); }); A(13, (i) => { const x = 200 + i * 135; L(c, [[x, 230], [x, 1040]], al('#ffffff', i % 4 ? 0.06 : 0.16), i % 4 ? 2 : 4); R(c, x - 26, 190, 52, i % 4 ? 9 : 14, 5, al('#ffffff', i % 4 ? 0.25 : 0.6)); });
  const n = 7, TK = [['#ffcf3f', 3, 1, 0], ['#ff7a5c', 4, 1, 0.55], ['#7fd6ff', 2, 2, 0.2], ['#ffffff', 5, 1, 0.8], ['#b69bff', 3, 1, 0.35], ['#9be36a', 2, 2, 0.62], ['#ff9fc4', 4, 1, 0.1]] as [string, number, number, number][]; for (let j = 0; j < n; j++) { const y = 290 + j * 110; R(c, 0, y - 24, W, 48, 0, al('#0e2c27', 0.55)); A(62, (i) => R(c, i * 32 - 4, y - 22, 13, 44, 2, '#7a5a3c')); for (const s of [-1, 1]) { L(c, [[0, y + s * 12 + 3], [W, y + s * 12 + 3]], al('#0a1f1b', 0.6), 6); L(c, [[0, y + s * 12], [W, y + s * 12]], '#cfd8dc', 5); } const sx = 335 + ((j * 405) % 1080); R(c, sx - 12 + 7, y - 54 + 9, 150, 26, 6, al('#0a1f1b', 0.4)); R(c, sx - 12, y - 54, 150, 26, 6, '#efe3c4'); R(c, sx - 12, y - 54, 150, 7, [6, 6, 0, 0], TK[j][0]); P(c, [[sx + 62, y - 70], [sx + 76, y - 56], [sx + 62, y - 42], [sx + 48, y - 56]], TK[j][0]); }
  TK.forEach((k, j) => { const y = 290 + j * 110, L0 = k[1] * 128 + 40, u = fr(t * k[2] + k[3]), stp = sm(u, 0, 0.4) * 0.5 + sm(u, 0.52, 1) * 0.5, x = lp(-L0 - 60, W + 60, stp); for (let q = 0; q < k[1]; q++) { const cx = x + q * 128, last = q === k[1] - 1; R(c, cx + 8, y - 21 + 12, 120, 46, 12, al('#061412', 0.5)); if (last) PA(c, `M${cx + 12} ${y - 23}H${cx + 92}Q${cx + 132} ${y - 23} ${cx + 138} ${y}Q${cx + 132} ${y + 23} ${cx + 92} ${y + 23}H${cx + 12}Q${cx} ${y + 23} ${cx} ${y + 11}V${y - 11}Q${cx} ${y - 23} ${cx + 12} ${y - 23}Z`, LG(c, 0, y - 23, 0, y + 23, mx(k[0], '#ffffff', 0.35), k[0], mx(k[0], '#000000', 0.2))); else R(c, cx, y - 23, 120, 46, 10, LG(c, 0, y - 23, 0, y + 23, mx(k[0], '#ffffff', 0.35), k[0], mx(k[0], '#000000', 0.2))); R(c, cx + 12, y - 11, last ? 70 : 96, 22, 6, al('#000000', 0.13)); if (last) { R(c, cx + 92, y - 15, 20, 30, 6, '#22343a'); GL(c, cx + 160, y, 70, '#fff6c0', 0.5); } else R(c, cx + 120, y - 5, 8, 10, 2, '#22343a'); } });
  const nx = 200 + 12 * 135 * fr(t); const o = Math.min(1, fr(t) * 12, (1 - fr(t)) * 12); OP(c, o, () => { L(c, [[nx, 216], [nx, 1046]], '#ff4f4f', 5); C(c, nx, 206, 15, '#ff4f4f'); }); R(c, 200, 84, 400, 32, 16, '#efe3c4'); R(c, 200, 134, 240, 14, 7, al('#efe3c4', 0.4)); GR(c, 0.07);
};

export const U0116GanttRailway: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
