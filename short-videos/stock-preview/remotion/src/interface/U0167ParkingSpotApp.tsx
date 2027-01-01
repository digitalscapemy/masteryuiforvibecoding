import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** App cari parkir, kereta masuk petak yang bertukar hijau. Teknik: flat vector. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const car = (c: Ctx, x: number, y: number, a: number, k: string, lt = 0) => { T(c, x + 9, y + 13, a, 1, () => R(c, -46, -92, 92, 184, 30, al('#10161c', 0.4))); T(c, x, y, a, 1, () => { if (lt > 0) for (const s of [-1, 1]) { c.fillStyle = LG(c, 0, -90, 0, -290, al('#fff3b0', 0.5 * lt), al('#fff3b0', 0)); c.beginPath(); c.moveTo(s * 30 - 10, -88); c.lineTo(s * 30 + 10, -88); c.lineTo(s * 30 + 50, -290); c.lineTo(s * 30 - 50, -290); c.closePath(); c.fill(); } for (const s of [-1, 1]) { R(c, s * 46 - 6, -62, 12, 34, 5, '#15181c'); R(c, s * 46 - 6, 34, 12, 34, 5, '#15181c'); } R(c, -46, -92, 92, 184, 30, LG(c, -46, 0, 46, 0, mx(k, '#ffffff', 0.25), k, mx(k, '#000000', 0.2))); PA(c, 'M-36-34C-24-50 24-50 36-34L30-6H-30Z', '#2a3a48'); PA(c, 'M-32 62C-20 72 20 72 32 62L28 40H-28Z', '#2a3a48'); R(c, -31, -6, 62, 46, 8, mx(k, '#ffffff', 0.16)); for (const s of [-1, 1]) { R(c, s * 30 - 10, -90, 20, 11, 5, '#fff6c8'); R(c, s * 30 - 10, 80, 20, 9, 4, '#ff5a4a'); } }); };
const draw = (c: Ctx, t: number) => {
  BG(c, '#5a626b', '#4d555e'); A(260, (i) => C(c, (i * 193) % 1920, (i * 307) % 1080, 2 + (i % 3), al(i % 2 ? '#ffffff' : '#20262c', 0.1))); const X = (i: number) => 150 + i * 138, KC = ['#4f8fd9', '#f2f4f6', '', '#f0b53a', '#6b7682', '#3fa57a', '#e5e9ee', '#4f8fd9']; R(c, 0, 0, 1240, 34, 0, '#6fae5f'); R(c, 0, 1046, 1240, 34, 0, '#6fae5f'); const u = fr(t), pk = sm(u, 0.36, 0.4) * (1 - sm(u, 0.62, 0.66)), hl = mx('#36d07f', '#ff6a5a', pk); for (let r = 0; r < 2; r++) { for (let i = 0; i <= 8; i++) { const x = X(i) - 69; L(c, [[x, r ? 800 : 50], [x, r ? 1030 : 280]], '#f4f6f8', 7); } } R(c, X(2) - 62, 54, 124, 226, 8, al(hl, 0.55)); R(c, X(2) - 62, 54, 124, 226, 8, null, hl, 7); A(8, (i) => { if (i !== 2) car(c, X(i), 168, i % 2 ? Math.PI : 0, KC[i]); if (i !== 5) car(c, X(7 - i), 914, i % 2 ? 0 : Math.PI, KC[(i + 3) % 8] || '#e5775a'); }); A(7, (i) => { const x = lp(-80, 1240, fr(i / 7)); P(c, [[x, 530], [x + 50, 530], [x + 50, 518], [x + 82, 540], [x + 50, 562], [x + 50, 550], [x, 550]], al('#ffffff', 0.4)); });
  const pth = (v: number): Pt => { const P0: Pt[] = [[-240, 600], [-240, 600], [60, 600], [330, 598], [X(2), 480], [X(2), 330], [X(2), 168], [X(2), 168]], f = v * 5 + 1, i = Math.min(5, Math.floor(f)), w = f - i, [a, b, d, e] = [P0[i - 1], P0[i], P0[i + 1], P0[Math.min(7, i + 2)]], cr = (k: number) => 0.5 * (2 * b[k] + (d[k] - a[k]) * w + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * w * w + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * w ** 3); return [cr(0), cr(1)]; }, v = u < 0.5 ? sm(u, 0.02, 0.4) : 1 - sm(u, 0.6, 0.98), p = pth(v * 0.998), q = pth(Math.min(0.998, v + 0.012)), z = pth(Math.max(0, v - 0.012)), a = v > 0.985 ? 0 : Math.atan2(q[1] - z[1], q[0] - z[0]) + Math.PI / 2; A(13, (i) => { const k = pth((i + 0.5) / 13.5); if ((i + 0.5) / 13.5 > v && u < 0.5) C(c, k[0], k[1], 9 * sm(u, 0, 0.06), '#36d07f'); }); car(c, p[0], p[1], a, '#e8442f', sm(u, 0.02, 0.08) * (1 - sm(u, 0.36, 0.42)));
  c.fillStyle = '#f4f6f8'; R(c, 1240, 0, 700, H, 0, LG(c, 1240, 0, W, H, '#eaf6ef', '#cfe8da')); SE(c, 1590, 1000, 260, 30, 0.3, '#1f4a35'); T(c, 1580, 520, 0.04, 1, () => PH(c, -200, -400, 400, 810, '#1f3a30', '#f7fbf8', () => { R(c, 0, 0, 400, 480, 0, '#dcebdf'); A(4, (i) => { R(c, 0, 90 + i * 112, 400, 26, 0, '#ffffff'); R(c, 50 + i * 104, 0, 24, 480, 0, '#ffffff'); }); [[96, 160, 0], [226, 270, 1], [310, 130, 0], [150, 390, 0]].forEach(([x, y, m]) => { const b = m ? 8 * Math.abs(sn(t, 2)) : 0; T(c, x, y - b, 0, m ? 3.6 : 2.4, () => { PA(c, 'M0 10C-9-2-10-6-10-9A10 10 0 0 1 10-9C10-6 9-2 0 10Z', m ? hl : '#9fb8a8'); C(c, 0, -9, 4.2, '#ffffff'); }); }); R(c, 24, 500, 352, 284, 34, '#ffffff'); R(c, 52, 532, 170, 24, 12, '#1f3a30'); R(c, 52, 572, 110, 13, 6, '#c3d6ca'); A(4, (i) => R(c, 52 + i * 78, 612, 62, 62, 16, i === 1 ? hl : '#e6f0e9')); R(c, 52, 704, 296, 52, 26, hl); R(c, 150, 724, 100, 12, 6, '#ffffff'); })); GR(c, 0.06);
};

export const U0167ParkingSpotApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
