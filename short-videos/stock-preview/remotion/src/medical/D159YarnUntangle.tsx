import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Krayon di atas kertas: kusut fikiran di kiri ditarik keluar menjadi gulungan kemas berpusing di kanan. */
const R = mulberry32(159);
const KN = Array.from({length: 260}, (_, i) => { const u = i / 260, a = u * TAU * 23, r = 70 + 180 * Math.abs(Math.sin(u * 37.7)) * (0.55 + 0.45 * Math.sin(u * 91)); return [Math.cos(a * 1.13 + 2 * Math.sin(u * 60)) * r * 1.16, Math.sin(a * 0.83 + 1.6 * Math.cos(u * 44)) * r * 0.92]; });
const GR = Array.from({length: 2600}, () => [R() * W, R() * H, R(), R() * 3 + 1]);
export const D159YarnUntangle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#f6f0e4'; g.fillRect(0, 0, W, H);
    for (const p of GR) { g.fillStyle = p[2] > 0.5 ? 'rgba(180,160,130,0.16)' : 'rgba(255,255,255,0.6)'; g.fillRect(p[0], p[1], p[3], 1.6); }
    // garis krayon: beberapa coretan bertindih bergetar "boil" 8 kali seloop, disambung semula tepat
    const bo = Math.floor(t * 40 + 1e-6) % 4;
    const crayon = (pts: number[][], w: number, c: number[], seed: number, a = 1) => { for (let k = 0; k < 4; k++) { const r = mulberry32(seed * 13 + k * 7 + bo * 101), ox = (r() - 0.5) * w * 0.5, oy = (r() - 0.5) * w * 0.5; g.strokeStyle = `rgba(${c.join()},${(0.34 + 0.1 * k) * a})`; g.lineWidth = w * (0.42 + 0.2 * r()); g.setLineDash([26 + r() * 40, 2 + r() * 3, 12 + r() * 22, 1.5]); g.lineDashOffset = r() * 60; g.beginPath(); pts.forEach(([x, y]) => g.lineTo(x + ox, y + oy)); g.stroke(); } g.setLineDash([]); };
    const ink = [58, 52, 56], red = [206, 62, 52];
    // lantai
    crayon([[60, 902], [500, 910], [1000, 900], [1500, 912], [1860, 904]], 9, [150, 134, 116], 2, 0.7);
    for (let i = 0; i < 16; i++) crayon([[260 + i * 26, 934 - (i % 3) * 5], [320 + i * 26, 918]], 7, [170, 154, 136], 40 + i, 0.5); for (let i = 0; i < 13; i++) crayon([[1390 + i * 24, 934 - (i % 3) * 5], [1444 + i * 24, 918]], 7, [170, 154, 136], 60 + i, 0.5);
    // kusut: satu garis panjang mengalir sepanjang dirinya
    const KX = 480, KY = 640, n = KN.length, at = (u: number) => { const k = (((u % 1) + 1) % 1) * n, i = Math.floor(k), f = k - i, a = KN[i], b = KN[(i + 1) % n], c = KN[(i + 2) % n], q = KN[(i + n - 1) % n]; return [0, 1].map((d) => 0.5 * (2 * a[d] + (b[d] - q[d]) * f + (2 * q[d] - 5 * a[d] + 4 * b[d] - c[d]) * f * f + (3 * a[d] - q[d] - 3 * b[d] + c[d]) * f * f * f)); };
    const shr = 1 + 0.03 * Math.sin(TAU * 2 * t);
    for (let s = 0; s < 6; s++) { const P: number[][] = []; for (let i = 0; i <= 150; i++) { const u = s / 6 + (i / 150) / 6, [x, y] = at(u), w = 9 * Math.sin(TAU * (3 * t) + u * 90); P.push([KX + x * shr + w, KY + y * shr + w * 0.7]); } crayon(P, 8, s % 2 ? ink : [92, 82, 88], 5 + s, 0.86); }
    // tiga lintasan merah di dalam kusut yang keluar sebagai benang
    const T: number[][] = []; for (let i = 0; i <= 90; i++) { const u = 0.62 + (i / 90) * 0.3, [x, y] = at(u); T.push([KX + x * shr * 0.94, KY + y * shr * 0.94]); } crayon(T, 11, red, 31, 1);
    const st = T[T.length - 1], BX = 1450, BY = 690, BR = 208, th: number[][] = []; for (let i = 0; i <= 80; i++) { const u = i / 80, x = st[0] + (BX - 110 - st[0]) * u, y = st[1] + (BY - BR + 8 - st[1]) * (u * u * (3 - 2 * u)) - Math.sin(Math.PI * u) * 150 * (1 - 0.25 * Math.sin(TAU * 2 * t)) + 14 * Math.sin(u * 13 - TAU * 6 * t) * Math.sin(Math.PI * u); th.push([x, y]); } th.push([BX - 40, BY - BR + 2]); crayon(th, 12, red, 33, 1);
    // titik krayon bergerak sepanjang benang menandakan tarikan
    for (let k = 0; k < 6; k++) { const u = (k / 6 + t * 5) % 1, p = th[Math.floor(u * 79)]; crayon([[p[0] - 9, p[1] - 22], [p[0] + 3, p[1] - 34]], 6, [240, 150, 90], 70 + k, Math.sin(Math.PI * u)); }
    // gulungan
    g.fillStyle = 'rgba(236,120,98,0.35)'; g.beginPath(); g.arc(BX, BY, BR, 0, TAU); g.fill();
    const ro = TAU * t * 2; for (let f = 0; f < 3; f++) for (let i = -5; i <= 5; i++) { const an = ro + (f * TAU) / 6, k = i / 6, P: number[][] = []; for (let j = 0; j <= 26; j++) { const v = -1 + j / 13, rr = Math.sqrt(Math.max(0, 1 - k * k)), x = v * rr * BR, y = (k + 0.16 * (1 - v * v) * (i < 0 ? -1 : 1)) * BR; const l = Math.hypot(x, y), q = l > BR ? BR / l : 1; P.push([BX + (x * Math.cos(an) - y * Math.sin(an)) * q, BY + (x * Math.sin(an) + y * Math.cos(an)) * q]); } crayon(P, 7, f === 0 ? red : f === 1 ? [226, 96, 74] : [176, 40, 44], 100 + f * 20 + i, 0.62); }
    const C: number[][] = []; for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU; C.push([BX + Math.cos(a) * BR, BY + Math.sin(a) * BR]); } crayon(C, 10, [150, 30, 38], 200, 1);
    // awan coretan kecil di atas kusut dan hati kecil di atas gulungan
    for (let i = 0; i < 3; i++) { const b = 1 + 0.12 * Math.sin(TAU * (3 * t + i / 3)), x = 330 + i * 130, y = 260 + (i % 2) * 46; const z: number[][] = [[-34, 2], [-20, -16], [-8, 14], [6, -18], [18, 12], [32, -8]].map(([a, c]) => [x + a * b, y + c * b]); crayon(z, 9, ink, 300 + i, 0.8); }
    for (let i = 0; i < 3; i++) { const u = (i / 3 + t * 2) % 1, x = BX - 20 + i * 44 + 16 * Math.sin(u * 7), y = BY - BR - 20 - u * 210, s = 1.5 * Math.sin(Math.PI * u), P: number[][] = []; for (let j = 0; j <= 24; j++) { const a = (j / 24) * TAU; P.push([x + 16 * Math.sin(a) ** 3 * s, y - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s]); } crayon(P, 7 * Math.max(0.2, s / 1.5), red, 320 + i, Math.sin(Math.PI * u)); }
  }, [t]);
  return <AbsoluteFill style={{background: '#f6f0e4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
