// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const Cv = ({draw, k = 2}) => { const r = useRef(null), t = useT(); useLayoutEffect(() => { const g = r.current.getContext('2d', {willReadFrequently: true}); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; draw(g, t); }); return <canvas ref={r} width={W * k} height={H * k} style={{position: 'absolute', width: W, height: H}} />; };
const r = mulberry32(304), G1 = [], N = 5200; for (let i = 0; i < N; i++) { const k = r(), R = 40 + Math.pow(k, 0.72) * 820, arm = 0, sp = (r() + r() + r() - 1.5) * (0.42 + 0.16 * r()), a = Math.log(R / 34) * 2.35 + arm * Math.PI + sp, h = (r() + r() - 1) * 46 * Math.exp(-R / 340), c = r(); G1.push([R, a, h, c, r() * 1.9 + 0.7]); G1.push([R, a + Math.PI, h, c, r() * 1.9 + 0.7]); }
const ST = Array.from({length: 300}, () => [r() * W, r() * H, r() * 1.5 + 0.3, r()]);
const draw = (g, t) => {
  g.fillStyle = '#04030f'; g.fillRect(0, 0, W, H); let b = g.createRadialGradient(960, 640, 30, 960, 640, 1150); b.addColorStop(0, 'rgba(110,50,160,.5)'); b.addColorStop(0.5, 'rgba(30,30,110,.28)'); b.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = b; g.fillRect(0, 0, W, H); for (const [x, y, q, p] of ST) { g.fillStyle = `rgba(220,225,255,${0.2 + p * 0.5})`; g.fillRect(x, y, q, q); }
  g.globalCompositeOperation = 'lighter'; const TL = 0.42, CA = Math.cos(-0.16), SA = Math.sin(-0.16), pr = (R, a, h) => { const x = Math.cos(a) * R, y = Math.sin(a) * R * TL - h; return [960 + x * CA - y * SA, 640 + x * SA + y * CA]; };
  for (let i = 0; i < 90; i++) { const R = 60 + i * 8.4, a = Math.log(R / 34) * 2.35 - t * Math.PI; for (const o of [0, Math.PI]) { const [x, y] = pr(R, a + o, 0), q = 70 + R * 0.13; b = g.createRadialGradient(x, y, 0, x, y, q); const m = R / 860; b.addColorStop(0, `rgba(${150 - 70 * m | 0},${70 + 40 * m | 0},${200 + 40 * m | 0},${0.085 * (1 - m * 0.6)})`); b.addColorStop(1, 'rgba(60,60,200,0)'); g.fillStyle = b; g.fillRect(x - q, y - q, q * 2, q * 2); } }
  for (const [R, a, h, c, s] of G1) { const [x, y] = pr(R, a - t * Math.PI, h); if (x < -5 || x > W + 5 || y < -5 || y > H + 5) continue; const m = R / 860, w = ((R / 860 - t * 3) % 1 + 1) % 1, pu = Math.exp(-((Math.min(w, 1 - w) / 0.07) ** 2)), al = (0.35 + 0.5 * c) * (1 - m * 0.45) + pu * 0.6, z = s * (1 + pu * 0.9); g.fillStyle = pu > 0.35 ? `rgba(${190 + c * 65 | 0},${235},255,${Math.min(1, al)})` : c > 0.86 ? `rgba(255,120,210,${al})` : m < 0.22 ? `rgba(255,${215 - c * 40 | 0},${170 + c * 40 | 0},${al})` : `rgba(${120 + c * 90 | 0},${150 + c * 70 | 0},255,${al})`; g.fillRect(x - z / 2, y - z / 2, z, z); if (c > 0.985) { b = g.createRadialGradient(x, y, 0, x, y, 15); b.addColorStop(0, `rgba(255,190,235,${0.8 * al})`); b.addColorStop(1, 'rgba(255,120,210,0)'); g.fillStyle = b; g.fillRect(x - 15, y - 15, 30, 30); } }
  g.save(); g.translate(960, 640); g.rotate(-0.16); g.scale(1, 0.6); const k = 1 + 0.07 * Math.sin(TAU * t * 3); b = g.createRadialGradient(0, 0, 0, 0, 0, 260 * k); b.addColorStop(0, 'rgba(255,252,235,1)'); b.addColorStop(0.12, 'rgba(255,230,180,.85)'); b.addColorStop(0.4, 'rgba(255,150,120,.28)'); b.addColorStop(1, 'rgba(160,80,200,0)'); g.fillStyle = b; g.fillRect(-280, -280, 560, 560); g.restore(); g.globalCompositeOperation = 'source-over';
};
/** Galaksi pilin berputar; nadi pengiraan merebak dari teras ke lengan. */
export const Z0304SpiralMind: React.FC = () => {
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
