import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, useT, W} from '../lib';

/** Dinding kad berbalik ikut gelombang pepenjuru. Teknik: 3D unjuran SVG. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#12224a', '#0c1838'); const cw = 274, ch = 216;
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) {
    const u = fr(t * 2 - (i + j) * 0.05), h = Math.floor(2 * t - (i + j) * 0.05 + 4) % 2, a = sm(u, 0.1, 0.5) * Math.PI, bk = a > Math.PI / 2, x = i * cw + 137, y = j * ch + 108, co = Math.cos(a), si = Math.sin(a), q = (px: number, py: number): Pt => { const s = 900 / (900 + px * si); return [x + px * co * s, y + py * s]; }, w = 122, hh = 94, face = h ? !bk : bk, sg = bk ? -1 : 1, seed = i * 5 + j * 3;
    P(c, [[x - w * Math.abs(co) + 8, y - hh + 14], [x + w * Math.abs(co) + 8, y - hh + 14], [x + w * Math.abs(co) + 8, y + hh + 14], [x - w * Math.abs(co) + 8, y + hh + 14]], al('#040a1c', 0.4));
    const rc = (x0: number, y0: number, x1: number, y1: number, k: string) => P(c, [q(x0 * sg, y0), q(x1 * sg, y0), q(x1 * sg, y1), q(x0 * sg, y1)], k), sh = (k: string) => mx(k, si > 0 ? '#050b20' : '#ffffff', si * 0.45), bg = face ? ['#f7efe2', '#3f7df2', '#f7efe2'][seed % 3] : ['#ff7f66', '#f7efe2', '#ffc65c'][seed % 3], dk = bg === '#f7efe2', ink = dk ? '#22345f' : '#ffffff', ac = dk ? (face ? '#3f7df2' : '#ff7f66') : '#ffffff';
    rc(-w, -hh, w, hh, sh(bg)); const v = (seed + (face ? 0 : 2)) % 4; if (v === 0) { rc(-102, -74, 102, 10, sh(mx(bg, ac, 0.55))); rc(-102, 28, 40, 42, sh(ink)); rc(-102, 54, -10, 64, sh(mx(bg, ink, 0.4))); } else if (v === 1) { rc(-102, -74, -14, 74, sh(mx(bg, ac, 0.55))); rc(6, -74, 102, -58, sh(ink)); [0, 1, 2, 3].forEach((k) => rc(6, -38 + k * 24, 96 - (k % 2) * 30, -28 + k * 24, sh(mx(bg, ink, 0.4)))); } else if (v === 2) { [0, 1].forEach((k) => [0, 1].forEach((m) => rc(-102 + k * 108, -74 + m * 78, -6 + k * 108, -4 + m * 78, sh(mx(bg, k === m ? ac : ink, k === m ? 0.6 : 0.25))))); } else { [60, 110, 84, 132, 46].forEach((b, k) => rc(-102 + k * 43, 70 - b, -72 + k * 43, 70, sh(mx(bg, ac, 0.75)))); rc(-102, -74, -20, -60, sh(ink)); }
  } GR(c, 0.05);
};

export const U0054FlipCardWall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
