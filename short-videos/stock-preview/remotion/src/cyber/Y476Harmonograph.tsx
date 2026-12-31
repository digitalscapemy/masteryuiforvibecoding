import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Harmonograf: satu garis dakwat 4200 titik; fasa berputar penuh setiap loop, jadi lukisan terpiuh dan kembali. */
export const Y476Harmonograph: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createRadialGradient(1200, 500, 60, 1000, 540, 1250); g.addColorStop(0, '#fffaf0'); g.addColorStop(0.6, '#f5ead4'); g.addColorStop(1, '#dcc8a0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // serat kertas + bingkai plat
    for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(150,120,70,${0.05 + (i % 5) * 0.015})`; c.lineWidth = 1; const x = (i * 397) % W, y = (i * 211) % H; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 + (i % 7) * 5, y + ((i % 3) - 1) * 5); c.stroke(); }
    c.strokeStyle = 'rgba(40,50,90,.28)'; c.lineWidth = 3; c.strokeRect(60, 60, W - 120, H - 120); c.lineWidth = 1.4; c.strokeRect(74, 74, W - 148, H - 148);
    const CX = 1240, CY = 540, ph = TAU * t + 2.2, N = 4200, M = 34 * TAU, pt = (i: number): [number, number] => { const s = (i / N) * M, d = Math.exp(-s * 0.0115), d2 = Math.exp(-s * 0.009); return [CX + 285 * d * Math.sin(2.003 * s + ph) + 235 * d2 * Math.sin(3.0 * s + 0.6), CY + 250 * d * Math.sin(3.004 * s + 1.1 - ph) + 215 * d2 * Math.sin(2.0 * s + 0.2)]; };
    c.lineJoin = 'round'; c.lineCap = 'round'; let a = pt(0);
    for (let k = 0; k < 60; k++) { const i0 = Math.floor((k * N) / 60), i1 = Math.floor(((k + 1) * N) / 60), u = k / 60; c.strokeStyle = `rgba(${Math.round(24 + 150 * u)},${Math.round(44 + 16 * u)},${Math.round(116 - 40 * u)},${0.62 - 0.12 * u})`; c.lineWidth = 2.1 - 0.7 * u; c.beginPath(); c.moveTo(a[0], a[1]); for (let i = i0 + 1; i <= i1; i++) { a = pt(i); c.lineTo(a[0], a[1]); } c.stroke(); }
    // pena berjalan sepanjang garis
    const q = pt(((0.5 - 0.5 * Math.cos(TAU * t)) * 0.12) * N), r = 330, an = -0.9 + 0.04 * wave(t, 3); c.save(); c.translate(q[0], q[1]); c.rotate(an); c.fillStyle = 'rgba(60,40,20,.18)'; c.beginPath(); c.moveTo(14, 20); c.lineTo(74, 4); c.lineTo(r + 20, 14); c.lineTo(r + 20, 52); c.lineTo(74, 46); c.closePath(); c.fill(); const bg = c.createLinearGradient(0, -17, 0, 17); bg.addColorStop(0, '#f6dc96'); bg.addColorStop(0.5, '#c99a3a'); bg.addColorStop(1, '#7a5414'); c.fillStyle = bg; c.beginPath(); c.moveTo(0, 0); c.lineTo(62, -15); c.lineTo(r, -15); c.lineTo(r, 15); c.lineTo(62, 15); c.closePath(); c.fill(); c.fillStyle = '#1d2a55'; c.beginPath(); c.moveTo(0, 0); c.lineTo(24, -6); c.lineTo(24, 6); c.closePath(); c.fill(); c.fillStyle = '#4a3010'; [80, 98, 116].forEach((x) => c.fillRect(x, -15, 6, 30)); c.restore();
    c.fillStyle = '#1d2a55'; c.beginPath(); c.arc(q[0], q[1], 5, 0, TAU); c.fill();
    // skala bandul di kiri bawah
    [[190, 1, '#1d2c74'], [300, 2, '#ae3c4c']].forEach(([x, k, col]) => { const s = 0.5 * wave(t, +k); c.strokeStyle = 'rgba(40,50,90,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(+x, 800); c.lineTo(+x + 150 * Math.sin(s), 800 + 150 * Math.cos(s)); c.stroke(); c.fillStyle = col as string; c.beginPath(); c.arc(+x + 150 * Math.sin(s), 800 + 150 * Math.cos(s), 17, 0, TAU); c.fill(); c.beginPath(); c.arc(+x, 800, 5, 0, TAU); c.fill(); c.beginPath(); c.arc(+x, 800, 176, Math.PI / 2 - 0.55, Math.PI / 2 + 0.55); c.stroke(); }); c.beginPath(); c.moveTo(130, 800); c.lineTo(360, 800); c.stroke();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
