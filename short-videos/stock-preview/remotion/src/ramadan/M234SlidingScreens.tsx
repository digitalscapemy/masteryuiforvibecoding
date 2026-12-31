import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {Ctx, Cv, Grain, starPts, trace} from './M201CompassConstruct';

/** Dua skrin loyang tebuk bintang bergeser satu petak; cahaya di belakang membentuk moire besar yang bergerak. */
const P = 54;
const screen = (g: Ctx, ang: number, sc: number, ox: number, oy: number, R: number, fill: string | CanvasGradient, bottom: number, cut = true) => {
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g.beginPath(); g.rect(-10, -10, W + 20, H + 20);
  const p = P * sc, co = Math.cos(ang), si = Math.sin(ang), N = 24;
  for (let j = -N; j <= N; j++) for (let i = -N; i <= N; i++) { const u = i * p + ((ox % 1) + 0) * p, v = j * p + oy * p, x = W / 2 + u * co - v * si, y = H / 2 - 100 + u * si + v * co; if (x < -40 || x > W + 40 || y < -40 || y > bottom) continue; trace(g, starPts(8, R * sc, R * 0.7 * sc, ang, x, y)); const u2 = u + p / 2, v2 = v + p / 2, x2 = W / 2 + u2 * co - v2 * si, y2 = H / 2 - 100 + u2 * si + v2 * co; if (y2 < bottom) trace(g, starPts(4, R * 0.62 * sc, R * 0.36 * sc, ang, x2, y2)); }
  g.fillStyle = fill; g.fill('evenodd'); void cut; g.restore();
};
const back = (g: Ctx, t: number) => {
  const l = g.createRadialGradient(W * 0.5 + 220 * wave(t, 1), 400, 30, W * 0.5 + 220 * wave(t, 1), 400, 1150); l.addColorStop(0, '#fffbe2'); l.addColorStop(0.22, '#ffd987'); l.addColorStop(0.55, '#f08c2a'); l.addColorStop(1, '#8a2f0c'); g.fillStyle = l; g.fillRect(0, 0, W, H);
  screen(g, 0.04, 1.035, t, t, 23, '#2c1408', 900);
};
const front = (g: Ctx, t: number) => {
  const m = g.createLinearGradient(0, 0, W, H), k = 0.1 * wave(t, 1, 0.1); m.addColorStop(0, '#2b1a0c'); m.addColorStop(0.3 + k, '#6d4819'); m.addColorStop(0.42 + k, '#b98836'); m.addColorStop(0.52 + k, '#5b3a14'); m.addColorStop(1, '#1d1007');
  screen(g, 0, 1, -t, 0, 24, m, 770);
  // tepi terang lubang
  g.strokeStyle = 'rgba(255,214,130,0.5)'; g.lineWidth = 1.6; g.beginPath(); for (let j = -10; j < 10; j++) for (let i = -19; i <= 19; i++) { const x = W / 2 + (i - t) * P, y = H / 2 - 100 + j * P; if (y < 770) trace(g, starPts(8, 24, 16.8, 0, x, y)); } g.stroke();
  // panel pejal bawah
  const b = g.createLinearGradient(0, 812, 0, H); b.addColorStop(0, '#5a3a16'); b.addColorStop(0.08, '#2a190b'); b.addColorStop(1, '#140b05'); g.fillStyle = b; g.fillRect(0, 812, W, H - 812);
  g.fillStyle = '#d9a548'; g.fillRect(0, 806, W, 5); g.fillStyle = '#7a5520'; g.fillRect(0, 811, W, 9); g.fillStyle = 'rgba(217,165,72,0.5)'; g.fillRect(0, 834, W, 2); g.fillRect(0, 1050, W, 2);
  const r = g.createRadialGradient(W / 2 + 220 * wave(t, 1), 806, 10, W / 2 + 220 * wave(t, 1), 806, 700); r.addColorStop(0, 'rgba(255,190,90,0.42)'); r.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = r; g.fillRect(0, 806, W, 274);
};
export const M234SlidingScreens: React.FC = () => <AbsoluteFill><Cv draw={back} /><Cv draw={front} /><AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 36%, rgba(255,200,110,0.16) 0%, rgba(0,0,0,0) 40%, rgba(10,4,0,0.6) 105%)'}} /><Grain o={0.1} /></AbsoluteFill>;
void TAU;
