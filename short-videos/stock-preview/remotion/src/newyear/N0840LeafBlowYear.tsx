import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** daun kering ditiup pergi mendedahkan 2028 di laluan batu: daun berpusar menjauh dan kembali. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(960, 220, 250, 400, 80, 3), YL = Y.flat(), LV = rnd(55, 420, 7);

export const N0840LeafBlowYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#b9a98f'}}>
      <Cv d={(c) => {
c.fillStyle = '#8f8474'; c.fillRect(0, 0, W, H); for (let r = 0; r < 9; r++) for (let q = -1; q < 9; q++) { const x = q * 240 + (r % 2) * 120, y = r * 126 - 20, s = Math.abs(Math.sin(r * 7.1 + q * 3.7)); c.fillStyle = ['#c9bda6', '#bdb098', '#d2c7b2', '#b5a88f'][Math.floor(s * 4)]; c.beginPath(); c.roundRect(x + 5, y + 5, 230, 116, 13); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x + 16, y + 9, 206, 5); c.fillStyle = 'rgba(70,60,48,.16)'; c.fillRect(x + 14, y + 112, 208, 6); for (let z = 0; z < 7; z++) { c.fillStyle = 'rgba(80,70,56,.2)'; c.beginPath(); c.arc(x + 24 + ((z * 67 + r * 31) % 190), y + 22 + ((z * 41 + q * 23 + 60) % 80), 2 + (z % 3), 0, TAU); c.fill(); } }
tr(c, YL, 84, 'rgba(70,58,44,.55)'); c.save(); c.translate(4, 6); tr(c, YL, 74, '#5f5342'); c.restore(); tr(c, YL, 66, '#fff6e0'); c.save(); c.translate(-8, -9); tr(c, YL, 9, 'rgba(255,255,255,.9)'); c.restore();
const k = md(t + 0.5), L2 = ['#d9632a', '#f2a63a', '#b83f24', '#e8c24a', '#8a4a24', '#c9822e'];
for (const s of LV) { const hx = s[0] * 1980 - 30, hy = s[1] * 1120 - 20, d = hx / 2600 + s[4] * 0.1, out = ss(0.04 + d * 0.5, 0.2 + d * 0.5, k), inn = ss(0.66 + s[3] * 0.16, 0.84 + s[3] * 0.15, k), gone = k < 0.6; const x = gone ? hx + out * (1500 + s[2] * 900) : hx - (1 - inn) * (300 + s[2] * 300), y = gone ? hy - out * (100 + s[5] * 500) + 60 * Math.sin(out * 9 + s[6] * 6) : hy - (1 - inn) * (1250 + s[5] * 200), sp = gone ? out * (8 + s[6] * 10) : (1 - inn) * (5 + s[6] * 6), lf = gone ? out : 1 - inn; if (x > 2060 || y < -90) continue; const sc = (0.8 + s[2] * 0.75) * (1 + lf * 0.35), a = s[6] * TAU + sp + 0.04 * wave(t, 2, s[3]);
c.save(); c.translate(x + 7 + lf * 30, y + 9 + lf * 40); c.rotate(a); c.scale(sc, sc * (1 - 0.6 * Math.abs(Math.sin(sp * 0.7)))); c.fillStyle = `rgba(50,38,26,${0.34 - lf * 0.16})`; c.beginPath(); c.moveTo(-50, 0); c.quadraticCurveTo(-10, -38, 52, 0); c.quadraticCurveTo(-10, 38, -50, 0); c.fill(); c.restore();
c.save(); c.translate(x, y); c.rotate(a); c.scale(sc, sc * (1 - 0.6 * Math.abs(Math.sin(sp * 0.7)))); const col = L2[Math.floor(s[5] * 6)]; c.fillStyle = col; c.beginPath(); if (s[3] > 0.45) { c.moveTo(-50, 0); c.quadraticCurveTo(-10, -38, 52, 0); c.quadraticCurveTo(-10, 38, -50, 0); } else { c.moveTo(-40, 0); for (const p of [[-22, -12], [-26, -42], [-4, -24], [14, -46], [16, -18], [52, -20], [34, 0], [52, 20], [16, 18], [14, 46], [-4, 24], [-26, 42], [-22, 12]]) c.lineTo(p[0], p[1]); } c.fill(); c.strokeStyle = 'rgba(70,30,14,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-68, 0); c.lineTo(40, 0); for (const q of [-20, 0, 18]) { c.moveTo(q, 0); c.lineTo(q + 15, -15); c.moveTo(q, 0); c.lineTo(q + 15, 15); } c.stroke(); c.restore(); }
for (let i = 0; i < 9; i++) { const u = cl((k - 0.03 - i * 0.02) / 0.34), y = 110 + i * 108, x = u * 2700 - 400; if (u <= 0 || u >= 1) continue; c.strokeStyle = `rgba(255,250,236,${0.5 * Math.sin(Math.PI * u)})`; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 260, y); c.bezierCurveTo(x - 140, y - 34, x, y + 34, x + 110, y); c.stroke(); }
      }} />
    </AbsoluteFill>
  );
};
