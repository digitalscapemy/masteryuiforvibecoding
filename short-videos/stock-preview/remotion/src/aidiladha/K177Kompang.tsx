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

/** Grafik gelombang: tiga kompang bertindih, kulit bergetar dan cincin bunyi berwarna merebak. */
const KP = [[560, 560, 330, 0, 4], [1010, 330, 215, 0.125, 4], [960, 830, 250, 0.0625, 8]] as [number, number, number, number, number][];
const CL = ['#e4553f', '#f2b03c', '#2f8f8a', '#f7e6c4', '#7a3b5e'];
const WD = (() => { const r = mulberry32(39); return Array.from({length: 220}, () => [r() * H, r(), r(), r()]); })();
/** Pukulan: masa sejak pukulan terakhir 0..1/k. */
const since = (t: number, ph: number, k: number) => fr((t - ph) * k) / k;

export const K177Kompang: React.FC = () => {
  const t = fr(useT() + 0.03);
  return <AbsoluteFill><Cv draw={(c) => {
    // pentas kayu gelap
    c.fillStyle = '#3a1f1d'; c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#40231f' : '#371d1b'; c.fillRect(0, i * 122, W, 119); } for (const [y, a, b, d] of WD) { c.strokeStyle = `rgba(${a > 0.5 ? '150,86,58' : '20,8,10'},${0.05 + b * 0.09})`; c.lineWidth = 1 + d * 3; c.beginPath(); for (let x = 0; x <= W; x += 80) { const q = y + 4 * Math.sin(x / 260 + a * 9); x ? c.lineTo(x, q) : c.moveTo(x, q); } c.stroke(); }
    c.fillStyle = rad(c, 620, 420, 1150, [0, 'rgba(255,190,120,0.42)'], [1, 'rgba(255,170,100,0)']); c.fillRect(0, 0, W, H);
    // cincin bunyi: jalur berombak berwarna dari setiap kompang
    KP.forEach(([x, y, R, ph, k], i) => { for (let b = 0; b < (k === 8 ? 4 : 3); b++) { const u = (since(t, ph, k) + b / k) * (k === 8 ? 2.1 : 1.45); if (u > 1) continue; const r = R * 1.08 + u * (i ? 620 : 900), o = Math.pow(1 - u, 1.5); c.strokeStyle = CL[(((Math.floor((t - ph) * k + 1e-9) - b + i) % 4) + 4) % 4]; c.globalAlpha = o * 0.85; c.lineWidth = 34 * (1 - u) + 3; c.beginPath(); const n = 120; for (let q = 0; q <= n; q++) { const a = (q / n) * TAU, w = r + (13 + 30 * u) * Math.sin(a * 12 + i) * (1 - u * 0.4); c.lineTo(x + Math.cos(a) * w, y + Math.sin(a) * w); } c.closePath(); c.stroke(); c.globalAlpha = o * 0.5; c.lineWidth = 3; c.beginPath(); for (let q = 0; q <= n; q++) { const a = (q / n) * TAU, w = r + 44 + (13 + 30 * u) * Math.sin(a * 12 + i); c.lineTo(x + Math.cos(a) * w, y + Math.sin(a) * w); } c.closePath(); c.stroke(); c.globalAlpha = 1; } });
    [...KP].map((k, i) => ({k, i})).sort((a, b) => a.k[2] - b.k[2]).forEach(({k: [x, y, R, ph, k], i}) => {
      const s = since(t, ph, k), amp = Math.exp(-s * 34), vib = amp * Math.sin(s * TAU * 62), sc = 1 + 0.018 * amp;
      c.save(); c.translate(x, y); c.fillStyle = 'rgba(12,4,6,0.55)'; c.beginPath(); c.arc(R * 0.09, R * 0.13, R * 1.12, 0, TAU); c.fill(); c.scale(sc, sc);
      // rangka kayu dengan paku tembaga
      c.fillStyle = c.createConicGradient(0.8, 0, 0); const g = c.fillStyle as CanvasGradient; [['#8a4a2a', 0], ['#e09a5c', 0.16], ['#9a5630', 0.34], ['#5c2c1a', 0.52], ['#d98f52', 0.7], ['#7a3f24', 0.86], ['#8a4a2a', 1]].forEach(([a, o]) => g.addColorStop(o as number, a as string)); c.beginPath(); c.arc(0, 0, R * 1.1, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,214,160,0.5)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R * 1.085, 3.3, 5.1); c.stroke();
      const n = Math.round(R / 9); for (let q = 0; q < n; q++) { const a = (q / n) * TAU, px = Math.cos(a) * R * 1.035, py = Math.sin(a) * R * 1.035; c.fillStyle = '#4a2214'; c.beginPath(); c.arc(px + 2, py + 3, R * 0.026, 0, TAU); c.fill(); c.fillStyle = rad(c, px - 2, py - 3, R * 0.034, [0, '#fff3cf'], [0.5, '#e9b04a'], [1, '#8a5a16']); c.beginPath(); c.arc(px, py, R * 0.025, 0, TAU); c.fill(); }
      // kulit
      c.fillStyle = '#6a3a24'; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.fillStyle = rad(c, -R * 0.35, -R * 0.4, R * 1.7, [0, '#fffaf0'], [0.45, '#f5e3c2'], [0.85, '#dfbd90'], [1, '#b98a5e']); c.beginPath(); c.arc(0, 0, R * 0.975, 0, TAU); c.fill(); c.save(); c.clip();
      const rr = mulberry32(50 + i); for (let q = 0; q < 26; q++) { const a = rr() * TAU, d = rr() * R; c.fillStyle = 'rgba(176,124,80,0.10)'; c.beginPath(); c.ellipse(Math.cos(a) * d, Math.sin(a) * d, R * (0.06 + rr() * 0.2), R * (0.03 + rr() * 0.09), rr() * 3, 0, TAU); c.fill(); }
      // riak getaran (mod Bessel gaya grafik)
      for (let q = 1; q < 9; q++) { const rq = (q / 9) * R * 0.95 + vib * R * 0.02 * (q % 2 ? 1 : -1); c.strokeStyle = `rgba(${q % 2 ? '150,90,56' : '255,252,240'},${0.05 + 0.5 * amp})`; c.lineWidth = 2 + 7 * amp; c.beginPath(); for (let a = 0; a <= 72; a++) { const an = (a / 72) * TAU, w = rq + vib * R * 0.028 * Math.cos(an * 6); c.lineTo(Math.cos(an) * w, Math.sin(an) * w); } c.closePath(); c.stroke(); }
      // hiasan bintang lapan di tengah
      c.rotate(0.16 * i); const m = (r0: number, r1: number, f: string) => { c.fillStyle = f; c.beginPath(); for (let q = 0; q < 16; q++) { const a = (q / 16) * TAU, w = (q % 2 ? r1 : r0) * (1 + 0.06 * vib); c.lineTo(Math.cos(a) * w, Math.sin(a) * w); } c.fill(); }; const [A, B] = [['#c8412f', '#e9b04a'], ['#2f7f7a', '#e9b04a'], ['#6a2f52', '#e4a03a']][i]; m(R * 0.42, R * 0.3, A); m(R * 0.35, R * 0.24, '#fdf3dc'); m(R * 0.29, R * 0.19, B); m(R * 0.17, R * 0.11, A); for (let q = 0; q < 24; q++) { const a = (q / 24) * TAU; c.save(); c.rotate(a); c.translate(R * 0.8, 0); c.rotate(TAU / 8); c.fillStyle = q % 2 ? A : B; const z = R * (q % 2 ? 0.03 : 0.022); c.fillRect(-z, -z, z * 2, z * 2); c.restore(); } c.strokeStyle = A; c.lineWidth = R * 0.012; for (const q of [0.73, 0.87]) { c.beginPath(); c.arc(0, 0, R * q, 0, TAU); c.stroke(); } c.restore();
      c.fillStyle = `rgba(255,255,250,${0.3 + 0.4 * amp})`; c.beginPath(); c.ellipse(-R * 0.46, -R * 0.54, R * 0.3, R * 0.1, -0.72, 0, TAU); c.fill(); c.restore();
      // debu melompat dari kulit
      for (let q = 0; q < 16; q++) { const u = s * k * 1.3; if (u > 1) continue; const a = (q / 16) * TAU + i, d = R * (0.3 + 0.6 * fr(q * 0.37)) * (1 + 0.5 * u), h = 70 * 4 * u * (1 - u); c.fillStyle = CL[q % 4]; c.globalAlpha = 1 - u; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d - h, 7 * (1 - u * 0.5), 0, TAU); c.fill(); c.globalAlpha = 1; }
    });
    c.fillStyle = rad(c, 820, 540, 1300, [0.5, 'rgba(18,6,10,0)'], [1, 'rgba(18,6,10,0.66)']); c.fillRect(0, 0, W, H);
  }} /></AbsoluteFill>;
};
