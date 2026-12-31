import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Op-art: fasad kinetik bangunan pintar; bilah tegak berputar dalam gelombang, satu kawasan merah berputar melawan arus. */
const NX = 32, NY = 9, CW = W / NX, CH = H / NY;
export const Y384LouverFacade: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#0b0b0d'; c.fillRect(0, 0, W, H);
    const hx = 21.5 + 3.2 * Math.sin(TAU * t), hy = 4.2 + 1.3 * Math.sin(TAU * t * 2 + 0.6), hr = 4.2 + 1.5 * Math.sin(TAU * t - 1.2);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const u = i + 0.5, v = j + 0.5, d = Math.hypot(u - hx, (v - hy) * 1.9), hot = Math.min(1, Math.max(0, (hr - d) / 1.1));
      const base = TAU * (t - (u / 32) * 1.5 + 0.22 * Math.sin(v * 0.8 + u * 0.12)), bad = TAU * (-4 * t + d * 0.13);
      const a = Math.sin(base) * 1.25 * (1 - hot) + Math.sin(bad) * 1.45 * hot;
      const cs = Math.cos(a), sn = Math.sin(a), cx = (i + 0.5) * CW, y = j * CH + 3, h = CH - 6, r = CW * 0.56, w = r * cs, sk = 13 * sn;
      // perspektif: tepi dekat lebih tinggi
      const xl = cx - w, xr = cx + w, yl = sk, yr = -sk; const lit = 0.5 + 0.5 * Math.sin(a + 0.7);
      const g = c.createLinearGradient(xl, 0, xr, 0), R = (k: number) => { const L = Math.min(1, Math.max(0, k)); return hot > 0.02 ? `rgb(${Math.round((238 * (1 - hot) + 236 * hot) * (0.35 + 0.65 * L))},${Math.round((238 * (1 - hot) + 42 * hot) * (0.25 + 0.75 * L))},${Math.round((236 * (1 - hot) + 48 * hot) * (0.28 + 0.72 * L))})` : `rgb(${Math.round(246 * (0.16 + 0.84 * L))},${Math.round(246 * (0.16 + 0.84 * L))},${Math.round(244 * (0.17 + 0.83 * L))})`; };
      g.addColorStop(0, R(lit + 0.16)); g.addColorStop(1, R(lit - 0.2));
      // cahaya dalaman di belakang
      c.fillStyle = hot > 0.3 ? 'rgba(120,8,18,0.9)' : ((i * 7 + j * 5) % 11 === 0 ? 'rgba(255,220,150,0.55)' : 'rgba(26,27,31,1)'); c.fillRect(i * CW, j * CH + 3, CW, h);
      c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.moveTo(xl + 9, y - yl + 9); c.lineTo(xr + 9, y - yr + 9); c.lineTo(xr + 9, y + h + yr); c.lineTo(xl + 9, y + h + yl); c.fill();
      c.fillStyle = g; c.beginPath(); c.moveTo(xl, y + yl * 0.55 + 7); c.lineTo(xr, y + yr * 0.55 + 7); c.lineTo(xr, y + h - yr * 0.55 - 7); c.lineTo(xl, y + h - yl * 0.55 - 7); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1.6; c.stroke(); const ne = sn > 0 ? xl : xr, ns = sn > 0 ? yl : yr; c.strokeStyle = hot > 0.4 ? 'rgba(255,190,180,0.9)' : 'rgba(255,255,255,0.9)'; c.lineWidth = 1 + 3 * Math.abs(sn); c.beginPath(); c.moveTo(ne, y + ns * 0.55 + 7); c.lineTo(ne, y + h - ns * 0.55 - 7); c.stroke();
      c.fillStyle = '#5a5c63'; c.fillRect(cx - 2.5, j * CH, 5, 8); c.fillRect(cx - 2.5, (j + 1) * CH - 8, 5, 8);
    }
    for (let j = 0; j <= NY; j++) { c.fillStyle = '#1c1d21'; c.fillRect(0, j * CH - 5, W, 10); c.fillStyle = '#8b8d95'; c.fillRect(0, j * CH - 5, W, 2); }
    const vg = c.createRadialGradient(W * 0.42, H * 0.42, 300, W / 2, H / 2, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#0b0b0d'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
