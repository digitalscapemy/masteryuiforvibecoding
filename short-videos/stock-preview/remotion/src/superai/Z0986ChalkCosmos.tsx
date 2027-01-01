// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const DU = rg(900, (i) => [hs(i, 1) * 1920, hs(i, 2) * 1080, hs(i, 3), hs(i, 4)]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  { const g = c.createRadialGradient(900, 480, 100, 960, 540, 1200); g.addColorStop(0, '#2f6b52'); g.addColorStop(1, '#1b4534'); c.fillStyle = g; c.fillRect(0, 0, W, H); } c.lineCap = 'round'; for (let i = 0; i < 26; i++) { c.globalAlpha = 0.035; c.strokeStyle = '#fff'; c.lineWidth = 60 + 80 * hs(i, 5); const x = hs(i, 6) * 1700, y = hs(i, 7) * H; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 240, y - 90 * hs(i, 8), x + 460, y + 30); c.stroke(); } c.globalAlpha = 1;
  const bo = Math.floor(t * 40 + 1e-6) % 4, CK = (P0, k = '#f4f4ea', w = 6, al = 0.9) => { for (let q = 0; q < 3; q++) { c.globalAlpha = al * [0.75, 0.45, 0.35][q]; c.strokeStyle = k; c.lineWidth = w * [1, 0.6, 0.45][q]; c.setLineDash(q ? [5 + q * 3, 4, 13, 3] : []); c.lineDashOffset = bo * 7; c.beginPath(); P0.forEach((p, i) => { const jx = (hs(i + bo * 31, q + 1) - 0.5) * w * 0.35 + (q - 1) * w * 0.28, jy = (hs(i + bo * 17, q + 5) - 0.5) * w * 0.35 + (q - 1) * w * 0.2; i ? c.lineTo(p[0] + jx, p[1] + jy) : c.moveTo(p[0] + jx, p[1] + jy); }); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1; };
  const X = 680, Y = 560, el = (x, y, a, b, r, n = 60, s0 = 0, s1 = TAU) => rg(n + 1, (i) => { const u = lp(s0, s1, i / n), px = a * Math.cos(u), py = b * Math.sin(u); return [x + px * Math.cos(r) - py * Math.sin(r), y + px * Math.sin(r) + py * Math.cos(r)]; });
  // orbit putus-putus
  for (const [a, b, r, k, n] of [[520, 260, -0.3, '#f4f4ea', 46], [350, 330, 0, '#a8d8f0', 36]]) for (let i = 0; i < n; i++) CK(el(X, Y, a, b, r, 3, (i + fr(t * 2) * 0) / n * TAU, (i + 0.5) / n * TAU), k, 5, 0.75);
  // planet
  for (let i = 0; i < 24; i++) { const d = -150 + i * 13, L = Math.sqrt(Math.max(0, 176 * 176 - d * d)), m = lp(0.1, 1, i / 23); CK([[X + d * 0.7 - L * 0.7 * 1 + 2 * L * 0.7 * (1 - m), Y + d * 0.7 + L * 0.7 - 2 * L * 0.7 * (1 - m)], [X + d * 0.7 - L * 0.7, Y + d * 0.7 + L * 0.7]], '#f7c98a', 8, 0.5); } CK(el(X, Y, 180, 180, 0), '#f7e0a8', 9); CK(el(X - 50, Y - 60, 34, 26, 0.3, 20), '#f7e0a8', 5); CK(el(X + 60, Y + 20, 46, 34, -0.2, 24), '#f7e0a8', 5); CK(el(X - 30, Y + 80, 24, 18, 0, 18), '#f7e0a8', 5); CK(el(X, Y, 290, 62, 0.28, 60, -0.35, Math.PI + 0.35), '#f2a0b4', 9); CK(el(X, Y, 246, 46, 0.28, 60, -0.25, Math.PI + 0.25), '#f2a0b4', 5);
  // bulan kecil
  { const a = -TAU * t + 2, p = [X + 350 * Math.cos(a), Y + 330 * Math.sin(a)]; c.fillStyle = '#245a45'; c.beginPath(); c.arc(p[0], p[1], 38, 0, TAU); c.fill(); CK(el(p[0], p[1], 38, 38, 0, 24), '#a8d8f0', 7); CK(el(p[0] - 8, p[1] - 6, 10, 8, 0, 10), '#a8d8f0', 4); }
  // roket
  { const a = TAU * t - 0.9, r = -0.3, f = (u) => { const px = 520 * Math.cos(u), py = 260 * Math.sin(u); return [X + px * Math.cos(r) - py * Math.sin(r), Y + px * Math.sin(r) + py * Math.cos(r)]; }, p = f(a), q = f(a + 0.01), an = Math.atan2(q[1] - p[1], q[0] - p[0]), T = (L) => L.map(([x, y]) => [p[0] + 1.25 * (x * Math.cos(an) - y * Math.sin(an)), p[1] + 1.25 * (x * Math.sin(an) + y * Math.cos(an))]); for (let i = 0; i < 26; i++) { const v = f(a - 0.16 - i * 0.032), rr = 5 + i * 0.8; c.globalAlpha = 0.5 * (1 - i / 26); c.fillStyle = '#fff'; c.beginPath(); c.arc(v[0] + (hs(i, bo + 1) - 0.5) * 26, v[1] + (hs(i, bo + 7) - 0.5) * 26, rr, 0, TAU); c.fill(); } c.globalAlpha = 1; const body = [[92, 0], [70, -20], [40, -31], [0, -33], [-50, -28], [-56, 0], [-50, 28], [0, 33], [40, 31], [70, 20], [92, 0]]; c.fillStyle = '#245a45'; c.beginPath(); T(body).forEach((v) => c.lineTo(v[0], v[1])); c.fill(); CK(T(body), '#fff', 7); CK(T([[44, -30], [50, 0], [44, 30]]), '#f2a0b4', 6); CK(T(rg(17, (i) => [8 + 15 * Math.cos(i / 16 * TAU), 15 * Math.sin(i / 16 * TAU)])), '#a8d8f0', 6); CK(T([[-16, -32], [-60, -66], [-78, -62], [-50, -26]]), '#f2a0b4', 7); CK(T([[-16, 32], [-60, 66], [-78, 62], [-50, 26]]), '#f2a0b4', 7); const fl = 1 + 0.25 * Math.sin(TAU * 10 * t); CK(T([[-56, -16], [-56 - 50 * fl, -6], [-70, 0], [-56 - 66 * fl, 4], [-56, 16]]), '#f7e07a', 7); }
  for (let i = 0; i < 20; i++) { const x = i < 13 ? 60 + 1200 * hs(i, 11) : 1300 + 560 * hs(i, 11), y = 60 + 950 * hs(i, 12), r = (12 + 15 * hs(i, 13)) * (0.8 + 0.2 * Math.sin(TAU * ((1 + i % 2) * t + hs(i, 14)))); if (Math.hypot(x - X, (y - Y) * 1.2) < 420) continue; if (i % 2) { CK([[x - r, y], [x + r, y]], '#f7e07a', 4); CK([[x, y - r], [x, y + r]], '#f7e07a', 4); } else CK(rg(11, (j) => pol(x, y, j % 2 ? r * 0.45 : r, j * TAU / 10 - Math.PI / 2)), '#f4f4ea', 4); }
  for (const [x, y, k, al] of DU) { const q = fr(k + t); c.globalAlpha = 0.5 * al * Math.sin(Math.PI * q); c.fillStyle = '#fff'; c.fillRect(x + 10 * Math.sin(TAU * q), y + 60 * q, 2.4, 2.4); } c.globalAlpha = 1; c.fillStyle = '#8a5a30'; c.fillRect(0, 1036, W, 44); c.fillStyle = '#b8834c'; c.fillRect(0, 1036, W, 11); for (const [x, k] of [[1300, '#fff'], [1400, '#f2a0b4'], [1490, '#a8d8f0']]) { c.fillStyle = k; c.fillRect(x, 1018, 74, 19); } c.lineCap = 'butt';
};

/** lukisan kapur roket dan orbit di papan hitam: roket mengorbit, debu kapur. */
export const Z0986ChalkCosmos: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
