import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Karusel kad silinder berputar. Teknik: 3D unjuran SVG. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const CM = (cx: number, cy: number, rx: number, ry: number, D: number, F: number) => (x: number, y: number, z: number): Pt => { const a = x * Math.cos(ry) + z * Math.sin(ry), b = z * Math.cos(ry) - x * Math.sin(ry), e = y * Math.cos(rx) - b * Math.sin(rx), d = b * Math.cos(rx) + y * Math.sin(rx) + D, s = F / d; return [cx + a * s, cy + e * s, d, s]; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#150d33', '#22134f'); GL(c, 960, 620, 1100, '#6b3df0', 0.5); P(c, [[0, 800], [W, 800], [W, H], [0, H]], LG(c, 0, 800, 0, H, '#1c1044', '#0c0720')); GL(c, 960, 850, 900, '#8a5cff', 0.25);
  const n = 12, q = CM(960, 560, 0.13, 0, 1850, 1500), KC = ['#ff6fa5', '#5aa8ff', '#ffc35a', '#6fe3c1'], cs = A(n, (i) => { const a = ((i + t * n / 3) / n) * TAU; return {i, a, z: -Math.cos(a)}; }).sort((a, b) => b.z - a.z);
  cs.forEach(({i, a}) => { const r = 620, hw = 138, ca = Math.cos(a), sa = Math.sin(a), pt = (u: number, v: number): Pt => q(sa * r + ca * u, v, -ca * r + sa * u), f = (ca + 1) / 2, back = ca < 0, k = KC[i % 4], dk = (h: string) => mx(h, '#150d33', (1 - f) * 0.72), rc = (x0: number, y0: number, x1: number, y1: number, h: string, o = 1) => { const s = back ? -1 : 1; OP(c, o, () => P(c, [pt(x0 * s, y0), pt(x1 * s, y0), pt(x1 * s, y1), pt(x0 * s, y1)], h)); };
    const face = (oy: number, o: number, m: number) => { const y = (v: number) => oy + v * m; rc(-hw, y(-190), hw, y(190), dk('#f4f0ff'), o); if (back) { rc(-hw + 14, y(-176), hw - 14, y(176), dk('#a99be0'), o); return; } rc(-hw + 16, y(-174), hw - 16, y(20), dk(k), o); rc(-40, y(-110), 40, y(-44), dk(mx(k, '#ffffff', 0.55)), o); rc(-hw + 20, y(48), 60, y(68), dk('#3a2a75'), o); rc(-hw + 20, y(86), 96, y(97), dk('#b9addf'), o); rc(-hw + 20, y(110), 66, y(121), dk('#b9addf'), o); rc(-hw + 20, y(144), 10, y(172), dk(k), o); };
    face(395, 0.13, -1); face(0, 1, 1); if (!back) { const w = Math.max(0, ca) ** 8; if (w > 0.05) { const e = [pt(-hw, -190), pt(hw, -190), pt(hw, 190), pt(-hw, 190)]; P(c, e, null, al('#ffffff', w * 0.9), 6); } } });
  A(3, (i) => C(c, 920 + i * 40, 130, 8, al('#ffffff', i === Math.floor(fr(t) * 4 * 1) % 3 ? 0.9 : 0.3))); GR(c, 0.05);
};

export const U0065CardCylinder: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
