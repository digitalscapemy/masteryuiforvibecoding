import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro iris: ribuan gentian hazel ke teal meregang bila anak mata membesar dan mengecil, pantulan tingkap pada kornea. */
const R = mulberry32(154), CX = 960, CY = 540, RI = 500;
const FB = Array.from({length: 1150}, (_, i) => ({a: (i / 1150) * TAU + (R() - 0.5) * 0.02, r0: R() * 0.12, r1: 0.5 + R() * 0.5, w: 1.4 + R() * 3.6, l: R(), c: R(), wv: (R() - 0.5) * 0.09, k: 2 + R() * 4, ph: R() * TAU}));
const CRY = Array.from({length: 46}, () => ({a: R() * TAU, r: 0.32 + R() * 0.42, s: 0.05 + R() * 0.07, w: 0.03 + R() * 0.05}));
const SPOT = Array.from({length: 26}, () => ({a: R() * TAU, r: 0.45 + R() * 0.45, s: 3 + R() * 9}));
const VEIN = Array.from({length: 22}, () => { let a = R() * TAU, r = 1.02; const p = [[a, r]]; for (let i = 0; i < 9; i++) { a += (R() - 0.5) * 0.07; r += 0.06 + R() * 0.05; p.push([a, r]); } return p; });
export const D154IrisMacro: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    let q: CanvasGradient = g.createRadialGradient(CX, CY, 420, CX, CY, 1100); q.addColorStop(0, '#f3e6e0'); q.addColorStop(0.3, '#ead8d2'); q.addColorStop(0.7, '#c9a9a8'); q.addColorStop(1, '#6a4852'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (const v of VEIN) { g.beginPath(); v.forEach(([a, r]) => g.lineTo(CX + Math.cos(a) * r * RI, CY + Math.sin(a) * r * RI)); g.strokeStyle = 'rgba(190,60,66,0.32)'; g.lineWidth = 3.4; g.stroke(); }
    const e = 0.5 - 0.5 * Math.cos(TAU * t), hip = 0.012 * Math.sin(TAU * 5 * t) + 0.007 * Math.sin(TAU * 8 * t), rp = RI * (0.25 + 0.21 * e * e * (3 - 2 * e) + hip);
    const mp = (f: number) => rp + (RI - rp) * f; // f 0 tepi anak mata .. 1 tepi iris
    q = g.createRadialGradient(CX, CY, rp, CX, CY, RI); q.addColorStop(0, '#5a3413'); q.addColorStop(0.2, '#8a5a1f'); q.addColorStop(0.45, '#4d6e4e'); q.addColorStop(0.8, '#1f6470'); q.addColorStop(1, '#0a2a3a'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, RI, 0, TAU); g.fill();
    const pal = (f: number, c: number) => { const A = [214, 142, 52], B = [140, 172, 98], C = [70, 176, 178], D = [150, 216, 214]; const k = f + (c - 0.5) * 0.3, L = k < 0.32 ? [A, B, Math.max(0, k) / 0.32] : k < 0.7 ? [B, C, (k - 0.32) / 0.38] : [C, D, Math.min(1, (k - 0.7) / 0.5)]; const [p, r, u] = L as [number[], number[], number]; return p.map((v, i) => v + (r[i] - v) * u); };
    for (const f of FB) { const N = 7; for (let i = 0; i < N; i++) { const u0 = f.r0 + ((f.r1 - f.r0) * i) / N, u1 = f.r0 + ((f.r1 - f.r0) * (i + 1)) / N, a0 = f.a + f.wv * Math.sin(u0 * f.k * 2 + f.ph) * (0.6 + 0.8 * e), a1 = f.a + f.wv * Math.sin(u1 * f.k * 2 + f.ph) * (0.6 + 0.8 * e), c = pal((u0 + u1) / 2, f.c), li = 0.42 + 0.75 * f.l * (0.86 + 0.14 * Math.sin(a0 * 2 - 0.9)); g.strokeStyle = `rgba(${c.map((v) => Math.round(Math.min(255, v * li))).join()},0.72)`; g.lineWidth = f.w * (0.6 + 0.7 * u0); g.beginPath(); g.moveTo(CX + Math.cos(a0) * mp(u0), CY + Math.sin(a0) * mp(u0)); g.lineTo(CX + Math.cos(a1) * mp(u1), CY + Math.sin(a1) * mp(u1)); g.stroke(); } }
    // kripta gelap dan kolaret
    for (const c of CRY) { const r = mp(c.r), x = CX + Math.cos(c.a) * r, y = CY + Math.sin(c.a) * r; g.save(); g.translate(x, y); g.rotate(c.a); g.fillStyle = 'rgba(8,26,30,0.4)'; g.beginPath(); g.ellipse(0, 0, c.s * (RI - rp), c.w * RI * 0.36, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(214,236,206,0.2)'; g.lineWidth = 2.4; g.stroke(); g.restore(); }
    g.beginPath(); for (let i = 0; i <= 200; i++) { const a = (i / 200) * TAU, r = mp(0.27 + 0.035 * Math.sin(17 * a) + 0.03 * Math.sin(9 * a + 1)); g.lineTo(CX + Math.cos(a) * r, CY + Math.sin(a) * r); } g.strokeStyle = 'rgba(255,206,120,0.4)'; g.lineWidth = 9; g.stroke(); g.strokeStyle = 'rgba(70,36,10,0.35)'; g.lineWidth = 4; g.stroke();
    for (const s of SPOT) { const r = mp(s.r); g.fillStyle = 'rgba(94,52,18,0.55)'; g.beginPath(); g.arc(CX + Math.cos(s.a) * r, CY + Math.sin(s.a) * r, s.s, 0, TAU); g.fill(); }
    for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(CX, CY, mp(0.56 + k * 0.1), 0, TAU); g.strokeStyle = `rgba(6,24,32,${0.13 * (0.4 + e)})`; g.lineWidth = 7; g.stroke(); }
    q = g.createRadialGradient(CX, CY, RI * 0.84, CX, CY, RI * 1.05); q.addColorStop(0, 'rgba(4,16,26,0)'); q.addColorStop(0.72, 'rgba(4,16,26,0.86)'); q.addColorStop(1, 'rgba(60,40,48,0)'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, RI * 1.05, 0, TAU); g.fill();
    q = g.createRadialGradient(CX, CY, rp * 0.9, CX, CY, rp * 1.2); q.addColorStop(0, 'rgba(6,3,4,1)'); q.addColorStop(0.4, 'rgba(30,14,6,0.8)'); q.addColorStop(1, 'rgba(40,20,8,0)'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, rp * 1.2, 0, TAU); g.fill();
    g.beginPath(); for (let i = 0; i <= 160; i++) { const a = (i / 160) * TAU, r = rp * (1 + 0.012 * Math.sin(23 * a) + 0.008 * Math.sin(11 * a)); g.lineTo(CX + Math.cos(a) * r, CY + Math.sin(a) * r); } g.fillStyle = '#050304'; g.fill();
    // pantulan tingkap melengkung + cahaya bawah
    g.save(); g.translate(CX - 176, CY - 200); g.rotate(-0.12); for (const [x, y, w, h] of [[-20, -6, 210, 96], [40, 108, 96, 30]]) { q = g.createLinearGradient(x, y, x, y + h); q.addColorStop(0, 'rgba(255,255,255,0.93)'); q.addColorStop(1, 'rgba(206,232,246,0.55)'); g.fillStyle = q; g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill(); } g.restore();
    q = g.createRadialGradient(CX + 180, CY + 230, 10, CX + 180, CY + 230, 230); q.addColorStop(0, 'rgba(255,255,255,0.2)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(CX + 180, CY + 230, 230, 0, TAU); g.fill();
    // bayang kelopak atas bawah
    q = g.createLinearGradient(0, 0, 0, 300); q.addColorStop(0, 'rgba(40,20,28,0.85)'); q.addColorStop(1, 'rgba(40,20,28,0)'); g.fillStyle = q; g.fillRect(0, 0, W, 300); q = g.createLinearGradient(0, 880, 0, H); q.addColorStop(0, 'rgba(40,20,28,0)'); q.addColorStop(1, 'rgba(40,20,28,0.6)'); g.fillStyle = q; g.fillRect(0, 880, W, 200);
  }, [t]);
  return <AbsoluteFill style={{background: '#6a4852'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
