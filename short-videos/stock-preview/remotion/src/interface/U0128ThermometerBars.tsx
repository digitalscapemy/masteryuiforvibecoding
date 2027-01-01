import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bar sebagai termometer kaca, cecair naik turun. Teknik: kaca dan cecair. */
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#fbfcfd', '#eaf0f4', '#d5dee6'); c.fillRect(0, 0, W, H); A(8, (j) => A(13, (i) => { R(c, i * 160 + 4, j * 148 + 4, 152, 140, 6, null, al('#9fb0be', 0.22), 3); })); GL(c, 400, 100, 1000, '#ffffff', 0.8); SH(c, 130, 850, 1230, 44, 10, 26, 0.3, '#33485a'); R(c, 120, 836, 1250, 46, 10, LG(c, 0, 836, 0, 882, '#d9b184', '#a87a4a'));
  A(7, (i) => { const x = 220 + i * 172, v = cl(0.5 + 0.3 * sn(t, 1, i * 0.14) + 0.14 * sn(t, 2, i * 0.27)), k = mx('#2f7fe0', '#e83a34', sm(v, 0.3, 0.72)), top = 180, bt = 740, ly = lp(bt - 20, top + 34, v), w = 27; const sh = (o: number, a: number) => { R(c, x - w - 10 + o, top - 10 + o, (w + 10) * 2, bt - top + 40, w + 10, al('#33485a', a)); C(c, x + o, 790 + o, 66, al('#33485a', a)); }; sh(18, 0.12); sh(12, 0.1); R(c, x - w - 10, top - 10, (w + 10) * 2, bt - top + 60, w + 10, al('#ffffff', 0.75), al('#b3c3d0', 0.9), 4); C(c, x, 790, 66, al('#ffffff', 0.9), al('#b3c3d0', 0.9), 4); R(c, x - w - 7, 730, (w + 7) * 2, 30, 0, al('#ffffff', 0.9)); R(c, x - 13, top + 10, 26, bt - top, 13, al('#dfe8ef', 0.9)); GL(c, x, 790, 120, k, 0.3); C(c, x, 790, 50, LG(c, x - 34, 750, x + 34, 834, mx(k, '#ffffff', 0.4), k, mx(k, '#1a0a20', 0.35))); R(c, x - 13, ly, 26, 780 - ly, [13, 13, 0, 0], LG(c, x - 13, 0, x + 13, 0, mx(k, '#ffffff', 0.35), k, mx(k, '#1a0a20', 0.3))); EL(c, x, ly + 3, 13, 5, mx(k, '#ffffff', 0.5)); A(3, (q) => { const u = fr(t * 2 + q / 3 + i * 0.2); C(c, x - 4 + q * 4, lp(760, ly + 14, u), 3.5, al('#ffffff', 0.6 * (1 - u))); }); EL(c, x - 20, 770, 14, 19, al('#ffffff', 0.8), null, 0, 0.5); R(c, x - w, top + 20, 8, bt - top - 50, 4, al('#ffffff', 0.95)); A(21, (q) => { const yy = lp(bt - 20, top + 34, q / 20); L(c, [[x + w + 6, yy], [x + w + (q % 5 ? 20 : 32), yy]], al('#5a6f80', q % 5 ? 0.5 : 0.95), q % 5 ? 3 : 5); }); R(c, x - 36, 902, 72, 13, 6, al('#5a6f80', 0.45)); });
  A(4, (i) => { R(c, 1490, 370 + i * 84, [300, 230, 270, 160][i], 22, 11, i ? al('#5a6f80', 0.25) : '#e83a34'); }); GR(c, 0.03);
};

export const U0128ThermometerBars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
