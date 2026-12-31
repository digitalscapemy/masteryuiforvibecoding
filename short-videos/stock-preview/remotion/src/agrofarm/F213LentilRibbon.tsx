import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Canvas: 5200 biji dal mengalir sebagai reben berpilin; setiap biji ialah cakera kecil berbayang. */
const N = 5200, SP = 2;
const COL = [[238, 112, 44], [214, 66, 38], [122, 140, 62], [52, 44, 48], [244, 178, 74]];
const P = (() => { const r = mulberry32(42); return Array.from({length: N}, () => { const v = r(); return {u: r(), v: v * 2 - 1, j: (r() - 0.5) * 0.1, z: (r() - 0.5), s: 0.75 + r() * 0.5, c: Math.min(4, Math.max(0, Math.floor(v * 5 + (r() - 0.5) * 0.9))), a: r() * TAU}; }); })();

export const F213LentilRibbon: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(960, 520, 60, 960, 560, 1150); bg.addColorStop(0, '#fbf3e6'); bg.addColorStop(0.6, '#efdfc8'); bg.addColorStop(1, '#cdb293'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const pts = P.map((p) => {
      const u = (p.u + t * SP / 2) % 1, x = -160 + u * 2240, th = TAU * (u * 1.25 - t) + Math.sin(TAU * (u - t)) * 0.4;
      const cy = 545 + Math.sin(TAU * (u * 1 - t)) * 120 + Math.sin(TAU * (u * 2 + t)) * 34, w = 235 + 55 * Math.sin(TAU * (u * 1.5 + t));
      const v = p.v + p.j, y3 = Math.cos(th) * v * w - Math.sin(th) * p.z * 46, z3 = Math.sin(th) * v * w + Math.cos(th) * p.z * 46;
      const k = 1 / (1 - z3 / 1500);
      return {x: 960 + (x - 960) * k, y: cy + y3 * k, z: z3, k, p, th, u};
    }).sort((a, b) => a.z - b.z);
    // bayang lembut di bawah
    g.save(); g.translate(960, 960); g.scale(1, 0.09); const sh = g.createRadialGradient(Math.sin(TAU * t) * 160, 0, 40, 0, 0, 900); sh.addColorStop(0, 'rgba(104,58,26,0.34)'); sh.addColorStop(1, 'rgba(104,58,26,0)'); g.fillStyle = sh; g.fillRect(-960, -900, 1920, 1800); g.restore();
    for (const q of pts) {
      const r = 11.5 * q.p.s * q.k, lit = 0.62 + 0.38 * (q.z + 290) / 580, c = COL[q.p.c], tilt = 0.5 + 0.42 * Math.abs(Math.cos(q.th * 0.5 + q.p.a)), an = q.p.a + TAU * (q.u * 2);
      g.save(); g.translate(q.x, q.y); g.rotate(an);
      g.fillStyle = 'rgba(48,20,10,0.3)'; g.beginPath(); g.ellipse(2.5, 4, r, r * tilt, 0, 0, TAU); g.fill();
      g.fillStyle = `rgb(${c.map((v) => Math.min(255, v * lit * 0.8) | 0).join(',')})`; g.beginPath(); g.ellipse(0, 0, r, r * tilt, 0, 0, TAU); g.fill();
      g.fillStyle = `rgb(${c.map((v) => Math.min(255, v * lit * 1.12 + 12) | 0).join(',')})`; g.beginPath(); g.ellipse(-r * 0.1, -r * 0.12, r * 0.8, r * tilt * 0.76, 0, 0, TAU); g.fill();
      g.rotate(-an); g.fillStyle = `rgba(255,248,226,${0.5 * lit})`; g.beginPath(); g.ellipse(-r * 0.3, -r * tilt * 0.4, r * 0.3, r * 0.15, -0.5, 0, TAU); g.fill();
      g.restore();
    }
    // biji terapung longgar
    for (let i = 0; i < 90; i++) {
      const r = mulberry32(i + 900), u = (r() + t * (1 + (i % 2))) % 1, x = -40 + u * 2000, y = 545 + Math.sin(TAU * (u - t)) * 120 + (r() - 0.5) * 760, s = (4 + r() * 8) * Math.min(1, Math.sin(Math.PI * u) * 4), c = COL[i % 5];
      g.fillStyle = `rgba(${c.join(',')},0.9)`; g.beginPath(); g.ellipse(x, y, s, s * 0.62, r() * 6 + TAU * u, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,250,230,0.5)'; g.beginPath(); g.ellipse(x - s * 0.25, y - s * 0.2, s * 0.3, s * 0.14, 0, 0, TAU); g.fill();
    }
    const v = g.createRadialGradient(960, 540, 620, 960, 540, 1180); v.addColorStop(0, 'rgba(80,40,16,0)'); v.addColorStop(1, 'rgba(80,40,16,0.28)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#efdfc8'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
