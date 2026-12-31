import React, {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, H, lerp, mix, mulberry32, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Makro kain tuala putih: barisan gelung benang dari belakang ke depan, condong mengikut angin; cahaya sejuk dari kanan. */
export const K442TerryLoopMacro: React.FC = () => {
  const t = useT();
  const L = useMemo(() => { const r = mulberry32(8), o: {x: number; y: number; s: number; a: number; k: number; d: number}[] = []; for (let j = 0; j < 30; j++) { const d = (j / 29) ** 1.45, y = 400 + d * 760, s = lerp(0.2, 1.7, d), st = 54 * s; for (let x = -60 - r() * st; x < W + 60; x += st * (0.86 + r() * 0.3)) o.push({x, y: y + (r() - 0.5) * 16 * s, s, a: (r() - 0.5) * 0.7, k: r(), d}); } return o; }, []);
  return (
    <AbsoluteFill style={{background: '#dfeaf3'}}>
      <Cv draw={(g) => {
        const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#f6fafd'); q.addColorStop(0.36, '#dbe7f1'); q.addColorStop(1, '#a9bfd2'); g.fillStyle = q; g.fillRect(0, 0, W, H);
        const s0 = g.createRadialGradient(1480, 120, 10, 1480, 120, 900); s0.addColorStop(0, 'rgba(255,250,232,.95)'); s0.addColorStop(1, 'rgba(255,250,232,0)'); g.fillStyle = s0; g.fillRect(0, 0, W, H);
        g.lineCap = 'round'; g.lineJoin = 'round';
        for (const p of L) {
          const w = wave(t, 1, -(p.x * 0.8 + p.y) / 1500), ln = (p.a + 0.55 * w + 0.12 * wave(t, 3, p.k)) * 34 * p.s, h = (78 + p.k * 20) * p.s, b = 15 * p.s, tw = b * (1.15 + 0.2 * w), lt = clamp(0.55 + 0.4 * w + (p.k - 0.5) * 0.3);
          const path = (ox: number, oy: number) => { g.beginPath(); g.moveTo(p.x - b * 0.5 + ox, p.y + oy); g.bezierCurveTo(p.x - tw + ln * 0.4 + ox, p.y - h * 0.5 + oy, p.x - tw + ln + ox, p.y - h + oy, p.x + ln + ox, p.y - h * 1.02 + oy); g.bezierCurveTo(p.x + tw + ln + ox, p.y - h + oy, p.x + tw + ln * 0.4 + ox, p.y - h * 0.5 + oy, p.x + b * 0.5 + ox, p.y + oy); };
          const c = mix('#b9cbdc', '#ffffff', lt);
          path(3 * p.s, 5 * p.s); g.strokeStyle = 'rgba(70,98,126,.30)'; g.lineWidth = 14 * p.s; g.stroke();
          path(0, 0); g.strokeStyle = mix(c, '#7f9ab4', 0.35); g.lineWidth = 12.5 * p.s; g.stroke();
          path(1.6 * p.s, -1.4 * p.s); g.strokeStyle = c; g.lineWidth = 8 * p.s; g.stroke();
          if (p.s > 0.24) { path(1.6 * p.s, -1.4 * p.s); g.setLineDash([2.4 * p.s, 7 * p.s]); g.strokeStyle = 'rgba(120,148,176,.5)'; g.lineWidth = 7 * p.s; g.stroke(); g.setLineDash([]); }
        }
        const v = g.createLinearGradient(0, 300, 0, 620); v.addColorStop(0, 'rgba(240,246,251,0)'); v.addColorStop(0.28, 'rgba(240,246,251,.9)'); v.addColorStop(1, 'rgba(240,246,251,0)'); g.fillStyle = v; g.fillRect(0, 300, W, 330);
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#22405c" o={0.36} cx={0.55} cy={0.4} /></svg>
    </AbsoluteFill>
  );
};
