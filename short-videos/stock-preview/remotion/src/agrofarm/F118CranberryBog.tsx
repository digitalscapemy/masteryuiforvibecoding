import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Paya kranberi dibanjiri dari udara: ribuan beri berpusar dalam gelang boom kuning. Ruang teks kanan. */
const CX = 660, CY = 545, RB = 448, S = 17.4;
type P = {a: number; r: number; k: number; h: number; s: number; w: number; d: number};
const BERRY: P[] = (() => {
  const r = mulberry32(3), o: P[] = [];
  for (let j = 1; j * S * 0.9 < RB - 24; j++) { const rad = j * S * 0.9, n = Math.floor((TAU * rad) / S), k = rad < 95 ? 3 : rad < 215 ? 2 : 1; for (let i = 0; i < n; i++) if (r() > 0.045) o.push({a: ((i + r() * 0.35) / n) * TAU, r: rad + (r() - 0.5) * 6, k, h: r(), s: 0.86 + r() * 0.28, w: r(), d: r() * TAU}); }
  return o;
})();
const STRAY = (() => { const r = mulberry32(8); return Array.from({length: 210}, () => ({x: r() * W, y: 30 + r() * 1020, h: r(), s: 0.8 + r() * 0.3, w: r(), d: r() * TAU})); })();
const MOSS = (() => { const r = mulberry32(15); return Array.from({length: 900}, () => [r() * W, r() * H, 12 + r() * 34, r() * TAU, r()]); })();

export const F118CranberryBog: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#1e4a5c'); bg.addColorStop(0.5, '#123446'); bg.addColorStop(1, '#0a2032'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.lineCap = 'round';
    for (const m of MOSS) { const q = m[3] + wave(t, 1, m[0] / 900 + m[1] / 700) * 0.25; g.strokeStyle = m[4] > 0.6 ? 'rgba(110,140,80,.2)' : m[4] > 0.3 ? 'rgba(130,60,60,.2)' : 'rgba(40,90,80,.3)'; g.lineWidth = 3 + m[4] * 4; g.beginPath(); g.moveTo(m[0], m[1]); g.quadraticCurveTo(m[0] + Math.cos(q) * m[2] * 0.6, m[1] + Math.sin(q) * m[2] * 0.6, m[0] + Math.cos(q + 0.5) * m[2], m[1] + Math.sin(q + 0.5) * m[2]); g.stroke(); }
    // riak cahaya di luar boom
    for (let i = 0; i < 9; i++) { const u = (i / 9 + t * 2 / 9 * 4.5) % 1, r = RB + 22 + u * 900; g.strokeStyle = `rgba(190,230,235,${0.24 * Math.sin(Math.PI * u) ** 0.7 * (1 - u * 0.6)})`; g.lineWidth = 2 + u * 7; g.beginPath(); for (let a = 0; a <= 180; a++) { const q = (a / 180) * TAU, rr = r + Math.sin(q * 9 + TAU * 2 * t) * (3 + u * 9) + Math.sin(q * 5 - TAU * t) * 6; a ? g.lineTo(CX + Math.cos(q) * rr, CY + Math.sin(q) * rr) : g.moveTo(CX + Math.cos(q) * rr, CY + Math.sin(q) * rr); } g.stroke(); }
    const berry = (x: number, y: number, r: number, h: number, lit: number, d: number) => {
      g.fillStyle = 'rgba(4,12,24,.42)'; g.beginPath(); g.arc(x + r * 0.32, y + r * 0.44, r, 0, TAU); g.fill();
      const w = h > 0.965, c = w ? [236, 208, 190] : h > 0.72 ? [226, 60, 62] : h > 0.32 ? [196, 26, 44] : [142, 14, 38];
      g.fillStyle = `rgb(${c.map((v) => Math.min(255, v * lit * 0.72)).join(',')})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      g.fillStyle = `rgb(${c.map((v) => Math.min(255, v * lit * 1.06)).join(',')})`; g.beginPath(); g.arc(x - r * 0.14, y - r * 0.17, r * 0.77, 0, TAU); g.fill();
      if (h * 7 % 1 > 0.6) { g.fillStyle = 'rgba(60,4,20,.7)'; g.beginPath(); g.arc(x + Math.cos(d) * r * 0.45, y + Math.sin(d) * r * 0.45, r * 0.17, 0, TAU); g.fill(); }
      g.fillStyle = 'rgba(255,240,236,.85)'; g.beginPath(); g.ellipse(x - r * 0.36, y - r * 0.4, r * 0.22, r * 0.14, -0.7, 0, TAU); g.fill();
    };
    for (const s of STRAY) { const x = s.x + wave(t, 1, s.w) * 26, y = s.y + wave(t, 1, s.w + 0.25) * 18; if (Math.hypot(x - CX, y - CY) < RB + 40 || (x > 1240 && s.h < 0.8)) continue; berry(x, y, 8.6 * s.s, s.h, 0.92, s.d + t * TAU); }
    // air gelap di bawah beri
    const p = g.createRadialGradient(CX, CY, 10, CX, CY, RB); p.addColorStop(0, '#020a14'); p.addColorStop(0.3, '#1c0d1e'); p.addColorStop(1, '#3a0d1f'); g.fillStyle = p; g.beginPath(); g.arc(CX, CY, RB, 0, TAU); g.fill();
    for (const b of BERRY) {
      const a = b.a - t * TAU * b.k, r = b.r + wave(t, 2, b.w) * 1.6, x = CX + Math.cos(a) * r, y = CY + Math.sin(a) * r, arm = 0.5 + 0.5 * Math.sin(a * 3 + b.r / 52 + t * TAU * 3), sink = Math.min(1, b.r / 80);
      berry(x, y, 9.4 * b.s * (0.72 + 0.28 * sink), b.h, (0.74 + 0.36 * arm) * (0.5 + 0.5 * sink) * (1.08 - 0.18 * Math.cos(a - 0.8)), b.d + a);
    }
    // jalur buih berpilin
    for (let k = 0; k < 3; k++) { g.beginPath(); for (let i = 0; i < 60; i++) { const u = i / 59, r = 26 + u * 150, a = -t * TAU * 2 + (k / 3) * TAU + u * 2.6; i ? g.lineTo(CX + Math.cos(a) * r, CY + Math.sin(a) * r) : g.moveTo(CX + Math.cos(a) * r, CY + Math.sin(a) * r); } g.strokeStyle = 'rgba(255,226,220,.2)'; g.lineWidth = 6; g.stroke(); }
    // boom terapung bersegmen
    const N = 44; for (let i = 0; i < N; i++) { const a = (i / N) * TAU, b = ((i + 0.9) / N) * TAU, w = RB + 6 + wave(t, 1, (i / N) * 3) * 4; const arc = (c: string, lw: number, dx: number, dy: number) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.arc(CX + dx, CY + dy, w, a, b); g.stroke(); }; g.lineCap = 'butt'; arc('rgba(2,10,20,.5)', 30, 8, 12); arc('#c98a10', 28, 0, 0); arc('#f7bf2c', 22, -1.5, -2); arc('#ffe798', 6, -3, -4); }
    // kilau matahari pada air
    const r2 = mulberry32(44); for (let i = 0; i < 90; i++) { const x = r2() * W, y = r2() * H, q = Math.max(0, wave(t, 1 + Math.floor(r2() * 3), r2())) ** 3; if (Math.hypot(x - CX, y - CY) < RB + 30) continue; g.fillStyle = `rgba(230,250,250,${q * 0.7})`; g.beginPath(); g.ellipse(x, y, 9 * q + 1, 1.8, -0.2, 0, TAU); g.fill(); }
    const v = g.createLinearGradient(1050, 0, W, 0); v.addColorStop(0, 'rgba(8,28,44,0)'); v.addColorStop(1, 'rgba(8,28,44,.55)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#123446'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
