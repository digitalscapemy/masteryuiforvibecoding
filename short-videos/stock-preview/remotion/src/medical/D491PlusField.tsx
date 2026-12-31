import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Medan 3D tanda tambah bercahaya biru-cyan, ketinggian beralun dan kamera meluncur ke depan. Ruang teks atas. */
const NX = 46, NZ = 40, S = 1, F = 900;
export const D491PlusField: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#030b22'); b.addColorStop(0.42, '#0a3a72'); b.addColorStop(0.5, '#06224e'); b.addColorStop(1, '#020816'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const h = g.createRadialGradient(960, 440, 0, 960, 440, 1000); h.addColorStop(0, 'rgba(60,200,255,.42)'); h.addColorStop(0.4, 'rgba(40,120,230,.16)'); h.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = h; g.fillRect(0, 0, W, H);
    const mv = t * 8; // 8 sel sepusingan; gelombang ikut kedudukan mutlak modulo 8 sel
    const cy = 3.4, pit = 0.17, cp = Math.cos(pit), sp = Math.sin(pit); g.lineJoin = 'round';
    for (let k = NZ; k >= 0; k--) { const wz = k - (mv % 1), id = k + Math.floor(mv); for (let i = 0; i < NX; i++) { const x = (i - NX / 2 + 0.5) * S + (id & 1 ? 0.5 : 0) - 0.25, az = wz + mv, hh = 0.75 * Math.sin(TAU * (x / 12 + t)) + 0.6 * Math.sin(TAU * (az / 8 - 2 * t)) + 0.35 * Math.sin(TAU * (x / 7 - az / 8 + t)); const zz = wz + 1.6; if (zz < 1.3) continue; const pr = (px: number, py: number, pz: number): [number, number] => { const Y = cy - py, z2 = pz * cp + Y * sp, y2 = Y * cp - pz * sp; return [960 + (px * F) / z2, 470 + (y2 * F) / z2]; };
      const c0 = pr(x, hh, zz); if (c0[0] < -90 || c0[0] > W + 90 || c0[1] > H + 90) continue; const u = (hh + 1.7) / 3.4, fg = Math.max(0, Math.min(1, (NZ - 2 - k + (mv % 1)) / 16)) * Math.min(1, (zz - 1.3) / 1.2); const L = 0.34, w = 0.115, P: [number, number][] = [[-w, -L], [w, -L], [w, -w], [L, -w], [L, w], [w, w], [w, L], [-w, L], [-w, w], [-L, w], [-L, -w], [-w, -w]];
      const pt = P.map(([a, c]) => pr(x + a, hh, zz + c)), lo = P.map(([a, c]) => pr(x + a, hh - 0.2, zz + c)); g.globalAlpha = fg; g.fillStyle = `rgb(${(8 + 20 * u) | 0},${(50 + 70 * u) | 0},${(120 + 80 * u) | 0})`; g.beginPath(); lo.forEach((p, q) => (q ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); if (zz < 14) for (const [a, c] of [[0, 1], [10, 11], [8, 9], [2, 3], [4, 5], [6, 7], [11, 0], [9, 10], [3, 4], [1, 2]]) { g.beginPath(); g.moveTo(pt[a][0], pt[a][1]); g.lineTo(pt[c][0], pt[c][1]); g.lineTo(lo[c][0], lo[c][1]); g.lineTo(lo[a][0], lo[a][1]); g.fill(); }
      const v = u * u; g.fillStyle = `rgb(${(28 + 190 * v * u) | 0},${(120 + 130 * v) | 0},${(205 + 50 * v) | 0})`; g.beginPath(); pt.forEach((p, q) => (q ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); if (u > 0.72) { const r = (260 / zz) * (u - 0.72) * 3, q = g.createRadialGradient(c0[0], c0[1], 0, c0[0], c0[1], r); q.addColorStop(0, 'rgba(150,240,255,.5)'); q.addColorStop(1, 'rgba(80,200,255,0)'); g.fillStyle = q; g.fillRect(c0[0] - r, c0[1] - r, r * 2, r * 2); } } }
    g.globalAlpha = 1;
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
