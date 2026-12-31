import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, H, mix, mulberry32, pol, TAU, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Keratan batang: gelang tahunan lahir di teras dan mengalir keluar; bentuk gelang dipengaruhi mata kayu; kulit kayu statik. */
const CX = 1290, CY = 545, R = 448;
const nz = (a: number, q: number) => 1 + 0.055 * Math.sin(a * 2 + 0.7) + 0.035 * Math.sin(a * 3 - 1.1 + q * 1.4) + 0.02 * Math.sin(a * 5 + q * 3) + 0.008 * Math.sin(a * 13 + q * 7);
const knot = (a: number, q: number) => { let d = Math.atan2(Math.sin(a - 2.25), Math.cos(a - 2.25)) / 0.3; d = Math.exp(-d * d); return 1 - 0.2 * d * Math.exp(-(((q - 0.62) / 0.26) ** 2)); };
export const K446TreeRingContours: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e9d7b8'}}>
      <Cv draw={(g) => {
        const r = mulberry32(6), bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#f3e6cd'); bg.addColorStop(1, '#cfb489'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
        g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const y = i * 24 + r() * 16, a = r() * 20; g.strokeStyle = 'rgba(140,104,58,.18)'; g.lineWidth = 1.6 + r() * 2; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(600, y - a, 1200, y + a, W, y + r() * 16); g.stroke(); }
        const loop = (k: number, dx = 0, dy = 0, bump = 0) => { g.beginPath(); for (let i = 0; i <= 200; i++) { const a = (i / 200) * TAU, q = k * R * nz(a, k) * knot(a, k) + (bump ? bump * Math.abs(Math.sin(a * 23 + Math.sin(a * 7) * 2)) : 0); const p = pol(q, a, CX + dx - 26 * (1 - k), CY + dy - 14 * (1 - k)); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.closePath(); };
        loop(1.09, 30, 44, 10); g.fillStyle = 'rgba(70,42,16,.32)'; g.fill();
        loop(1.09, 0, 0, 13); g.fillStyle = '#4a2f1b'; g.fill(); loop(1.055, 0, 0, 8); g.fillStyle = '#7a5231'; g.fill(); loop(1.02); g.fillStyle = '#ecd2a0'; g.fill();
        const N = 26, off = t * 3;
        const ks = Array.from({length: N}, (_, i) => ((i + off) % N) / N).sort((a, b) => b - a);
        for (const k of ks) {
          const e = k * 1.0, ed = clamp((1 - k) / 0.05) , c = mix('#8a4f22', '#edcf98', clamp(0.12 + k * 0.95));
          loop(e); g.globalAlpha = ed; g.fillStyle = c; g.fill(); g.strokeStyle = mix(c, '#5a2f12', 0.55); g.lineWidth = 3.4 * clamp(k * 7); g.stroke();
          loop(Math.max(0.001, e - 0.012)); g.strokeStyle = mix(c, '#fff3d2', 0.5); g.lineWidth = 2.6 * clamp(k * 7); g.stroke(); g.globalAlpha = 1;
        }
        g.fillStyle = '#6b3714'; g.beginPath(); g.arc(CX - 26, CY - 14, 7, 0, TAU); g.fill();
        // rekahan jejari
        const q = mulberry32(22); for (let i = 0; i < 9; i++) { const a = q() * TAU, l0 = i < 2 ? 0.06 : 0.45 + q() * 0.3, l1 = i < 2 ? 0.98 : l0 + 0.12 + q() * 0.25; g.beginPath(); for (let s = 0; s <= 12; s++) { const k = l0 + ((l1 - l0) * s) / 12, p = pol(k * R, a + (i < 2 ? 0.03 : 0.007) * Math.sin(s * 1.7 + i), CX - 26 * (1 - k), CY - 14 * (1 - k)); s ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.strokeStyle = 'rgba(60,28,8,.62)'; g.lineWidth = i < 2 ? 5 : 2.6; g.stroke(); }
        const s = g.createRadialGradient(CX - 170 + 40 * wave(t, 1), CY - 220, 30, CX - 100, CY - 120, 620); s.addColorStop(0, 'rgba(255,246,216,.42)'); s.addColorStop(1, 'rgba(255,246,216,0)'); loop(1.02); g.fillStyle = s; g.fill();
        // habuk kayu
        for (let i = 0; i < 80; i++) { const x = 760 + r() * 1100, y = 960 + r() * 110; g.fillStyle = i % 2 ? '#d9b273' : '#b98848'; g.beginPath(); g.ellipse(x, y, 2 + r() * 6, 1.4 + r() * 2.4, r() * 3, 0, TAU); g.fill(); }
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#4a2c10" o={0.36} /></svg>
    </AbsoluteFill>
  );
};
