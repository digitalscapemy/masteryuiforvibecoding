import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Medan magnet jantung: ribuan zarah menyusuri garis medan dwikutub mengelilingi hati bercahaya di ruang hitam. */
const R = mulberry32(148), CX = 960, CY = 540;
const LN = Array.from({length: 74}, (_, i) => { const k = i % 37, s = i < 37 ? 1 : -1, L = 120 * 1.115 ** k; return {L, s, n: Math.min(34, 7 + Math.floor(k * 0.8)), ph: R(), v: k < 14 ? 3 : k < 26 ? 2 : 1}; });
// garis medan dwikutub r = L sin^2(th), paksi condong
const AX = -0.5, ca = Math.cos(AX), sa = Math.sin(AX);
const P = (L: number, s: number, th: number, w: number) => { const r = L * Math.sin(th) ** 2 * (1 + w), x = s * r * Math.sin(th), y = -r * Math.cos(th) * 1.05; return [CX + x * ca - y * sa, CY + x * sa + y * ca]; };
export const D148CardiacField: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.globalCompositeOperation = 'source-over';
    let q: CanvasGradient = g.createRadialGradient(CX, CY, 40, CX, CY, 1150); q.addColorStop(0, '#2a0f33'); q.addColorStop(0.4, '#140a26'); q.addColorStop(1, '#05030d'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const u = (t * 6) % 1, b = Math.exp(-(((u - 0.3) / 0.11) ** 2)) + 0.5 * Math.exp(-(((u - 0.56) / 0.1) ** 2));
    g.globalCompositeOperation = 'lighter';
    for (const l of LN) { const br = (th: number) => 0.035 * Math.sin(TAU * (6 * t) - l.L / 130 + th); const col = (k: number) => (l.s > 0 ? [255, 138 + 50 * k, 74] : [146 + 60 * k, 96, 255]), fade = Math.max(0.12, 1 - l.L / 9000) * Math.min(1, 520 / l.L + 0.35);
      g.beginPath(); for (let i = 0; i <= 60; i++) { const th = 0.02 + (i / 60) * (Math.PI - 0.04), [x, y] = P(l.L, l.s, th, br(th)); g.lineTo(x, y); } g.strokeStyle = `rgba(${col(0).map(Math.round).join()},${0.17 * fade})`; g.lineWidth = 1.6; g.stroke();
      for (let k = 0; k < l.n; k++) { const f = (k / l.n + t * l.v + l.ph) % 1, th = 0.03 + f * (Math.PI - 0.06), [x, y] = P(l.L, l.s, th, br(th)); if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue; const [x2, y2] = P(l.L, l.s, th - 0.035 - 9 / l.L, br(th)); const o = Math.min(1, f * 9, (1 - f) * 9), wv = 0.55 + 0.75 * Math.exp(-((((l.L / 900 - t * 6 + 9) % 1) - 0.5) ** 2) / 0.03); g.strokeStyle = `rgba(${col(0.6).map(Math.round).join()},${0.5 * o * wv})`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x, y); g.stroke(); g.fillStyle = `rgba(255,236,220,${0.95 * o * Math.min(1, wv)})`; g.beginPath(); g.arc(x, y, 2 + 1.1 * wv, 0, TAU); g.fill(); g.fillStyle = `rgba(${col(0.4).map(Math.round).join()},${0.13 * o * wv})`; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); } }
    g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(CX, CY, 20, CX, CY, 260 + 50 * b); q.addColorStop(0, `rgba(255,150,110,${0.65 + 0.3 * b})`); q.addColorStop(0.45, `rgba(255,70,110,${0.28 + 0.2 * b})`); q.addColorStop(1, 'rgba(255,70,110,0)'); g.fillStyle = q; g.fillRect(CX - 330, CY - 330, 660, 660);
    g.save(); g.translate(CX, CY + 6); const s = 6.5 * (1 + 0.07 * b); g.scale(s, s); g.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * TAU; g.lineTo(16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))); } g.closePath(); const h = g.createRadialGradient(-5, -6, 1, 0, 2, 20); h.addColorStop(0, '#fff2dc'); h.addColorStop(0.3, '#ffa071'); h.addColorStop(0.7, '#ef3d62'); h.addColorStop(1, '#8a1558'); g.fillStyle = h; g.fill(); g.strokeStyle = 'rgba(255,225,200,0.8)'; g.lineWidth = 0.4; g.stroke(); g.restore();
    q = g.createRadialGradient(CX, CY, 560, CX, CY, 1180); q.addColorStop(0, 'rgba(5,3,13,0)'); q.addColorStop(1, 'rgba(5,3,13,0.8)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#05030d'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
