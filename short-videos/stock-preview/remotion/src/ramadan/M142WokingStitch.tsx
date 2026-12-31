import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Sulaman benang: masjid kecil berkubah hijau dalam taman mawar Inggeris dijahit tusuk demi tusuk dalam ram bulat, kemudian dileraikan. */
const CX = 690, CY = 540, RH = 468;
const r = mulberry32(120);
type S = {x: number; y: number; a: number; l: number; c: string; w: number; o: number};
const ST: S[] = [];
const cl = (h: number, s: number, l: number, j: number) => `hsl(${h + (r() - 0.5) * 6} ${s}% ${l + (r() - 0.5) * j}%)`;
const inside = (x: number, y: number) => Math.hypot(x - CX, y - CY) < RH - 26;
/** Isi rantau: baris tusukan selari sudut a, panjang L; warna fungsi kedudukan. */
const fill = (x0: number, y0: number, x1: number, y1: number, a: number, L: number, gap: number, test: (x: number, y: number) => boolean, col: (x: number, y: number) => string, o0: number, o1: number, w = 5) => {
  const ca = Math.cos(a), sa = Math.sin(a), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, D = Math.hypot(x1 - x0, y1 - y0) / 2, tmp: S[] = [];
  let row = 0; for (let v = -D; v < D; v += gap, row++) for (let u = -D + (row % 3) * L * 0.33; u < D; u += L) { const x = cx + u * ca - v * sa, y = cy + u * sa + v * ca; if (test(x, y) && inside(x, y)) tmp.push({x, y, a: a + (r() - 0.5) * 0.1, l: L * (0.94 + r() * 0.12), c: col(x, y), w, o: 0}); }
  tmp.forEach((s, i) => { s.o = o0 + ((o1 - o0) * i) / tmp.length; }); ST.push(...tmp);
};
const rect = (a: number, b: number, c: number, d: number) => (x: number, y: number) => x > a && x < c && y > b && y < d;
// langit (renggang), bukit, rumput
fill(CX - RH, 80, CX + RH, 640, 0.02, 34, 13, (_, y) => y < 640, (x, y) => cl(202, 52, 80 + (y - 100) / 45 - 0 * x, 5), 0, 0.2, 5.4);
fill(CX - RH, 540, CX + RH, 720, -0.16, 22, 7, (x, y) => y > 640 - 46 * Math.sin((x - 300) / 170) && y < 742, () => cl(140, 30, 58, 9), 0.17, 0.25);
fill(CX - RH, 730, CX + RH, 1010, 0.3, 20, 7, (_, y) => y > 738, (x, y) => cl(104 + (x % 60) / 6, 42, 47 - (y - 740) / 18, 11), 0.22, 0.42);
fill(CX - 130, 800, CX + 130, 1010, 0, 18, 6.5, (x, y) => Math.abs(x - CX) < 34 + (y - 800) * 0.36 && y > 800, () => cl(36, 44, 76, 9), 0.4, 0.47);
const domeT = (cx: number, by: number, R: number, h: number) => (x: number, y: number) => { const v = (by - y) / h; if (v < 0 || v > 1) return false; const w = v < 0.35 ? 1 + 0.12 * Math.sin((v / 0.35) * Math.PI) : Math.cos(((v - 0.35) / 0.65) * 1.57) ** 0.85; return Math.abs(x - cx) < R * w; };
// badan putih, belang, kubah hijau
fill(CX - 230, 560, CX + 230, 820, Math.PI / 2, 24, 6.4, rect(CX - 226, 600, CX + 226, 806), (x) => cl(42, 38, x > CX + 110 ? 80 : 91, 5), 0.42, 0.56);
fill(CX - 240, 580, CX + 240, 612, 0, 18, 6, rect(CX - 236, 584, CX + 236, 608), () => cl(196, 50, 40, 8), 0.55, 0.58);
fill(CX - 110, 500, CX + 110, 590, Math.PI / 2, 20, 6.4, rect(CX - 112, 518, CX + 112, 586), (x) => cl(42, 38, x > CX + 50 ? 80 : 90, 5), 0.56, 0.6);
fill(CX - 150, 250, CX + 150, 520, 1.2, 22, 6.2, domeT(CX, 520, 122, 236), (x, y) => cl(158, 48, 47 - (x - CX) / 9 + (y < 360 ? 6 : 0), 7), 0.58, 0.68);
for (const s of [-1, 1]) { fill(CX + s * 196 - 50, 460, CX + s * 196 + 50, 590, s * 1.2, 18, 6, domeT(CX + s * 188, 586, 38, 92), (x) => cl(158, 48, 46 - (x - CX - s * 188) / 4, 7), 0.62, 0.66, 4.6); }
const arch = (cx: number, by: number, w: number, h: number) => (x: number, y: number) => { const v = (by - y) / h; if (v < 0 || v > 1) return false; return Math.abs(x - cx) < (v < 0.6 ? w : w * Math.sqrt(Math.max(0, 1 - ((v - 0.6) / 0.4) ** 1.6))); };
fill(CX - 60, 640, CX + 60, 810, 0, 16, 6, arch(CX, 806, 56, 158), () => cl(196, 50, 38, 8), 0.68, 0.71); fill(CX - 45, 660, CX + 45, 810, Math.PI / 2, 18, 6, arch(CX, 806, 38, 128), () => cl(24, 56, 33, 8), 0.7, 0.73);
for (const x of [-166, -100, 100, 166]) { fill(CX + x - 26, 650, CX + x + 26, 750, 0, 12, 5.4, arch(CX + x, 744, 23, 88), () => cl(196, 50, 40, 8), 0.72, 0.74, 4.4); fill(CX + x - 16, 660, CX + x + 16, 742, Math.PI / 2, 14, 5, arch(CX + x, 740, 13, 70), () => cl(44, 90, 70, 8), 0.735, 0.75, 4.4); }
for (const x of [-75, -37, 0, 37, 75]) fill(CX + x - 10, 530, CX + x + 10, 580, Math.PI / 2, 13, 5, arch(CX + x, 576, 9, 42), () => cl(196, 50, 38, 8), 0.745, 0.755, 4.2);
// sabit emas
fill(CX - 5, 250, CX + 5, 286, Math.PI / 2, 12, 4.4, rect(CX - 5, 250, CX + 5, 288), () => cl(44, 86, 54, 8), 0.75, 0.756, 4); fill(CX - 30, 200, CX + 30, 256, 0.5, 9, 4, (x, y) => Math.hypot(x - CX, y - 228) < 24 && Math.hypot(x - CX, y - 218) > 20, () => cl(44, 90, 58, 10), 0.756, 0.765, 4);
// pokok cemara
for (const [x, b, h, w] of [[330, 770, 250, 40], [402, 760, 180, 32], [980, 760, 200, 34], [1056, 776, 270, 42]]) fill(x - w, b - h, x + w, b, 1.25, 17, 6, (px, py) => { const v = (b - py) / h; return v > 0 && v < 1 && Math.abs(px - x) < w * (1 - v) ** 0.6 * (0.8 + 0.2 * Math.sin(v * 26)); }, (px) => cl(150, 38, px > x ? 25 : 34, 8), 0.76, 0.8);
// mawar: pusar tusukan
const ROSES = [[400, 826, 36], [462, 888, 44], [538, 842, 32], [552, 930, 38], [832, 930, 38], [846, 842, 32], [922, 888, 44], [984, 826, 36], [332, 786, 24], [1048, 786, 24], [452, 792, 23], [932, 792, 23]];
ROSES.forEach(([x, y, q], i) => {
  const o = 0.8 + (i / ROSES.length) * 0.17, h = [345, 352, 28, 338, 8][i % 5], n = Math.round(q * 0.8);
  for (let k = 0; k < 4; k++) { const a = k * 1.7 + i, px = x + Math.cos(a) * q * 1.12, py = y + Math.sin(a) * q * 0.95; for (let m = -3; m <= 3; m++) if (inside(px, py)) ST.push({x: px + Math.cos(a) * m * 3.6, y: py + Math.sin(a) * m * 3.6, a: a + 0.95 * Math.sign(m || 1), l: 17 - Math.abs(m) * 2, c: cl(124, 40, 33, 12), w: 4.6, o: o + k * 0.002}); }
  for (let k = 0; k < n; k++) { const f = 1 - k / n, a = k * 0.86, d = q * f; if (inside(x + d, y)) ST.push({x: x + Math.cos(a) * d * 0.82, y: y + Math.sin(a) * d * 0.76, a: a + Math.PI / 2 + 0.24, l: 9 + q * 0.42 * f + 6, c: cl(h, 72, 74 - (1 - f) * 34, 8), w: 7.2, o: o + 0.008 + (k / n) * 0.02}); }
});
ST.sort((a, b) => a.o - b.o);
const N = ST.length;
const LIN = Array.from({length: 520}, () => ({v: r(), o: 0.03 + r() * 0.1, w: 1 + r() * 2.2, k: r()}));
const ss = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.setTransform(2, 0, 0, 2, 0, 0);
  let g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f4ead6'); g.addColorStop(0.6, '#e9dbc0'); g.addColorStop(1, '#cdb891'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  LIN.forEach((l, i) => { c.fillStyle = l.k > 0.5 ? `rgba(120,90,50,${l.o})` : `rgba(255,255,255,${l.o * 2.2})`; if (i % 2) c.fillRect(0, l.v * H, W, l.w); else c.fillRect(l.v * W, 0, l.w, H); });
  // bayang ram
  c.lineWidth = 34; c.strokeStyle = 'rgba(80,50,20,.3)'; c.beginPath(); c.arc(CX + 14, CY + 18, RH, 0, TAU); c.stroke();
  const p = ss((t - 0.01) / 0.52) - ss((t - 0.74) / 0.25), n = Math.floor(p * N);
  c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const s = ST[i], dx = (Math.cos(s.a) * s.l) / 2, dy = (Math.sin(s.a) * s.l) / 2;
    c.strokeStyle = 'rgba(50,30,20,.3)'; c.lineWidth = s.w; c.beginPath(); c.moveTo(s.x - dx + 1.4, s.y - dy + 2); c.lineTo(s.x + dx + 1.4, s.y + dy + 2); c.stroke();
    c.strokeStyle = s.c; c.lineWidth = s.w; c.beginPath(); c.moveTo(s.x - dx, s.y - dy); c.lineTo(s.x + dx, s.y + dy); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.32)'; c.lineWidth = s.w * 0.26; c.beginPath(); c.moveTo(s.x - dx * 0.7 - 0.8, s.y - dy * 0.7 - 1.2); c.lineTo(s.x + dx * 0.7 - 0.8, s.y + dy * 0.7 - 1.2); c.stroke();
  }
  // ram kayu
  c.lineWidth = 32; g = c.createLinearGradient(CX - RH, CY - RH, CX + RH, CY + RH); g.addColorStop(0, '#edc489'); g.addColorStop(0.5, '#c98f52'); g.addColorStop(1, '#8a5428'); c.strokeStyle = g; c.beginPath(); c.arc(CX, CY, RH, 0, TAU); c.stroke();
  c.lineWidth = 3; c.strokeStyle = 'rgba(80,45,18,.6)'; for (const q of [-3, 16, -16]) { c.beginPath(); c.arc(CX, CY, RH + q, 0, TAU); c.stroke(); } c.strokeStyle = 'rgba(255,240,205,.7)'; c.beginPath(); c.arc(CX, CY, RH + 9, Math.PI * 1.02, Math.PI * 1.6); c.stroke();
  c.fillStyle = '#b98a3c'; c.fillRect(CX - 26, CY - RH - 36, 52, 22); c.fillStyle = '#f0cf7e'; c.fillRect(CX - 26, CY - RH - 36, 52, 6); c.fillStyle = '#8a6222'; c.beginPath(); c.arc(CX + 36, CY - RH - 25, 13, 0, TAU); c.fill();
  // jarum + benang di hujung jahitan
  const k = Math.max(0, Math.min(N - 1, n)), q0 = ST[Math.max(0, k - 1)], act = Math.min(1, Math.max(0, p * 30)) * Math.min(1, (1 - p) * 30 + 0);
  // jarum berayun dari kedudukan rehat ke kawasan jahitan (purata supaya licin)
  let ax = 0, ay = 0, m = 0; for (let i = Math.max(0, n - 260); i < Math.min(N, n + 1); i++) { ax += ST[i].x; ay += ST[i].y; m++; } ax = m ? ax / m : q0.x; ay = m ? ay / m : q0.y;
  const rx = 1390, ry = 860, nx = rx + (ax - rx) * act, ny = ry + (ay - ry) * act + Math.sin(TAU * 14 * t) * 10 * act, an = -0.62 + 0.12 * Math.sin(TAU * 14 * t) * act, lift = 16 + 14 * act;
  const nd = (ox: number, oy: number, col: string, w: number) => { c.save(); c.translate(nx + ox, ny + oy); c.rotate(an); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(70, -w, 190, -w * 0.8); c.quadraticCurveTo(206, 0, 190, w * 0.8); c.quadraticCurveTo(70, w, 0, 0); c.fill(); c.restore(); };
  nd(lift, lift * 1.3, 'rgba(60,35,15,.28)', 6);
  const ex = nx + Math.cos(an) * 178, ey = ny + Math.sin(an) * 178; c.strokeStyle = '#c23a5c'; c.lineWidth = 4.6; c.beginPath(); c.moveTo(ex, ey); c.bezierCurveTo(ex + 120, ey - 60, 1420, 520 + 30 * Math.sin(TAU * t), 1610, 850); c.stroke(); c.strokeStyle = 'rgba(255,200,210,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(ex, ey - 1.6); c.bezierCurveTo(ex + 120, ey - 62, 1420, 518 + 30 * Math.sin(TAU * t), 1610, 848); c.stroke();
  nd(0, 0, '#c9ced4', 5.6); nd(-1, -1.4, '#f8fbff', 2.2); c.save(); c.translate(nx, ny); c.rotate(an); c.fillStyle = '#6a5a3a'; c.beginPath(); c.ellipse(178, 0, 9, 1.9, 0, 0, TAU); c.fill(); c.restore();
  // gelendong benang
  for (const [x, y, h, s] of [[1640, 880, 345, 1], [1780, 930, 158, 0.9], [1525, 965, 44, 0.8]]) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(80,50,20,.28)'; c.beginPath(); c.ellipse(18, 62, 70, 15, 0, 0, TAU); c.fill(); c.fillStyle = '#d9a866'; c.beginPath(); c.roundRect(-52, 42, 104, 20, 9); c.fill(); g = c.createLinearGradient(-44, 0, 44, 0); g.addColorStop(0, `hsl(${h} 60% 62%)`); g.addColorStop(1, `hsl(${h} 60% 34%)`); c.fillStyle = g; c.fillRect(-42, -52, 84, 96); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; for (let i = 0; i < 13; i++) { c.beginPath(); c.moveTo(-42, -48 + i * 7.4); c.lineTo(42, -44 + i * 7.4); c.stroke(); } c.fillStyle = '#eec48a'; c.beginPath(); c.roundRect(-52, -68, 104, 20, 9); c.fill(); c.fillStyle = '#8a5a2a'; c.beginPath(); c.ellipse(0, -60, 15, 4, 0, 0, TAU); c.fill(); c.restore(); }
};
export const M142WokingStitch: React.FC = () => {
  const t = (useT() + 0.58) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => draw(ref.current!.getContext('2d')!, t), [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
