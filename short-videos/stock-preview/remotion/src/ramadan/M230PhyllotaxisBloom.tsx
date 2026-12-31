import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {css, Ctx, Cv, Grain, mixc, P3, rgb, smooth} from './M201CompassConstruct';

/** Filotaksis: kelopak lahir di pusat dan bergerak keluar ikut sudut emas; 34 kelopak setiap loop, jadi susunan bersambung tepat. */
const GA = Math.PI * (3 - Math.sqrt(5)), K = 34, N = 330, CX = 1210, CY = 545;
let ROT = (K * GA) % TAU; if (ROT > Math.PI) ROT -= TAU;
const C = ['#fff3c9', '#ffd166', '#ff9f2e', '#ee6a2c', '#b93a55', '#6d2468'].map(rgb);
const ramp = (x: number): P3 => { const s = Math.min(4.999, Math.max(0, x * 5)), i = Math.floor(s); return mixc(C[i], C[i + 1], s - i); };
const draw = (g: Ctx, t: number) => {
  for (let i = N - 1; i >= -K; i--) {
    const age = i + K * t; if (age <= 0) continue; const x = age / N, r = 29.5 * Math.sqrt(age), a = i * GA + ROT * t, grow = smooth(age / 9) * (1 - smooth((x - 0.86) / 0.14)), L = (56 + 80 * x ** 0.8) * grow, w = L * (0.36 + 0.06 * wave(t, 2, x * 2)); if (L < 1) continue;
    g.save(); g.translate(CX + r * Math.cos(a), CY + r * Math.sin(a)); g.rotate(a); const li = 0.5 + 0.5 * Math.cos(a + 2.2), c = mixc(ramp(x), [40, 6, 44], 0.22 * (1 - li));
    const P = (o: number) => { g.beginPath(); g.moveTo(-L * 0.55 + o, 0); g.bezierCurveTo(-L * 0.2, -w * 1.15, L * 0.42, -w, L * 0.72, 0); g.bezierCurveTo(L * 0.42, w, -L * 0.2, w * 1.15, -L * 0.55 + o, 0); g.closePath(); };
    g.save(); g.translate(5, 0); g.scale(1.02, 1.05); P(0); g.fillStyle = `rgba(44,4,40,${0.26 * grow ** 3})`; g.fill(); g.restore();
    const l = g.createLinearGradient(-L * 0.55, 0, L * 0.72, 0); l.addColorStop(0, css(mixc(c, [60, 8, 50], 0.55))); l.addColorStop(0.5, css(c)); l.addColorStop(1, css(mixc(c, [255, 246, 220], 0.35 + 0.3 * li))); P(0); g.fillStyle = l; g.fill();
    g.strokeStyle = css(mixc(c, [255, 250, 230], 0.6), 0.55); g.lineWidth = 1.3; g.stroke(); g.beginPath(); g.moveTo(-L * 0.4, 0); g.lineTo(L * 0.6, 0); g.strokeStyle = css(mixc(c, [80, 10, 50], 0.5), 0.5); g.lineWidth = 1.6; g.stroke(); g.restore();
  }
  const h = g.createRadialGradient(CX, CY, 0, CX, CY, 150); h.addColorStop(0, `rgba(255,250,214,${0.75 + 0.1 * wave(t, 2)})`); h.addColorStop(1, 'rgba(255,220,130,0)'); g.fillStyle = h; g.fillRect(CX - 150, CY - 150, 300, 300);
};
export const M230PhyllotaxisBloom: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 63% 50%, #f7c9b4 0%, #e3a0a6 36%, #a8627f 70%, #6c3a66 100%)'}}><Cv draw={draw} /><Grain o={0.12} /></AbsoluteFill>;
