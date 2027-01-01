import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** 2028 dengan herotan pita video: jalur tracking bergerak, warna terpisah. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const L = yr(960, 330, 240, 400, 110, 3).flat();
const NZ = rnd(9, 70, 5);

export const N0911TapeTracking: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#120b22'}}>
      <Cv d={(c) => {
const tk = md(t * 2) * (H + 260) - 130, gl = pulse(t, 0.3, 0.02) + pulse(t, 0.72, 0.03);
bg(c, ['#1a1033', '#241246', '#0e0a1f']);
c.globalCompositeOperation = 'lighter';
const sh = (y: number) => 5 * Math.sin(y * 0.02 + TAU * t * 3) + 46 * Math.exp(-(((y - tk) / 46) ** 2)) * Math.sin(y * 0.3) + gl * 60 * Math.sin(Math.floor(y / 54) * 7.3);
for (const [k, dx] of [['#ff1f5a', -13], ['#19ff9c', 0], ['#2a5bff', 13]] as const) for (let y = 300; y < 790; y += 6) { c.save(); c.beginPath(); c.rect(0, y, W, 6.3); c.clip(); tr(c, L, 62, k, 'round', dx * (1 + gl * 2) + sh(y), 0); c.restore(); }
c.globalCompositeOperation = 'source-over';
for (let y = 0; y < H; y += 6) { c.fillStyle = 'rgba(6,2,18,.34)'; c.fillRect(0, y, W, 2.4); }
for (let i = 0; i < 44; i++) { const y = tk + (i - 22) * 3.4, s = NZ[i]; c.fillStyle = `rgba(255,255,255,${0.5 * (1 - Math.abs(i - 22) / 22)})`; for (let q = 0; q < 5; q++) c.fillRect(md(s[q] + t * (q + 3) * 2) * W, y, 30 + s[(q + 1) % 5] * 260, 2.6); }
for (const s of NZ) { const on = md(s[3] + t * 6) < 0.16; if (on) { c.fillStyle = `rgba(255,255,255,${0.3 + s[4] * 0.5})`; c.fillRect(s[0] * W, s[1] * H, 10 + s[2] * 60, 2.5); } }
c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(130, 120); c.lineTo(130, 176); c.lineTo(178, 148); c.fill(); for (let i = 0; i < 9; i++) c.fillRect(1540 + i * 30, 120, 18, i < md(t) * 10 ? 52 : 12); for (let i = 0; i < 6; i++) c.fillRect(130 + i * 44, 930, 30, 10);
rg(c, 960, 540, 1250, [[0, 'rgba(0,0,0,0)'], [0.68, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.6)']]);
      }} />
    </AbsoluteFill>
  );
};
