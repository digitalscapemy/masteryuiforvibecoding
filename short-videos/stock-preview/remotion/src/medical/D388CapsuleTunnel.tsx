import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Terowong 3D (canvas): dinding usus berlipat bergerak ke kamera; kapsul kamera melayang di tengah dengan cahaya LED. */
const r = mulberry32(388), RN = 44, SG = 72, PER = 1; // satu loop = 6 lipatan
const VI = Array.from({length: 520}, () => ({a: r() * TAU, z: r(), s: r(), c: r()}));
const mix = (a: number[], b: number[], u: number) => a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, u))));

export const D388CapsuleTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.fillStyle = '#2a0612'; g.fillRect(0, 0, W, H);
    const cen = (d: number) => { const k = d / 9; return [960 + 210 * Math.sin(TAU * t + k * 2.1) * k * 0.9, 540 + 130 * Math.sin(TAU * t * 1 + 1.3 + k * 1.7) * k * 0.9]; };
    const RAD = 640, K = 6, Zm = 9.2, sh = t * 5 * K, fl = Math.floor(sh), fr = sh - fl; // 5 lipatan setiap loop
    const ring = (i: number) => { const d = Zm - ((i + fr) / RN) * (Zm - 0.62), s = 1 / d, id = (((i - fl) % (5 * K)) + 5 * K) % (5 * K), fold = Math.sin((id / K) * TAU), [cx, cy] = cen(d); return {d, id, fold, P: Array.from({length: SG}, (_, k) => { const a = (k / SG) * TAU, w = 1 - 0.17 * (0.5 + 0.5 * fold) + 0.05 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7 + id) + 0.012 * Math.sin(a * 13 + 2); return [cx + Math.cos(a) * RAD * w * s * 1.55, cy + Math.sin(a) * RAD * w * s * 1.3]; })}; };
    const A = Array.from({length: RN + 1}, (_, i) => ring(i));
    for (let i = 0; i < RN; i++) { const p = A[i], q = A[i + 1], li = Math.max(0, 1.12 - Math.abs(p.d - 1.9) * 0.16 - (p.d > 4 ? (p.d - 4) * 0.13 : 0)), up = q.fold - p.fold; for (let k = 0; k < SG; k++) { const m = (k + 1) % SG, sd = 0.42 + 0.3 * up * 1.5 + 0.14 * p.fold + 0.07 * Math.sin(k * 0.9) * Math.sin(p.id), c = mix([70, 10, 30], [255, 172, 160], sd * li + (up > 0.5 ? 0.06 : 0)); g.fillStyle = `rgb(${c.join(',')})`; g.strokeStyle = g.fillStyle; g.lineWidth = 1.4; g.beginPath(); g.moveTo(p.P[k][0], p.P[k][1]); g.lineTo(p.P[m][0], p.P[m][1]); g.lineTo(q.P[m][0], q.P[m][1]); g.lineTo(q.P[k][0], q.P[k][1]); g.closePath(); g.fill(); g.stroke(); } }
    // hujung gelap bercahaya lembut
    const e = cen(Zm), eg = g.createRadialGradient(e[0], e[1], 6, e[0], e[1], 170); eg.addColorStop(0, 'rgba(20,3,12,.95)'); eg.addColorStop(1, 'rgba(20,3,12,0)'); g.fillStyle = eg; g.fillRect(e[0] - 170, e[1] - 170, 340, 340);
    // kilau lembap pada dinding
    VI.forEach((v) => { const d = Zm - ((v.z + t * (v.s < 0.5 ? 1 : 1)) % 1) * (Zm - 0.8), [cx, cy] = cen(d), s = RAD * 0.84 / d, x = cx + Math.cos(v.a) * s * 1.55, y = cy + Math.sin(v.a) * s * 1.3; g.globalAlpha = Math.min(1, (Zm - d) * 0.6) * (0.25 + 0.5 * v.c) * Math.min(1, (d - 0.8) * 2); g.fillStyle = v.c < 0.6 ? '#ffe3da' : '#8f1a3a'; g.beginPath(); g.ellipse(x, y, 15 * v.s / d + 2, 5.5 / d + 1, v.a, 0, TAU); g.fill(); }); g.globalAlpha = 1;
    // kapsul
    const [kx, ky] = [960 + 90 * Math.sin(TAU * t), 560 + 46 * Math.sin(TAU * t * 2 + 0.6)], ro = -0.24 + 0.2 * Math.sin(TAU * t + 0.8);
    const L = g.createRadialGradient(kx + 40, ky - 20, 20, kx + 40, ky - 20, 520); L.addColorStop(0, 'rgba(255,250,235,.55)'); L.addColorStop(1, 'rgba(255,240,220,0)'); g.fillStyle = L; g.fillRect(0, 0, W, H);
    g.save(); g.translate(kx, ky); g.rotate(ro); g.fillStyle = 'rgba(60,4,22,.35)'; g.beginPath(); g.ellipse(20, 178, 220, 34, 0, 0, TAU); g.fill();
    let b = g.createLinearGradient(0, -100, 0, 100); b.addColorStop(0, '#ffffff'); b.addColorStop(0.35, '#eef4f8'); b.addColorStop(0.75, '#a9bccb'); b.addColorStop(1, '#6f8496'); g.fillStyle = b; g.beginPath(); g.roundRect(-210, -100, 330, 200, 100); g.fill();
    b = g.createLinearGradient(0, -100, 0, 100); b.addColorStop(0, '#7fd6e6'); b.addColorStop(0.4, '#2fa3ba'); b.addColorStop(1, '#125a6c'); g.fillStyle = b; g.fillRect(-44, -100, 34, 200); g.fillRect(0, -100, 10, 200);
    b = g.createRadialGradient(70, -34, 8, 90, 0, 150); b.addColorStop(0, 'rgba(255,255,255,.95)'); b.addColorStop(0.45, 'rgba(176,226,238,.6)'); b.addColorStop(1, 'rgba(60,120,140,.75)'); g.fillStyle = b; g.beginPath(); g.moveTo(66, -100); g.bezierCurveTo(200, -100, 246, -50, 246, 0); g.bezierCurveTo(246, 50, 200, 100, 66, 100); g.closePath(); g.fill();
    g.fillStyle = '#15242e'; g.beginPath(); g.ellipse(92, 0, 36, 74, 0, 0, TAU); g.fill(); g.fillStyle = '#3f6a80'; g.beginPath(); g.ellipse(102, 0, 21, 36, 0, 0, TAU); g.fill(); g.fillStyle = '#0a1218'; g.beginPath(); g.ellipse(106, 0, 12, 22, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(101, -10, 5, 8, 0, 0, TAU); g.fill();
    for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + 0.78, x = 94 + Math.cos(a) * 24, y = Math.sin(a) * 54, p = 0.6 + 0.4 * Math.sin(TAU * (t * 6)); const h = g.createRadialGradient(x, y, 0, x, y, 40); h.addColorStop(0, `rgba(255,252,230,${p})`); h.addColorStop(1, 'rgba(255,252,230,0)'); g.fillStyle = h; g.fillRect(x - 40, y - 40, 80, 80); g.fillStyle = '#fffbe6'; g.beginPath(); g.ellipse(x, y, 7, 10, 0, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.moveTo(-140, -68); g.lineTo(-70, -68); g.stroke(); g.lineWidth = 8; g.beginPath(); g.arc(120, 0, 92, -1.35, -0.6); g.stroke(); g.restore();
    const v = g.createRadialGradient(960, 540, 420, 960, 540, 1120); v.addColorStop(0, 'rgba(24,2,12,0)'); v.addColorStop(1, 'rgba(24,2,12,.78)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  void PER;
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
