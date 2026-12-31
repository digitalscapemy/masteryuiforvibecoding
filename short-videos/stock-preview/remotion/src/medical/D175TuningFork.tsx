import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Garpu tala keluli berdiri di atas kotak gema: dahan bergetar berbayang, gelang emas merebak dan pasir membentuk corak. */
const CX = 640;
export const D175TuningFork: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    let q: CanvasGradient = g.createRadialGradient(CX, 420, 40, 820, 520, 1200); q.addColorStop(0, '#39343a'); q.addColorStop(0.5, '#1a171b'); q.addColorStop(1, '#070608'); g.fillStyle = q; g.fillRect(0, 0, W, H); q = g.createLinearGradient(0, 860, 0, H); q.addColorStop(0, '#2c272c'); q.addColorStop(1, '#0c0a0d'); g.fillStyle = q; g.fillRect(0, 862, W, 218); g.fillStyle = 'rgba(255,220,160,0.22)'; g.fillRect(0, 861, W, 2);
    const K = 3, u = (t * K) % 1, amp = Math.exp(-u * 1.9) * Math.min(1, u * 18) , at = (x: number) => { const v = ((x % 1) + 1) % 1; return Math.exp(-v * 1.9) * Math.min(1, v * 18); };
    // gelang bunyi emas: amplitud ikut masa ia dikeluarkan
    for (let i = 0; i < 26; i++) { const v = (i / 26 + t * 4) % 1, r = 70 + v * 1250, a = at(t * K - v * 0.75), o = 0.75 * a * (1 - v) ** 1.2; if (o < 0.01) continue; g.strokeStyle = `rgba(255,${Math.round(190 + 30 * (1 - v))},110,${o})`; g.lineWidth = 2 + 6 * (1 - v) * a; g.beginPath(); g.arc(CX, 330, r, -Math.PI * 0.32, Math.PI * 0.32); g.stroke(); g.beginPath(); g.arc(CX, 330, r, Math.PI * 0.68, Math.PI * 1.32); g.stroke(); }
    // pantulan
    g.save(); g.translate(CX, 930); g.scale(1, 0.12); q = g.createRadialGradient(0, 0, 40, 0, 0, 520); q.addColorStop(0, 'rgba(0,0,0,0.85)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-540, -540, 1080, 1080); g.restore();
    // kotak gema kayu
    q = g.createLinearGradient(0, 770, 0, 920); q.addColorStop(0, '#b0713f'); q.addColorStop(0.5, '#8a5029'); q.addColorStop(1, '#4e2a14'); g.fillStyle = q; g.beginPath(); g.roundRect(CX - 270, 772, 540, 150, 10); g.fill(); g.fillStyle = '#d2955c'; g.beginPath(); g.moveTo(CX - 270, 780); g.lineTo(CX - 226, 738); g.lineTo(CX + 226, 738); g.lineTo(CX + 270, 780); g.fill(); for (let i = 0; i < 12; i++) { g.strokeStyle = `rgba(56,26,10,${0.14 + (i % 3) * 0.07})`; g.lineWidth = 2; g.beginPath(); g.moveTo(CX - 268, 792 + i * 11); g.bezierCurveTo(CX - 90, 786 + i * 11 + 9 * Math.sin(i), CX + 90, 798 + i * 11, CX + 268, 790 + i * 11); g.stroke(); } q = g.createRadialGradient(CX, 846, 8, CX, 846, 52); q.addColorStop(0, '#0d0603'); q.addColorStop(0.9, '#1d0e06'); q.addColorStop(1, '#5a3218'); g.fillStyle = q; g.beginPath(); g.ellipse(CX, 846, 52, 40, 0, 0, TAU); g.fill();
    // pasir menari di atas kotak
    for (let i = 0; i < 80; i++) { const x = CX - 206 + ((i * 97) % 412), h = Math.abs(Math.sin(TAU * (18 * t + i * 0.37))) * 34 * amp * (0.4 + ((i * 31) % 10) / 10); if (Math.abs(x - CX) < 26) continue; g.fillStyle = `rgba(255,224,160,${0.65 + 0.35 * Math.sin(i)})`; g.beginPath(); g.arc(x, 752 + ((i * 13) % 20) - h, 2.4, 0, TAU); g.fill(); }
    // garpu: dahan dilukis berulang untuk kabur getaran
    const metal = (x0: number, x1: number, o: number) => { const k = g.createLinearGradient(x0, 0, x1, 0); [[0, '66,70,80'], [0.18, '250,252,255'], [0.36, '150,158,170'], [0.55, '236,240,246'], [0.78, '92,98,110'], [1, '196,202,212']].forEach(([a, c]) => k.addColorStop(a as number, `rgba(${c},${o})`)); return k; };
    const prong = (s: number, d: number, o: number) => { const top = 110, bend = 560, xo = s * 74; g.beginPath(); const N = 14; for (let i = 0; i <= N; i++) { const f = i / N, y = bend - (bend - top) * f; g.lineTo(CX + xo - 25 + d * f * f * s, y); } g.lineTo(CX + xo + 25 + d * s, top); for (let i = N; i >= 0; i--) { const f = i / N, y = bend - (bend - top) * f; g.lineTo(CX + xo + 25 + d * f * f * s, y); } g.closePath(); g.fillStyle = metal(CX + xo - 25, CX + xo + 25, o); g.fill(); };
    const now = Math.sin(TAU * 36 * t); for (const s of [-1, 1]) { for (let k = -5; k <= 5; k++) prong(s, (k / 5) * 30 * amp, 0.1 * Math.min(1, amp * 2)); prong(s, now * 24 * amp, 1); }
    // lengkung U dan batang
    g.lineCap = 'butt'; g.beginPath(); g.moveTo(CX - 74, 556); g.bezierCurveTo(CX - 74, 660, CX + 74, 660, CX + 74, 556); g.strokeStyle = metal(CX - 99, CX + 99, 1); g.lineWidth = 50; g.stroke(); g.lineCap = 'round'; q = g.createLinearGradient(0, 600, 0, 660); q.addColorStop(0, 'rgba(255,255,255,0.35)'); q.addColorStop(1, 'rgba(20,20,28,0.35)'); g.fillStyle = metal(CX - 19, CX + 19, 1); g.beginPath(); g.moveTo(CX - 24, 640); g.lineTo(CX - 17, 752); g.lineTo(CX + 17, 752); g.lineTo(CX + 24, 640); g.fill(); q = g.createLinearGradient(CX - 40, 0, CX + 40, 0); q.addColorStop(0, '#7d5a22'); q.addColorStop(0.35, '#ffe2a0'); q.addColorStop(1, '#7a5418'); g.fillStyle = q; g.beginPath(); g.roundRect(CX - 38, 740, 76, 24, 8); g.fill(); g.beginPath(); g.arc(CX, 632, 13, 0, TAU); g.fill();
    // tukul getah kecil memukul dahan kanan pada setiap permulaan
    const e = Math.exp(-((Math.min(u, 1 - u) / 0.05) ** 2)), an = 0.4 - 0.42 * e, hx = CX + 176, hy = 420; g.save(); g.translate(hx, hy); g.rotate(an); g.strokeStyle = '#5c3a22'; g.lineWidth = 15; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -238); g.stroke(); g.strokeStyle = '#a8734a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-3, -4); g.lineTo(-3, -230); g.stroke(); q = g.createLinearGradient(0, -270, 0, -210); q.addColorStop(0, '#d06a58'); q.addColorStop(1, '#6e2420'); g.fillStyle = q; g.beginPath(); g.roundRect(-74, -270, 118, 62, 20); g.fill(); g.restore();
    if (e > 0.1) { const k = g.createRadialGradient(CX + 100, 186, 0, CX + 100, 186, 110); k.addColorStop(0, `rgba(255,240,200,${0.8 * e})`); k.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = k; g.fillRect(CX - 10, 70, 230, 230); }
    // gelombang sinus halus di kanan
    g.strokeStyle = 'rgba(255,210,130,0.85)'; g.lineWidth = 4; g.beginPath(); for (let x = 1120; x <= 1800; x += 4) { const v = (x - 1120) / 680, a = at(t * K - v * 0.5); g.lineTo(x, 860 - 130 + 62 * a * Math.sin(TAU * (v * 9 - 12 * t)) * Math.sin(Math.PI * v)); } g.stroke();
  }, [t]);
  return <AbsoluteFill style={{background: '#1a171b'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
