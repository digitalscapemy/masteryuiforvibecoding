import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Keletihan melampau: barisan mancis hangus melengkung di kiri kanan, satu masih marak; api membesar mengecil dan asap naik. */
const N = 13, R = mulberry32(185), MT = Array.from({length: N}, (_, i) => ({x: 210 + i * 125, b: i === 6 ? 0 : Math.max(0.25, 1 - Math.abs(i - 6) * 0.12 + R() * 0.12), l: (R() - 0.5) * 2, s: R()}));
export const D185BurnoutMatches: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    const fl = 0.86 + 0.1 * Math.sin(TAU * 7 * t) + 0.06 * Math.sin(TAU * 17 * t + 1) + 0.16 * Math.sin(TAU * t), FX = MT[6].x, FY = 470;
    let q: CanvasGradient = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#f8c9b4'); q.addColorStop(0.62, '#f4b49c'); q.addColorStop(0.78, '#eba489'); q.addColorStop(1, '#d98a70'); g.fillStyle = q; g.fillRect(0, 0, W, H); q = g.createRadialGradient(FX, FY - 40, 20, FX, FY, 820); q.addColorStop(0, `rgba(255,240,190,${0.8 * fl})`); q.addColorStop(0.35, `rgba(255,220,160,${0.34 * fl})`); q.addColorStop(1, 'rgba(255,210,150,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    // asap dari kepala yang padam
    MT.forEach((m, i) => { if (i === 6 || i % 2) return; for (let k = 0; k < 14; k++) { const u = (k / 14 + t * 2 + m.s) % 1, y = 430 + m.b * 80 - u * 420, x = m.x + m.l * 26 * m.b + (14 + 60 * u) * Math.sin(u * 7 + m.s * 9 + TAU * t); g.fillStyle = `rgba(120,96,104,${0.1 * Math.sin(Math.PI * u)})`; g.beginPath(); g.arc(x, y, 9 + u * 34, 0, TAU); g.fill(); } });
    const wood = (x0: number, x1: number, dk: number) => { const k = g.createLinearGradient(x0, 0, x1, 0), m = (c: number[]) => `rgb(${c.map((v) => Math.round(v * dk)).join()})`; k.addColorStop(0, m([190, 140, 96])); k.addColorStop(0.35, m([255, 226, 178])); k.addColorStop(0.7, m([232, 184, 132])); k.addColorStop(1, m([160, 110, 72])); return k; };
    for (let i = 0; i < N; i++) {
      const m = MT[i], x = m.x, d = x - FX, li = 0.82 + 0.24 * Math.exp(-((d / 330) ** 2)) * fl;
      // bayang jauh dari api
      if (i !== 6) { g.save(); g.fillStyle = `rgba(120,50,40,${0.24 * Math.exp(-Math.abs(d) / 900)})`; g.beginPath(); const e = Math.sign(d) * (70 + Math.abs(d) * 0.5); g.moveTo(x - 14, 930); g.lineTo(x + 14, 930); g.lineTo(x + e + 16, 1060); g.lineTo(x + e - 20, 1060); g.fill(); g.restore(); }
      const top = 470 + m.b * 46, ch = 470 + 330 * m.b; // had hangus
      g.fillStyle = wood(x - 14, x + 14, li); g.fillRect(x - 14, i === 6 ? 520 : ch - 10, 28, 940 - (i === 6 ? 520 : ch - 10)); g.fillStyle = 'rgba(120,70,40,0.22)'; g.fillRect(x - 3, ch + 6, 3, 940 - ch - 6);
      if (i === 6) { g.fillStyle = wood(x - 14, x + 14, li); g.fillRect(x - 14, 506, 28, 60); q = g.createLinearGradient(0, 490, 0, 580); q.addColorStop(0, 'rgba(40,18,14,0.95)'); q.addColorStop(1, 'rgba(40,18,14,0)'); g.fillStyle = q; g.fillRect(x - 14, 490, 28, 90); q = g.createRadialGradient(x - 7, 474, 3, x, 482, 32); q.addColorStop(0, '#ffb070'); q.addColorStop(0.5, '#c2331f'); q.addColorStop(1, '#4a100c'); g.fillStyle = q; g.beginPath(); g.ellipse(x, 484, 24, 32, 0, 0, TAU); g.fill(); continue; }
      // batang arang melengkung mengecil
      const P: number[][] = [], n = 12; for (let k = 0; k <= n; k++) { const u = k / n; P.push([x + m.l * m.b * 34 * u * u, ch - (ch - top) * u, 14 - 5.5 * u]); } const side = (s: number) => P.map(([a, b, w], k) => [a + s * (w + 1.4 * Math.sin(k * 2.3 + i)), b]); g.beginPath(); side(-1).forEach(([a, b]) => g.lineTo(a, b)); side(1).reverse().forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); q = g.createLinearGradient(x - 18, 0, x + 18, 0); q.addColorStop(0, '#17100f'); q.addColorStop(0.35, '#5a4845'); q.addColorStop(1, '#120b0b'); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(160,140,136,0.35)'; g.lineWidth = 1.6; for (let k = 1; k < n; k += 1) { g.beginPath(); g.moveTo(P[k][0] - P[k][2] * 0.8, P[k][1]); g.lineTo(P[k][0] + P[k][2] * 0.6, P[k][1] - 5); g.stroke(); }
      const [hx, hy] = P[n], ember = Math.max(0, Math.sin(TAU * (2 * t + m.s))) * (i === 5 || i === 7 ? 1 : 0.35); q = g.createRadialGradient(hx - 5, hy - 12, 2, hx, hy - 6, 22); q.addColorStop(0, '#6b5653'); q.addColorStop(0.6, '#2a1d1c'); q.addColorStop(1, '#0e0808'); g.fillStyle = q; g.beginPath(); g.ellipse(hx, hy - 6, 15, 21, m.l * 0.3, 0, TAU); g.fill(); for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(255,${120 + k * 20},60,${ember * 0.9})`; g.beginPath(); g.arc(hx + Math.cos(k * 2) * 7, hy - 6 + Math.sin(k * 2.6) * 11, 2.6, 0, TAU); g.fill(); }
      q = g.createLinearGradient(0, ch - 16, 0, ch + 40); q.addColorStop(0, 'rgba(30,16,12,0.95)'); q.addColorStop(1, 'rgba(90,46,24,0)'); g.fillStyle = q; g.fillRect(x - 14, ch - 12, 28, 52);
    }
    // api berlapis
    const flame = (h: number, w: number, c: string, ph: number, o = 1) => { const s = Math.sin(TAU * (5 * t) + ph) * 11, s2 = Math.sin(TAU * (9 * t) + ph * 2) * 6; g.globalAlpha = o; g.fillStyle = c; g.beginPath(); g.moveTo(FX, FY + 44); g.bezierCurveTo(FX - w * 1.15, FY + 30, FX - w * 1.1 + s2, FY - h * 0.36, FX - w * 0.32 + s, FY - h * 0.66); g.quadraticCurveTo(FX - w * 0.05 + s, FY - h * 0.86, FX + s * 1.7, FY - h); g.quadraticCurveTo(FX + w * 0.26 + s, FY - h * 0.7, FX + w * 0.66 + s2, FY - h * 0.42); g.bezierCurveTo(FX + w * 1.2, FY - h * 0.06, FX + w * 1.06, FY + 34, FX, FY + 44); g.fill(); g.globalAlpha = 1; };
    q = g.createRadialGradient(FX, FY - 70, 10, FX, FY - 60, 260); q.addColorStop(0, `rgba(255,214,120,${0.85 * fl})`); q.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = q; g.beginPath(); g.arc(FX, FY - 60, 260, 0, TAU); g.fill(); flame(292 * fl, 84, '#ff8a2a', 0, 0.86); flame(236 * fl, 64, '#ffb53a', 0.6, 0.95); flame(168 * fl, 44, '#ffe27a', 1.2); flame(98 * fl, 25, '#fffbe6', 1.8); g.fillStyle = 'rgba(90,150,255,0.4)'; g.beginPath(); g.ellipse(FX, FY + 30, 25, 15, 0, 0, TAU); g.fill();
    for (let i = 0; i < 16; i++) { const u = (i * 0.618 + t * 3) % 1; g.fillStyle = `rgba(255,220,140,${0.9 * (1 - u) * Math.min(1, u * 6)})`; g.beginPath(); g.arc(FX + Math.sin(i * 2.7 + u * 5) * (20 + 90 * u), FY - 90 - u * 330, 3.4 * (1 - u) + 1, 0, TAU); g.fill(); }
    // jalur kotak mancis di hadapan
    q = g.createLinearGradient(0, 925, 0, H); q.addColorStop(0, '#fbe3d2'); q.addColorStop(0.05, '#f2cdb6'); q.addColorStop(1, '#c9866c'); g.fillStyle = q; g.beginPath(); g.roundRect(110, 926, 1700, 120, 14); g.fill(); g.fillStyle = 'rgba(110,50,44,0.55)'; for (let i = 0; i < N; i++) { g.beginPath(); g.ellipse(MT[i].x, 930, 21, 6, 0, 0, TAU); g.fill(); } g.fillStyle = '#7a3f3a'; g.fillRect(110, 972, 1700, 38); g.fillStyle = 'rgba(255,220,200,0.2)'; for (let i = 0; i < 110; i++) g.fillRect(120 + ((i * 153) % 1680), 976 + ((i * 7) % 30), 5, 2);
  }, [t]);
  return <AbsoluteFill style={{background: '#f8c9b4'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
