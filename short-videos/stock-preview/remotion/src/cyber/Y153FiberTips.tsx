import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Makro gentian optik: helaian kaca melengkung dari penjuru, hujungnya menyala dan data mengalir. */
const r0 = mulberry32(153), N = 210;
const S = Array.from({length: N}, (_, i) => { const q = r0(), a = -2.95 + q * 1.55 + (r0() - 0.5) * 0.1, L = 520 + r0() * 900; return {a, L, d: r0(), bend: (r0() - 0.5) * 260 + (q - 0.5) * -260, p: r0(), k: 1 + Math.floor(r0() * 3), hue: 176 + q * 130 + r0() * 26, ph: r0(), i}; }).sort((a, b) => a.d - b.d);
const BK = Array.from({length: 46}, () => ({x: r0() * W, y: r0() * H, r: 14 + r0() * 66, h: 180 + r0() * 130, p: r0(), k: 1 + Math.floor(r0() * 2)}));

export const Y153FiberTips: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); const b = g.createRadialGradient(1700, 1000, 60, 1300, 700, 1700); b.addColorStop(0, '#132a5c'); b.addColorStop(0.4, '#0a1330'); b.addColorStop(1, '#03040c'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    BK.forEach((k) => { const a = 0.05 + 0.05 * Math.sin(TAU * (t * k.k + k.p)); g.fillStyle = `hsla(${k.h},90%,62%,${a})`; g.beginPath(); g.arc(k.x + Math.sin(TAU * (t + k.p)) * 18, k.y, k.r, 0, TAU); g.fill(); });
    const X0 = 1830, Y0 = 1190;
    for (const s of S) {
      const sw = Math.sin(TAU * (t + s.ph)) * 20 * (0.4 + s.d), tx = X0 + Math.cos(s.a) * s.L * 1.12 + sw, ty = Y0 + Math.sin(s.a) * s.L * 0.86 + sw * 0.5, cx = X0 + Math.cos(s.a) * s.L * 0.5 - Math.sin(s.a) * s.bend, cy = Y0 + Math.sin(s.a) * s.L * 0.5 + Math.cos(s.a) * s.bend - 90;
      const near = 0.35 + s.d * 0.65, w = 1.4 + s.d * 5.2;
      const at = (u: number): [number, number] => { const v = 1 - u; return [v * v * X0 + 2 * v * u * cx + u * u * tx, v * v * Y0 + 2 * v * u * cy + u * u * ty]; };
      const gr = g.createLinearGradient(X0, Y0, tx, ty); gr.addColorStop(0, `hsla(${s.hue},80%,40%,${0.1 * near})`); gr.addColorStop(0.7, `hsla(${s.hue},85%,55%,${0.34 * near})`); gr.addColorStop(1, `hsla(${s.hue},95%,72%,${0.85 * near})`);
      g.lineCap = 'round'; g.strokeStyle = gr; g.lineWidth = w; g.beginPath(); g.moveTo(X0, Y0); g.quadraticCurveTo(cx, cy, tx, ty); g.stroke();
      g.strokeStyle = `rgba(255,255,255,${0.13 * near})`; g.lineWidth = w * 0.25; g.beginPath(); g.moveTo(X0 - w * 0.25, Y0); g.quadraticCurveTo(cx - w * 0.25, cy, tx - w * 0.25, ty); g.stroke();
      // denyut data
      const u = (t * s.k + s.p) % 1; g.strokeStyle = `hsla(${s.hue},100%,84%,${0.9 * near * Math.min(1, (1 - u) * 12)})`; g.lineWidth = w * 0.7; g.beginPath(); for (let i = 0; i <= 6; i++) { const q = Math.max(0, Math.min(1, u - 0.07 + i * 0.0117)), p = at(q); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke();
      const hit = Math.exp(-(((u < 0.5 ? u : u - 1) / 0.05) ** 2)), R = (4 + s.d * 11) * (1 + hit * 0.7);
      const h = g.createRadialGradient(tx, ty, 0, tx, ty, R * 5); h.addColorStop(0, `hsla(${s.hue},100%,80%,${(0.35 + hit * 0.5) * near})`); h.addColorStop(1, `hsla(${s.hue},100%,60%,0)`); g.fillStyle = h; g.fillRect(tx - R * 5, ty - R * 5, R * 10, R * 10);
      g.fillStyle = `hsla(${s.hue},100%,${80 + hit * 18}%,${0.6 + near * 0.4})`; g.beginPath(); g.ellipse(tx, ty, R * 0.62, R * 0.5, s.a, 0, TAU); g.fill(); g.fillStyle = `rgba(255,255,255,${0.6 + hit * 0.4})`; g.beginPath(); g.ellipse(tx, ty, R * 0.27, R * 0.22, s.a, 0, TAU); g.fill();
    }
  }, [t]);
  return <AbsoluteFill style={{background: '#03040c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
