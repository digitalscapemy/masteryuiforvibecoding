import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** bata menonjol pada dinding membentuk 2028: bata timbul dan masuk, cahaya serong. */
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
/** Jarak ke garis terdekat. */
const near = (ls: Pt[][], x: number, y: number) => {
  let m = 1e9;
  for (const l of ls) for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], dx = l[i][0] - ax, dy = l[i][1] - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const q = (x - ax - k * dx) ** 2 + (y - ay - k * dy) ** 2; if (q < m) m = q;
  }
  return Math.sqrt(m);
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
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const L = yr(960, 300, 245, 480, 150, 5, 0.48).flat();
const BW = 74, BH = 30, BR = rep(37 * 28, (i) => { const r = Math.floor(i / 28), x = (i % 28) * BW - (r % 2) * BW / 2 - 20, y = r * BH - 10, q = ((i * 7919) % 101) / 101; return {x, y, k: near(L, x + BW / 2, y + BH / 2) < 42, c: mix('#b0553a', '#c87352', q), q}; });

export const N0933BrickBondYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#b4583c'}}>
      <Cv d={(c) => {
c.fillStyle = '#8d4630'; c.fillRect(0, 0, W, H);
const ang = 0.9 + 0.5 * Math.sin(TAU * t), lx = Math.cos(ang) * 20, ly = Math.sin(ang) * 20;
for (const p of [0, 1]) for (const b of BR) {
  if ((b.k ? 1 : 0) !== p) continue; const e = b.k ? 0.62 + 0.38 * Math.sin(TAU * (t * 2 - b.x / 1500 - b.y / 2600)) : 0.1 + 0.06 * Math.sin(TAU * (t + b.q));
  c.fillStyle = `rgba(52,18,8,${b.k ? 0.5 : 0.28})`; c.beginPath(); c.moveTo(b.x + 2, b.y + 2); c.lineTo(b.x + BW - 3, b.y + 2); c.lineTo(b.x + BW - 3 + lx * e, b.y + 2 + ly * e); c.lineTo(b.x + BW - 3 + lx * e, b.y + BH - 3 + ly * e); c.lineTo(b.x + 2 + lx * e, b.y + BH - 3 + ly * e); c.lineTo(b.x + 2, b.y + BH - 3); c.fill();
  const o = -5 * e, k = b.k ? mix('#f4d9ae', '#fbeccb', b.q) : b.c; c.fillStyle = lit(k, -0.36); c.fillRect(b.x + 2, b.y + 2, BW - 5, BH - 5); c.fillStyle = k; c.fillRect(b.x + 2 + o, b.y + 2 + o, BW - 5, BH - 5); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(b.x + 2 + o, b.y + 2 + o, BW - 5, 2.4);
  c.fillStyle = 'rgba(60,20,8,.14)'; for (let q = 0; q < 3; q++) c.fillRect(b.x + 8 + o + ((b.q * 1000 + q * 23) % (BW - 18)), b.y + 7 + o + ((b.q * 700 + q * 9) % (BH - 14)), 4, 2.5);
}
const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,214,150,.3)'); g.addColorStop(0.5, 'rgba(255,214,150,0)'); g.addColorStop(1, 'rgba(40,8,30,.34)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      }} />
    </AbsoluteFill>
  );
};
