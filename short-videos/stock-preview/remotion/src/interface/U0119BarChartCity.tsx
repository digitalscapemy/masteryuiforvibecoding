import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bar sebagai bangunan bandar membesar. Teknik: isometrik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const IB = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, x: number, y: number, z: number, w: number, d: number, h: number, top: Paint, left: Paint, right: Paint) => { P(c, [q(x, y + d, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x, y + d, z + h)], left, left, 1); P(c, [q(x + w, y, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x + w, y, z + h)], right, right, 1); P(c, [q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)], top, top, 1); };
const IT = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, z: number, f: () => void) => { const o = q(0, 0, z), a = q(1, 0, z), b = q(0, 1, z); c.save(); c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]); f(); c.restore(); };

const q = IS(1180, 300, 62), KT = [['#b8a5ff', '#7a5fd6', '#9a80ee'], ['#ffc9ae', '#e08a6a', '#f2a585'], ['#9fd6ff', '#5a9bd6', '#7ab8ec'], ['#ffffff', '#c5cbe6', '#dfe4f6']];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#e9e4ff', '#d8dcff', '#c5cdfb'); c.fillRect(0, 0, W, H); GL(c, 300, 160, 900, '#ffffff', 0.8); const s = q(5, 5, -1); SE(c, s[0], s[1] + 40, 760, 380, 0.35, '#3a3f8a'); IB(c, q, -0.8, -0.8, -0.4, 11.6, 11.6, 0.4, '#8f96cf', '#565c9c', '#6e75b6'); IT(c, q, 0, () => { c.fillStyle = '#767dbd'; c.fillRect(-0.8, -0.8, 11.6, 11.6); for (let i = 0; i < 4; i++) { const o = i * 3.1 + 2.35; if (i < 3) { for (let k = 0; k < 24; k++) { c.fillStyle = al('#ffffff', 0.45); c.fillRect(-0.6 + k * 0.48, o + 0.31, 0.24, 0.05); c.fillRect(o + 0.31, -0.6 + k * 0.48, 0.05, 0.24); } } } R(c, -0.62, -0.62, 11.24, 11.24, 0.5, null, '#e8ebff', 0.09); R(c, -0.44, -0.44, 10.88, 10.88, 0.4, null, '#e8ebff', 0.05); });
  const pos = (d: number): [number, number, number] => { const L0 = 10.9, e = fr(d) * 4, i = Math.floor(e), f = (e - i) * L0 - 0.53; return ([[f, -0.53, 0], [10.37, f, 1], [10.37 - 0.53 - f + 0, 10.37, 0], [-0.53, 9.84 - f, 1]] as [number, number, number][])[i]; }; const tr = (from: number, to: number) => { for (let n = 0; n < 2; n++) for (let k = 0; k < 7; k++) { const p = pos(t + n * 0.5 - k * 0.0165), e = Math.floor(fr(t + n * 0.5 - k * 0.0165) * 4); if (e < from || e > to) continue; const w = p[2] ? 0.3 : 0.6, d = p[2] ? 0.6 : 0.3, kk = n ? ['#ffe27a', '#d9a42e', '#efc04f'] : ['#ff8f7a', '#c94a3a', '#e5654f']; IB(c, q, p[0] - w / 2, p[1] - d / 2, 0.03, w, d, 0.3, kk[0], kk[1], kk[2]); } }; const e0 = (e: number) => tr(e, e); e0(0); e0(3);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const id = i * 4 + j, x = i * 2.75 + 0.05, y = j * 2.75 + 0.05, w = 1.7, hh = (0.9 + 3.4 * (((id * 37) % 16) / 16)) * (0.62 + 0.38 * sn(t, 1, (i + j) * 0.11 + (id % 3) * 0.2)) + 0.7, k = KT[(i * 3 + j) % 4]; IT(c, q, 0, () => { R(c, x - 0.1, y - 0.1, w + 0.2, w + 0.2, 0.15, '#a8dfb5'); P(c, [[x + w, y + 0.1], [x + w + hh * 0.34, y + hh * 0.2 + 0.1], [x + w + hh * 0.34, y + w + hh * 0.2], [x + 0.1, y + w], [x + w, y + w]], al('#2a2f6b', 0.22)); }); IB(c, q, x, y, 0, w, w, hh, k[0], k[1], k[2]); const rows = Math.floor(hh / 0.44); for (let r = 0; r < rows; r++) for (let m = 0; m < 4; m++) { const z = hh - 0.34 - r * 0.44, a = x + 0.16 + m * 0.38, lit = ((id * 7 + r * 5 + m * 3) % 7) < 2 ? '#fff0b0' : al('#ffffff', 0.38); P(c, [q(a, y + w, z), q(a + 0.24, y + w, z), q(a + 0.24, y + w, z - 0.24), q(a, y + w, z - 0.24)], lit); const b = y + 0.16 + m * 0.38; P(c, [q(x + w, b, z), q(x + w, b + 0.24, z), q(x + w, b + 0.24, z - 0.24), q(x + w, b, z - 0.24)], lit); } IB(c, q, x + 0.5, y + 0.5, hh, 0.7, 0.7, 0.16, mx(k[0], '#ffffff', 0.4), k[1], k[2]); }
  e0(1); e0(2); A(3, (i) => R(c, 140, 720 + i * 60, [360, 260, 180][i], 26, 13, al('#6e75b6', 0.35))); GR(c, 0.03);
};

export const U0119BarChartCity: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
