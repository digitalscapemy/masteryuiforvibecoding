import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sel voronoi kaca berwarna; titik mengorbit perlahan, sempadan berubah, beberapa sel menyala bergilir. Potongan separuh satah. */
const NX = 11, NY = 7, r0 = mulberry32(63), P = Array.from({length: NX * NY}, (_, k) => ({x: ((k % NX) + 0.15 + r0() * 0.7) * (2240 / NX) - 160, y: (Math.floor(k / NX) + 0.15 + r0() * 0.7) * (1400 / NY) - 160, r: 26 + r0() * 52, p: r0(), k: r0() > 0.5 ? 1 : -1, h: r0(), v: r0()}));
const PAL = [[88, 56, 170], [48, 92, 200], [140, 70, 190], [38, 140, 200], [232, 160, 60], [70, 60, 150], [210, 90, 130]];
export const Y475VoronoiShards: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#0c0914'; c.fillRect(0, 0, W, H);
    const S = P.map((p) => [p.x + p.r * Math.cos(TAU * (p.k * t + p.p)), p.y + p.r * Math.sin(TAU * (p.k * t + p.p))]);
    P.forEach((p, i) => {
      let g: number[][] = [[-300, -300], [W + 300, -300], [W + 300, H + 300], [-300, H + 300]]; const [sx, sy] = S[i];
      for (let j = 0; j < S.length && g.length; j++) { if (j === i) continue; const dx = S[j][0] - sx, dy = S[j][1] - sy, d2 = dx * dx + dy * dy; if (d2 > 900 * 900) continue; const L = Math.sqrt(d2), lim = L / 2 - 5.5, f = (q: number[]) => ((q[0] - sx) * dx + (q[1] - sy) * dy) / L - lim, o: number[][] = []; for (let k = 0; k < g.length; k++) { const a = g[k], b = g[(k + 1) % g.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if (fa * fb < 0) { const u = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } } g = o; }
      if (g.length < 3) return; const path = () => { c.beginPath(); g.forEach((q, k) => (k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); };
      const col = PAL[Math.floor(p.h * PAL.length)], lit = Math.max(0, wave(t, 1 + Math.floor(p.v * 3), p.v * 7)) ** 3, fade = 1 - 0.72 * Math.max(0, Math.min(1, (sx - 900) / 900)), b = (0.62 + 0.75 * lit + 0.2 * p.v) * fade, R = Math.max(...g.map((q) => Math.hypot(q[0] - sx, q[1] - sy)));
      const gr = c.createRadialGradient(sx - R * 0.25, sy - R * 0.3, 0, sx, sy, R * 1.05), k = (m: number) => `rgb(${col.map((v) => Math.min(255, Math.round(v * b * m)))})`; gr.addColorStop(0, k(1.65)); gr.addColorStop(0.55, k(1)); gr.addColorStop(1, k(0.5)); path(); c.fillStyle = gr; c.fill();
      // faset dalaman: garis dari titik ke bucu
      c.save(); path(); c.clip(); g.forEach((q, n) => { const e = g[(n + 1) % g.length], an = Math.atan2((q[1] + e[1]) / 2 - sy, (q[0] + e[0]) / 2 - sx), l = Math.cos(an + 2.2); c.beginPath(); c.moveTo(sx, sy); c.lineTo(q[0], q[1]); c.lineTo(e[0], e[1]); c.closePath(); c.fillStyle = l > 0 ? `rgba(255,255,255,${0.17 * l * fade})` : `rgba(0,0,10,${-0.24 * l})`; c.fill(); }); c.restore();
      path(); c.strokeStyle = `rgba(255,255,255,${(0.26 + 0.5 * lit) * fade})`; c.lineWidth = 2.4; c.stroke();
    });
    const v = c.createLinearGradient(1000, 0, W, 0); v.addColorStop(0, 'rgba(10,7,18,0)'); v.addColorStop(1, 'rgba(10,7,18,.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
