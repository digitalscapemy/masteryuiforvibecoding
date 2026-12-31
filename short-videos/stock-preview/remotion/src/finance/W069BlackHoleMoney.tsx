import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lohong hitam: cakera orbit panas, cincin foton dan syiling yang diregang ketika ditelan. Canvas deterministik. */
const r = mulberry32(169), CX = 1180, CY = 560, RH = 150, TI = -0.24, Q = 0.27;
const ST = Array.from({length: 700}, () => ({x: r() * W, y: r() * H, s: 0.5 + r() ** 3 * 2.6, p: r(), k: 1 + Math.floor(r() * 3), h: r()}));
const DK = Array.from({length: 4200}, () => { const d = 1.45 + r() ** 1.5 * 3.1; return {d, a: r() * TAU, k: Math.max(1, Math.round(9 / d ** 1.25)), s: 0.9 + r() * 2.2, l: r()}; });
const CO = Array.from({length: 26}, (_, i) => ({p: i / 26, a: i * 2.399, sp: 2 + Math.floor(r() * 4), s: 0.8 + r() * 0.5}));
export const W069BlackHoleMoney: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#04040c'; g.fillRect(0, 0, W, H);
    for (const [x, y, R, c] of [[300, 250, 720, '46,40,120'], [1500, 900, 820, '110,40,60'], [700, 950, 600, '20,60,110']] as any) { const G = g.createRadialGradient(x, y, 0, x, y, R); G.addColorStop(0, `rgba(${c},.42)`); G.addColorStop(1, `rgba(${c},0)`); g.fillStyle = G; g.fillRect(0, 0, W, H); }
    for (const s of ST) { const dx = s.x - CX, dy = s.y - CY, d = Math.hypot(dx, dy), k = 1 + (RH * RH * 1.5) / (d * d), a = 0.45 + 0.4 * Math.sin(TAU * (t * s.k + s.p)); g.fillStyle = `rgba(${s.h > 0.7 ? '255,220,180' : '205,220,255'},${a})`; g.beginPath(); g.arc(CX + dx * k, CY + dy * k, s.s, 0, 7); g.fill(); }
    const ct = Math.cos(TI), si = Math.sin(TI), P = (d: number, a: number) => { const x = Math.cos(a) * d * RH, y = Math.sin(a) * d * RH * Q; return [CX + x * ct - y * si, CY + x * si + y * ct]; };
    g.globalCompositeOperation = 'lighter';
    const gl = g.createRadialGradient(CX, CY, RH * 0.9, CX, CY, RH * 5); gl.addColorStop(0, 'rgba(255,150,60,.5)'); gl.addColorStop(0.25, 'rgba(255,90,40,.18)'); gl.addColorStop(1, 'rgba(255,60,40,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    const disk = (front: boolean) => { for (let i = 0; i < 64; i++) { const d = 1.48 + i * 0.05, l = Math.max(0, 1 - i / 64); g.save(); g.translate(CX, CY); g.rotate(TI); g.beginPath(); g.ellipse(0, 0, d * RH, d * RH * Q, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); g.strokeStyle = `rgba(255,${110 + 110 * l},${40 + 110 * l * l},${(0.05 + 0.14 * l) * (0.75 + 0.25 * Math.sin(i * 1.7))})`; g.lineWidth = 9; g.stroke(); g.restore(); }
      for (const q of DK) { const a = q.a + t * TAU * q.k; if (Math.sin(a) > 0 !== front) continue; const p = P(q.d, a), hot = Math.max(0, 1 - (q.d - 1.45) / 3), dop = 0.65 - 0.35 * Math.cos(a); g.fillStyle = `rgba(255,${Math.round(120 + 130 * hot)},${Math.round(50 + 170 * hot * hot)},${(0.25 + 0.6 * q.l) * dop})`; g.fillRect(p[0], p[1], q.s * (1 + hot), q.s); } };
    const coins = (front: boolean) => { g.globalCompositeOperation = 'source-over'; CO.map((c) => { const u = (t + c.p) % 1, d = 1.05 + 4.6 * (1 - u) ** 0.8, a = c.a + 5.5 * u + 9 * u ** 4; return {c, u, d, a, z: Math.sin(a)}; }).filter((q) => q.z > 0 === front).sort((a, b) => a.z - b.z).forEach((q) => {
      const p = P(q.d, q.a), s = 40 * q.c.s * (0.35 + 0.65 * Math.min(1, (q.d - 1) / 2.4)) * Math.min(1, q.u * 10) * Math.min(1, (q.d - 1.03) * 5) * (1 + 0.16 * q.z), sp = q.c.a + t * TAU * q.c.sp, c = Math.cos(sp), st = 1 + 1.5 * Math.max(0, 1 - (q.d - 1.05) / 1.1), an = q.a + TI; if (s < 1) return;
      g.save(); g.translate(p[0], p[1]); g.rotate(an); g.scale(st, 1 / Math.sqrt(st)); g.rotate(q.c.a); const rx = s * Math.max(0.14, Math.abs(c)); g.fillStyle = '#8a5212'; g.beginPath(); g.ellipse(-Math.sign(c) * s * 0.17 * Math.sin(sp), 0, rx, s, 0, 0, TAU); g.fill(); const G = g.createLinearGradient(-rx, -s, rx, s); G.addColorStop(0, '#fff0b0'); G.addColorStop(0.45, '#f2b93c'); G.addColorStop(1, '#a8640f'); g.fillStyle = G; g.beginPath(); g.ellipse(0, 0, rx, s, 0, 0, TAU); g.fill(); g.strokeStyle = '#9a5c10'; g.lineWidth = s * 0.09; g.beginPath(); g.ellipse(0, 0, rx * 0.7, s * 0.7, 0, 0, TAU); g.stroke(); g.fillStyle = '#c9851e'; g.beginPath(); g.ellipse(0, 0, rx * 0.3, s * 0.3, 0, 0, TAU); g.fill(); g.restore(); }); g.globalCompositeOperation = 'lighter'; };
    coins(false); disk(false);
    // lengkok cahaya melengkung di atas dan bawah bayang
    g.save(); g.translate(CX, CY); g.rotate(TI); for (let i = 0; i < 15; i++) { const d = 1.16 + i * 0.045, l = 1 - i / 15; g.beginPath(); g.ellipse(0, 0, d * RH, d * RH * 0.98, 0, Math.PI, TAU); g.strokeStyle = `rgba(255,${130 + 110 * l},${60 + 150 * l},${0.1 + 0.34 * l})`; g.lineWidth = 8; g.stroke(); if (i < 6) { g.beginPath(); g.ellipse(0, 0, d * RH, d * RH * 0.98, 0, 0, Math.PI); g.strokeStyle = `rgba(255,${130 + 110 * l},${60 + 150 * l},${0.05 + 0.2 * l})`; g.stroke(); } } g.restore();
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.beginPath(); g.arc(CX, CY, RH * 1.08, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,244,214,.95)'; g.lineWidth = 4; g.beginPath(); g.arc(CX, CY, RH * 1.1, 0, 7); g.stroke();
    g.globalCompositeOperation = 'lighter'; disk(true); coins(true); g.globalCompositeOperation = 'source-over';
  }, [t]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
