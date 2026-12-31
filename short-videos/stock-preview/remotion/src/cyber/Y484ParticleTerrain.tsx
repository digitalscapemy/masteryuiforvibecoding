import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Rupa bumi zarah: 150 x 62 titik berombak menuju kamera; puncak merah jambu, lembah biru; ufuk bercahaya. */
export const Y484ParticleTerrain: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over';
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0a26'); g.addColorStop(0.38, '#2a1c5a'); g.addColorStop(0.47, '#7a3a90'); g.addColorStop(0.5, '#1a1444'); g.addColorStop(1, '#05051a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    g = c.createRadialGradient(1180, 520, 10, 1180, 520, 760); g.addColorStop(0, 'rgba(255,160,200,.7)'); g.addColorStop(0.3, 'rgba(210,90,190,.28)'); g.addColorStop(1, 'rgba(120,60,200,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(230,220,255,${0.2 + 0.4 * (0.5 + 0.5 * Math.sin(TAU * ((1 + (i % 3)) * t + i * 0.17)))})`; c.fillRect((i * 397) % W, (i * 173) % 440, 1.6 + (i % 3) * 0.7, 1.6 + (i % 3) * 0.7); }
    const NZ = 62, NX = 150, PZ = 12; // corak berulang setiap 12 baris; maju tepat 12 baris setiap loop
    const adv = t * PZ, fr = adv - Math.floor(adv); c.globalCompositeOperation = 'lighter';
    for (let j = NZ; j >= 0; j--) { const row = j - fr, z = 1.2 + row * 0.24; if (z < 1.25) continue; const wz = (j + Math.floor(adv)), dep = 1 / z, fade = Math.min(1, (NZ - row) / 14) * Math.min(1, (z - 1.2) * 3);
      for (let i = 0; i <= NX; i++) { const x = (i / NX - 0.5) * 11 * (0.45 + z * 0.16), a = TAU * (wz / PZ), h = 0.42 * Math.sin(x * 1.1 + a) + 0.3 * Math.sin(x * 2.3 - a * 2 + TAU * t) + 0.2 * Math.cos(x * 0.6 + a + 1.3 + 0.8 * Math.sin(TAU * t)), X = 960 + (x * 760) * dep, Y = 520 + ((1.25 - h * 0.85) * 560) * dep; if (X < -10 || X > W + 10 || Y > H + 10) continue; const k = Math.max(0, Math.min(1, (h + 0.75) / 1.5)), s = Math.min(6.4, 5.4 * dep * (0.6 + 0.9 * k)) + 0.5, o = fade * (0.25 + 0.75 * k); c.fillStyle = `rgba(${Math.round(60 + 195 * k)},${Math.round(120 - 10 * k + 60 * k * k)},${Math.round(255 - 60 * k)},${o})`; c.beginPath(); c.arc(X, Y, s, 0, TAU); c.fill(); } }
    c.globalCompositeOperation = 'source-over';
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
