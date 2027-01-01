import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** pita logam terlipat jadi 2028: kilau merambat pada pita. */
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
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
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
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const Y = yr(960, 330, 250, 400, 110, 2.6, 0.45);

export const N0960MetalRibbonYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#120f12'}}>
      <Cv d={(c) => {
bg(c, ['#1a1519', '#2b2024', '#0e0b0e']); rg(c, 960, 860, 900, [[0, 'rgba(196,110,70,.24)'], [1, 'rgba(196,110,70,0)']]);
const rib = (flip: number, al: number) => Y.flat().forEach((l, j) => {
  const p = along(l, 5), n = p.length;
  for (let i = 0; i < n - 1; i++) {
    const [x, y, a] = p[i], q = p[i + 1], s = Math.sin(a * 2 + TAU * t + j * 0.7), h = pulse(t * 2, i / n + j * 0.2, 0.045) + pulse(t * 2 + 0.5, i / n + j * 0.2, 0.045);
    const k = mix(mix('#5a2417', '#d98352', 0.5 + 0.5 * s), '#fff0dd', cl(h * 0.85 + Math.max(0, s - 0.8) * 2));
    const nx = Math.sin(a) * 40, ny = -Math.cos(a) * 40, f = (v: number) => (flip ? 1510 - v * 1 : v);
    c.globalAlpha = al * (flip ? cl((y - 430) / 300) : 1);
    for (const [u, v, kk] of [[-1, -0.72, lit(k, 0.35)], [-0.74, 0.62, k], [0.6, 1, lit(k, -0.42)]] as const) {
      const qx = Math.sin(q[2]) * 40, qy = -Math.cos(q[2]) * 40; c.fillStyle = kk; c.strokeStyle = kk; c.lineWidth = 0.7;
      c.beginPath(); c.moveTo(x + nx * u, f(y + ny * u)); c.lineTo(x + nx * v, f(y + ny * v)); c.lineTo(q[0] + qx * v, f(q[1] + qy * v)); c.lineTo(q[0] + qx * u, f(q[1] + qy * u)); c.closePath(); c.fill(); c.stroke();
    }
  }
});
rib(1, 0.2); c.globalAlpha = 1; rib(0, 1);
      }} />
    </AbsoluteFill>
  );
};
