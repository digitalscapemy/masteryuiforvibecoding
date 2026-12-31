import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(167), CX = 1220, CY = 530;
const SAT = Array.from({length: 9}, (_, i) => ({q: 250 + r() * 170, a: (i / 9) * TAU, k: i % 2 ? 1 : -1, p: r(), s: 34 + r() * 40, e: 1 + Math.floor(r() * 2)}));
const NODE = Array.from({length: 10}, () => ({a: r() * TAU, q: 30 + r() * 120, k: 1 + Math.floor(r() * 2), p: r(), s: 12 + r() * 20}));
/** Gumpalan malware berubah bentuk: bulat, berduri, bintang laut; titisan bercantum dan terpisah seperti metaball. */
export const Y067PolymorphBlob: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1;
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#2b1450'); bg.addColorStop(0.55, '#4b2186'); bg.addColorStop(1, '#1a0b36'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // lantai makmal
    const fl = c.createLinearGradient(0, 860, 0, H); fl.addColorStop(0, '#6a35b0'); fl.addColorStop(1, '#220f44'); c.fillStyle = fl; c.fillRect(0, 880, W, 200); c.fillStyle = 'rgba(200,160,255,.5)'; c.fillRect(0, 878, W, 3);
    c.strokeStyle = 'rgba(200,160,255,.1)'; c.lineWidth = 2; for (let i = 0; i < 25; i++) { c.beginPath(); c.moveTo(i * 80, 0); c.lineTo(i * 80, 878); c.stroke(); } for (let i = 0; i < 11; i++) { c.beginPath(); c.moveTo(0, i * 80); c.lineTo(W, i * 80); c.stroke(); }
    let g = c.createRadialGradient(CX, CY, 60, CX, CY, 620); g.addColorStop(0, 'rgba(190,255,60,.42)'); g.addColorStop(1, 'rgba(190,255,60,0)'); c.fillStyle = g; c.fillRect(CX - 640, CY - 640, 1280, 1280);
    g = c.createRadialGradient(0, 0, 10, 0, 0, 1); c.save(); c.translate(CX, 930); c.scale(1, 0.13); g = c.createRadialGradient(0, 0, 40, 0, 0, 460); g.addColorStop(0, 'rgba(10,2,26,.7)'); g.addColorStop(1, 'rgba(10,2,26,0)'); c.fillStyle = g; c.fillRect(-480, -480, 960, 960); c.restore();
    // berat bentuk: tiga puncak licin
    const w = [0, 1, 2].map((i) => Math.max(0, Math.cos(TAU * (t - i / 3))) ** 1.5), sm = w[0] + w[1] + w[2] + 0.12;
    const rad = (a: number) => { const s0 = 14 * Math.sin(3 * a + TAU * t) + 10 * Math.sin(5 * a - TAU * 2 * t), sp = Math.max(0, Math.cos(14 * a + TAU * t)) ** 5 * 92, st = 74 * Math.cos(5 * a - TAU * t) + 22 * Math.cos(10 * a - TAU * 2 * t); return 205 + s0 + (w[1] / sm) * sp + (w[2] / sm) * st + 8 * wave(t, 3); };
    const sat = SAT.map((s) => { const q = s.q + 90 * Math.sin(TAU * (s.e * t + s.p)), a = s.a + s.k * TAU * t * 1; return {x: Math.cos(a) * q, y: Math.sin(a) * q * 0.86, r: s.s * (0.8 + 0.2 * Math.sin(TAU * (2 * t + s.p))), a, q}; });
    const shape = (gr: number) => {
      c.beginPath(); for (let i = 0; i <= 260; i++) { const a = (i / 260) * TAU; let R = rad(a); for (const s of sat) { const d = Math.abs(((a - Math.atan2(s.y, s.x) + Math.PI * 5) % TAU) - Math.PI), gap = Math.hypot(s.x, s.y) - s.r - R; if (gap < 130) R += Math.max(0, 1 - Math.max(0, gap) / 130) * Math.exp(-((d / 0.2) ** 2)) * Math.max(20, gap + s.r) * 0.7; } c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * (R + gr), Math.sin(a) * (R + gr)); } c.closePath();
      for (const s of sat) { c.moveTo(s.x + s.r + gr, s.y); c.arc(s.x, s.y, s.r + gr, 0, TAU); }
    };
    c.save(); c.translate(CX, CY); shape(9); c.fillStyle = '#1d3a06'; c.fill('nonzero'); shape(0); const f = c.createRadialGradient(-110, -150, 20, 0, 0, 420); f.addColorStop(0, '#f6ffb8'); f.addColorStop(0.3, '#b8f03a'); f.addColorStop(0.75, '#5fae14'); f.addColorStop(1, '#2d6a0a'); c.fillStyle = f; c.fill('nonzero');
    // nukleus dalam
    c.globalAlpha = 0.55; for (const n of NODE) { const a = n.a + TAU * t * (n.k % 2 ? 1 : -1), q = n.q * (0.8 + 0.2 * Math.sin(TAU * (n.k * t + n.p))); c.fillStyle = '#2d6a0a'; c.beginPath(); c.arc(Math.cos(a) * q, Math.sin(a) * q, n.s, 0, TAU); c.fill(); c.fillStyle = '#e8ff9a'; c.beginPath(); c.arc(Math.cos(a) * q - n.s * 0.3, Math.sin(a) * q - n.s * 0.3, n.s * 0.3, 0, TAU); c.fill(); }
    c.globalAlpha = 1; const cg = c.createRadialGradient(-14, -14, 6, 0, 0, 84); cg.addColorStop(0, '#ff9ad8'); cg.addColorStop(0.5, '#e0308a'); cg.addColorStop(1, '#6a0f4a'); c.fillStyle = cg; c.beginPath(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU, q = 66 + 7 * Math.sin(6 * a + TAU * 2 * t); c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } c.fill();
    c.fillStyle = '#fff'; [[-26, -8], [26, -8]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 11, 16, 0, 0, TAU); c.fill(); }); c.fillStyle = '#2b0a20'; [[-24, -4], [28, -4]].forEach(([x, y]) => { c.beginPath(); c.arc(x + 4 * wave(t, 1), y, 7, 0, TAU); c.fill(); });
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineCap = 'round'; c.lineWidth = 15; c.beginPath(); c.arc(0, 0, 162, Math.PI * 1.1, Math.PI * 1.38); c.stroke(); c.beginPath(); c.arc(0, 0, 162, Math.PI * 1.45, Math.PI * 1.48); c.stroke();
    for (const s of sat) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(s.x - s.r * 0.35, s.y - s.r * 0.4, s.r * 0.26, s.r * 0.16, -0.7, 0, TAU); c.fill(); }
    c.restore();
  });
  return <AbsoluteFill style={{background: '#2b1450'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
