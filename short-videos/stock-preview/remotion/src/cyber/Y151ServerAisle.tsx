import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kamera mara di lorong pusat data; unjuran satu titik lenyap, LED berkelip, jalur cahaya di lantai. */
const N = 14, D = 2.2, VX = 960, VY = 500, F = 820;
const r0 = mulberry32(151);
const LED = Array.from({length: 2 * 18 * 6}, () => ({p: r0(), k: 1 + Math.floor(r0() * 4), c: r0(), on: r0() > 0.35, w: r0()}));

export const Y151ServerAisle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#040a16'; g.fillRect(0, 0, W, H);
    const P = (x: number, y: number, z: number): [number, number] => [VX + (x * F) / z, VY + (y * F) / z];
    const quad = (a: number[], b: number[], c: number[], d: number[], f: string | CanvasGradient) => { g.fillStyle = f; g.beginPath(); [a, b, c, d].forEach((p, i) => { const q = P(p[0], p[1], p[2]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fill(); };
    const fog = (z: number) => Math.min(1, Math.max(0, (N * D - z) / (N * D * 0.85))), mix = (r: number, gg: number, b: number, k: number, a = 1) => `rgba(${Math.round(12 + (r - 12) * k)},${Math.round(40 + (gg - 40) * k)},${Math.round(72 + (b - 72) * k)},${a})`;
    const go = t * D * 4;
    for (let i = N - 1; i >= 0; i--) {
      const z1r = i * D - (go % D) + 0.35, z0 = Math.max(0.42, z1r), z1 = z1r + D; if (z1 < 0.5) continue; const k = fog(z0), id = (i + Math.floor(go / D)) % 2;
      quad([-1.5, 1.1, z0], [1.5, 1.1, z0], [1.5, 1.1, z1], [-1.5, 1.1, z1], mix(18, 34, 58, k)); quad([-1.5, -1.25, z0], [1.5, -1.25, z0], [1.5, -1.25, z1], [-1.5, -1.25, z1], mix(9, 18, 34, k));
      // jubin + jalur cahaya lantai
      quad([-0.72, 1.1, z0], [-0.66, 1.1, z0], [-0.66, 1.1, z1], [-0.72, 1.1, z1], mix(40, 220, 255, k, 0.85)); quad([0.66, 1.1, z0], [0.72, 1.1, z0], [0.72, 1.1, z1], [0.66, 1.1, z1], mix(40, 220, 255, k, 0.85));
      const zt = z1r + D * 0.5; if (zt > 0.45) quad([-0.64, 1.1, zt], [0.64, 1.1, zt], [0.64, 1.1, zt + 0.03], [-0.64, 1.1, zt + 0.03], mix(60, 100, 150, k));
      const za = Math.max(0.42, z1r + 0.35), zb = z1r + D - 0.35; if (zb > 0.5) quad([-0.28, -1.24, za], [0.28, -1.24, za], [0.28, -1.24, zb], [-0.28, -1.24, zb], mix(215, 245, 255, k));
      for (const s of [-1, 1]) {
        const X = s * 1.0;
        quad([X, -1.05, z0], [X, 1.1, z0], [X, 1.1, z1], [X, -1.05, z1], mix(13, 22, 40, k)); quad([X, -1.05, z0], [X * 1.5, -1.05, z0], [X * 1.5, -1.05, z1], [X, -1.05, z1], mix(26, 44, 72, k));
        for (let q = 0; q < 2; q++) {
          const a0 = z1r + q * D * 0.5 + 0.05, a1 = z1r + (q + 1) * D * 0.5 - 0.05, c0 = Math.max(0.42, a0); if (a1 < 0.46) continue; const kk = fog(c0);
          quad([X * 0.99, -0.98, c0], [X * 0.99, 1.04, c0], [X * 0.99, 1.04, a1], [X * 0.99, -0.98, a1], mix(24, 38, 64, kk));
          for (let r = 0; r < 18; r++) {
            const y = -0.93 + r * 0.108; quad([X * 0.985, y, c0], [X * 0.985, y + 0.082, c0], [X * 0.985, y + 0.082, a1], [X * 0.985, y, a1], mix(8, 14, 27, kk));
            for (let l = 0; l < 6; l++) { const e = LED[(id * 18 + r) * 6 + l], zz = a0 + 0.12 + l * 0.12 + (s > 0 ? 0.04 : 0); if (!e.on || zz < 0.46) continue; const on = 0.25 + 0.75 * Math.max(0, Math.sin(TAU * (t * e.k * 2 + e.p))), bar = e.w > 0.8 ? 0.1 : 0.03, c = e.c > 0.94 ? [255, 90, 80] : e.c > 0.8 ? [120, 255, 170] : [70, 215, 255]; quad([X * 0.98, y + 0.03, zz], [X * 0.98, y + 0.055, zz], [X * 0.98, y + 0.055, zz + bar], [X * 0.98, y + 0.03, zz + bar], `rgba(${c.join(',')},${on * kk})`); }
          }
        }
      }
    }
    const h = g.createRadialGradient(VX, VY, 0, VX, VY, 330); h.addColorStop(0, 'rgba(190,245,255,.95)'); h.addColorStop(0.25, 'rgba(80,200,255,.5)'); h.addColorStop(1, 'rgba(40,150,255,0)'); g.fillStyle = h; g.fillRect(VX - 340, VY - 340, 680, 680);
    const v = g.createRadialGradient(VX, VY, 420, VX, VY, 1180); v.addColorStop(0, 'rgba(2,6,14,0)'); v.addColorStop(1, 'rgba(2,6,14,.75)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#040a16'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
