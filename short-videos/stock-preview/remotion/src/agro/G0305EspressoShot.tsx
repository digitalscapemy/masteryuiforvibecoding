import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0305EspressoShot: React.FC = () => {
  const t = useT(), lv = hold(t, 0.0, 0.84, 0.9, 1), on = 1, Y = 930 - lv * 300;
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createRadialGradient(640, 420, 40, 780, 520, 1250); b.addColorStop(0, '#5a3a26'); b.addColorStop(0.4, '#2a1810'); b.addColorStop(1, '#0a0604'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const r = mulberry32(4); for (let i = 0; i < 16; i++) { const x = r() * W + wave(t, 1, r()) * 20, y = r() * 560, q = 30 + r() * 70, c = g.createRadialGradient(x, y, q * 0.3, x, y, q), a = 0.08 + r() * 0.1; c.addColorStop(0, `rgba(255,190,110,${a})`); c.addColorStop(0.9, `rgba(255,170,90,${a * 0.8})`); c.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); }
    g.fillStyle = '#16100d'; g.fillRect(0, 968, W, 112); for (let i = 0; i < 34; i++) { g.fillStyle = '#2b201a'; g.beginPath(); g.roundRect(i * 58 + 8, 984, 40, 70, 14); g.fill(); } g.fillStyle = '#6a5a50'; g.fillRect(0, 962, W, 7);
    const mt = (x0: number, x1: number) => { const q = g.createLinearGradient(x0, 0, x1, 0); [['#1c1a1a', 0], ['#e9e6e2', 0.2], ['#6c6866', 0.42], ['#f7f4f0', 0.6], ['#4a4644', 0.82], ['#a5a09c', 1]].forEach(([c, o]) => q.addColorStop(+o, c as string)); return q; };
    g.fillStyle = mt(330, 970); g.beginPath(); g.roundRect(330, -40, 640, 130, 20); g.fill(); g.fillStyle = mt(400, 900); g.beginPath(); g.moveTo(400, 90); g.lineTo(900, 90); g.lineTo(860, 190); g.lineTo(440, 190); g.fill(); g.fillStyle = '#1a1210'; g.beginPath(); g.roundRect(880, 104, 520, 62, 30); g.fill(); g.fillStyle = 'rgba(255,220,190,.2)'; g.beginPath(); g.roundRect(900, 110, 470, 12, 6); g.fill();
    g.fillStyle = mt(600, 700); g.fillRect(614, 188, 72, 46); g.lineCap = 'round'; for (const s of [-1, 1]) { g.strokeStyle = '#2b2726'; g.lineWidth = 62; g.beginPath(); g.moveTo(650, 236); g.quadraticCurveTo(650 + s * 78, 240, 650 + s * 84, 316); g.stroke(); g.strokeStyle = '#a8a29e'; g.lineWidth = 46; g.stroke(); g.strokeStyle = '#f4f1ed'; g.lineWidth = 9; g.beginPath(); g.moveTo(640, 226); g.quadraticCurveTo(650 + s * 64, 232, 650 + s * 70, 310); g.stroke(); }
    const gl = () => { g.beginPath(); g.moveTo(410, 520); g.lineTo(452, 900); g.quadraticCurveTo(458, 946, 510, 946); g.lineTo(790, 946); g.quadraticCurveTo(842, 946, 848, 900); g.lineTo(890, 520); g.closePath(); };
    g.save(); gl(); g.clip(); const c = g.createLinearGradient(0, Y, 0, 950); c.addColorStop(0, '#e0a460'); c.addColorStop(Math.min(0.9, 46 / (955 - Y)), '#c07c3c'); c.addColorStop(Math.min(0.95, 90 / (955 - Y)), '#5a2810'); c.addColorStop(1, '#1f0b05'); g.fillStyle = c; g.beginPath(); g.moveTo(380, H); g.lineTo(380, Y); for (let x = 380; x <= 920; x += 12) { const d = Math.min(Math.abs(x - 566), Math.abs(x - 734)); g.lineTo(x, Y + Math.sin(TAU * (x / 120 + t * 6)) * 2 - Math.exp(-((d / 24) ** 2)) * 7); } g.lineTo(920, H); g.fill();
    for (let i = 0; i < 90; i++) { const u = fr(t * 2 + i * 0.137), x = 430 + (i * 71) % 440, y = Y + 40 + (1 - u) * (880 - Y) * 0.8; if (y > 935) continue; g.fillStyle = `rgba(224,160,92,${0.42 * u})`; g.beginPath(); g.ellipse(x + Math.sin(u * 9 + i) * 12, y, 3 + (i % 3), 5 + (i % 4) * 2, 0, 0, TAU); g.fill(); } for (let i = 0; i < 60; i++) { const x = 430 + (i * 53) % 440; g.fillStyle = i % 2 ? 'rgba(255,226,170,.5)' : 'rgba(126,66,24,.35)'; g.beginPath(); g.arc(x + wave(t, 2, i * 0.1) * 5, Y + 6 + (i * 11) % 30, 2 + (i % 4), 0, TAU); g.fill(); } g.restore();
    for (const s of [-1, 1]) { const x0 = 650 + s * 84, w = (u: number) => 15 - u * 7 + Math.sin(u * 16 - TAU * t * 10) * 1.8, X = (u: number) => x0 + Math.sin(u * 7 - TAU * t * 5 + s) * 4 * u; g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; g.lineTo(X(u) - w(u) * on, 338 + u * (Y - 332)); } for (let i = 40; i >= 0; i--) { const u = i / 40; g.lineTo(X(u) + w(u) * on, 338 + u * (Y - 332)); } g.closePath(); const q = g.createLinearGradient(x0 - 16, 0, x0 + 16, 0); q.addColorStop(0, '#5a2a0e'); q.addColorStop(0.35, '#f0b56a'); q.addColorStop(0.6, '#b06a2c'); q.addColorStop(1, '#3a1606'); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(255,240,206,.75)'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; g.lineTo(X(u) - 4, 340 + u * (Y - 340)); } g.stroke(); }
    gl(); const e = g.createLinearGradient(410, 0, 890, 0); e.addColorStop(0, 'rgba(255,255,255,.3)'); e.addColorStop(0.12, 'rgba(255,255,255,.04)'); e.addColorStop(0.85, 'rgba(255,255,255,.03)'); e.addColorStop(1, 'rgba(255,255,255,.26)'); g.fillStyle = e; g.fill(); g.strokeStyle = 'rgba(255,240,224,.6)'; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 13; g.beginPath(); g.moveTo(450, 570); g.lineTo(480, 870); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(852, 560); g.lineTo(826, 830); g.stroke();
    for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); g.strokeStyle = `rgba(255,236,216,${0.12 * Math.sin(u * Math.PI)})`; g.lineWidth = 34; g.beginPath(); for (let j = 0; j < 9; j++) g.lineTo(910 + i * 26 + Math.sin(j * 0.7 + u * 6 + i) * 24, 620 - u * 260 - j * 26); g.stroke(); }
  };
  return <Cv draw={draw} />;
};
