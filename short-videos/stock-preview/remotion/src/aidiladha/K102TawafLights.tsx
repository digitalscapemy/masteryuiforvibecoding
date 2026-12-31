import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dari udara: cincin cahaya mengorbit kubus hitam, jejak lembut pada marmar gelap. */
const CX = 760, CY = 560;
const PTS = (() => {
  const r = mulberry32(77);
  return Array.from({length: 2600}, () => {
    const q = Math.pow(r(), 0.75), rad = 178 + q * 620;
    return {rad: rad + (r() - 0.5) * 16, a: r() * TAU, k: rad < 330 ? 2 : 1, s: 0.8 + r() * 1.9, c: r(), w: r()};
  });
})();

export const K102TawafLights: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const bg = c.createRadialGradient(CX, CY, 60, CX, CY, 1250);
    bg.addColorStop(0, '#5b4527'); bg.addColorStop(0.3, '#2c2440'); bg.addColorStop(0.65, '#121633'); bg.addColorStop(1, '#070a1c');
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // jubin marmar berpusat
    c.lineWidth = 1;
    for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(210,200,255,${0.1 - i * 0.003})`; c.beginPath(); c.arc(CX, CY, 170 + i * 46, 0, TAU); c.stroke(); }
    for (let i = 0; i < 72; i++) { const a = (i / 72) * TAU, r0 = i % 2 ? 354 : 170; c.strokeStyle = 'rgba(210,200,255,0.055)'; c.beginPath(); c.moveTo(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0); c.lineTo(CX + Math.cos(a) * 1330, CY + Math.sin(a) * 1330); c.stroke(); }
    // serambi berlengkung di luar
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * TAU, lit = 0.35 + 0.65 * Math.max(0, Math.cos(a * 3 + TAU * t)) ** 6;
      c.save(); c.translate(CX + Math.cos(a) * 890, CY + Math.sin(a) * 890); c.rotate(a);
      c.fillStyle = '#1c2146'; c.fillRect(-26, -27, 90, 54); c.fillStyle = `rgba(255,206,120,${0.14 + 0.5 * lit})`; c.beginPath(); c.arc(-8, 0, 13, 0, TAU); c.fill();
      c.fillStyle = '#2b315f'; c.beginPath(); c.arc(34, 0, 17, 0, TAU); c.fill(); c.fillStyle = '#4a5190'; c.beginPath(); c.arc(29, -5, 8, 0, TAU); c.fill(); c.restore();
    }
    // jejak: arah lawan jam
    c.lineCap = 'round';
    for (const p of PTS) {
      const a = p.a - TAU * p.k * t, fade = Math.min(1, (820 - p.rad) / 180), len = (p.k === 2 ? 0.16 : 0.1) * (0.6 + p.w);
      const col = p.c < 0.62 ? '255,246,226' : p.c < 0.88 ? '255,200,104' : '140,226,206', tw = 0.75 + 0.25 * Math.sin(TAU * (3 * t + p.w));
      c.strokeStyle = `rgba(${col},${0.13 * fade})`; c.lineWidth = p.s * 1.5; c.beginPath(); c.arc(CX, CY, p.rad, a, a + len); c.stroke();
      c.strokeStyle = `rgba(${col},${0.28 * fade})`; c.lineWidth = p.s; c.beginPath(); c.arc(CX, CY, p.rad, a, a + len * 0.4); c.stroke();
      c.fillStyle = `rgba(${col},${0.95 * fade * tw})`; c.beginPath(); c.arc(CX + Math.cos(a) * p.rad, CY + Math.sin(a) * p.rad, p.s * 1.35, 0, TAU); c.fill();
    }
    // Hijr: tembok separuh bulat
    c.save(); c.translate(CX, CY); c.rotate(-0.42);
    const g = c.createRadialGradient(0, 0, 70, 0, 0, 260); g.addColorStop(0, 'rgba(255,214,140,0.6)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 260, 0, TAU); c.fill();
    c.strokeStyle = '#f5ead6'; c.lineWidth = 11; c.beginPath(); c.arc(0, -96, 66, Math.PI * 1.03, Math.PI * 1.97); c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(-78, -80, 190, 200);
    c.fillStyle = '#efe4cf'; c.fillRect(-96, -101, 192, 202); c.fillStyle = '#c69a45'; c.fillRect(-90, -95, 180, 190);
    const k = c.createLinearGradient(-86, -91, 86, 91); k.addColorStop(0, '#3b3436'); k.addColorStop(0.5, '#1b181d'); k.addColorStop(1, '#0c0a10'); c.fillStyle = k; c.fillRect(-86, -91, 172, 182);
    c.strokeStyle = 'rgba(232,184,90,0.7)'; c.lineWidth = 2.5; c.strokeRect(-74, -79, 148, 158);
    const sh = -1.2 + 2.4 * ((t * 2) % 1); c.fillStyle = 'rgba(255,240,200,0.13)'; c.save(); c.beginPath(); c.rect(-86, -91, 172, 182); c.clip(); c.beginPath(); c.moveTo(sh * 200 - 40, -91); c.lineTo(sh * 200 + 20, -91); c.lineTo(sh * 200 - 60, 91); c.lineTo(sh * 200 - 120, 91); c.fill(); c.restore();
    c.fillStyle = '#e6b551'; c.fillRect(-9, -112, 18, 26); c.restore();
    // kanan tenang untuk teks
    const v = c.createLinearGradient(1150, 0, W, 0); v.addColorStop(0, 'rgba(7,10,28,0)'); v.addColorStop(1, 'rgba(7,10,28,0.82)'); c.fillStyle = v; c.fillRect(1150, 0, W - 1150, H);
  });
  return <AbsoluteFill style={{background: '#070a1c'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
