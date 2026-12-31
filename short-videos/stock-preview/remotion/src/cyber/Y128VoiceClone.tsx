import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Generatif: satu gelombang suara sian terbelah, klon merah meniru lalu menyimpang. */
export const Y128VoiceClone: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#05060d'); b.addColorStop(0.62, '#0b1024'); b.addColorStop(1, '#04050b'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const env = (u: number) => 0.25 + 0.75 * Math.abs(Math.sin(TAU * (u * 1.5 - t)) * Math.cos(TAU * (u * 0.5 + t))) ;
    const voice = (u: number, k: number) => Math.sin(TAU * (u * 9 - t * 3 + k * 0.012)) * 0.55 + Math.sin(TAU * (u * 17 - t * 5 + k * 0.02)) * 0.28 + Math.sin(TAU * (u * 4 - t * 2)) * 0.4;
    const split = (u: number) => { const v = Math.min(1, Math.max(0, (u - 0.3) / 0.42)); return v * v * (3 - 2 * v); };
    // cahaya di titik belah
    [['rgba(255,60,80,', 1500, 830], ['rgba(60,220,255,', 1500, 480], ['rgba(230,240,255,', 560, 650]].forEach(([c, x, y]) => { const q = g.createRadialGradient(+x, +y, 0, +x, +y, 620); q.addColorStop(0, c + '0.17)'); q.addColorStop(1, c + '0)'); g.fillStyle = q; g.fillRect(0, 0, W, H); });
    const N = 34;
    for (const red of [1, 0]) for (let k = 0; k < N; k++) {
      const q = k / (N - 1) - 0.5; g.beginPath();
      for (let x = -10; x <= W + 10; x += 8) {
        const u = x / W, s = split(u), dir = red ? 1 : -1, err = red ? s * 0.5 * Math.sin(TAU * (u * 23 + t * 4 + k * 0.05)) : 0;
        const y = 650 + dir * s * 175 + (voice(u, k) + err) * env(u) * (110 - s * 20) * (1 - Math.abs(q) * 0.5) + q * (26 + 120 * env(u + 0.1) * (0.4 + s * 0.6));
        x < 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      const gr = g.createLinearGradient(0, 0, W, 0), a = 0.16 + 0.5 * (1 - Math.abs(q) * 2) ** 2;
      gr.addColorStop(0, `rgba(225,240,255,${red ? 0 : a})`); gr.addColorStop(0.3, `rgba(190,235,255,${a})`); gr.addColorStop(0.55, red ? `rgba(255,70,96,${a})` : `rgba(50,214,255,${a})`); gr.addColorStop(1, red ? `rgba(255,40,70,${a})` : `rgba(40,190,255,${a})`);
      g.strokeStyle = gr; g.lineWidth = Math.abs(q) < 0.04 ? 4.5 : 1.7; g.stroke();
    }
    // bar pengesan bawah
    for (let i = 0; i < 96; i++) { const u = (i + 0.5) / 96, s = split(u), h1 = 6 + 46 * env(u) * Math.abs(voice(u, 0)); g.fillStyle = `rgba(80,210,255,${0.2 + 0.3 * (1 - s)})`; g.fillRect(i * 20 + 5, 1010 - h1, 10, h1); g.fillStyle = `rgba(255,70,96,${s * 0.5})`; g.fillRect(i * 20 + 5, 1014, 10, h1 * (0.7 + 0.5 * Math.sin(TAU * (u * 11 + t * 3)))); }
    for (let i = 0; i < 90; i++) { const u = ((i * 0.618 + t * (1 + (i % 2))) % 1), s = split(u), red = i % 2, y = 650 + (red ? 1 : -1) * s * 175 + Math.sin(TAU * (i * 0.37 + t * 2)) * (90 + s * 60), a = Math.sin(Math.PI * u); g.fillStyle = red && s > 0.3 ? `rgba(255,140,150,${a})` : `rgba(180,240,255,${a})`; g.beginPath(); g.arc(u * W, y, 1.4 + (i % 4) * 0.8, 0, TAU); g.fill(); }
  }, [t]);
  return <AbsoluteFill style={{background: '#05060d'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
