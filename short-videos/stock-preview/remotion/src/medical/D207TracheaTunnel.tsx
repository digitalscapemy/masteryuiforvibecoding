import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Perjalanan dalam trakea: gelang rawan mendekat, kamera belok lembut, cahaya di hujung. Canvas, unjuran sendiri. */
const N = 46, SEG = 72;
const r = mulberry32(14);
const VEIN = Array.from({length: 26}, () => ({a: r() * TAU, w: 0.6 + r() * 1.6, f: 1 + Math.floor(r() * 3), p: r()}));
const PART = Array.from({length: 90}, () => ({a: r() * TAU, d: 0.15 + r() * 0.65, p: r(), s: 2 + r() * 5}));

export const D207TracheaTunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!, g = cv.getContext('2d', {willReadFrequently: true})!;
    const k = cv.width / W;
    g.setTransform(k, 0, 0, k, 0, 0);
    g.fillStyle = '#fff3e4'; g.fillRect(0, 0, W, H);
    const shift = (t * 12) % 1, base = Math.floor(t * 12 + 1e-9);
    const ctr = (z: number) => {const q = 1 - Math.exp(-z / 9); return [W / 2 + (Math.sin(TAU * t) * 150 + 70 * Math.sin(TAU * (t + 0.25) + q * 2)) * q * q, H / 2 + Math.cos(TAU * t) * 70 * q * q];};
    const rad = (z: number) => 1050 / (z * 0.52 + 0.28);
    const ring = (z: number, bulge: number, idx: number) => {
      const [cx, cy] = ctr(z), R = rad(z) * (1 - bulge);
      g.beginPath();
      for (let i = 0; i <= SEG; i++) {
        const a = (i / SEG) * TAU, flat = Math.sin(a) > 0.55 ? 1 - (Math.sin(a) - 0.55) * 0.42 : 1;
        const q = R * flat * (1 + 0.018 * Math.sin(a * 5 + idx * 1.7) + 0.012 * Math.sin(a * 9 - idx));
        const x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q;
        if (i) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.closePath();
    };
    const col = (z: number, l: number) => {
      const f = Math.min(1, z / 22), mix = (a: number, b: number) => Math.round(a * l + (b - a * l) * f ** 0.8);
      return `rgb(${mix(206, 255)},${mix(74, 226)},${mix(88, 205)})`;
    };
    // dari dekat ke jauh: isi cincin bertindih ke dalam
    g.fillStyle = '#5e1226'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < N * 4; i++) {
      const z = (i / 4) - shift + 0.02; if (z < 0.02) continue;
      const u = (((z + shift) % 1) + 1) % 1, bump = Math.sin(u * Math.PI) ** 3, idx = ((Math.floor(z + shift) + base) % 12);
      ring(z, bump * 0.1, idx);
      g.fillStyle = col(z, 0.5 + bump * 0.62 + Math.cos(u * TAU + 0.9) * 0.1); g.fill();
      if (bump > 0.9 && z < 16) { g.strokeStyle = `rgba(255,225,212,${0.55 * (1 - z / 16)})`; g.lineWidth = 26 / (z + 0.6); g.stroke(); }
    }
    // salur darah halus sepanjang dinding
    g.lineCap = 'round';
    for (const v of VEIN) {
      g.beginPath();
      for (let j = 0; j < 46; j++) {
        const z = 0.25 + j * 0.24, wz = z + t * 12, a = v.a + 0.1 * Math.sin(TAU * (wz / 12) * v.f + v.p * TAU), [cx, cy] = ctr(z), R = rad(z) * 0.985 * (Math.sin(a) > 0.55 ? 1 - (Math.sin(a) - 0.55) * 0.42 : 1);
        const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; if (j) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.strokeStyle = 'rgba(150,20,52,0.32)'; g.lineWidth = v.w * 2.4; g.stroke();
    }
    // cahaya hujung
    const [ex, ey] = ctr(24), gl = g.createRadialGradient(ex, ey, 0, ex, ey, 460);
    gl.addColorStop(0, 'rgba(255,252,240,1)'); gl.addColorStop(0.2, 'rgba(255,240,220,0.75)'); gl.addColorStop(1, 'rgba(255,220,200,0)');
    g.fillStyle = gl; g.fillRect(0, 0, W, H);
    for (const p of PART) {
      const z = 14 * (1 - ((t * 2 + p.p) % 1)) + 0.25, [cx, cy] = ctr(z), R = rad(z) * p.d, o = Math.min(1, (14.2 - z) / 3) * Math.min(1, (z - 0.25) * 2);
      const x = cx + Math.cos(p.a) * R, y = cy + Math.sin(p.a) * R * 0.8, s = (p.s * 2.6) / (z * 0.5 + 0.3);
      const q = g.createRadialGradient(x, y, 0, x, y, s * 2); q.addColorStop(0, `rgba(214,250,255,${0.9 * o})`); q.addColorStop(0.35, `rgba(150,226,244,${0.55 * o})`); q.addColorStop(1, 'rgba(150,226,244,0)');
      g.fillStyle = q; g.beginPath(); g.arc(x, y, s * 2, 0, TAU); g.fill();
    }
    const vg = g.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1150); vg.addColorStop(0, 'rgba(60,6,24,0)'); vg.addColorStop(1, 'rgba(60,6,24,0.72)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
  });
  return <AbsoluteFill style={{background: '#5e1226'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
