import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** stensil 2028 disembur pada bata: tin semburan lalu, kabus cat. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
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
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const L = yr(820, 330, 220, 380, 110, 4.5, 0.47);
const BR = rep(16 * 23, (i) => { const r = Math.floor(i / 23), k = ((i * 7919) % 97) / 97; return {x: (i % 23) * 92 - (r % 2) * 46 - 20, y: r * 70, c: mix('#7d3b2c', '#a85f48', k)}; });
const DR = rnd(31, 420, 4), TK = [[270, 1], [650, 3], [980, 2], [1310, 4]];

export const N0926SprayStencil: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#8c4a3a'}}>
      <Cv d={(c) => {
c.fillStyle = '#c9b8a4'; c.fillRect(0, 0, W, H); BR.forEach((b, i) => { c.fillStyle = b.c; c.fillRect(b.x, b.y, 86, 63); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(b.x, b.y, 86, 5); c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(b.x, b.y + 56, 86, 7); for (let q = 0; q < 4; q++) { c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(b.x + ((i * 31 + q * 23) % 80), b.y + ((i * 17 + q * 13) % 56), 4, 3); } });
rg(c, 500, 300, 1500, [[0, 'rgba(255,230,190,.28)'], [0.6, 'rgba(255,230,190,0)'], [1, 'rgba(20,8,20,.35)']]);
const u = md(t + 0.6), p = ss(0, 1, cl(u / 0.5)), fade = 1 - ss(0.88, 0.99, u), X = 60 + p * 1640;
for (const s of DR) { const x = 120 + s[0] * 1400, y = 250 + s[1] * 560, a = cl((X - x) / 120) * fade * (s[3] * 0.5); c.fillStyle = `rgba(23,178,168,${a * 0.5})`; c.beginPath(); c.arc(x, y, 2 + s[2] * 5, 0, TAU); c.fill(); }
c.save(); c.beginPath(); c.rect(0, 0, X + 40, H); c.clip(); c.globalAlpha = fade; for (let i = 7; i > 0; i--) tr(c, L.flat(), 60 + i * 11, 'rgba(23,178,168,.07)'); const g = c.createLinearGradient(0, 320, 0, 720); g.addColorStop(0, '#f8fffb'); g.addColorStop(1, '#8feee0'); tr(c, L.flat(), 64, g);
BR.forEach((b) => { c.fillStyle = 'rgba(90,40,30,.16)'; c.fillRect(b.x - 6, b.y, 6, 70); c.fillRect(b.x, b.y + 63, 92, 7); });
c.strokeStyle = '#96523f'; c.lineWidth = 11; c.beginPath(); for (const g1 of L) { const m = g1.flat(), cx = (Math.min(...m.map((q) => q[0])) + Math.max(...m.map((q) => q[0]))) / 2; c.moveTo(cx, 294); c.lineTo(cx, 746); } c.stroke();
c.strokeStyle = '#8feee0'; c.lineCap = 'round'; for (const [x, k] of TK) { const q = ss(0.2 + (x / W) * 0.4, 0.86, u); c.lineWidth = 7; c.beginPath(); c.moveTo(x, 720); c.lineTo(x, 722 + q * (50 + k * 26)); if (q > 0.02) c.stroke(); } c.restore();
if (u < 0.56) { const a = Math.min(1, u * 20) * (1 - ss(0.5, 0.56, u)), y = 520 + 150 * Math.sin(p * 26); c.globalAlpha = a; rg(c, X - 30, y, 150, [[0, 'rgba(190,255,245,.75)'], [0.4, 'rgba(120,240,225,.35)'], [1, 'rgba(120,240,225,0)']]); c.translate(X + 120, y - 20); c.rotate(-0.28 + 0.06 * Math.sin(p * 40)); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(-38, -30, 120, 300, 20); c.fill(); const m = c.createLinearGradient(-50, 0, 60, 0); m.addColorStop(0, '#0e7d76'); m.addColorStop(0.3, '#3fe0d0'); m.addColorStop(0.7, '#17b2a8'); m.addColorStop(1, '#0b5c57'); c.fillStyle = m; c.beginPath(); c.roundRect(-52, -30, 110, 290, 14); c.fill(); c.fillStyle = '#f5f7f6'; c.fillRect(-52, 60, 110, 90); c.fillStyle = '#ff6b4a'; c.beginPath(); c.arc(3, 105, 28, 0, TAU); c.fill(); c.fillStyle = '#d8dee0'; c.beginPath(); c.roundRect(-46, -52, 98, 26, 10); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-22, -92, 50, 42, 8); c.fill(); c.fillStyle = '#333'; c.fillRect(-26, -80, 8, 10); }
      }} />
    </AbsoluteFill>
  );
};
