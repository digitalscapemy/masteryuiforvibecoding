import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, Cv, lerp, mix, seq} from './P0601StartCorral';

// peta pantulan krom: nada mengikut normal
const MAP: [number, string][] = [[0, '#0a1230'], [0.14, '#2a4ea8'], [0.24, '#dfeaff'], [0.3, '#ffffff'], [0.36, '#9fb8e6'], [0.48, '#1a2550'], [0.53, '#060a1c'], [0.6, '#4a5f95'], [0.72, '#c9d6f0'], [0.8, '#ffffff'], [0.87, '#7f9ad6'], [1, '#101a3f']];
const chr = (u: number) => { const q = clamp(u); let i = 1; while (i < MAP.length - 1 && MAP[i][0] < q) i++; const [a, x] = MAP[i - 1], [b, y] = MAP[i]; return mix(x, y, clamp((q - a) / (b - a))); };
/** Reben krom cecair meluncur laju; pantulan mengalir. */
export const P0785LiquidChrome: React.FC = () => <Cv draw={(c, t) => {
  const bg = c.createLinearGradient(0, 0, 1920, 1080); bg.addColorStop(0, '#dfe8f8'); bg.addColorStop(0.5, '#a9c0ea'); bg.addColorStop(1, '#5f82cf'); c.fillStyle = bg; c.fillRect(0, 0, 1920, 1080); const gl = c.createRadialGradient(560, 300, 20, 560, 300, 900); gl.addColorStop(0, 'rgba(255,255,255,.9)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gl; c.fillRect(0, 0, 1920, 1080);
  const rib = (k: number, y0: number, am: number, w0: number, ph: number) => {
    const N = 520, M = 26, P = (u: number) => { const y = y0 - 190 * (u - 0.5) + am * Math.sin(TAU * (u * 1.25 - t + ph)) + am * 0.34 * Math.sin(TAU * (u * 2.6 + t + ph * 2)); return [lerp(-90, 2010, u), y]; }, tw = (u: number) => Math.sin(TAU * (u * 0.9 - t + ph) + 0.6) * 0.5 + 0.35 * Math.sin(TAU * (u * 1.9 + 2 * t + ph)), wd = (u: number) => w0 * (0.5 + 0.5 * Math.abs(Math.cos(tw(u) * 2.1))) * (0.72 + 0.28 * Math.sin(TAU * (u * 0.7 + ph)));
    c.fillStyle = 'rgba(20,40,110,.2)'; c.beginPath(); for (let i = 0; i <= N; i++) { const [x, y] = P(i / N); c.lineTo(x + 20, y - wd(i / N) + 66); } for (let i = N; i >= 0; i--) { const [x, y] = P(i / N); c.lineTo(x + 20, y + wd(i / N) + 66); } c.fill();
    for (let i = 0; i < N; i++) { const u = i / N, e = (i + 1.25) / N, [x0, y0b] = P(u), [x1, y1b] = P(e), a = wd(u), b = wd(e), sl = (P(u + 0.01)[1] - P(u - 0.01)[1]) / 42, T = tw(u); const g = c.createLinearGradient(0, y0b - a, 0, y0b + a); for (let j = 0; j <= M; j++) { const v = j / M, n = v * 2 - 1, bend = Math.asin(clamp(n, -0.995, 0.995)) / (Math.PI / 2), m = 0.5 + 0.42 * bend + 0.2 * sl + 0.3 * T + 0.1 * Math.sin(TAU * (u * 3 - 2 * t + v * 0.8 + ph)) + 0.05 * Math.sin(TAU * (v * 3 + u * 5 + t)); g.addColorStop(v, chr(m - Math.floor(m))); } c.fillStyle = g; c.beginPath(); c.moveTo(x0, y0b - a); c.lineTo(x1, y1b - b); c.lineTo(x1, y1b + b); c.lineTo(x0, y0b + a); c.fill(); }
    // bucu terang
    [-1, 1].forEach((s) => { c.strokeStyle = s < 0 ? 'rgba(255,255,255,.9)' : 'rgba(15,28,80,.5)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= N; i++) { const [x, y] = P(i / N); c.lineTo(x, y + s * (wd(i / N) - 1.5)); } c.stroke(); }); void k; };
  rib(0, 300, 92, 62, 0.35); rib(1, 440, 120, 128, 0); rib(2, 660, 84, 44, 0.7);
  // titisan krom terbang ke belakang
  seq(13, (i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, x = 2040 - u * 2200, y = 210 + ((i * 97) % 560) + 24 * Math.sin(TAU * (u + i * 0.2)), R = 9 + ((i * 7) % 20), g = c.createRadialGradient(x - R * 0.3, y - R * 0.4, 0, x, y, R * 1.05); [[0, '#ffffff'], [0.3, '#b9ccf2'], [0.55, '#2a4488'], [0.72, '#0a1230'], [0.86, '#8fa8de'], [1, '#e9f0ff']].forEach(([a, b]) => g.addColorStop(a as number, b as string)); c.save(); c.translate(x, y); c.scale(1.35, 1); c.translate(-x, -y); c.fillStyle = g; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); c.restore(); return 0; });
}} />;
