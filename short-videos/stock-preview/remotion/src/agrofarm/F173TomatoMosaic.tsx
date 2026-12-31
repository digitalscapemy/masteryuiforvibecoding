import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mozek dinding: setangkai tomato masak dari hijau ke merah bergilir; setiap keping jubin memantul cahaya. */
type Tile = {p: number[][]; x: number; y: number; k: number; v: number; n: number; a: number; t: number}; // k: 0 latar 1 tomato 2 tangkai 3 daun 4 bingkai
const TOM = [[1000, 420, 150], [1330, 390, 158], [1090, 720, 146], [1420, 690, 150], [1240, 905, 116], [1640, 480, 122]];
const STEM: number[][] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; STEM.push([760 + u * 1010, 150 + Math.sin(u * 3.3) * 60 + u * 20]); }
const BR = [[[1000, 200], [1010, 260]], [[1300, 215], [1325, 232]], [[1180, 215], [1190, 420], [1130, 560]], [[1190, 420], [1230, 560], [1380, 560]], [[1210, 500], [1235, 700], [1240, 812]], [[1600, 170], [1650, 300], [1645, 358]]];
const LEAVES = [[800, 190, 2.4, 230], [1500, 150, -0.75, 190], [1760, 170, 0.75, 240], [900, 150, -2.5, 170]];
const TILES: Tile[] = (() => {
  const r = mulberry32(29), o: Tile[] = [], grid = new Map<string, number[][]>(), key = (x: number, y: number) => `${Math.floor(x / 26)},${Math.floor(y / 26)}`;
  const free = (x: number, y: number, d: number) => { const i = Math.floor(x / 26), j = Math.floor(y / 26); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const q of grid.get(`${i + a},${j + b}`) ?? []) if (Math.hypot(q[0] - x, q[1] - y) < d) return false; return true; };
  const add = (x: number, y: number, ang: number, w: number, h: number, k: number, v: number, t = 0) => { const c = Math.cos(ang), s = Math.sin(ang), J = () => (r() - 0.5) * 3.6; (grid.get(key(x, y)) ?? grid.set(key(x, y), []).get(key(x, y))!).push([x, y]);
    o.push({p: [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => [x + a * c - b * s + J(), y + a * s + b * c + J()]), x, y, k, v, n: r() * TAU, a: r(), t}); };
  TOM.forEach(([X, Y, R], t) => { for (let q = R - 10; q > 6; q -= 21) { const n = Math.max(3, Math.round((TAU * q) / 23)); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + q; const x = X + Math.cos(a) * q, y = Y + Math.sin(a) * q * 0.92; const cx = x - X, cy = y - (Y - R * 0.5), th = Math.atan2(cy, cx), star = Math.hypot(cx, cy) < 14 + 50 * Math.pow(Math.abs(Math.cos(2.5 * th + 0.4)), 1.6); add(x, y, a + Math.PI / 2, 10, 9, star ? 5 : 1, (Math.cos(a) * q * -0.62 + Math.sin(a) * q * -0.78) / R, t); } }
    add(X, Y, 0.3, 9, 9, 1, 0, t);
  });
  const line = (P: number[][], k: number) => { for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 20)), g = Math.atan2(b[1] - a[1], b[0] - a[0]); for (let j = 0; j < n; j++) for (const d of [-8, 8]) { const x = a[0] + ((b[0] - a[0]) * j) / n - Math.sin(g) * d, y = a[1] + ((b[1] - a[1]) * j) / n + Math.cos(g) * d; if (free(x, y, 14)) add(x, y, g, 9, 7, k, d > 0 ? -0.3 : 0.4); } } };
  line(STEM, 2); BR.forEach((b) => line(b, 2));
  for (const [X, Y, a, L] of LEAVES) for (let u = 0.04; u < 1; u += 20 / L) for (let s = -5; s <= 5; s++) { const w = 74 * Math.sin(Math.PI * Math.pow(u, 0.8)) * (0.8 + 0.2 * Math.cos(u * 26)); if (Math.abs(s * 19) > w) continue; const x = X + Math.cos(a) * u * L - Math.sin(a) * s * 19, y = Y + Math.sin(a) * u * L + Math.cos(a) * s * 19; if (free(x, y, 16)) add(x, y, a + s * 0.09, 9, 8, 3, s === 0 ? 0.9 : s > 0 ? 0.25 : -0.25); }
  for (let y = 12; y < H + 12; y += 24) for (let x = 12; x < W + 12; x += 24) { const X = x + (r() - 0.5) * 5, Y = y + (r() - 0.5) * 5, edge = X < 48 || X > W - 48 || Y < 48 || Y > H - 48; if (!free(X, Y, 18.5)) continue; add(X, Y, 0.25 * Math.sin(X / 260 + Y / 190), 10.6, 10.6, edge ? 4 : 0, Math.sin(X / 180 + Math.sin(Y / 130) * 1.6)); }
  return o;
})();
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const RIPE = [[92, 158, 58], [188, 196, 70], [242, 150, 44], [226, 52, 34], [198, 22, 28]];

export const F173TomatoMosaic: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#e9dfcc'; g.fillRect(0, 0, W, H);
    for (const q of TILES) {
      let c: number[];
      if (q.k === 1) { const u = 0.5 + 0.5 * Math.cos(TAU * (t - q.t / 6) - q.v * 0.5 + q.a * 0.35), m = Math.min(3.999, Math.pow(u, 0.75) * 4), i = Math.floor(m); c = mix(RIPE[i], RIPE[i + 1], m - i); const l = q.v * 0.85; c = l > 0 ? mix(c, [255, 236, 190], l * l * 1.15) : mix(c, [60, 10, 30], -l * 0.62); }
      else if (q.k === 2) c = mix([64, 116, 48], [168, 200, 96], 0.5 + q.v * 0.7); else if (q.k === 5) c = mix([40, 104, 44], [142, 190, 80], q.a); else if (q.k === 3) c = q.v > 0.8 ? [196, 220, 130] : mix([28, 92, 54], [104, 168, 74], 0.5 + q.v + (q.a - 0.5) * 0.7);
      else if (q.k === 4) c = q.a > 0.5 ? [22, 74, 96] : [216, 164, 62]; else c = mix([30, 138, 150], [126, 208, 204], 0.45 + q.v * 0.34 + (q.a - 0.5) * 0.5);
      const sw = Math.cos(TAU * t - (q.x * 0.9 + q.y * 0.5) / 420) , sh = Math.pow(Math.max(0, sw), 6) * (0.35 + 0.65 * Math.max(0, Math.cos(q.n + TAU * t))); c = mix(c, [255, 255, 246], Math.min(0.7, sh * 0.62)); c = c.map((v) => v * (0.93 + q.a * 0.12));
      const P = q.p; g.beginPath(); g.moveTo(P[0][0] + 1.6, P[0][1] + 2.4); for (let i = 1; i < 4; i++) g.lineTo(P[i][0] + 1.6, P[i][1] + 2.4); g.closePath(); g.fillStyle = 'rgba(96,78,58,.55)'; g.fill();
      g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < 4; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fillStyle = `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v)))).join(',')})`; g.fill();
      g.strokeStyle = 'rgba(255,255,255,.34)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(P[3][0] + 1, P[3][1] - 1); g.lineTo(P[0][0] + 1, P[0][1] + 1); g.lineTo(P[1][0] - 1, P[1][1] + 1); g.stroke();
    }
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
