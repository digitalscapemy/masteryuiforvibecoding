import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hirisan bit dalam air: pigmen magenta mengalir keluar dalam gumpalan yang berpusar dan pudar. */
const S = [{x: 610, y: 520, r: 285, k: 0}, {x: 1080, y: 850, r: 170, k: 1}, {x: 190, y: 940, r: 150, k: 2}];
const puffs = (() => { const r = mulberry32(11); return S.flatMap((s, k) => Array.from({length: [330, 170, 130][k]}, (_, i) => { const arm = Math.floor(r() * 9), a = (arm / 9) * TAU + (r() - 0.5) * 0.34 + k; return {k, a, sp: 0.55 + r() * 0.75, ph: r(), n: 1 + (i % 2), b: (0.7 + r() * 0.8) * (arm % 2 ? 1 : -1), s: 26 + r() * 74, c: Math.floor(r() * 3), j: r()}; })); })();
const fil = (() => { const r = mulberry32(23); return S.flatMap((s, k) => Array.from({length: 34}, () => ({k, a: r() * TAU, l: 0.9 + r() * 1.25, b: (r() - 0.5) * 2.4, w: 1 + r() * 4, p: r()}))); })();
let sp: HTMLCanvasElement[] | null = null;
const make = () => ['200,16,96', '150,8,92', '232,58,122'].map((c) => { const k = document.createElement('canvas'); k.width = k.height = 128; const g = k.getContext('2d')!, r = g.createRadialGradient(64, 64, 2, 64, 64, 63); r.addColorStop(0, `rgba(${c},.34)`); r.addColorStop(0.5, `rgba(${c},.15)`); r.addColorStop(1, `rgba(${c},0)`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return k; });

export const F171BeetInk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    sp ??= make(); const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#ffffff'); bg.addColorStop(0.6, '#f7f4f6'); bg.addColorStop(1, '#e7e4ec'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // riak cahaya air
    for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(255,255,255,.9)' : 'rgba(168,176,205,.17)'; g.lineWidth = 5 + (i % 4) * 3; g.beginPath(); for (let x = -20; x <= W + 20; x += 40) { const y = i * 44 + 22 * Math.sin(x / 170 + i * 1.7 + TAU * t) + 14 * Math.sin(x / 83 - i + TAU * t * 2); x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    g.globalCompositeOperation = 'multiply';
    for (const p of puffs) {
      const s = S[p.k], u = (p.ph + t * p.n) % 1, d = s.r * (0.78 + p.sp * 1.75 * Math.pow(u, 0.75)), a = p.a + p.b * 0.62 * u + 0.1 * Math.sin(TAU * (t + p.j)), z = p.s * (s.r / 285) * (0.7 + 2.3 * u);
      g.globalAlpha = Math.min(1, u * 7) * Math.pow(1 - u, 1.35) * 0.9; g.drawImage(sp[p.c], s.x + Math.cos(a) * d - z, s.y + Math.sin(a) * d * 0.94 - z, z * 2, z * 2);
    }
    for (const f of fil) { const s = S[f.k]; g.globalAlpha = 0.16 + 0.1 * Math.sin(TAU * (t + f.p)); g.strokeStyle = '#a10d5c'; g.lineWidth = f.w * (s.r / 285); g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 14; i++) { const u = i / 14, d = s.r * (0.94 + f.l * u), a = f.a + f.b * 0.4 * u * u + 0.13 * u * Math.sin(TAU * (t + f.p) + u * 5); const X = s.x + Math.cos(a) * d, Y = s.y + Math.sin(a) * d * 0.94; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    for (const s of S) {
      const bob = 1 + 0.012 * wave(t, 2, s.k * 0.3); g.save(); g.translate(s.x + wave(t, 1, s.k * 0.3) * 6, s.y + wave(t, 1, s.k * 0.3 + 0.25) * 6);
      const sh = g.createRadialGradient(16, 26, s.r * 0.8, 16, 26, s.r * 1.22); sh.addColorStop(0, 'rgba(70,0,40,.55)'); sh.addColorStop(1, 'rgba(70,0,40,0)'); g.fillStyle = sh; g.beginPath(); g.arc(16, 26, s.r * 1.22, 0, TAU); g.fill();
      g.rotate(wave(t, 1, s.k * 0.21) * 0.16 + s.k); g.scale(bob * s.r / 285, bob * s.r / 285);
      const blob = (r: number, q: number) => { g.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * TAU, R = r * (1 + 0.018 * Math.sin(3 * a + q) + 0.012 * Math.sin(5 * a - q * 2) + 0.004 * Math.sin(17 * a + q)); i ? g.lineTo(Math.cos(a) * R, Math.sin(a) * R) : g.moveTo(R, 0); } g.closePath(); };
      blob(285, 1); g.fillStyle = '#3f0526'; g.fill(); blob(276, 1); g.fillStyle = '#7d0b45'; g.fill();
      const R = [266, 246, 226, 200, 176, 148, 124, 96, 74, 48, 30], C = ['#a50f59', '#c62471', '#8d0a4b', '#d23a82', '#990c51', '#cf2f7b', '#8a0a49', '#c4246f', '#93104f', '#d8478c', '#a81a5e'];
      R.forEach((r, i) => { blob(r, 1 + i * 0.3); const q = g.createRadialGradient(-60, -70, 10, 0, 0, r * 1.1); q.addColorStop(0, C[i]); q.addColorStop(1, i % 2 ? '#a31560' : '#6d0638'); g.fillStyle = q; g.fill(); });
      const rr = mulberry32(5 + s.k); g.strokeStyle = 'rgba(255,170,205,.32)'; for (let i = 0; i < 120; i++) { const a = rr() * TAU, r0 = 40 + rr() * 150, l = 14 + rr() * 50; g.lineWidth = 0.8 + rr() * 1.8; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * (r0 + l), Math.sin(a) * (r0 + l)); g.stroke(); }
      g.restore();
      g.save(); g.translate(s.x, s.y); g.scale(s.r / 285, s.r / 285); g.strokeStyle = 'rgba(255,235,245,.75)'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 254, 3.5 + 0.1 * wave(t, 1), 4.5 + 0.1 * wave(t, 1)); g.stroke(); g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 254, 4.62 + 0.1 * wave(t, 1), 4.72 + 0.1 * wave(t, 1)); g.stroke(); g.restore();
    }
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
