import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Pastel kapur: takungan batu bulat bertangga di laluan karavan lama, air naik turun memantul awan. */
const CX = 1180, CY = 560, KY = 0.5;
const CH = (() => { const r = mulberry32(63); return Array.from({length: 9000}, () => [r(), r(), r(), r()]); })();
const hatch = (c: C, n: number, sd: number, P: (a: number, b: number) => number[] | null, k: string, w = 5, l = 20, an = 0.3) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < n; i++) { const q = CH[(sd * 211 + i) % 9000], p = P(q[0], q[1]); if (!p) continue; const a = an + (q[2] - 0.5) * 0.35 + (p[2] ?? 0), L = l * (0.5 + q[3]); c.moveTo(p[0], p[1]); c.lineTo(p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); } c.stroke(); };
const el = (c: C, r: number, z: number) => { c.beginPath(); c.ellipse(CX, CY - z, r, r * KY, 0, 0, TAU); };
const N = 7;

export const K139ZubaydahCistern: React.FC = () => {
  const t = useT(), lv = 0.5 - 0.5 * Math.cos(TAU * t), R = (i: number) => 610 - i * 62, Z = (i: number) => -i * 34, wz = -N * 34 + 14 + lv * 82, wr = 610 - ((-wz) / 34) * 62 + 26;
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = '#e4b98a'; c.fillRect(0, 0, W, H);
    hatch(c, 1500, 1, (a, b) => [a * W, b * H], 'rgba(246,214,166,0.55)', 9, 46, 0.12); hatch(c, 900, 2, (a, b) => [a * W, b * H], 'rgba(196,132,88,0.34)', 8, 38, 0.12); hatch(c, 420, 3, (a, b) => [a * W, b * H], 'rgba(255,240,206,0.5)', 5, 26, -0.2);
    // laluan lama berliku dan tapak batu
    c.strokeStyle = 'rgba(248,226,186,0.6)'; c.lineWidth = 92; c.lineCap = 'round'; c.beginPath(); c.moveTo(-60, 930); c.bezierCurveTo(260, 800, 330, 560, 560, 500); c.stroke(); hatch(c, 330, 5, (a) => { const u = a, x = -60 + u * 620, y = 930 - 430 * (u * u * (3 - 2 * u)); return [x + (CH[(a * 8000) | 0][2] - 0.5) * 80, y + (CH[(a * 7000) | 0][1] - 0.5) * 60]; }, 'rgba(255,246,220,0.55)', 6, 26, -0.7);
    for (let i = 0; i < 15; i++) { const u = i / 14, x = -20 + u * 540, y = 860 - 420 * (u * u * (3 - 2 * u)); c.fillStyle = 'rgba(120,70,70,0.4)'; c.beginPath(); c.ellipse(x + 10, y + 9, 19, 10, 0, 0, TAU); c.fill(); c.fillStyle = i % 2 ? '#c89272' : '#d8a884'; c.beginPath(); c.ellipse(x, y, 18, 11, 0.2, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,240,210,0.7)'; c.lineWidth = 3; c.beginPath(); c.arc(x - 3, y - 3, 8, 3.4, 5); c.stroke(); }
    // tembok luar takungan
    c.fillStyle = 'rgba(104,58,70,0.34)'; c.beginPath(); c.ellipse(CX + 46, CY + 54, 706, 706 * KY, 0, 0, TAU); c.fill(); c.fillStyle = '#b9805f'; el(c, 682, -34); c.fill(); c.fillStyle = '#efcf9f'; el(c, 682, 0); c.fill(); for (let i = 0; i < 74; i++) { const a = (i / 74) * TAU, a2 = a + TAU / 74, k = 0.5 + 0.5 * Math.cos(a - 3.8); c.fillStyle = `rgb(${212 + 34 * k | 0},${172 + 38 * k | 0},${124 + 46 * k | 0})`; c.beginPath(); c.ellipse(CX, CY, 676, 676 * KY, 0, a + 0.006, a2 - 0.006); c.ellipse(CX, CY, 616, 616 * KY, 0, a2 - 0.006, a + 0.006, true); c.fill(); if (Math.sin(a) > 0.05) { const x0 = CX + Math.cos(a) * 682, x1 = CX + Math.cos(a2) * 682, y0 = CY + Math.sin(a) * 682 * KY, y1 = CY + Math.sin(a2) * 682 * KY; poly(c, i % 3 ? '#b27a5a' : '#c48d68', [x0 + 1, y0 + 2], [x1 - 1, y1 + 2], [x1 - 1, y1 + 32], [x0 + 1, y0 + 32]); } }
    hatch(c, 520, 8, (a, b) => { const g = a * TAU, r = 618 + b * 56; return [CX + Math.cos(g) * r, CY + Math.sin(g) * r * KY]; }, 'rgba(255,246,220,0.5)', 4, 15, 0.5);
    // anak tangga: dinding belakang kelihatan, permukaan bertingkat
    for (let i = 0; i < N; i++) {
      const r0 = R(i), z0 = Z(i), z1 = Z(i + 1), r1 = R(i + 1);
      for (let q = 0; q <= 34; q += 2) { const k = q / 34; c.fillStyle = `rgb(${176 - i * 11 - 22 * k | 0},${118 - i * 7 - 14 * k | 0},${98 - i * 2 - 6 * k | 0})`; el(c, r0, z0 - q); c.fill(); }
      c.fillStyle = lin(c, CX - r0, 0, CX + r0, 0, [0, `rgb(${158 - i * 9},${104 - i * 6},${104 - i * 2})`], [0.6, `rgb(${222 - i * 13},${176 - i * 12},${128 - i * 6})`], [1, `rgb(${240 - i * 13},${200 - i * 12},${150 - i * 7})`]); el(c, r0, z1); c.fill();
      hatch(c, 240, 20 + i, (a, b) => { const g = a * TAU, r = r1 + b * (r0 - r1); return [CX + Math.cos(g) * r, CY - z1 + Math.sin(g) * r * KY]; }, `rgba(255,236,196,${0.4 - i * 0.03})`, 4, 16, 0.3); hatch(c, 150, 30 + i, (a, b) => { const g = Math.PI + a * Math.PI, r = r0 - b * 6; return [CX + Math.cos(g) * r, CY - z0 + Math.sin(g) * r * KY + 4 + b * 26]; }, 'rgba(96,50,62,0.34)', 4, 12, 1.4);
      c.strokeStyle = 'rgba(255,240,206,0.75)'; c.lineWidth = 3.4; c.beginPath(); c.ellipse(CX, CY - z1, r0 - 2, (r0 - 2) * KY, 0, 0.1, Math.PI - 0.1); c.stroke();
    }
    c.fillStyle = '#5e4450'; el(c, R(N), Z(N)); c.fill();
    // tangga lurus turun
    for (let i = 0; i < N * 2; i++) { const r0 = 624 - i * 31, z = -i * 17, a0 = 2.62 - i * 0.004, a1 = 2.86 + i * 0.012, P = (r: number, a: number, zz: number) => [CX + Math.cos(a) * r, CY - zz + Math.sin(a) * r * KY]; if (z < wz - 8) break; poly(c, i % 2 ? '#f1d3a6' : '#e6c08f', P(r0, a0, z), P(r0, a1, z), P(r0 - 34, a1, z), P(r0 - 34, a0, z)); poly(c, '#9c6654', P(r0 - 32, a0, z), P(r0 - 32, a1, z), P(r0 - 32, a1, z - 17), P(r0 - 32, a0, z - 17)); }
    // air
    c.save(); el(c, wr, wz); c.clip(); c.fillStyle = lin(c, 0, CY - wz - wr * KY, 0, CY - wz + wr * KY, [0, '#1f6f7c'], [0.5, '#3fa9ae'], [1, '#9fdcd0']); c.fillRect(CX - 700, 0, 1400, H); for (let i = 0; i < 5; i++) { const x = CX - 620 + fr(i / 5 + t) * 1300, y = CY - wz - 110 + i * 56; hatch(c, 90, 50 + i, (a, b) => [x + (a - 0.5) * 300 * (1 - Math.abs(b - 0.5)), y + (b - 0.5) * 54], 'rgba(244,252,244,0.55)', 7, 34, 0.02); } hatch(c, 420, 61, (a, b) => { const g = a * TAU, r = Math.sqrt(b) * wr; return [CX + Math.cos(g) * r + 12 * wave(t, 2, b), CY - wz + Math.sin(g) * r * KY]; }, 'rgba(18,88,104,0.3)', 4, 26, 0.02); hatch(c, 260, 67, (a, b) => { const g = a * TAU, r = Math.sqrt(b) * wr; return [CX + Math.cos(g) * r - 12 * wave(t, 2, b * 2), CY - wz + Math.sin(g) * r * KY]; }, 'rgba(226,250,242,0.5)', 3, 22, 0.02);
    for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); c.strokeStyle = `rgba(240,255,250,${0.7 * (1 - u)})`; c.lineWidth = 4; c.beginPath(); c.ellipse(CX + 60, CY - wz + 20, 16 + 200 * u, (16 + 200 * u) * KY, 0, 0, TAU); c.stroke(); } c.restore(); c.strokeStyle = 'rgba(244,255,248,0.85)'; c.lineWidth = 6; el(c, wr - 3, wz); c.stroke();
    // empat tiang kecil dan burung minum
    for (const a of [0.55, 1.05, 3.9, 5.5]) { const x = CX + Math.cos(a) * 648, y = CY + Math.sin(a) * 648 * KY; c.fillStyle = 'rgba(104,58,70,0.4)'; c.beginPath(); c.ellipse(x + 40, y + 14, 50, 13, 0.2, 0, TAU); c.fill(); c.fillStyle = lin(c, x - 20, 0, x + 20, 0, [0, '#a76f58'], [1, '#f6d9ac']); c.fillRect(x - 20, y - 78, 40, 84); c.beginPath(); c.ellipse(x, y + 6, 20, 9, 0, 0, TAU); c.fill(); poly(c, '#f6dcb0', [x - 26, y - 74], [x, y - 116], [x + 26, y - 74]); poly(c, '#b98065', [x - 26, y - 74], [x, y - 116], [x - 4, y - 74]); hatch(c, 26, Math.round(a * 10), (p, q) => [x - 14 + p * 28, y - 70 + q * 70], 'rgba(255,246,220,0.5)', 4, 12, 1.4); }
    // kurma kecil
    for (const [x, y, s, p] of [[250, 330, 1.05, 0], [400, 250, 0.8, 0.4], [90, 500, 1.2, 0.7]]) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(104,58,70,0.32)'; c.beginPath(); c.ellipse(70, 16, 90, 16, 0.1, 0, TAU); c.fill(); c.strokeStyle = '#8d5a48'; c.lineWidth = 17; c.beginPath(); c.moveTo(0, 10); c.quadraticCurveTo(8, -70, 20, -140); c.stroke(); c.strokeStyle = 'rgba(240,200,150,0.7)'; c.lineWidth = 5; c.beginPath(); c.moveTo(4, 0); c.quadraticCurveTo(12, -70, 24, -136); c.stroke(); for (let i = 0; i < 10; i++) { const a = -3 + i * 0.63 + 0.06 * wave(t, 2, p + i * 0.09), ex = 20 + Math.cos(a) * 96, ey = -142 + Math.sin(a) * 62 + 24; c.strokeStyle = i % 2 ? '#3f7f6a' : '#6aa882'; c.lineWidth = 13; c.beginPath(); c.moveTo(20, -142); c.quadraticCurveTo(20 + Math.cos(a) * 56, -164 + Math.sin(a) * 50, ex, ey); c.stroke(); c.strokeStyle = 'rgba(206,232,180,0.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, -145); c.quadraticCurveTo(20 + Math.cos(a) * 56, -169 + Math.sin(a) * 50, ex, ey - 4); c.stroke(); } c.restore(); }
    hatch(c, 1500, 77, (a, b) => [a * W, b * H], 'rgba(255,250,236,0.10)', 2.4, 7, 0.8);
  }} /></AbsoluteFill>;
};
