import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Penyu mozek: setiap kepingan ialah tessera; sirip mengayuh, air bertukar warna bergelombang. */
type P = [number, number];
const lerp = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const PAL = {sea: [[14, 74, 102], [20, 112, 138], [34, 152, 164], [88, 196, 190], [168, 228, 214]], gold: [[232, 178, 76], [246, 208, 124], [206, 142, 54]], sh: [[18, 92, 74], [36, 134, 96], [92, 176, 110]], sk: [[214, 226, 190], [176, 202, 158], [122, 168, 134]]};
type C = number[];
const col = (c: C, v: number) => `rgb(${c.map((x) => Math.round(Math.max(0, Math.min(255, x + v)))).join(',')})`;
export const M325TurtleMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!, r = mulberry32(41); c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#0b3044'; c.fillRect(0, 0, W, H);
    const quad = (p: P[], f: string, j = 0.88) => { // kepingan kecut sedikit, tepi terang kiri atas
      const n = p.length, mx = p.reduce((a, q) => a + q[0], 0) / n, my = p.reduce((a, q) => a + q[1], 0) / n, q = p.map((v) => lerp([mx, my], v, j));
      c.fillStyle = f; c.beginPath(); q.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(q[n - 1][0], q[n - 1][1]); c.lineTo(q[0][0], q[0][1]); c.lineTo(q[1][0], q[1][1]); c.stroke();
    };
    // air: barisan tessera mengikut lengkung ombak (opus vermiculatum)
    const S = 25, nx = Math.ceil(W / S) + 3, ny = Math.ceil(H / S) + 9, at = (x: number, y: number): P => { const X = x * S - S, Y = y * S - 90; return [X, Y + 30 * Math.sin(X / 210) + 14 * Math.sin(X / 90 + Y / 160)]; };
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      const o = (y % 2) * 0.5, n = r(), g = r(), p = [at(x + o - 1, y), at(x + o, y), at(x + o, y + 1), at(x + o - 1, y + 1)], X = p[0][0], Y = p[0][1];
      const w = 0.5 + 0.5 * Math.sin(TAU * (2 * t - y / 9 + 0.35 * Math.sin(X / 300))) , sh = 0.5 + 0.5 * wave(t, 1, X / 1400 + Y / 900), v = w * 2.4 + sh * 1.2 + n * 0.9 - 0.4 + (1 - Y / H) * 0.6, k = Math.max(0, Math.min(4, Math.floor(v)));
      quad(p, col(PAL.sea[k], (n - 0.5) * 24 + (g > 0.985 ? 60 * (0.5 + 0.5 * wave(t, 2, n)) : 0)), 0.87);
    }
    const cx = 760 + wave(t, 1) * 40, cy = 560 + wave(t, 2, 0.2) * 14, a0 = -0.32 + wave(t, 1, 0.1) * 0.07, ca = Math.cos(a0), sa = Math.sin(a0), tr = ([x, y]: P): P => [cx + (x * ca - y * sa) * 1.18, cy + (x * sa + y * ca) * 1.18];
    // bayang
    c.save(); c.globalAlpha = 0.3; c.fillStyle = '#04202f'; c.beginPath(); c.ellipse(cx + 70, cy + 110, 330, 240, a0, 0, TAU); c.fill(); c.restore();
    // jalur anggota: tulang lengkung + lebar
    const limb = (sp: (u: number) => [number, number, number], n: number, m: number, sd: number, mir = 1) => { const q = mulberry32(sd), P0 = Array.from({length: n + 1}, (_, i) => { const u = i / n, [x, y, w] = sp(u), [x2, y2] = sp(Math.min(1, u + 0.02)), [x1, y1] = sp(Math.max(0, u - 0.02)), l = Math.hypot(x2 - x1, y2 - y1) || 1, nX = -(y2 - y1) / l, nY = (x2 - x1) / l; return Array.from({length: m + 1}, (_, j) => { const v = (j / m - 0.5) * 2 * w; return tr([x + nX * v, (y + nY * v) * mir]); }); });
      const edge = [...P0.map((p) => p[0]), ...P0.map((p) => p[m]).reverse()]; c.fillStyle = '#0b3044'; c.strokeStyle = '#0b3044'; c.lineWidth = 9; c.lineJoin = 'round'; c.beginPath(); edge.forEach((v, i) => (i ? c.lineTo(...v) : c.moveTo(...v))); c.closePath(); c.fill(); c.stroke();
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const e = j === 0 || j === m - 1, z = q(); quad([P0[i][j], P0[i + 1][j], P0[i + 1][j + 1], P0[i][j + 1]], col(e ? PAL.sk[0] : z > 0.62 ? PAL.sh[1] : z > 0.3 ? PAL.sk[2] : PAL.sk[1], (q() - 0.5) * 26)); } };
    const f = wave(t, 2), f2 = wave(t, 2, -0.14), front = (u: number): [number, number, number] => { const b = u * 330, an = -1.02 + f * 0.42 + u * u * (0.95 + f2 * 0.5); return [150 + b * Math.cos(an + 1.1) * 0.55 - u * u * 90 * (1 + f2 * 0.5), -110 - b * Math.sin(Math.min(1.5, 1.2 - f * 0.22)) * 0.95 + u * u * 40 * f2, 46 * Math.sin(Math.PI * Math.min(1, 0.32 + u * 0.66)) + 3]; };
    const rear = (u: number): [number, number, number] => [-190 - u * 130, -92 - u * (66 + f2 * 34) + 8, 32 * Math.sin(Math.PI * Math.min(1, 0.3 + u * 0.66)) + 3];
    limb(rear, 6, 3, 5); limb(rear, 6, 3, 6, -1); limb(front, 13, 4, 7); limb(front, 13, 4, 8, -1);
    limb((u) => [-240 - u * 70, 0, 15 * (1 - u) + 3], 3, 2, 12);
    limb((u) => [215 + u * 150, wave(t, 1, 0.3) * 20 * u, 44 * Math.sin(Math.PI * Math.min(1, 0.36 + u * 0.6)) + 5], 7, 5, 9);
    const hy = wave(t, 1, 0.3) * 17; for (const s of [-1, 1]) { const [x, y] = tr([318, s * 30 + hy]); c.fillStyle = '#081c28'; c.beginPath(); c.arc(x, y, 10, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x - 3, y - 3, 3.4, 0, TAU); c.fill(); }
    // cangkerang: cincin tessera + bintang lapan di tengah
    const el = (k: number, a: number): P => { const x = 262 * k * Math.cos(a), y = 205 * k * Math.sin(a) * (1 + 0.1 * Math.cos(a)); return tr([x, y]); };
    c.fillStyle = '#0b3044'; c.beginPath(); for (let i = 0; i < 80; i++) { const p = el(1.04, (i / 80) * TAU); i ? c.lineTo(...p) : c.moveTo(...p); } c.fill();
    const rings: [number, number, number][] = [[1, 0.92, 56], [0.92, 0.83, 48], [0.83, 0.73, 48], [0.73, 0.63, 40], [0.63, 0.53, 32], [0.53, 0.43, 32], [0.43, 0.33, 24], [0.33, 0.22, 16], [0.22, 0.11, 16]], q = mulberry32(3);
    rings.forEach(([o, n, m], ri) => { for (let i = 0; i < m; i++) { const A = (i / m) * TAU, B = ((i + 1) / m) * TAU, am = (A + B) / 2, star = 0.5 + 0.16 * Math.cos(8 * am), mid = (o + n) / 2, sec = Math.abs(Math.sin(4 * am)); const gl = 26 * Math.max(0, Math.sin(TAU * (2 * t - mid * 1.2 - 0.1 * Math.cos(am)))) ** 6;
      const cc = ri === 0 ? PAL.gold[i % 2] : ri === 1 ? PAL.sh[0] : Math.abs(mid - star) < 0.075 ? PAL.gold[1] : mid < star ? (ri > 6 ? [226, 92, 62] : PAL.sea[ri % 2 ? 3 : 4]) : sec > 0.86 ? PAL.gold[2] : PAL.sh[1 + (i % 2)];
      quad([el(o, A), el(o, B), el(n, B), el(n, A)], col(cc, (q() - 0.5) * 22 + gl), 0.88); } });
    c.fillStyle = col(PAL.gold[1], 0); c.beginPath(); for (let i = 0; i < 16; i++) { const p = el(i % 2 ? 0.06 : 0.105, (i / 16) * TAU); i ? c.lineTo(...p) : c.moveTo(...p); } c.fill();
    const g = c.createRadialGradient(cx - 80, cy - 100, 20, cx, cy, 330); g.addColorStop(0, 'rgba(255,255,235,.3)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(2,24,40,.34)'); c.fillStyle = g; c.beginPath(); for (let i = 0; i < 80; i++) { const p = el(1, (i / 80) * TAU); i ? c.lineTo(...p) : c.moveTo(...p); } c.fill();
    const v = c.createRadialGradient(820, 520, 500, 960, 540, 1250); v.addColorStop(0, 'rgba(4,22,40,0)'); v.addColorStop(1, 'rgba(4,22,40,.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#0b3044'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
