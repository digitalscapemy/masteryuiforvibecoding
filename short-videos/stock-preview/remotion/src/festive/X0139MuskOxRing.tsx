import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const DEF = [[1120, 640, 1.15, 1], [600, 560, 0.66, -1], [1610, 540, 0.56, 1]] as [number, number, number, number][];
type H1 = {x: number; y: number; L: number; a: number; k: number; w: number; s: number};
const HAIR = DEF.map((_, k) => rg(30 + k, k ? 900 : 2200, (r) => { const u = r(), v = r(), x = -290 + u * 540, top = -150 - 70 * Math.exp(-(((x - 120) / 130) ** 2)) + 40 * ((x + 20) / 300) ** 2 * (x < 0 ? 1.1 : 0.4), rr = x < -150 ? ((-150 - x) / 140) ** 2 * 170 : 0, y = top + rr + v ** 0.8 * (200 - top - rr * 1.5), L = (24 + v * 84) * (x < -200 ? 0.75 : 1); return {x, y, L, a: 1.57 + (u - 0.5) * 0.5, k: r(), w: 1.2 + r() * 2.4, s: v}; }).sort((a, b) => a.y - b.y) as H1[]);
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#0c0d10'; c.fillRect(0, 0, W, H); c.lineCap = 'round';
  rg(3, 420, (r, i) => { const y = r() * 560, L = 50 + r() * 240, x = mod(r() - t * (1 + (i % 2))) * (W + 500) - 260; c.strokeStyle = `rgba(232,236,240,${0.07 + r() * 0.16})`; c.lineWidth = 1 + r() * 1.6; c.beginPath(); c.moveTo(x, y + 30 * Math.sin(x / 300)); c.lineTo(x + L, y + 30 * Math.sin((x + L) / 300) + 8); c.stroke(); return 0; });
  for (let j = 0; j < 46; j++) { const y = 700 + j * 8.6; c.strokeStyle = `rgba(240,243,246,${0.35 + 0.5 * (j / 46)})`; c.lineWidth = 1.5 + j * 0.07; c.beginPath(); for (let i = 0; i <= 96; i++) { const x = i * 20, yy = y + 16 * Math.sin(x / 260 + j * 0.22) + 5 * Math.sin(x / 70 - j * 0.6 + TAU * t); if (Math.sin(i * 0.9 + j * 2.3) > 0.72) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
  [1, 2, 0].forEach((k) => {
    const [X, Y, S, F] = DEF[k]; c.save(); c.translate(X, Y); c.scale(S * F, S); const g = 1 - (k ? 0.32 : 0), wd = (x: number, s: number) => (0.34 + 0.2 * wave(t, 3, -x / 900) + 0.12 * wave(t, 7, -x / 400)) * (0.25 + s) * -F; c.fillStyle = 'rgba(12,13,16,.9)'; c.beginPath(); c.ellipse(-20, 226, 330, 26, 0, 0, TAU); c.fill();
    c.fillStyle = '#0c0d10'; for (const q of [-210, -130, 110, 180]) { c.fillRect(q - 24, 120, 48, 110); } c.strokeStyle = `rgba(235,238,242,${0.7 * g})`; c.lineWidth = 2; for (const q of [-210, -130, 110, 180]) for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(q - 18 + i * 4.5, 168); c.lineTo(q - 18 + i * 4.5, 218 + (i % 3) * 3); c.stroke(); }
    c.beginPath(); c.moveTo(-310, 120); c.bezierCurveTo(-330, -60, -240, -150, -60, -160); c.bezierCurveTo(20, -170, 60, -240, 130, -232); c.bezierCurveTo(220, -220, 270, -120, 262, 60); c.bezierCurveTo(260, 160, 200, 190, 0, 196); c.bezierCurveTo(-180, 196, -300, 190, -310, 120); c.fill();
    for (const h of HAIR[k]) { const a = h.a + wd(h.x, h.s), lt = cl(0.92 - h.s * 0.62 - Math.max(0, h.x / 500) + (h.k - 0.5) * 0.5), L = h.L; if (lt < 0.1) continue; c.strokeStyle = `rgba(238,241,245,${lt * g})`; c.lineWidth = h.w; c.beginPath(); c.moveTo(h.x, h.y); c.quadraticCurveTo(h.x + Math.cos(h.a) * L * 0.5, h.y + Math.sin(h.a) * L * 0.5, h.x + Math.cos(a) * L, h.y + Math.sin(a) * L); c.stroke(); }
    const hd = 5 * wave(t, 1, k * 0.3); c.translate(286, -30 + hd); c.rotate(0.03 * wave(t, 1, k * 0.3 + 0.2)); c.scale(1.35, 1.35); c.fillStyle = '#15171b'; c.beginPath(); c.moveTo(-70, -60); c.bezierCurveTo(-10, -96, 60, -80, 84, -20); c.bezierCurveTo(104, 40, 96, 110, 62, 142); c.bezierCurveTo(30, 156, -6, 140, -24, 100); c.bezierCurveTo(-60, 40, -90, -10, -70, -60); c.fill(); c.save(); c.clip(); rg(90 + k, k ? 300 : 900, (r) => { const x = -70 + r() * 175, y = -90 + r() * 235, m = Math.hypot((x - 66) / 34, (y - 106) / 40), lt = m < 1 ? 0.95 : 0.35 + 0.5 * r(); c.strokeStyle = `rgba(238,241,245,${lt * g})`; c.lineWidth = 1.6 + r() * 1.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4 + 6 * r(), y + 13 + 12 * r()); c.stroke(); return 0; }); c.restore(); rg(60 + k, 0, (r) => { const u = r(), v = r(), x = -50 + u * 120 + v * 14, y = -60 + v * 180, lt = cl(0.95 - u * 0.45 + (r() - 0.5) * 0.4), a = 1.35 + (r() - 0.5) * 0.5; if ((v > 0.74 && u > 0.3) || Math.hypot(x - 42, y + 12) < 20) return 0; c.strokeStyle = `rgba(238,241,245,${lt * g})`; c.lineWidth = 1.3 + r() * 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20); c.stroke(); return 0; });
    c.strokeStyle = '#0c0d10'; c.lineWidth = 38; c.beginPath(); c.moveTo(14, -78); c.bezierCurveTo(-56, -70, -66, 10, -36, 48); c.bezierCurveTo(-18, 70, 14, 66, 26, 40); c.stroke(); for (let i = 0; i < 9; i++) { const o = (-4 + i) * 3.3; c.strokeStyle = `rgba(245,247,250,${(0.95 - i * 0.07) * g})`; c.lineWidth = 3; c.beginPath(); c.moveTo(14, -78 - o); c.bezierCurveTo(-56 - o, -70 - o, -66 - o, 10 + o * 0.2, -36 - o * 0.8, 48 + o * 0.6); c.bezierCurveTo(-18 - o * 0.3, 70 + o * 0.9, 14 + o * 0.3, 66 + o * 0.8, 26, 40); c.stroke(); } c.fillStyle = `rgba(245,247,250,${g})`; c.beginPath(); c.ellipse(26, 40, 5, 9, 0.3, 0, TAU); c.fill();
    c.fillStyle = `rgba(245,247,250,${g})`; c.beginPath(); c.arc(50, -18, 19, 0, TAU); c.fillStyle = '#0c0d10'; c.fill(); c.fillStyle = '#f5f7fa'; c.beginPath(); c.arc(50, -18, 9, 0, TAU); c.fill(); c.fillStyle = '#0c0d10'; c.beginPath(); c.arc(52, -17, 6, 0, TAU); c.fill(); c.strokeStyle = '#0c0d10'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(70, 116); c.quadraticCurveTo(84, 108, 80, 96); c.moveTo(50, 138); c.quadraticCurveTo(66, 132, 76, 122); c.stroke();
    for (let i = 0; i < 4; i++) { const p = mod(t * 3 + i / 4 + k * 0.2); c.strokeStyle = `rgba(240,243,246,${(1 - p) * 0.5 * g})`; c.lineWidth = 4 + p * 8; c.beginPath(); c.arc(100 - p * 120 * F * (F > 0 ? 1 : 1), 104 - p * 20, 8 + p * 30, 0.4, 3.6); c.stroke(); } c.restore();
  });
  c.fillStyle = '#0c0d10'; for (let j = 0; j < 20; j++) { const y = 968 + j * 6.4; c.strokeStyle = `rgba(247,249,251,${0.75})`; c.lineWidth = 3.4; c.beginPath(); for (let i = 0; i <= 96; i++) { const x = i * 20, yy = y + 22 * Math.sin(x / 340 + 2 + j * 0.1); if (Math.sin(i * 1.3 + j * 3.1) > 0.8) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); }
  rg(8, 420, (r, i) => { const k = 2 + (i % 3), p = mod(r() - t * k), x = p * (W + 200) - 100, y = mod(r() + t * (i % 2)) * 1120 - 20, L = 8 + r() * 40, z = r(); c.strokeStyle = `rgba(250,251,253,${0.4 + z * 0.6})`; c.lineWidth = 1.6 + z * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y - L * 0.16); c.stroke(); return 0; });
};
export const X0139MuskOxRing: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#0c0d10'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
