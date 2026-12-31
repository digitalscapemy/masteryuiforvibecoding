import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kamera terma menyusur lorong rak: semua sejuk ungu-biru kecuali satu rak panas dalam setiap ulangan. */
const VX = 720, VY = 500, F = 900, HW = 330, HT = 470, HB = 330, DZ = 300, N = 6; // satu ulangan = N rak
const pal = (v: number): [number, number, number] => { const s: [number, number[]][] = [[0, [6, 3, 26]], [0.16, [32, 10, 88]], [0.34, [104, 18, 138]], [0.5, [190, 34, 110]], [0.66, [240, 92, 44]], [0.82, [255, 186, 40]], [1, [255, 252, 214]]]; const x = Math.max(0, Math.min(1, v)); for (let i = 0; i < s.length - 1; i++) if (x <= s[i + 1][0]) { const k = (x - s[i][0]) / (s[i + 1][0] - s[i][0]); return [0, 1, 2].map((j) => s[i][1][j] + (s[i + 1][1][j] - s[i][1][j]) * k) as [number, number, number]; } return [255, 252, 214]; };
const col = (v: number, a = 1) => { const c = pal(v); return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; };
const RND = mulberry32(292), U = Array.from({length: N * 2 * 12}, () => RND()), NOI = Array.from({length: 900}, () => ({x: RND() * W, y: RND() * H, p: RND(), s: 1.5 + RND() * 3}));

export const Y292ThermalRacks: React.FC = () => {
  const t = (useT() + 0.11) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const cam = t * N * DZ, P = (x: number, y: number, z: number): [number, number] => { const k = F / Math.max(40, z); return [VX + x * k, VY + y * k]; };
    const quad = (a: [number, number][], c: string | CanvasGradient) => { g.fillStyle = c; g.beginPath(); a.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fill(); };
    g.fillStyle = col(0.03); g.fillRect(0, 0, W, H);
    const fl = g.createLinearGradient(0, VY, 0, H); fl.addColorStop(0, col(0.05)); fl.addColorStop(1, col(0.21)); quad([P(-HW, HB, 5000), P(HW, HB, 5000), P(HW, HB, 200), P(-HW, HB, 200)], fl); const ce = g.createLinearGradient(0, 0, 0, VY); ce.addColorStop(0, col(0.17)); ce.addColorStop(1, col(0.04)); quad([P(-HW, -HT, 5000), P(HW, -HT, 5000), P(HW, -HT, 200), P(-HW, -HT, 200)], ce);
    const k0 = Math.floor(cam / DZ);
    // jubin lantai & kabel siling
    for (let i = k0 + 16; i >= k0; i--) { const z = i * DZ - cam + 100; if (z < 90) continue; const fg = Math.max(0, 1 - z / 4600); g.strokeStyle = col(0.3, 0.55 * fg); g.lineWidth = 3 * Math.min(2, F / z / 1.6); g.beginPath(); g.moveTo(...P(-HW, HB, z)); g.lineTo(...P(HW, HB, z)); g.stroke(); quad([P(-70, -HT, z), P(70, -HT, z), P(70, -HT, z + 170), P(-70, -HT, z + 170)], col(0.44, 0.75 * fg)); }
    for (const x of [-110, 0, 110]) { g.strokeStyle = col(0.28, 0.4); g.lineWidth = 2.4; g.beginPath(); g.moveTo(...P(x, HB, 4800)); g.lineTo(...P(x, HB, 210)); g.stroke(); }
    let hot: {x: number; y: number; w: number; h: number; z: number} | null = null;
    for (let i = k0 + 15; i >= k0 - 1; i--) for (const s of [-1, 1]) { const m = ((i % N) + N) % N, z0 = i * DZ - cam + 60, z1 = z0 + DZ - 34; if (z1 < 120) continue; const a = Math.max(125, z0), isH = m === 3 && s === 1, near = isH ? 0 : m === 2 && s === 1 ? 0.13 : m === 4 && s === 1 ? 0.13 : m === 3 ? 0.09 : 0, fg = Math.max(0, 1 - a / 4700), base = isH ? 0.6 : 0.13 + near, x = s * HW;
      quad([P(x, -HT + 40, a), P(x, -HT + 40, z1), P(x, HB, z1), P(x, HB, a)], col(base * fg + 0.02)); if (z0 > 125) quad([P(x, -HT + 40, z0), P(x + s * 90, -HT + 40, z0), P(x + s * 90, HB, z0), P(x, HB, z0)], col((base * 0.6) * fg + 0.01));
      for (let r = 0; r < 12; r++) { const u = U[(m * 2 + (s > 0 ? 1 : 0)) * 12 + r], y = -HT + 66 + r * 61, pul = 0.035 * Math.sin(TAU * (2 * t + u)), v = isH ? 0.7 + 0.3 * Math.exp(-(((r - 6) / 3.2) ** 2)) + pul : base + 0.03 + u * 0.12 + pul, q0 = Math.max(125, z0 + 16), q1 = z1 - 16; if (q1 < 126) continue; const A = P(x, y, q0), B = P(x, y, q1), C = P(x, y + 46, q1), D = P(x, y + 46, q0), G = g.createLinearGradient(A[0], 0, B[0], 0); G.addColorStop(0, col((v - 0.05) * fg)); G.addColorStop(0.55, col((v + 0.07) * fg)); G.addColorStop(1, col((v - 0.03) * fg)); quad([A, B, C, D], G); if (fg > 0.25) { const e0 = q0 + (q1 - q0) * 0.7, e1 = q0 + (q1 - q0) * 0.86; quad([P(x, y + 14, e0), P(x, y + 14, e1), P(x, y + 30, e1), P(x, y + 30, e0)], col((v + 0.2) * fg)); } }
      if (isH) { const zc = (Math.max(125, z0) + z1) / 2, c = P(x, -20, zc), k = F / zc, r = 620 * k, nf = Math.max(0, Math.min(1, (z1 - 170) / 420)), G = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); G.addColorStop(0, col(0.95, 0.5 * fg * nf)); G.addColorStop(0.35, col(0.7, 0.27 * fg * nf)); G.addColorStop(1, col(0.5, 0)); g.fillStyle = G; g.fillRect(c[0] - r, c[1] - r, r * 2, r * 2); // pantulan lantai dan asap haba
        quad([P(x, HB, Math.max(125, z0)), P(x, HB, z1), P(x - 230, HB, z1), P(x - 230, HB, Math.max(125, z0))], col(0.6, 0.3 * fg)); for (let j = 0; j < 9; j++) { const uu = (t * 3 + j / 9) % 1, pz = z0 + 40 + (j * 61) % (DZ - 90); if (pz < 140) continue; const p = P(x - 40 - 40 * Math.sin(TAU * (uu + j * 0.3)), 60 - uu * 520, pz), rr = (40 + 90 * uu) * (F / pz), q = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr); q.addColorStop(0, col(0.78, 0.2 * Math.sin(Math.PI * uu) * fg * nf)); q.addColorStop(1, col(0.6, 0)); g.fillStyle = q; g.fillRect(p[0] - rr, p[1] - rr, rr * 2, rr * 2); }
        if (z0 > 560 && z0 < 2100) { const p0 = P(x, -HT + 30, z0), p1 = P(x, HB, z0), p2 = P(x, HB, z1); hot = {x: p2[0], y: p0[1], w: p0[0] - p2[0], h: p1[1] - p0[1], z: z0}; } } }
    // kurungan sasaran pada rak panas
    if (hot) { const h = hot as {x: number; y: number; w: number; h: number; z: number}, a = Math.min(1, (2100 - h.z) / 260, (h.z - 560) / 140), m = 22 + 7 * Math.sin(TAU * 6 * t), x0 = h.x - m, x1 = h.x + h.w + m, y0 = h.y - m, y1 = h.y + h.h + m, L = 34 + h.w * 0.12; g.strokeStyle = `rgba(255,255,255,${0.95 * a})`; g.lineWidth = 6; g.beginPath(); ([[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]] as number[][]).forEach(([x, y, sx, sy]) => { g.moveTo(x + sx * L, y); g.lineTo(x, y); g.lineTo(x, y + sy * L); }); g.stroke(); }
    // kedalaman gelap
    const D = g.createRadialGradient(VX, VY, 20, VX, VY, 260); D.addColorStop(0, col(0.02, 0.95)); D.addColorStop(1, col(0.02, 0)); g.fillStyle = D; g.fillRect(VX - 260, VY - 260, 520, 520);
    // skala warna dan imbasan
    const V = g.createRadialGradient(960, 540, 560, 960, 540, 1180); V.addColorStop(0, 'rgba(4,2,18,0)'); V.addColorStop(1, 'rgba(4,2,18,0.72)'); g.fillStyle = V; g.fillRect(0, 0, W, H);
    const B = g.createLinearGradient(0, 820, 0, 260); for (let i = 0; i <= 10; i++) B.addColorStop(i / 10, col(i / 10)); g.fillStyle = 'rgba(4,2,18,0.7)'; g.fillRect(1816, 246, 44, 588); g.fillStyle = B; g.fillRect(1824, 254, 28, 572); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(1806, 254 + i * 71.5); g.lineTo(1794 - (i % 2 ? 0 : 10), 254 + i * 71.5); g.stroke(); }
    const sy = ((t * 2) % 1) * (H + 300) - 150, sg = g.createLinearGradient(0, sy - 120, 0, sy + 20); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(1, 'rgba(255,255,255,0.07)'); g.fillStyle = sg; g.fillRect(0, sy - 120, W, 140);
    for (const n of NOI) { g.fillStyle = `rgba(255,220,255,${0.05 + 0.045 * Math.sin(TAU * (9 * t + n.p))})`; g.fillRect(n.x, n.y, n.s, n.s); }
  }, [t]);
  return <AbsoluteFill style={{background: '#06031a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
