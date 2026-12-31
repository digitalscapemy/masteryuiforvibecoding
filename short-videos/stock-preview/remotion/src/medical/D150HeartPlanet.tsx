import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Planet bentuk hati berpusing di angkasa dengan gelang sel darah condong mengorbit; bulan kecil dan nebula ungu. */
const R = mulberry32(150), CX = 730, CY = 540;
const ST = Array.from({length: 420}, () => ({x: R() * W, y: R() * H, r: 0.5 + R() ** 4 * 2.4, p: R(), k: 1 + Math.floor(R() * 3)}));
const RG = Array.from({length: 620}, () => { const b = R(); return {a: R() * TAU, d: b < 0.62 ? 455 + R() * 95 : 585 + R() * 70, y: (R() - 0.5) * 12, s: 4 + R() ** 2 * 10, v: b < 0.62 ? 2 : 1, c: R(), r: R() * TAU}; });
const VX = 230, VY = 180;
const SURF: {x: number; y: number; z: number; n: number[]}[] = []; // titik permukaan hati 3D (bentuk hati diputar mengelilingi paksi menegak dengan ketebalan)
for (let i = 0; i < VY; i++) for (let j = 0; j < VX; j++) { const a = (j / VX) * TAU, p = ((i + 0.5) / VY) * Math.PI, s = Math.sin(p), z = Math.cos(p) * 8.6, hx = 16 * Math.sin(a) ** 3 * s, hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s; if (s < 0.05) continue; SURF.push({x: hx, y: hy, z, n: [hx * 0.62, hy * 0.62, z * 1.7]}); }
export const D150HeartPlanet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let q: CanvasGradient = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#150b33'); q.addColorStop(0.5, '#0d0722'); q.addColorStop(1, '#050312'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (const [x, y, r, c] of [[1450, 260, 620, '150,60,170'], [1650, 700, 520, '60,70,190'], [300, 200, 520, '190,50,110'], [1150, 900, 460, '90,40,160']] as [number, number, number, string][]) { const xx = x + 26 * Math.sin(TAU * (t + r)), rr = r; q = g.createRadialGradient(xx, y, 0, xx, y, rr); q.addColorStop(0, `rgba(${c},0.24)`); q.addColorStop(0.5, `rgba(${c},0.09)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(0, 0, W, H); }
    for (const s of ST) { g.fillStyle = `rgba(255,244,235,${0.45 + 0.45 * Math.sin(TAU * (s.k * t + s.p))})`; g.beginPath(); g.arc(s.x, s.y, s.r, 0, TAU); g.fill(); }
    const u = (t * 6) % 1, b = Math.exp(-(((u - 0.3) / 0.12) ** 2)) + 0.45 * Math.exp(-(((u - 0.56) / 0.1) ** 2)), ry = 0.52 * Math.sin(TAU * t), cr = Math.cos(ry), sr = Math.sin(ry), S = 18.4 * (1 + 0.025 * b);
    q = g.createRadialGradient(CX, CY, 180, CX, CY, 560); q.addColorStop(0, `rgba(255,90,120,${0.5 + 0.2 * b})`); q.addColorStop(0.4, 'rgba(220,60,140,0.2)'); q.addColorStop(1, 'rgba(180,50,160,0)'); g.fillStyle = q; g.fillRect(CX - 600, CY - 560, 1200, 1120);
    const ti = 0.36, ro = -0.24, ring = (front: boolean) => { for (const c of RG) { const a = c.a + TAU * c.v * t, z = Math.sin(a) * c.d; if (front !== z > 0) continue; const x0 = Math.cos(a) * c.d, y0 = z * ti + c.y, x = CX + x0 * Math.cos(ro) - y0 * Math.sin(ro), y = CY + x0 * Math.sin(ro) + y0 * Math.cos(ro), p = 1 + z / 1500, s = c.s * p, l = (0.62 + 0.38 * (z / c.d)) * (x0 < -100 && !front ? 0.9 : 1), th = c.r + TAU * c.v * 2 * t, sq = 0.4 + 0.55 * Math.abs(Math.cos(th)); g.save(); g.translate(x, y); g.rotate(th * 0.5 * 2); const gold = c.c > 0.86; g.fillStyle = gold ? `rgb(${[255, 206, 110].map((v) => Math.round(v * l)).join()})` : `rgb(${[238, 66 + 40 * c.c, 84].map((v) => Math.round(v * l)).join()})`; g.beginPath(); g.ellipse(0, 0, s, s * sq, 0, 0, TAU); g.fill(); if (s > 6 && !gold) { g.fillStyle = `rgba(96,8,34,${0.6 * l})`; g.beginPath(); g.ellipse(0, 0, s * 0.48, s * 0.42 * sq, 0, 0, TAU); g.fill(); g.fillStyle = `rgba(255,214,200,${0.5 * l})`; g.beginPath(); g.ellipse(-s * 0.4, -s * 0.35 * sq, s * 0.24, s * 0.1, 0, 0, TAU); g.fill(); } g.restore(); } };
    ring(false);
    // permukaan planet: cakera kecil tersusun ikut kedalaman, cahaya dari kiri atas, jalur lava bergerak
    const P = SURF.map((v) => { const x = v.x * cr + v.z * sr, z = v.z * cr - v.x * sr, l = Math.hypot(...v.n), nx = (v.n[0] * cr + v.n[2] * sr) / l, nz = (v.n[2] * cr - v.n[0] * sr) / l, ny = v.n[1] / l; return {x, y: v.y, z, nx, ny, nz, v}; }).filter((p) => p.nz > -0.25).sort((a, b2) => a.z - b2.z);
    for (const p of P) { const d = Math.max(0, p.nx * -0.55 + p.ny * -0.5 + p.nz * 0.66), rim = Math.max(0, 1 - p.nz) ** 3, m = Math.sin(p.v.x * 0.5 + 2.2 * Math.sin(p.v.y * 0.42 + p.v.z * 0.3)) + 0.6 * Math.sin(p.v.y * 0.9 - p.v.z * 0.5 + TAU * t), lava = Math.exp(-((m / 0.2) ** 2)), k = 0.2 + 0.95 * d, c = [168 * k + lava * 120 + rim * 90, 26 * k + lava * 92 + rim * 40 + 34 * d ** 6, 66 * k + lava * 44 + rim * 110 + 44 * d ** 6]; g.fillStyle = `rgb(${c.map((v) => Math.round(Math.min(255, v * (1 + 0.16 * b)))).join()})`; const f = 1 + p.z / 90; g.beginPath(); g.arc(CX + p.x * S * f, CY + p.y * S * f - 6, 6.6, 0, TAU); g.fill(); }
    ring(true);
    // bulan kecil mengorbit
    const ma = TAU * t + 0.6, mz = Math.sin(ma), mx = 1420 + 120 * Math.cos(ma), my = 280 + 46 * mz; q = g.createRadialGradient(mx - 14, my - 16, 3, mx, my, 46); q.addColorStop(0, '#ffe7cf'); q.addColorStop(0.5, '#d59aa8'); q.addColorStop(1, '#4b2a5c'); g.fillStyle = q; g.beginPath(); g.arc(mx, my, 40, 0, TAU); g.fill(); g.fillStyle = 'rgba(90,40,90,0.3)'; for (const [a, c, r] of [[-10, 8, 8], [12, -8, 6], [8, 16, 5]]) { g.beginPath(); g.arc(mx + a, my + c, r, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#0d0722'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
