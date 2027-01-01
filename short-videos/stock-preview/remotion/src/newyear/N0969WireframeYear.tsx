import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** 2028 rangka dawai 3D berayun: model berputar perlahan. */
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
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const L = yr(0, -190, 210, 380, 90, 2.4).map((g) => g.map((l) => l.filter((_, i) => i % 3 === 0 || i === l.length - 1)));

export const N0969WireframeYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#050807'}}>
      <Cv d={(c) => {
bg(c, ['#04120c', '#050807', '#081a12']); const ry = 0.62 * Math.sin(TAU * t), rx = -0.18 + 0.1 * Math.cos(TAU * t);
const P = (x: number, y: number, z: number) => { const X = x * Math.cos(ry) + z * Math.sin(ry), Z = -x * Math.sin(ry) + z * Math.cos(ry), Y = y * Math.cos(rx) - Z * Math.sin(rx), ZZ = y * Math.sin(rx) + Z * Math.cos(rx), s = 1500 / (1500 + ZZ); return [960 + X * s, 520 + Y * s, s]; };
const F = (x: number, z: number) => { const s = 1500 / (1500 + z); return [960 + x * s, 520 + 330 * s, s]; };
const ln = (a: number[], b: number[], k: string, w: number) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
for (let i = -24; i <= 24; i++) { ln(F(i * 100, -900), F(i * 100, 1900), 'rgba(70,255,170,.34)', 1.8); }
for (let i = 0; i < 28; i++) { const z = (i - 9 + 1 - md(t * 2)) * 100; ln(F(-2400, z), F(2400, z), 'rgba(70,255,170,.34)', 1.8); }
for (const g of L) for (const l of g) {
  const o = l.map((p, i) => { const q = l[Math.max(0, i - 1)], r = l[Math.min(l.length - 1, i + 1)], a = Math.atan2(r[1] - q[1], r[0] - q[0]); return [p[0], p[1], Math.sin(a) * 26, -Math.cos(a) * 26]; });
  const V = [[1, -60], [-1, -60], [-1, 60], [1, 60]].map(([s, z]) => o.map((p) => P(p[0] + p[2] * s, p[1] + p[3] * s, z)));
  for (let i = 0; i < o.length; i++) for (let v = 0; v < 4; v++) { const a = V[v][i], f = a[2] > 1 ? 1 : 0.42; ln(a, V[(v + 1) % 4][i], `rgba(110,255,190,${0.4 * f})`, 1.3); if (i) ln(V[v][i - 1], a, `rgba(150,255,210,${0.95 * f})`, 2.4); c.fillStyle = `rgba(220,255,240,${f})`; c.fillRect(a[0] - 2.2, a[1] - 2.2, 4.4, 4.4); }
}
      }} />
    </AbsoluteFill>
  );
};
