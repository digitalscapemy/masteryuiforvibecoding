import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro rambutan: beribu bulu beralun seperti anemon laut, hujung hijau. Ruang teks kiri. */
type Hair = {n: [number, number, number]; l: number; w: number; p: number; h: number};
const make = (seed: number, n: number): Hair[] => {
  const r = mulberry32(seed);
  return Array.from({length: n}, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n, a = i * 2.399963 + (r() - 0.5) * 0.25, q = Math.sqrt(1 - y * y);
    return {n: [Math.cos(a) * q, y, Math.sin(a) * q] as [number, number, number], l: 0.46 + r() * 0.24, w: 1.25 + r() * 0.6, p: r(), h: r()};
  }).filter((h) => h.n[2] > -0.55).sort((a, b) => a.n[2] - b.n[2]);
};
const BIG = make(3, 560), SMALL = make(8, 300);

const fruit = (g: CanvasRenderingContext2D, hs: Hair[], t: number, cx: number, cy: number, R: number, dim: number) => {
  const body = g.createRadialGradient(cx + R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R * 1.02);
  body.addColorStop(0, `rgb(${220 * dim},${46 * dim},${62 * dim})`); body.addColorStop(0.6, `rgb(${150 * dim},${16 * dim},${44 * dim})`); body.addColorStop(1, `rgb(${60 * dim},${4 * dim},${26 * dim})`);
  let drawn = false;
  const base = () => { g.fillStyle = body; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); drawn = true; };
  for (const h of hs) {
    if (!drawn && h.n[2] > 0) base();
    const [x, y, z] = h.n, L = h.l * R;
    const ph = x * 0.55 + y * 0.4, s1 = wave(t, 2, ph) * 0.34 + wave(t, 3, ph * 1.7 + h.p * 0.2) * 0.12, s2 = wave(t, 1, y * 0.5 - x * 0.3 + 0.2) * 0.26;
    const bx = cx + x * R * 0.985, by = cy + y * R * 0.985;
    let px = bx, py = by, dx = x + (h.h - 0.5) * 0.9 * z + 0.1, dy = y + (h.p - 0.5) * 0.9 * z + 0.12;
    const pts: number[][] = [[px, py]], N = 7;
    for (let k = 1; k <= N; k++) {
      const u = k / N; dx += (s1 * u * 0.42 + (h.h - 0.5) * 0.16); dy += (s2 * u * 0.42 + u * 0.05);
      const m = L / N; px += dx * m * (0.82 + 0.18 * Math.hypot(x, y)); py += dy * m * (0.82 + 0.18 * Math.hypot(x, y)); pts.push([px, py]);
    }
    const lit = dim * (0.5 + 0.5 * Math.max(0, x * 0.45 - y * 0.55 + z * 0.55)), w0 = R * 0.034 * h.w;
    for (let k = 0; k < N; k++) {
      const u = k / N, gr = Math.max(0, (u - 0.42) / 0.58), a = pts[k], b = pts[k + 1];
      const c = (o: number) => `rgb(${(236 * (1 - gr) + 206 * gr) * lit + o},${(38 * (1 - gr) + 232 * gr) * lit + o},${(66 * (1 - gr) + 84 * gr) * lit + o})`;
      g.lineCap = 'round'; g.strokeStyle = c(-18); g.lineWidth = w0 * (1 - u * 0.82) + 1.4;
      g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
    }
    for (let k = 0; k < N && z > -0.1; k++) {
      const u = k / N, gr = Math.max(0, (u - 0.42) / 0.58), a = pts[k], b = pts[k + 1], q = 44;
      g.lineCap = 'butt'; g.strokeStyle = `rgb(${(236 * (1 - gr) + 206 * gr) * lit + q},${(38 * (1 - gr) + 232 * gr) * lit + q},${(66 * (1 - gr) + 84 * gr) * lit + q})`; g.lineWidth = w0 * (1 - u * 0.82) * 0.3;
      g.beginPath(); g.moveTo(a[0] + w0 * 0.16, a[1] - w0 * 0.2); g.lineTo(b[0] + w0 * 0.12, b[1] - w0 * 0.16); g.stroke();
    }
  }
};

export const F103RambutanHairs: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(1500, 260, 60, 1200, 540, 1400);
    bg.addColorStop(0, '#5f7f5a'); bg.addColorStop(0.35, '#2f5146'); bg.addColorStop(0.75, '#142b2c'); bg.addColorStop(1, '#0a1719');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const r = mulberry32(21);
    for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H, q = 40 + r() * 120, o = 0.05 + r() * 0.08, k = g.createRadialGradient(x, y, q * 0.7, x, y, q); k.addColorStop(0, `rgba(170,210,130,${o * (1 + 0.5 * wave(t, 1, r()))})`); k.addColorStop(1, 'rgba(170,210,130,0)'); g.fillStyle = k; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); }
    fruit(g, SMALL, t, 830 + wave(t, 1, 0.2) * 5, 880, 150, 0.42);
    fruit(g, BIG, t, 1340, 560 + wave(t, 1) * 6, 330, 1);
    for (let i = 0; i < 46; i++) { const k = 1 + Math.floor(r() * 2), u = (r() + t * k) % 1, x = r() * W + Math.sin(u * TAU) * 30, y = H * (1 - u), o = Math.sin(u * Math.PI) * 0.5; g.fillStyle = `rgba(255,240,190,${o})`; g.beginPath(); g.arc(x, y, 1.2 + r() * 2.2, 0, TAU); g.fill(); }
    const v = g.createRadialGradient(1200, 520, 500, 960, 540, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,8,10,.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#142b2c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
