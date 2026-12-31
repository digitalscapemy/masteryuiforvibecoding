import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kanvas: pandangan atas berperspektif, empat dinding bata sampul bil menghimpit sekeping syiling. */
const D = 900, F = 900; // tinggi kamera
const r = mulberry32(17);
const TONE = Array.from({length: 900}, () => r()), BC = [[214, 226, 238], [198, 212, 228], [226, 232, 240], [240, 205, 196]];

export const W112ClosingWalls: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#070c18'; g.fillRect(0, 0, W, H);
    const cx = 960, cy = 540, pr = (x: number, y: number, z: number) => { const s = F / (D - z); return [cx + x * s, cy + y * s]; };
    const sq = 0.5 - 0.5 * Math.cos(TAU * t), jolt = 1 - 0.03 * Math.abs(wave(t, 8)) * sq, k = (1 - 0.56 * sq ** 1.4) * jolt;
    const a = 660 * k, b = 400 * k, ZT = 440; // separuh lebar/tinggi lantai
    const poly = (p: number[][], c: string) => { g.fillStyle = c; g.beginPath(); p.forEach((v, i) => (i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1]))); g.closePath(); g.fill(); };
    // lantai
    poly([pr(-a, -b, 0), pr(a, -b, 0), pr(a, b, 0), pr(-a, b, 0)], '#16233d');
    const lg = g.createRadialGradient(cx, cy, 30, cx, cy, 640 * k + 60); lg.addColorStop(0, 'rgba(255,196,92,.62)'); lg.addColorStop(0.45, 'rgba(180,110,70,.25)'); lg.addColorStop(1, 'rgba(10,16,32,.75)');
    g.save(); g.beginPath(); [pr(-a, -b, 0), pr(a, -b, 0), pr(a, b, 0), pr(-a, b, 0)].forEach((v, i) => (i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1]))); g.closePath(); g.clip();
    g.strokeStyle = 'rgba(120,150,200,.18)'; g.lineWidth = 3; for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(cx + i * 110, 0); g.lineTo(cx + i * 110, H); g.moveTo(0, cy + i * 110); g.lineTo(W, cy + i * 110); g.stroke(); }
    // parut seretan
    g.strokeStyle = 'rgba(210,225,255,.12)'; g.lineWidth = 5; for (let i = 0; i < 9; i++) { const o = (TONE[i] - 0.5) * 2; g.beginPath(); g.moveTo(cx - 660, cy + o * 380); g.lineTo(cx - a * 0.6, cy + o * 380); g.moveTo(cx + 660, cy + o * 380 + 20); g.lineTo(cx + a * 0.6, cy + o * 380 + 20); g.stroke(); }
    g.fillStyle = lg; g.fillRect(0, 0, W, H); g.restore();
    // dinding: sisi 0 atas, 1 kanan, 2 bawah, 3 kiri
    const ROW = 7, wall = (s: number) => {
      const n = s % 2 ? 6 : 9, L = s % 2 ? b : a, lit = [0.62, 0.8, 1, 0.72][s];
      const at = (u: number, z: number) => (s === 0 ? pr(-a + u * 2 * a, -b, z) : s === 1 ? pr(a, -b + u * 2 * b, z) : s === 2 ? pr(a - u * 2 * a, b, z) : pr(-a, b - u * 2 * b, z));
      poly([at(0, 0), at(1, 0), at(1, ZT), at(0, ZT)], '#0a1122');
      for (let j = 0; j < ROW; j++) for (let i = -1; i < n; i++) {
        const o = j % 2 ? 0.5 : 0, u0 = Math.max(0, (i + o + 0.03) / n), u1 = Math.min(1, (i + 1 + o - 0.03) / n); if (u1 - u0 < 0.012) continue;
        const z0 = (j / ROW) * ZT + 4, z1 = ((j + 1) / ROW) * ZT - 3, q = TONE[(s * 97 + j * 13 + i + 5) % 900], c = BC[Math.floor(q * 3.99)], f = lit * (0.36 + 0.5 * (1 - j / ROW) + 0.12 * q);
        const A = at(u0, z0), B = at(u1, z0), C = at(u1, z1), E = at(u0, z1);
        poly([A, B, C, E], `rgb(${c.map((v, m) => Math.round(v * f * [1.04, 0.94, 0.92][m])).join(',')})`);
        const um = (u0 + u1) / 2, zm = z1 - (z1 - z0) * 0.55, M = at(um, zm);
        g.strokeStyle = `rgba(20,28,50,${0.55})`; g.lineWidth = 2.4; g.beginPath(); g.moveTo(E[0], E[1]); g.lineTo(M[0], M[1]); g.lineTo(C[0], C[1]); g.stroke();
        if (q > 0.5) { const w = (u1 - u0) * 0.14, R1 = at(um - w * 0.7, zm - 12), R2 = at(um + w * 0.7, zm - 12), R3 = at(um + w * 0.7, zm + 12), R4 = at(um - w * 0.7, zm + 12); poly([R1, R2, R3, R4], `rgba(224,62,52,${0.55 + 0.45 * f})`); }
      }
      // bibir atas
      const th = 46, o0 = at(0, ZT), o1 = at(1, ZT), T = 1 + th / L;
      const out = s === 0 ? [pr(-a * T - 0, -b - th, ZT), pr(a * T, -b - th, ZT)] : s === 1 ? [pr(a + th, -b - th, ZT), pr(a + th, b + th, ZT)] : s === 2 ? [pr(a * T, b + th, ZT), pr(-a * T, b + th, ZT)] : [pr(-a - th, b + th, ZT), pr(-a - th, -b - th, ZT)];
      poly([o0, o1, out[1], out[0]], ['#4a5f8c', '#40547f', '#5b73a4', '#46598a'][s]);
    };
    [0, 1, 2, 3].forEach(wall);
    // tanah luar
    const oa = pr(a + 46, b + 46, ZT), W2 = oa[0] - cx, H2 = oa[1] - cy; g.fillStyle = '#0b1326';
    g.beginPath(); g.rect(-10, -10, W + 20, H + 20); g.rect(cx - W2, cy - H2, W2 * 2, H2 * 2); g.fill('evenodd');
    const eg = g.createLinearGradient(0, 0, W, H); eg.addColorStop(0, 'rgba(70,100,170,.35)'); eg.addColorStop(1, 'rgba(10,16,34,0)'); g.fillStyle = eg; g.beginPath(); g.rect(-10, -10, W + 20, H + 20); g.rect(cx - W2, cy - H2, W2 * 2, H2 * 2); g.fill('evenodd');
    // anak panah tekanan
    for (let s = 0; s < 4; s++) for (let i = 0; i < 3; i++) { const u = (t * 6 + i / 3) % 1, dd = 190 - u * 130; g.save(); g.translate(cx, cy); g.rotate((s * Math.PI) / 2); const R = (s % 2 ? H2 : W2) * 0 + (s % 2 ? H2 : W2); g.translate(-(s % 2 ? H2 : W2) - dd, 0); g.strokeStyle = `rgba(255,92,72,${Math.sin(Math.PI * u) * 0.95 * (0.25 + 0.75 * Math.max(0, wave(t, 1)))})`; g.lineWidth = 13; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-14, -34); g.lineTo(16, 0); g.lineTo(-14, 34); g.stroke(); g.restore(); void R; }
    // syiling bergegar, rebah pada lantai
    const sh = sq * 5, x = cx + wave(t, 23) * sh, y = cy + wave(t, 19, 0.3) * sh, R = 92;
    g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(x + 12, y + 18, R * 1.06, R * 1.02, 0, 0, TAU); g.fill();
    g.fillStyle = '#8c5a10'; g.beginPath(); g.arc(x + 3, y + 8, R, 0, TAU); g.fill();
    const cg = g.createLinearGradient(x - R, y - R, x + R, y + R); cg.addColorStop(0, '#fff2b4'); cg.addColorStop(0.45, '#f3b93d'); cg.addColorStop(1, '#b8770f'); g.fillStyle = cg; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill();
    g.strokeStyle = '#a06a12'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, R - 15, 0, TAU); g.stroke();
    g.save(); g.translate(x, y); g.rotate(wave(t, 2) * 0.12); g.fillStyle = '#c98a1c'; g.beginPath(); for (let i = 0; i < 10; i++) { const q = (i / 10) * TAU, m = i % 2 ? 24 : 54; g.lineTo(Math.sin(q) * m, -Math.cos(q) * m); } g.closePath(); g.fill(); g.strokeStyle = '#ffe9a4'; g.lineWidth = 3.5; g.stroke(); g.restore();
    g.strokeStyle = 'rgba(255,253,235,.85)'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, R - 7, Math.PI * 1.05, Math.PI * 1.42); g.stroke();
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
