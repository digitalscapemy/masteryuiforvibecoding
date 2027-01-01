import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Monorel meluncur atas rel bersarung myelin: gerabak meluncur antara sarung. Teknik: isometrik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const I = (x: number, y: number, z = 0) => [OX + (x - y) * 0.866, OY + (x + y) * 0.5 - z];
const B = (c: Ctx, x: number, y: number, z: number, w: number, d: number, h: number, k: Paint[]) => { P(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[1]); P(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], k[2]); P(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], k[0]); };
const OX = 960, OY = 500;

const draw = (c: Ctx, t: number) => {
  BG(c, '#cbbcf2', '#b4a2ea'); for (let i = -16; i < 17; i++) { L(c, [I(i * 100, -1800, -160), I(i * 100, 1800, -160)], '#ffffff2e', 2); L(c, [I(-1800, i * 100, -160), I(1800, i * 100, -160)], '#ffffff2e', 2); }
  const tree = (x: number, y: number, s: number, k: string[]) => { const b = I(x, y, -160); E(c, b[0] + 14, b[1] + 8, 40 * s, 20 * s, 0, '#7f68c455'); L(c, [b, [b[0], b[1] - 70 * s]], '#7a5fc0', 11 * s); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.5 + 0.04 * wave(t, 1, x / 300), e = [b[0] + Math.cos(a) * 74 * s, b[1] - 60 * s + Math.sin(a) * 74 * s]; L(c, [[b[0], b[1] - 62 * s], e], '#7a5fc0', 7 * s); C(c, e[0], e[1], 17 * s, RG(c, e[0] - 6, e[1] - 6, 24 * s, k[0], k[1])); } };
  const bld = (x: number, y: number, w: number, h: number, k: string[], s: number) => { B(c, x, y, -160, w, w, h, k); for (let j = 0; j < Math.floor(h / 36) - 1; j++) for (let i = 0; i < 3; i++) { const on = sm(os(t, 1 + ((i + j) % 2), fr(s * 0.37 + i * 0.31 + j * 0.57)) * 4 - 1.2), a = x + 12 + i * (w - 20) / 3, z = -130 + j * 36; P(c, [I(a, y + w, z), I(a + w / 6, y + w, z), I(a + w / 6, y + w, z + 19), I(a, y + w, z + 19)], M(k[1], '#fff0a0', 0.25 + 0.75 * on)); P(c, [I(x + w, y + 12 + i * (w - 20) / 3, z), I(x + w, y + 12 + i * (w - 20) / 3 + w / 6, z), I(x + w, y + 12 + i * (w - 20) / 3 + w / 6, z + 19), I(x + w, y + 12 + i * (w - 20) / 3, z + 19)], M(k[2], '#ffd76a', 0.15 + 0.85 * on)); } };
  const V = ['#f7f2ff', '#a78fe6', '#8a70d4'], Yl = ['#ffe58a', '#f2b93e', '#d9982a'], Pk = ['#ffd3de', '#f295b0', '#d97797']; bld(-700, -520, 130, 250, V, 1); bld(-480, -640, 110, 330, Pk, 2); bld(-200, -560, 120, 210, V, 3); bld(60, -640, 130, 300, Yl, 4); bld(330, -560, 110, 200, V, 5); bld(560, -480, 120, 260, Pk, 6); tree(-560, -260, 1, ['#ffe9a0', '#f2b93e']); tree(-60, -330, 0.9, ['#ffd3de', '#f295b0']); tree(420, -300, 1.05, ['#ffe9a0', '#f2b93e']);
  const PR = 320, zR = 40, tk = 46, ty = 0; for (let k = -4; k < 5; k++) { const x = k * PR + 130; B(c, x - 16, ty + 16, -160, 32, 32, 190, V); } const sg: [number, () => void][] = []; B(c, -1600, ty + 22, zR - 20, 3200, 20, 14, ['#ffffff', '#c9b9f4', '#a78fe6']);
  const cyl = (x0: number, x1: number, r: number, k: string[]) => { const a = I(x0, ty + 32, zR), b = I(x1, ty + 32, zR), dx = 0.5 * r * 1.0, dy = 0.866 * r; P(c, [[a[0] - dx, a[1] + dy], [b[0] - dx, b[1] + dy], [b[0] + dx, b[1] - dy], [a[0] + dx, a[1] - dy]], LG(c, a[0] + dx, a[1] - dy, a[0] - dx, a[1] + dy, k[0], k[1], k[2])); E(c, a[0], a[1], r, r * 0.86, 0.52, k[1]); E(c, b[0], b[1], r, r * 0.86, 0.52, k[0]); E(c, b[0], b[1], r * 0.72, r * 0.62, 0.52, '#6b4fb8'); }; void sg;
  const tr = fr(t * 1) * PR * 2, NC = 4; for (let k = -6; k < 6; k++) { const s0 = k * PR - 60; cyl(s0, s0 + 190, tk + 22, ['#fff6e0', '#ffcf73', '#e8a13c']);
    for (let m = -4; m < 4; m++) for (let q = 0; q < NC; q++) { const fx = m * PR * 2 + tr + (q - 2) * 62, xa = Math.max(fx - 27, s0 + 188), xb = Math.min(fx + 27, s0 + PR + 24); if (xb - xa < 1) continue; B(c, xa, ty + 6, zR - 6, xb - xa, 52, 50, ['#ffffff', '#ff7f9f', '#e05a80']); const wa = Math.max(fx - 20, xa), wb = Math.min(fx + 20, xb); if (wb > wa) P(c, [I(wa, ty + 58, zR + 14), I(wb, ty + 58, zR + 14), I(wb, ty + 58, zR + 34), I(wa, ty + 58, zR + 34)], '#fff3b0'); } }
  for (let k = -6; k < 6; k++) { const s0 = k * PR - 60, p = Math.pow(Math.max(0, Math.cos(TAU * (t - k / 2))), 6), e = I(s0 + 255, ty + 32, zR + 20); G(c, e[0], e[1], 190, '#fff0a0', 0.75 * p); }
  bld(-620, 330, 120, 120, Yl, 7); bld(-330, 420, 110, 170, V, 8); tree(-130, 370, 1.1, ['#ffd3de', '#f295b0']); tree(160, 440, 1, ['#ffe9a0', '#f2b93e']); bld(280, 330, 120, 150, Pk, 9); tree(560, 330, 1.1, ['#ffe9a0', '#f2b93e']);
};

export const Z0055AxonMonorail: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
