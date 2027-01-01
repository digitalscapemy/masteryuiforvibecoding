import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon rebah dengan bandar mini di atas peta. Teknik: isometrik. */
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
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const IB = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, x: number, y: number, z: number, w: number, d: number, h: number, top: Paint, left: Paint, right: Paint) => { P(c, [q(x, y + d, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x, y + d, z + h)], left, left, 1); P(c, [q(x + w, y, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x + w, y, z + h)], right, right, 1); P(c, [q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)], top, top, 1); };
const IT = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, z: number, f: () => void) => { const o = q(0, 0, z), a = q(1, 0, z), b = q(0, 1, z); c.save(); c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]); f(); c.restore(); };

const q = IS(1190, 190, 92), RT = [[1, 8.6], [1, 6.2], [3.4, 6.2], [3.4, 3.6], [1.6, 3.6], [1.6, 1.4], [4.2, 1.4]], RL = RT.slice(1).map((p, i) => Math.hypot(p[0] - RT[i][0], p[1] - RT[i][1])), TL = RL.reduce((a, b) => a + b, 0), at = (u: number): [number, number, number] => { let d = cl(u) * TL; for (let i = 0; i < RL.length; i++) { if (d <= RL[i] || i === RL.length - 1) { const v = Math.min(1, d / RL[i]); return [lp(RT[i][0], RT[i + 1][0], v), lp(RT[i][1], RT[i + 1][1], v), RT[i][0] === RT[i + 1][0] ? 1 : 0]; } d -= RL[i]; } return [0, 0, 0]; };
const BD = [[2, 7.2, 1, 1.4, 1.5, 0], [3.3, 7.4, 1.2, 1.6, 2.5, 1], [1.9, 4.2, 1, 1.5, 1.1, 2], [4, 4.4, 0.9, 1.3, 1.9, 0], [4, 2, 0.9, 1.3, 1.3, 1], [2.3, 2, 0.7, 1.1, 2.1, 2], [0.2, 4.4, 0.55, 1.4, 1.2, 1], [0.2, 1, 0.9, 1.6, 0.8, 0], [2.3, 0.2, 1.2, 0.7, 0.7, 2]] as [number, number, number, number, number, number][];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#fff4e2', '#ffe2c2', '#ffd0a6'); c.fillRect(0, 0, W, H); GL(c, 400, 120, 900, '#ffffff', 0.8); const s = q(2.5, 4.8, -0.7); SE(c, s[0], s[1] + 20, 640, 330, 0.38, '#8a4a1c'); for (let k = 5; k >= 0; k--) IT(c, q, -0.36 + k * 0.06, () => R(c, -0.35, -0.5, 5.7, 10.5, 0.7, k === 5 ? '#2a3348' : mx('#151b2a', '#3a4560', k / 5))); IT(c, q, 0.0, () => { R(c, -0.1, -0.25, 5.2, 10, 0.5, '#cfeecb'); c.save(); c.beginPath(); c.roundRect(-0.1, -0.25, 5.2, 10, 0.5); c.clip(); P(c, [[2.9, 9.8], [5.2, 9.3], [5.2, 8.9], [2.7, 9.3]], '#9fd8f0'); P(c, [[-0.2, 9.8], [2.9, 9.8], [2.7, 9.2], [-0.2, 9.5]], '#9fd8f0'); const rd = (p: Pt[]) => { L(c, p, '#ffffff', 0.44); }; rd([[1, -0.5], [1, 10]]); rd([[3.4, -0.5], [3.4, 10]]); rd([[-0.5, 6.2], [5.5, 6.2]]); rd([[-0.5, 3.6], [5.5, 3.6]]); rd([[-0.5, 1.4], [5.5, 1.4]]); rd([[1.6, -0.5], [1.6, 3.6]]); L(c, RT, al('#ff7a2e', 0.3), 0.36); L(c, RT, '#ff7a2e', 0.18); c.setLineDash([0.16, 0.2]); c.lineDashOffset = -fr(t * 1) * 0.36 * 12; L(c, RT, '#ffffff', 0.05); c.setLineDash([]); c.lineDashOffset = 0; c.restore(); });
  const u = fr(t), v = sm(u, 0.05, 0.72), p = at(v), fo = Math.min(1, sm(u, 0, 0.05), 1 - sm(u, 0.86, 0.94)); const obs: {z: number; f: () => void}[] = BD.map(([x, y, w, d, h0, k]) => { const h = h0 * 0.48; const K = [['#ffb37a', '#d9783a', '#f0935a'], ['#8fc4f5', '#4f8fd0', '#6fa9e5'], ['#ffffff', '#cfd6e6', '#e6ebf5']][k], hh = h * (1 + 0.04 * sn(t, 2, x * 0.2)); return {z: x + w + y + d, f: () => { IT(c, q, 0.01, () => P(c, [[x + w, y], [x + w + h * 0.5, y + h * 0.3], [x + w + h * 0.5, y + d + h * 0.3], [x + h * 0.5, y + d + h * 0.3], [x, y + d]], al('#3a6a3a', 0.2))); IB(c, q, x, y, 0, w, d, hh, K[0], K[1], K[2]); for (let r = 0; r < Math.floor(hh / 0.4); r++) { const z = hh - 0.14 - r * 0.4; for (let m = 0; m < Math.floor(w / 0.32); m++) P(c, [q(x + 0.1 + m * 0.32, y + d, z), q(x + 0.28 + m * 0.32, y + d, z), q(x + 0.28 + m * 0.32, y + d, z - 0.2), q(x + 0.1 + m * 0.32, y + d, z - 0.2)], al('#ffffff', 0.55)); for (let m = 0; m < Math.floor(d / 0.32); m++) P(c, [q(x + w, y + 0.1 + m * 0.32, z), q(x + w, y + 0.28 + m * 0.32, z), q(x + w, y + 0.28 + m * 0.32, z - 0.2), q(x + w, y + 0.1 + m * 0.32, z - 0.2)], al('#ffffff', 0.55)); } }}; });
  [[2.6, 5.4], [4.6, 5.5], [0.4, 7.4], [0.4, 8.6], [4.7, 0.5], [2.7, 3.1], [4.6, 6.9]].forEach(([x, y], i) => obs.push({z: x + y + 0.3, f: () => { const b = q(x, y, 0), o = 2 * sn(t, 1, i * 0.2); L(c, [b, [b[0], b[1] - 26]], '#8a5a30', 7); C(c, b[0] + o, b[1] - 50, 27, '#4fae6a'); C(c, b[0] + o - 7, b[1] - 58, 12, '#7fd08f'); }})); obs.push({z: p[0] + p[1] + 0.35, f: () => OP(c, fo, () => { const w = p[2] ? 0.3 : 0.56, d = p[2] ? 0.56 : 0.3; IB(c, q, p[0] - w / 2, p[1] - d / 2, 0.05, w, d, 0.16, '#ff5a4a', '#b8281e', '#d93c30'); IB(c, q, p[0] - w * 0.3, p[1] - d * 0.3, 0.21, w * 0.6, d * 0.6, 0.14, '#ffe0d8', '#3a4560', '#4f5f80'); })}); obs.sort((a, b) => a.z - b.z).forEach((o) => o.f());
  const e = q(4.2, 1.4, 0), bn = Math.abs(sn(t, 2)) * 26 + 10, sc = 1 + 0.15 * sm(u, 0.7, 0.76) * (1 - sm(u, 0.8, 0.9)); A(2, (k) => { const g = fr(t * 2 + k / 2); IT(c, q, 0.02, () => C(c, 4.2, 1.4, 0.2 + g * 0.8, null, al('#ff5a4a', 0.6 * (1 - g)), 0.06)); }); SE(c, e[0], e[1], 24, 11, 0.4); T(c, e[0], e[1] - bn, 0, sc * 6.2, () => { PA(c, 'M0 0C-9-12-12-16-12-21A12 12 0 0 1 12-21C12-16 9-12 0 0Z', '#e8392c'); C(c, 0, -21, 5, '#ffffff'); EL(c, -5, -27, 2.5, 3.5, al('#ffffff', 0.45)); }); const a = q(1, 8.6, 0); EL(c, a[0], a[1], 20, 11, '#ffffff', '#3f78d0', 7); GR(c, 0.04);
};

export const U0152RouteMapApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
