import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Siluet senja: kawanan burung kecil bergelombang mengepung menara pelayan di padang. */
const r0 = mulberry32(171), N = 1500;
const B = Array.from({length: N}, () => { const u = r0() * TAU, r = Math.cbrt(r0()); return {a: u, r, z: r0() * 2 - 1, p: r0(), l: r0() * 0.2, f: r0()}; });
const TW = [[1180, 470, 74], [1290, 610, 92], [1430, 380, 104], [1570, 560, 82], [1690, 450, 70]] as const;

export const Y171StarlingSurge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    const s = g.createLinearGradient(0, 0, 0, 900); s.addColorStop(0, '#5a2a4f'); s.addColorStop(0.35, '#c9503f'); s.addColorStop(0.7, '#ff9d45'); s.addColorStop(1, '#ffd98a'); g.fillStyle = s; g.fillRect(0, 0, W, H);
    const q = g.createRadialGradient(560, 800, 40, 560, 800, 620); q.addColorStop(0, 'rgba(255,244,200,1)'); q.addColorStop(0.16, 'rgba(255,236,170,.95)'); q.addColorStop(0.2, 'rgba(255,214,120,.45)'); q.addColorStop(1, 'rgba(255,180,80,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { const y = 200 + i * 62, x = ((i * 397 + t * W * (i % 2 ? 1 : -1)) % W + W) % W; for (const d of [-W, 0, W]) { g.fillStyle = `rgba(120,40,60,${0.14 - i * 0.008})`; g.beginPath(); g.ellipse(x + d, y, 330 + (i % 3) * 90, 9 + (i % 3) * 5, 0, 0, TAU); g.fill(); } }
    g.fillStyle = '#a8433c'; g.beginPath(); g.moveTo(0, 860); for (let x = 0; x <= W; x += 40) g.lineTo(x, 850 - 34 * Math.sin(x / 260) - 16 * Math.sin(x / 97)); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    const birds = B.map((b) => {
      const T = t - b.l * 0.35, c = TAU * T, cx = 1080 + Math.cos(c) * 420 + Math.sin(2 * c + 1) * 110, cy = 380 + Math.sin(2 * c) * 120 + Math.cos(c + 0.6) * 60, st = 1 + 0.55 * Math.sin(2 * c + 0.4), rot = 0.6 * Math.sin(c + 0.8);
      const w = Math.sin(b.a * 2 + TAU * (t * 3 + b.p * 0.2)) * 0.22, lx = Math.cos(b.a) * b.r * (330 * st), ly = Math.sin(b.a) * b.r * (150 / Math.sqrt(st)) * (1 + w) + Math.sin(lx / 120 + TAU * t * 3) * 34;
      return {x: cx + lx * Math.cos(rot) - ly * Math.sin(rot), y: cy + lx * Math.sin(rot) + ly * Math.cos(rot), s: 1 + (b.z + 1) * 0.65, z: b.z, b};
    });
    const draw = (b: (typeof birds)[number]) => { const f = Math.sin(TAU * (t * 30 + b.b.f)), w = 6.4 * b.s, h = f * 4.4 * b.s; g.beginPath(); g.moveTo(b.x - w, b.y - h); g.quadraticCurveTo(b.x - w * 0.3, b.y - h * 0.4 - b.s, b.x, b.y + b.s); g.quadraticCurveTo(b.x + w * 0.3, b.y - h * 0.4 - b.s, b.x + w, b.y - h); g.quadraticCurveTo(b.x + w * 0.3, b.y + b.s * 1.4, b.x, b.y + b.s * 2.6); g.quadraticCurveTo(b.x - w * 0.3, b.y + b.s * 1.4, b.x - w, b.y - h); g.fill(); };
    g.fillStyle = 'rgba(72,22,44,.8)'; birds.filter((b) => b.z < 0).forEach(draw);
    TW.forEach(([x, h, w], i) => { const y = 880 - h; g.fillStyle = '#2a0f22'; g.fillRect(x - w / 2, y, w, h + 60); g.fillRect(x - 3, y - 54, 6, 56); g.fillStyle = '#4b1c35'; g.fillRect(x - w / 2, y, 7, h + 60); const n = Math.floor(h / 34); for (let k = 0; k < n; k++) { g.fillStyle = '#14060f'; g.fillRect(x - w / 2 + 12, y + 14 + k * 34, w - 24, 22); for (let j = 0; j < 4; j++) { const o = Math.max(0, Math.sin(TAU * (t * (2 + ((i + k + j) % 4)) + k * 0.31 + j * 0.17))); g.fillStyle = (i * 5 + k * 3 + j) % 6 === 0 ? `rgba(255,86,70,${0.3 + 0.7 * o})` : `rgba(255,214,120,${0.2 + 0.8 * o})`; g.fillRect(x - w / 2 + 18 + j * ((w - 36) / 4), y + 22 + k * 34, 7, 6); } } g.fillStyle = `rgba(255,90,70,${0.4 + 0.6 * Math.max(0, Math.sin(TAU * (t * 5 + i * 0.2)))})`; g.beginPath(); g.arc(x, y - 56, 7, 0, TAU); g.fill(); });
    g.fillStyle = '#1c0915'; birds.filter((b) => b.z >= 0).forEach(draw);
    g.fillStyle = '#1f0a18'; g.beginPath(); g.moveTo(0, 930); for (let x = 0; x <= W; x += 40) g.lineTo(x, 926 - 20 * Math.sin(x / 310 + 1) - 8 * Math.sin(x / 70)); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    g.strokeStyle = '#1f0a18'; g.lineWidth = 3; for (let i = 0; i < 150; i++) { const x = i * 13, h = 24 + ((i * 37) % 50), w = Math.sin(TAU * (t * 2 - x / 900)) * 10; g.beginPath(); g.moveTo(x, 940); g.quadraticCurveTo(x + w * 0.3, 926 - h * 0.6, x + w, 922 - h); g.stroke(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#c9503f'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
