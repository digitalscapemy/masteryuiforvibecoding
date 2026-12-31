import React, {useEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Canvas prisma: lantai heksagon turquoise runtuh dalam gelombang ke jurang hitam lalu naik semula. */
const S = 62, NX = 23, NY = 17;
const T = (() => { const r = mulberry32(7), o: {x: number; y: number; d: number; p: number; k: number; e: number}[] = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = (i - NX / 2 + (j % 2) * 0.5) * S * 1.76, y = (j - NY / 2) * S * 1.53; o.push({x, y, d: Math.hypot(x - 340, (y + 40) * 1.05) / 1000, p: r(), k: r(), e: r()}); } return o; })();
export const W464HexFloorDrop: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return; const c = cv.getContext('2d', {willReadFrequently: true}); if (!c) return; const K = cv.width / W; c.setTransform(K, 0, 0, K, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a2a33'); g.addColorStop(0.35, '#05161c'); g.addColorStop(1, '#010507'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const PH = 0.86, cp = Math.cos(PH), sp = Math.sin(PH), F = 1500, D = 1560;
    const pj = (x: number, y: number, z: number) => { const Y = y * sp - z * cp, d = D - y * cp - z * sp, k = F / d; return [900 + x * k, 560 + Y * k, d]; };
    const L = T.map((q) => { const s = (t - q.d * 0.42 - q.p * 0.06 + 1) % 1, f = s < 0.1 ? 0 : s < 0.42 ? ((s - 0.1) / 0.32) ** 2 : s < 0.58 ? 1 : 1 - (1 - (1 - (s - 0.58) / 0.28) ** 3) * (s < 0.86 ? 1 : 1) - (s >= 0.86 ? 0 : 0); const v = q.d > 0.98 ? 0 : s >= 0.86 ? 0 : Math.max(0, f); return {q, v, sh: s < 0.1 && q.d <= 0.98 ? Math.sin(s * 420) * 4 * (s / 0.1) : 0}; }).sort((a, b) => a.q.y - b.q.y);
    const gl = c.createRadialGradient(1180, 560, 20, 1180, 560, 640); const pu = 0.5 + 0.5 * wave(t, 1, -0.2); gl.addColorStop(0, `rgba(255,90,50,${0.34 * pu})`); gl.addColorStop(1, 'rgba(255,90,50,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    const hex = (x: number, y: number, z: number, r: number, ti: number) => Array.from({length: 6}, (_, i) => { const a = (i / 6) * TAU + TAU / 12, hx = Math.cos(a) * r, hy = Math.sin(a) * r; return pj(x + hx, y + hy, z + hx * ti); });
    // jatuh paling dalam dilukis dahulu
    for (const pass of [1, 0]) for (const {q, v, sh} of L) { if ((v > 0.02 ? 1 : 0) !== pass) continue; if (v > 0.97) continue; const z = -v * 1500 + sh, ti = v * (q.e - 0.5) * 1.6, r = S * 0.965, a = hex(q.x, q.y, z, r, ti), b = hex(q.x, q.y, z - 74, r, ti), f = Math.max(0, 1 - v * 1.15), near = Math.min(1, Math.max(0.25, 1.35 - (a[0][2] - 1000) / 1500)), w = v > 0.02 ? 0.25 : 0; const bs = [34 + 26 * q.k + 90 * w, 178 + 40 * q.k - 70 * w, 182 + 34 * q.k - 80 * w].map((u) => u * f * near);
      const fc = (m: number) => `rgb(${bs.map((u) => Math.min(255, Math.round(u * m))).join(',')})`;
      for (let i = 0; i < 3; i++) { const p = a[i], n = a[(i + 1) % 6], p2 = b[i], n2 = b[(i + 1) % 6]; c.fillStyle = fc([0.36, 0.5, 0.42][i]); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(n[0], n[1]); c.lineTo(n2[0], n2[1]); c.lineTo(p2[0], p2[1]); c.fill(); }
      c.fillStyle = fc(1); c.beginPath(); a.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fill(); c.strokeStyle = fc(1.4); c.lineWidth = 2.4; c.stroke();
      const n = hex(q.x, q.y, z + 0.5, r * 0.66, ti); c.fillStyle = fc(1.1); c.beginPath(); n.forEach((p) => c.lineTo(p[0], p[1])); c.fill(); }
    const vg = c.createLinearGradient(0, 0, 0, 380); vg.addColorStop(0, 'rgba(8,34,42,.95)'); vg.addColorStop(1, 'rgba(8,34,42,0)'); c.fillStyle = vg; c.fillRect(0, 0, W, 380);
  }, [t]);
  return <AbsoluteFill style={{background: '#05161c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
