import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (v: number) => ((v % 1) + 1) % 1;
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Senarai n nombor rawak tetap, k lajur. */
const rnd = (s: number, n: number, k = 4) => { const r = mulberry32(s); return N(n).map(() => N(k).map(() => r())); };
/** Kanvas 4K deterministik; dilukis semula setiap frame, koordinat 1920x1080. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; style?: React.CSSProperties}> = ({draw, style}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; draw(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />; };

/** sepasang sayap cahaya | bulu mengembang dan melipat | ruang gelap | depan | garis cahaya | putih emas, biru | sisi */
export const X0357LightWings: React.FC = () => {
  const t = useT();
  const o = 0.5 + 0.5 * wave(t, 2), draw = (c: CanvasRenderingContext2D) => { let g = c.createRadialGradient(960, 520, 40, 960, 520, 1150); g.addColorStop(0, '#2f5fa8'); g.addColorStop(0.35, '#14306b'); g.addColorStop(1, '#050b22'); c.fillStyle = g; c.fillRect(0, 0, W, H); g = c.createRadialGradient(960, 470, 0, 960, 470, 420); g.addColorStop(0, 'rgba(255,246,214,.85)'); g.addColorStop(0.18, 'rgba(255,226,150,.38)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(540, 50, 840, 840); c.lineCap = 'round';
    for (const s of [-1, 1]) for (let l = 0; l < 3; l++) { const n = [19, 16, 12][l]; for (let i = 0; i < n; i++) { const u = i / (n - 1), sp = lp(0.72, 1, o), a0 = lp(-1.35, 1.12, u) * sp - 0.1 + 0.05 * Math.sin(TAU * (t * 2 - u * 0.6)), bl0 = [150, 120, 90][l], bx = 960 + s * (24 + 210 * Math.sin(Math.min(1, u * 1.1) * 1.3) * (1 - l * 0.22) * sp), by = 470 - 150 * Math.sin(u * 2.7) * (1 - l * 0.16) + 130 * u * u, len = [520, 360, 220][l] * (0.5 + 0.62 * Math.sin((0.16 + u * 0.72) * Math.PI)) * lp(0.86, 1, o), ex = bx + s * len * Math.cos(a0), ey = by + len * Math.sin(a0), qx = (bx + ex) / 2 - s * 40 * Math.sin(a0), qy = (by + ey) / 2 - 56 * Math.cos(a0); for (let k = 0; k < 5; k++) { const w = (k - 2) * (13 - l * 2), px = -Math.sin(a0) * w, py = Math.cos(a0) * w; const gr = c.createLinearGradient(bx, by, ex, ey); gr.addColorStop(0, 'rgba(255,250,232,.0)'); gr.addColorStop(0.25, l === 0 ? 'rgba(190,220,255,.55)' : 'rgba(255,240,200,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = gr; c.lineWidth = k === 2 ? 4 : 2; c.globalAlpha = 0.75 + 0.25 * Math.sin(TAU * (t * 2 + u + k * 0.1)); c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(qx + px, qy + py, ex + px * 0.3, ey + py * 0.3); c.stroke(); } const tw = Math.max(0, Math.sin(TAU * (t * 3 + i * 0.37 + l * 0.2))); c.globalAlpha = tw; c.fillStyle = '#fff'; c.beginPath(); c.arc(ex - (ex - bx) * 0.12, ey - (ey - by) * 0.12, 2.5 + 2.5 * tw, 0, TAU); c.fill(); } }
    c.globalAlpha = 1; rnd(7, 150, 5).forEach((q, i) => { const k = fr(q[1] + t * (1 + (i % 2))); c.globalAlpha = Math.sin(k * Math.PI) * 0.8; c.fillStyle = i % 3 ? '#fff3cf' : '#bfe0ff'; c.beginPath(); c.arc(960 + (q[0] - 0.5) * 1500 + 30 * wave(t, 1, q[2]), 1040 - 980 * k, 1 + q[3] * 3.6, 0, TAU); c.fill(); }); c.globalAlpha = 1; };
  return <AbsoluteFill style={{background: '#050b22'}}><Cv draw={draw} /></AbsoluteFill>;
};
