import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {paint, rgba, Cv, mod} from './kit0104';
/** Cat minyak impasto: periuk tembaga kacang dal menggelegak, syiling emas polos, wap. */
const E = (x: CanvasRenderingContext2D, a: number, b: number, r: number, s: number, f: string) => { x.fillStyle = f; x.beginPath(); x.ellipse(a, b, r, s, 0, 0, TAU); x.fill(); };
const r0 = mulberry32(32), LE = Array.from({length: 130}, () => { const a = r0() * TAU, d = Math.sqrt(r0()); return {x: Math.cos(a) * d * 440, y: Math.sin(a) * d * 96, c: ['#c98a3a', '#8f5a24', '#e0a850', '#6b3d16', '#a8732e'][Math.floor(r0() * 5)], ph: r0()}; });
const scene = (x: CanvasRenderingContext2D, t: number) => {
  const g = x.createLinearGradient(0, 0, W, 700); g.addColorStop(0, '#3a2a3a'); g.addColorStop(0.5, '#6a4038'); g.addColorStop(1, '#2c2434'); x.fillStyle = g; x.fillRect(0, 0, W, H); E(x, 1560, 250, 330, 250, '#b5702f'); E(x, 1570, 240, 210, 160, '#e8a84a'); E(x, 1575, 235, 100, 80, '#ffe09a');
  x.fillStyle = '#4a2a1c'; x.fillRect(0, 810, W, 280); x.fillStyle = '#7a4a2a'; x.fillRect(0, 820, W, 50); E(x, 980, 1000, 690, 70, '#22120e');
  x.fillStyle = '#8f3f18'; x.beginPath(); x.moveTo(450, 560); x.bezierCurveTo(460, 1060, 1460, 1060, 1470, 560); x.fill(); x.fillStyle = '#d9783a'; x.beginPath(); x.moveTo(470, 590); x.bezierCurveTo(500, 940, 760, 1000, 900, 1000); x.bezierCurveTo(700, 920, 640, 780, 640, 620); x.fill(); x.fillStyle = '#ffc08a'; x.beginPath(); x.ellipse(600, 740, 26, 120, 0.12, 0, TAU); x.fill(); x.fillStyle = '#5a2410'; x.beginPath(); x.ellipse(1340, 760, 50, 180, 0.25, 0, TAU); x.fill();
  x.strokeStyle = '#a9552a'; x.lineWidth = 44; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(960 + s * 540, 640, 74, 62, 0, s > 0 ? -1.5 : 1.6, s > 0 ? 1.6 : 4.7); x.stroke(); }
  E(x, 960, 560, 520, 132, '#e08a4a'); E(x, 960, 556, 490, 116, '#5c2a12'); E(x, 960, 566, 470, 106, '#a5602a');
  for (const l of LE) { const j = Math.max(0, wave(t, 2, l.ph)) ** 3; E(x, 960 + l.x + 9 * wave(t, 1, l.ph), 566 + l.y - j * 9, 25, 12, l.c); }
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3, X = 960 + Math.cos(a) * 300, Y = 566 + Math.sin(a) * 62 - 8 * wave(t, 1, i * 0.2); E(x, X, Y + 7, 56, 24, '#8a5510'); E(x, X, Y, 56, 24, '#f6c437'); E(x, X - 8, Y - 4, 34, 12, '#fff0a0'); }
  for (let i = 0; i < 7; i++) { const q = mod(t * 2 + i * 0.37), s = Math.sin(q * Math.PI); E(x, 620 + ((i * 263) % 680), 560 + ((i * 41) % 60), 44 * s, 30 * s, '#dfa860'); E(x, 612 + ((i * 263) % 680), 550 + ((i * 41) % 60), 16 * s, 10 * s, '#fff0cc'); }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 16; j++) { const q = mod(j / 16 + t), X = 640 + i * 160 + Math.sin(q * 7 + i * 2) * 60 * q, Y = 500 - q * 470; x.fillStyle = `rgba(240,222,205,${0.3 * Math.sin(q * Math.PI)})`; x.beginPath(); x.arc(X, Y, 34 + q * 50, 0, TAU); x.fill(); }
};
export const N0032LentilPot: React.FC = () => <Cv draw={(c, t) => paint(c, t, {scene, n: 4200, len: 58, w: 19, seed: 3, jit: 22, ang: (x, y) => (y > 800 && Math.abs(x - 960) > 620 ? 0.05 : y > 440 && y < 690 && Math.abs(x - 960) < 540 ? 0.1 * Math.sin(x * 0.02) : y >= 690 && Math.abs(x - 960) < 520 ? (x - 960) / -620 * 1.1 + Math.PI / 2 : Math.sin(x * 0.004 + y * 0.003 + TAU * t) * 0.9 + 1)})} />;
