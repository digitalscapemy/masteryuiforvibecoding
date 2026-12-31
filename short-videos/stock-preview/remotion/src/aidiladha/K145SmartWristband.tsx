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

/** Hologram 3D: gelang pintar jemaah berputar, cincin imbasan dan butiran data bergerak. */
const CX = 1230, CY = 545;
const NS = 64, HW = 74, R0 = 270;
const DUST = (() => { const r = mulberry32(16); return Array.from({length: 190}, () => ({a: r() * TAU, r: 330 + r() * 420, y: (r() - 0.5) * 760, k: r() > 0.5 ? 1 : -1, s: 1 + r() * 2.4, p: r()})); })();

export const K145SmartWristband: React.FC = () => {
  const t = useT(), tilt = 0.42 + 0.06 * wave(t, 1), ct = Math.cos(tilt), st = Math.sin(tilt), roll = -0.2;
  const P = (a: number, r: number, y: number) => { const x = Math.cos(a) * r, z = Math.sin(a) * r, y1 = y * ct - z * st, z1 = y * st + z * ct, k = 1300 / (1300 - z1), X = x * Math.cos(roll) - y1 * Math.sin(roll), Y = x * Math.sin(roll) + y1 * Math.cos(roll); return [CX + X * k, CY + Y * k, z1]; };
  const rot = TAU * t + TAU / 4 - 0.3, scan = -HW * 2.1 + 4.2 * HW * (0.5 - 0.5 * Math.cos(TAU * 2 * t));
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = rad(c, CX, CY, 1350, [0, '#2a1a5e'], [0.45, '#150f3a'], [1, '#07061c']); c.fillRect(0, 0, W, H);
    // lantai grid hologram
    c.lineWidth = 1.6; for (let i = -14; i <= 14; i++) { c.strokeStyle = `rgba(90,220,255,${0.17 - Math.abs(i) * 0.009})`; c.beginPath(); c.moveTo(CX + i * 46, 800); c.lineTo(CX + i * 190, 1090); c.stroke(); } for (let j = 0; j < 9; j++) { const u = (j + fr(2 * t)) / 9, y = 800 + 290 * u * u; c.strokeStyle = `rgba(90,220,255,${0.22 * u})`; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.save(); c.translate(CX, 916); c.scale(1, 0.2); c.fillStyle = rad(c, 0, 0, 460, [0, 'rgba(90,230,255,0.6)'], [0.4, 'rgba(130,90,255,0.25)'], [1, 'rgba(130,90,255,0)']); c.beginPath(); c.arc(0, 0, 460, 0, TAU); c.fill(); for (let i = 0; i < 4; i++) { const u = fr(t + i / 4); c.strokeStyle = `rgba(120,240,255,${0.8 * (1 - u)})`; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 110 + 330 * u, 0, TAU); c.stroke(); } c.restore();
    poly(c, lin(c, 0, 300, 0, 920, [0, 'rgba(90,230,255,0)'], [1, 'rgba(90,230,255,0.13)']), [CX - 110, 920], [CX - 400, 260], [CX + 400, 260], [CX + 110, 920]);
    // zarah mengorbit
    const dots = (b: boolean) => { for (const d of DUST) { const p = P(d.a + d.k * rot, d.r, d.y); if ((p[2] > 0) !== b) continue; const o = 0.2 + 0.5 * (0.5 + 0.5 * wave(t, 3, d.p)); c.fillStyle = d.p > 0.7 ? `rgba(255,150,230,${o})` : `rgba(130,236,255,${o})`; c.beginPath(); c.arc(p[0], p[1], d.s, 0, TAU); c.fill(); } };
    dots(false);
    // cincin luar imbasan
    const ring = (r: number, y: number, w: number, k: string, f: number, b: boolean, dash = 0, ph = 0) => { c.strokeStyle = k; c.lineWidth = w; const n = 120; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + ph, m = P(a + TAU / n / 2, r, y); if ((m[2] > 0) !== b) continue; if (dash && i % dash >= dash * f) continue; const p = P(a, r, y), q = P(a + TAU / n * 1.04, r, y); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } };
    const outer = (b: boolean) => { ring(384, 0, 2.4, 'rgba(120,240,255,0.55)', 1, b); ring(402, 0, 9, 'rgba(120,240,255,0.75)', 0.45, b, 15, rot); ring(436, 0, 3, 'rgba(255,140,226,0.75)', 0.7, b, 10, -rot); ring(470, 0, 14, 'rgba(150,120,255,0.42)', 0.3, b, 30, rot); };
    outer(false);
    // jalur gelang: kuad mengikut kedalaman
    const Q: {z: number; d: () => void}[] = [];
    for (let i = 0; i < NS; i++) { const a = (i / NS) * TAU + rot, b = a + TAU / NS, m = (a + b) / 2, face = i >= NS - 7 || i < 7, clasp = Math.abs(i - NS / 2) < 3, pz = P(m, R0, 0)[2];
      const wv = (y: number) => y * (face ? 1.16 : 1 - 0.14 * Math.abs(Math.sin((i / NS) * TAU))), A = P(a, R0, wv(-HW)), B = P(b, R0, wv(-HW)), C1 = P(b, R0, wv(HW)), D = P(a, R0, wv(HW)); const f = 0.5 + 0.5 * (pz / R0), glint = Math.max(0, Math.cos(m * 2 + 1)) ** 12;
      Q.push({z: pz, d: () => { poly(c, `rgba(${face ? '46,78,176' : '76,50,170'},${0.42 + 0.46 * f})`, A, B, C1, D); poly(c, `rgba(150,240,255,${0.05 + 0.3 * glint * f})`, A, B, C1, D); c.strokeStyle = `rgba(110,236,255,${0.28 + 0.62 * f})`; c.lineWidth = 1.2 + 1.8 * f; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.moveTo(D[0], D[1]); c.lineTo(C1[0], C1[1]); c.stroke(); if (i % 2 === 0 && !face) { c.strokeStyle = `rgba(110,236,255,${0.12 + 0.2 * f})`; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(D[0], D[1]); c.stroke(); for (const y of clasp ? [] : [-0.42, 0, 0.42]) { const p = P(m, R0 + 1, y * HW); c.fillStyle = `rgba(255,150,230,${0.25 + 0.6 * f * pulse(t * 2, fr(i / NS), 0.12)})`; c.beginPath(); c.arc(p[0], p[1], 2 + 4 * f, 0, TAU); c.fill(); } }
        if (clasp) { poly(c, `rgba(160,220,255,${0.2 + 0.45 * f})`, P(a, R0 + 7, -HW * 1.1), P(b, R0 + 7, -HW * 1.1), P(b, R0 + 7, HW * 1.1), P(a, R0 + 7, HW * 1.1)); } }}); }
    // skrin melengkung di muka: ikon tanpa angka
    const S = (u: number, v: number) => P(rot + u * 0.62, R0 + 9, v * HW * 0.94), sz = P(rot, R0, 0)[2], sf = Math.max(0, sz / R0);
    Q.push({z: sz + 60, d: () => { const seg = (u0: number, v0: number, u1: number, v1: number, f: string) => { const n = 10; poly(c, f, ...Array.from({length: n + 1}, (_, i) => S(u0 + ((u1 - u0) * i) / n, v0)), ...Array.from({length: n + 1}, (_, i) => S(u1 + ((u0 - u1) * i) / n, v1))); }; const o = 0.35 + 0.65 * sf; seg(-1, -1, 1, 1, `rgba(12,24,70,${0.88 * o})`); c.strokeStyle = `rgba(150,246,255,${o})`; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= 10; i++) { const p = S(-1 + i * 0.2, -1); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } for (let i = 0; i <= 10; i++) { const p = S(1 - i * 0.2, 1); c.lineTo(p[0], p[1]); } c.closePath(); c.stroke();
        for (let i = 0; i < 7; i++) seg(-0.88 + i * 0.1, 0.62 - 0.9 * (0.35 + 0.3 * wave(t, 3, i * 0.13) + 0.3 * Math.sin(i)), -0.82 + i * 0.1, 0.72, `rgba(110,236,255,${o})`);
        c.strokeStyle = `rgba(255,150,230,${o})`; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = -0.1 + i * 0.024, q = fr(u * 1.05 - 2 * t), v = -0.1 - 0.75 * Math.exp(-(((q - 0.5) / 0.05) ** 2)) + 0.42 * Math.exp(-(((q - 0.6) / 0.04) ** 2)), p = S(u, v); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke();
        for (const [u, v] of [[-0.66, -0.62], [-0.36, -0.62]]) { const p = S(u, v); c.fillStyle = `rgba(140,255,196,${o})`; c.beginPath(); c.arc(p[0], p[1], 8, 0, TAU); c.fill(); } }});
    Q.sort((a, b) => a.z - b.z); const mid = Q.findIndex((q) => q.z > 0); Q.slice(0, mid).forEach((q) => q.d());
    // cincin imbas bergerak naik turun
    const sc = (b: boolean) => { ring(R0 + 34, scan, 5, 'rgba(150,255,236,0.95)', 1, b); ring(R0 + 34, scan + 7, 16, 'rgba(110,236,255,0.16)', 1, b); }; sc(false);
    c.fillStyle = rad(c, CX, CY, 230, [0, 'rgba(130,110,255,0.32)'], [1, 'rgba(130,110,255,0)']); c.fillRect(CX - 240, CY - 240, 480, 480);
    // ikon kubus kecil terapung di tengah
    { const a = TAU * t / 4, h = 44, v = Array.from({length: 4}, (_, i) => { const g = a + (i / 4) * TAU + 0.4; return [Math.cos(g) * 58, Math.sin(g) * 58]; }), q = (x: number, z: number, y: number) => [CX + x, CY + y + z * 0.4 + 7 * wave(t, 2)]; c.lineWidth = 3.4; for (let i = 0; i < 4; i++) { const p = v[i], n = v[(i + 1) % 4], f = (p[1] + n[1]) / 116; if (f > -0.1) poly(c, `rgba(20,16,44,${0.7})`, q(p[0], p[1], -h), q(n[0], n[1], -h), q(n[0], n[1], h), q(p[0], p[1], h)); c.strokeStyle = `rgba(255,214,130,${0.6 + 0.4 * f})`; for (const y of [-h, -h + 26, -h + 38, h]) { const A = q(p[0], p[1], y), B = q(n[0], n[1], y); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); } const A = q(p[0], p[1], -h), B = q(p[0], p[1], h); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); } }
    Q.slice(mid).forEach((q) => q.d()); sc(true); outer(true); dots(true);
    // garis penunjuk ke panel data ringkas
    for (const [x, y, w, p] of [[250, 330, 300, 0.1], [180, 540, 370, 0.4], [250, 750, 300, 0.7]]) { const o = 0.32 + 0.2 * wave(t, 2, p); c.strokeStyle = `rgba(110,236,255,${o + 0.15})`; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + w, y); c.lineTo(x + w + 90, y); c.lineTo(820, y + (CY - y) * 0.45); c.stroke(); c.fillStyle = `rgba(110,236,255,${o + 0.35})`; c.beginPath(); c.arc(820, y + (CY - y) * 0.45, 6, 0, TAU); c.fill(); for (let i = 0; i < 3; i++) { c.fillStyle = `rgba(110,236,255,${0.16})`; c.beginPath(); c.roundRect(x, y - 22 + i * 20, w, 9, 4); c.fill(); c.fillStyle = `rgba(${i === 1 ? '255,150,230' : '110,236,255'},0.7)`; c.beginPath(); c.roundRect(x, y - 22 + i * 20, w * (0.5 + 0.34 * wave(t, 1 + i, p + i * 0.2)), 9, 4); c.fill(); } }
  }} /></AbsoluteFill>;
};
