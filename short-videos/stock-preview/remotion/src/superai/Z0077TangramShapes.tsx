import React, {useLayoutEffect, useRef} from 'react';
import {H, useT, W} from '../lib';

/** Kepingan tangram menukar bentuk: tujuh keping bergerak jadi kucing, burung, kapal. Teknik: mainan kayu. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const U = 150, TP7 = [[[0, 0], [2, 0], [1, 1]], [[0, 0], [1, 1], [0, 2]], [[2, 0], [2, 1], [1.5, 0.5]], [[1, 1], [1.5, 0.5], [2, 1], [1.5, 1.5]], [[1, 1], [1.5, 1.5], [1, 2], [0.5, 1.5]], [[1, 1], [1.5, 1.5], [1, 2]], [[2, 1], [2, 2], [1, 2]]]; const BS = [[[0, 0], [2.828, 0], [1.414, 1.414]], [[0, 0], [2.828, 0], [1.414, 1.414]], [[0, 0], [1.414, 0], [0.707, 0.707]], [[0, 0], [1, 0], [1, 1], [0, 1]], [[0, 0], [1.414, 0], [2.121, 0.707], [0.707, 0.707]], [[0, 0], [1.414, 0], [0.707, 0.707]], [[0, 0], [2, 0], [1, 1]]]; void TP7; const CEN = BS.map((p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]);
const KT = ['#d8452f', '#2f6fb0', '#f0b02e', '#3a9a72', '#e8823a', '#7a4fa0', '#e9d2a6']; const Hf = Math.PI / 4;
const SHP: number[][][] = [ [[3.0, 4.35, 2 * Hf], [3.9, 3.0, 3 * Hf], [1.9, 1.1, 0], [2.4, 1.85, 1 * Hf], [5.35, 4.9, 0], [2.9, 1.1, 0], [2.4, 3.1, 4 * Hf]].map((q) => q), [[3.4, 2.5, 5 * Hf], [3.5, 3.9, 1 * Hf], [6.0, 2.0, 2 * Hf], [5.3, 2.2, 0], [1.6, 3.7, 7 * Hf], [0.9, 2.5, 3 * Hf], [4.9, 3.4, 6 * Hf]], [[3.0, 4.6, 0], [3.7, 2.4, 2 * Hf], [5.1, 4.45, 4 * Hf], [2.1, 2.9, 1 * Hf], [1.3, 4.6, 0], [2.3, 1.5, 6 * Hf], [4.6, 2.9, 2 * Hf]] ];

const draw = (c: Ctx, t: number) => {
  BG(c, '#d9b382', '#c99f6c'); for (let i = 0; i < 9; i++) { R(c, -10, i * 124, W + 20, 122, 0, M('#dcb888', '#cba572', (i * 5) % 7 / 6)); for (let k = 0; k < 4; k++) { c.beginPath(); for (let x = -20; x <= W; x += 60) c.lineTo(x, i * 124 + 20 + k * 26 + 5 * Math.sin(x * 0.005 + i * 2 + k)); c.strokeStyle = '#a87c4a2e'; c.lineWidth = 3; c.stroke(); } } c.fillStyle = LG(c, 0, 0, W, H, '#fff6e055', '#00000000', '#3a200a44'); c.fillRect(0, 0, W, H); void SHP; void CEN; void BS;
  const S3: {[k: string]: number[][][]} = {cat: [[[250, 300], [250, 420], [310, 360]], [[370, 300], [370, 420], [310, 360]], [[310, 360], [370, 420], [310, 480], [250, 420]], [[310, 480], [310, 820], [480, 650]], [[310, 820], [650, 820], [480, 650]], [[480, 650], [650, 820], [650, 578]], [[650, 820], [770, 820], [855, 735], [735, 735]]], bird: [[[120, 330], [240, 330], [180, 390]], [[180, 390], [300, 390], [240, 330]], [[240, 330], [300, 390], [360, 330], [300, 270]], [[300, 390], [640, 390], [470, 560]], [[470, 220], [470, 390], [300, 390]], [[640, 390], [470, 560], [640, 560]], [[640, 390], [760, 390], [845, 475], [725, 475]]], boat: [[[440, 180], [440, 300], [500, 240]], [[440, 300], [440, 420], [560, 420]], [[440, 470], [560, 470], [560, 590], [440, 590]], [[420, 250], [420, 590], [180, 590]], [[580, 420], [580, 590], [750, 590]], [[240, 620], [580, 620], [410, 790]], [[430, 790], [600, 620], [780, 620], [700, 790]]]};
  const o = ['cat', 'bird', 'boat'], s = fr(t + 0.1) * 3, k = Math.floor(s), f = s - k, A0 = S3[o[k]], B0 = S3[o[(k + 1) % 3]]; for (let i = 0; i < 7; i++) { const e = sm((f - 0.42 - i * 0.035) / 0.34), a = A0[i], b = B0[i], n = 4, pa = (p: number[][]) => (p.length === 4 ? p : [p[0], p[1], p[2], p[2]]), qa = pa(a), qb = pa(b), lf = Math.sin(e * Math.PI), ca = [0, 1].map((m) => qa.reduce((z, q) => z + q[m], 0) / n), cb = [0, 1].map((m) => qb.reduce((z, q) => z + q[m], 0) / n), ro = Math.sin(e * Math.PI) * (i % 2 ? 0.5 : -0.5); const p = qa.map((q, m) => { const x = mx(q[0] - ca[0], qb[m][0] - cb[0], e), y = mx(q[1] - ca[1], qb[m][1] - cb[1], e), sc = 1 + 0.08 * lf; return [170 + mx(ca[0], cb[0], e) + (x * Math.cos(ro) - y * Math.sin(ro)) * sc, mx(ca[1], cb[1], e) - 30 * lf + (x * Math.sin(ro) + y * Math.cos(ro)) * sc]; }); c.globalAlpha = 0.35; P(c, p.map((q) => [q[0] + 10 + 26 * lf, q[1] + 14 + 44 * lf]), '#4a2a10'); c.globalAlpha = 1; P(c, p.map((q) => [q[0], q[1] + 11]), M(KT[i], '#1c0c04', 0.45)); P(c, p, KT[i], M(KT[i], '#ffffff', 0.45), 4); c.save(); c.beginPath(); p.forEach((q) => c.lineTo(q[0], q[1])); c.closePath(); c.clip(); const cx = p[0][0], cy = p[0][1]; for (let j = -9; j < 10; j++) L(c, A(8, (m) => [cx - 380 + m * 110, cy + j * 34 + 8 * Math.sin(m * 1.1 + i + j * 0.4)]), '#ffffff1c', 5); c.restore(); }
};

export const Z0077TangramShapes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
