import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Terowong grid berpintal: cincin maju tepat 6 langkah setiap loop, paksi melengkung, 24 rusuk; petak menyala bergerak. */
const NS = 24, NZ = 46, STEP = 6;
export const Y498WormholeGrid: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#07041a'; c.fillRect(0, 0, W, H);
    const adv = t * STEP, fr = adv - Math.floor(adv), base = Math.floor(adv), ax = (z: number): [number, number] => [960 + 150 * Math.sin(TAU * t + z * 0.03) * (z / NZ), 540 + 80 * Math.cos(TAU * t + z * 0.03) * (z / NZ)];
    const ex = ax(NZ), g = c.createRadialGradient(ex[0], ex[1], 0, ex[0], ex[1], 900); g.addColorStop(0, '#ffe6ff'); g.addColorStop(0.05, '#d08cff'); g.addColorStop(0.2, '#5a2ab0'); g.addColorStop(0.55, '#1f1260'); g.addColorStop(1, '#07041a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const P = (r: number, s: number): [number, number] => { const z = 0.3 + (r - fr) * 0.5, k = 1200 / z, a = (s / NS) * TAU + z * 0.085 + 0.5 * Math.sin(TAU * t + z * 0.12), q = ax((r - fr)); return [q[0] + Math.cos(a) * k, q[1] + Math.sin(a) * k * 0.92]; };
    c.lineCap = 'round';
    for (let r = NZ; r >= 1; r--) {
      const zz = r - fr, near = Math.min(1, zz / 0.4), o = Math.min(1, (NZ - zz) / 12) * near, u = zz / NZ, A = Array.from({length: NS + 1}, (_, s) => P(r, s)), B = Array.from({length: NS + 1}, (_, s) => P(r + 1, s)), id = (((r + base) % STEP) + STEP) % STEP;
      for (let s = 0; s < NS; s++) { const h = Math.abs(Math.sin((id * 7.13 + s * 3.77) * 12.9)) % 1; if (h > 0.6 || (id * 5 + s) % 11 === 0) { const hot = h > 0.88; c.fillStyle = hot ? `rgba(120,250,255,${0.55 * o})` : `rgba(${Math.round(120 + 90 * (1 - u))},60,${Math.round(210 + 40 * u)},${(0.12 + 0.3 * h) * o})`; c.beginPath(); c.moveTo(A[s][0], A[s][1]); c.lineTo(A[s + 1][0], A[s + 1][1]); c.lineTo(B[s + 1][0], B[s + 1][1]); c.lineTo(B[s][0], B[s][1]); c.closePath(); c.fill(); } }
      const w = Math.min(7, 9 / (0.6 + zz * 0.42)) + 0.7, col = `${Math.round(90 + 130 * u)},${Math.round(220 - 90 * u)},255`; c.strokeStyle = `rgba(${col},${0.9 * o})`; c.lineWidth = id === 0 ? w * 1.9 : w; c.beginPath(); A.forEach((p, s) => (s ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke();
      c.lineWidth = w * 0.8; c.strokeStyle = `rgba(${Math.round(200 - 60 * u)},110,255,${0.8 * o})`; c.beginPath(); for (let s = 0; s < NS; s++) { c.moveTo(A[s][0], A[s][1]); c.lineTo(B[s][0], B[s][1]); } c.stroke();
    }
    // zarah laju
    for (let i = 0; i < 60; i++) { const e = (t * (2 + (i % 3)) + i * 0.618) % 1, r = NZ * (1 - e) ** 1.6 + 0.4, s = (i * 7.3) % NS, f = (rr: number): [number, number] => { const z = 0.3 + rr * 0.5, k = (740 + (i % 4) * 70) / z, a = (s / NS) * TAU + z * 0.085, q = ax(rr); return [q[0] + Math.cos(a) * k, q[1] + Math.sin(a) * k * 0.92]; }, a = f(r), b = f(r + 0.9 + r * 0.05), o = Math.min(1, e * 4, (1 - e) * 9); c.strokeStyle = i % 3 ? `rgba(200,250,255,${o})` : `rgba(255,170,250,${o})`; c.lineWidth = Math.min(6, 5 / (0.5 + r * 0.35)) + 0.6; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    const q = c.createRadialGradient(ex[0], ex[1], 0, ex[0], ex[1], 190); q.addColorStop(0, 'rgba(255,250,255,1)'); q.addColorStop(0.2, 'rgba(240,190,255,.75)'); q.addColorStop(1, 'rgba(180,110,255,0)'); c.fillStyle = q; c.fillRect(ex[0] - 190, ex[1] - 190, 380, 380);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
