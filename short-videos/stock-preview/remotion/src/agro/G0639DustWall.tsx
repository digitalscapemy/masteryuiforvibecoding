import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: dinding debu dibina daripada gumpalan berputar setempat, ladang kecil di depan. */
const r = mulberry32(99);
const PF = R(520, () => { const x = r() * 2200 - 140, h = r(), top = 300 + 70 * Math.sin(x / 260) + 46 * Math.sin(x / 97 + 1); return {x, y: mix(top, 830, h ** 0.8), h, s: mix(60, 150, r()) * mix(0.75, 1.15, h), p: r(), d: r() > 0.5 ? 1 : -1}; }).sort((a, b) => a.h - b.h);
const DS = R(260, () => ({p: r(), y: r(), s: 1 + r() * 3.4, k: 1 + Math.floor(r() * 3)}));
export const G0639DustWall: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createLinearGradient(0, 0, 0, 860); g.addColorStop(0, '#6f93a3'); g.addColorStop(0.35, '#c9b48c'); g.addColorStop(1, '#e0894a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const p of PF) { const a = TAU * (p.d * t + p.p), x = p.x + Math.cos(a) * 24, y = p.y + Math.sin(a) * 18 - 8, s = p.s * (1 + 0.07 * Math.sin(a * 2)), q = c.createRadialGradient(x - s * 0.34, y - s * 0.42, s * 0.05, x, y, s); const l = mix(64, 34, p.h); q.addColorStop(0, `hsla(28,70%,${l + 11}%,.95)`); q.addColorStop(0.5, `hsla(23,62%,${l - 3}%,.85)`); q.addColorStop(0.85, `hsla(16,56%,${l - 16}%,.45)`); q.addColorStop(1, `hsla(14,56%,${l - 18}%,0)`); c.fillStyle = q; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
    const b = c.createLinearGradient(0, 640, 0, 880); b.addColorStop(0, 'rgba(120,52,20,0)'); b.addColorStop(1, 'rgba(96,40,16,.85)'); c.fillStyle = b; c.fillRect(0, 640, W, 240);
    // tanah + alur
    const gr = c.createLinearGradient(0, 840, 0, H); gr.addColorStop(0, '#b9773a'); gr.addColorStop(1, '#4a2814'); c.fillStyle = gr; c.beginPath(); c.moveTo(0, 862); for (let x = 0; x <= W; x += 30) c.lineTo(x, 858 + 7 * Math.sin(x / 160)); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.strokeStyle = 'rgba(60,28,12,.45)'; for (let i = -16; i < 17; i++) { c.lineWidth = 7; c.beginPath(); c.moveTo(1100 + i * 46, 866); c.lineTo(1100 + i * 250, H); c.stroke(); }
    // ladang siluet
    c.fillStyle = '#26130b'; const bx = 1310; c.beginPath(); c.moveTo(bx - 110, 872); c.lineTo(bx - 110, 790); c.lineTo(bx - 76, 742); c.lineTo(bx, 712); c.lineTo(bx + 76, 742); c.lineTo(bx + 110, 790); c.lineTo(bx + 110, 872); c.fill(); c.fillRect(bx + 136, 690, 56, 182); c.beginPath(); c.arc(bx + 164, 690, 28, Math.PI, 0); c.fill(); c.fillRect(bx - 320, 812, 130, 60); c.beginPath(); c.moveTo(bx - 340, 816); c.lineTo(bx - 255, 764); c.lineTo(bx - 170, 816); c.fill();
    c.fillStyle = '#ffd07a'; c.globalAlpha = 0.85 + 0.15 * wave(t, 5); c.fillRect(bx - 288, 830, 24, 22); c.fillRect(bx - 240, 830, 24, 22); c.globalAlpha = 1;
    c.fillStyle = '#26130b'; c.strokeStyle = '#26130b'; c.lineCap = 'round'; c.lineWidth = 6; c.beginPath(); c.moveTo(bx + 290, 872); c.lineTo(bx + 318, 650); c.lineTo(bx + 346, 872); c.moveTo(bx + 300, 800); c.lineTo(bx + 336, 800); c.moveTo(bx + 306, 740); c.lineTo(bx + 330, 740); c.stroke(); c.save(); c.translate(bx + 318, 646); c.beginPath(); c.moveTo(0, -4); c.lineTo(66, -20); c.lineTo(66, 20); c.lineTo(0, 4); c.fill(); c.rotate(TAU * t * 4); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.beginPath(); c.moveTo(-4, -12); c.lineTo(-11, -52); c.lineTo(9, -52); c.lineTo(4, -12); c.fill(); } c.restore();
    for (let i = 0; i < 24; i++) { const x = 60 + i * 42; if (x > 920) break; c.fillRect(x, 858, 6, 40); } c.lineWidth = 3; c.beginPath(); c.moveTo(60, 870); c.lineTo(920, 870); c.moveTo(60, 884); c.lineTo(920, 884); c.stroke();
    // tumbleweed + habuk laju
    c.lineWidth = 3.5; for (let k = 0; k < 2; k++) { const u = fr(t + k * 0.5), x = -80 + 2080 * u, y = 950 + k * 60 - 46 * Math.abs(Math.sin(u * TAU * 2.5)); c.save(); c.translate(x, y); c.rotate(u * 22); c.strokeStyle = '#2c160c'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(0, 0, 36, 12 + i * 3, i * 0.7, 0, TAU); c.stroke(); } c.restore(); }
    for (const d of DS) { const u = fr(t * d.k + d.p), x = -60 + 2040 * u, y = 760 + 300 * d.y + 12 * Math.sin(u * 14 + d.p * 9); c.globalAlpha = 0.5 * hp(u); c.strokeStyle = '#ffd9a0'; c.lineWidth = d.s; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 30 - 30 * d.y, y + 2); c.stroke(); } c.globalAlpha = 1;
  }} />;
};
