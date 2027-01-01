import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {al, Bike, Ctx, Cv, mix, mod, rnd, S, sh} from './kit1720';

/** Impasto musim luruh: sapuan berus tebal membentuk taman, daun berpusar mengelilingi basikal. */
const dab = (c: Ctx, x: number, y: number, a: number, l: number, w: number, k: string) => { c.save(); c.translate(x, y); c.rotate(a); c.lineCap = 'round'; c.strokeStyle = sh(k, -0.16); c.lineWidth = w; c.beginPath(); c.moveTo(-l / 2, w * 0.14); c.lineTo(l / 2, w * 0.14); c.stroke(); c.strokeStyle = k; c.lineWidth = w * 0.8; c.beginPath(); c.moveTo(-l / 2, 0); c.lineTo(l / 2, 0); c.stroke(); c.strokeStyle = al(sh(k, 0.4), 0.55); c.lineWidth = w * 0.13; for (const o of [-0.24, 0.04]) { c.beginPath(); c.moveTo(-l * 0.42, w * o); c.lineTo(l * 0.36, w * o); c.stroke(); } c.restore(); };
const LF = ['#e2571e', '#f08a24', '#c92f1f', '#f6b734', '#a8281c', '#ffcf57'];
const back = (c: Ctx, t: number) => {
  c.fillStyle = '#f2c98a'; c.fillRect(0, 0, 1920, 1080);
  rnd(11, 330, (r) => { const x = r() * 1960 - 20, y = r() * 660, k = mix(mix('#8fb7c9', '#f7dca0', y / 620), '#ffffff', r() * 0.25); dab(c, x, y, -0.12 + r() * 0.24, 90 + r() * 80, 26 + r() * 12, k); });
  rnd(12, 240, (r) => { const x = r() * 1960 - 20, d = r(), y = 600 - (1 - d) * (110 + 60 * Math.sin(x / 170)); dab(c, x, y, 1.2 + r() * 0.6, 46, 24, mix(['#c98a3a', '#b5622c', '#d9a548', '#8d8f4a'][Math.floor(r() * 4)], '#dfc08c', 0.35)); });
  rnd(13, 420, (r, i) => { const v = i / 420, y = 640 + v * 460, x = r() * 2000 - 40, path = Math.abs(x - (980 + (y - 640) * 0.5)) < 130 + (y - 640) * 1.1; dab(c, x, y, path ? 0.05 : r() * 0.5 - 0.25, 70 + v * 70, 20 + v * 24, path ? mix('#d9a877', '#b57a52', r()) : mix(['#a3752a', '#c9762a', '#8a7a2e', '#d99a35'][i % 4], '#5e3a1a', r() * 0.3)); });
  for (let j = 0; j < 3; j++) { const X = [330, 60, 1720][j], w = [120, 70, 62][j], B = [890, 760, 740][j]; rnd(20 + j, 90 - j * 22, (r) => { const q = r(); dab(c, X + (r() - 0.5) * w * (1 + 0.7 * q ** 6), 40 + q * (B - 40), 1.5 + r() * 0.16, 110, 24, mix(['#5d3724', '#7a4a2e', '#41261b', '#94643f'][Math.floor(r() * 4)], '#b98a5a', j * 0.14)); }); }
  rnd(30, 5, (r, i) => { for (let k = 0; k < 9; k++) dab(c, 330 + (k * 62) * (i % 2 ? -0.8 : 1), 330 - i * 46 - k * 20, i % 2 ? 0.34 : -0.34, 78, 30 - k * 2.4, ['#5d3724', '#7a4a2e'][k % 2]); });
  rnd(31, 560, (r, i) => { const a = r() * TAU, q = Math.sqrt(r()), big = i < 380, cx = big ? 400 : i % 2 ? 40 : 1740, cy = big ? 110 : 150, x = cx + Math.cos(a) * q * (big ? 560 : 260), y = cy + Math.sin(a) * q * (big ? 235 : 220), s = wave(t, 2, mod(x / 900 + y / 1300)); dab(c, x + 5 * s, y + 3 * s, a * 3 + 0.2 * s, 40 + r() * 22, 23 + r() * 9, LF[Math.floor(r() * 6)]); });
};
const leaf = (c: Ctx, x: number, y: number, a: number, f: number, s: number, k: string) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s * f); c.fillStyle = k; c.beginPath(); c.moveTo(0, -24); c.bezierCurveTo(22, -14, 19, 15, 0, 27); c.bezierCurveTo(-19, 15, -22, -14, 0, -24); c.fill(); c.strokeStyle = sh(k, 0.42); c.lineWidth = 3.4; c.beginPath(); c.moveTo(-3, -14); c.quadraticCurveTo(-9, 2, -4, 15); c.stroke(); c.strokeStyle = sh(k, -0.35); c.lineWidth = 2.6; c.beginPath(); c.moveTo(0, -20); c.lineTo(0, 38); c.stroke(); c.restore(); };
const swirl = (front: boolean) => (c: Ctx, t: number) => {
  if (front) rnd(50, 150, (r, i) => { const x = r() * 1960 - 20, y = 900 + r() * 190; dab(c, x, y, r() * 3, 30 + r() * 20, 18 + r() * 10, LF[i % 6]); });
  rnd(44, 96, (r, i) => { const n = 1 + (i % 2), a = TAU * (t * n + r()), rx = 320 + r() * 380, ry = 60 + r() * 60, z = Math.sin(a), h = r(); if (z > 0 !== front) return; const x = 940 + rx * Math.cos(a), y = 690 - h * 420 + ry * z + 130 * h * Math.cos(a) + 24 * wave(t, 3, r()); leaf(c, x, y, a * 2 + r() * 6, 0.35 + 0.65 * Math.abs(wave(t, 3, r())), 0.85 + 0.4 * z + r() * 0.35, LF[i % 6]); });
  rnd(45, 34, (r, i) => { if (i % 2 !== (front ? 1 : 0)) return; const q = mod(r() + t * (1 + (i % 3 === 0 ? 1 : 0))); leaf(c, r() * 1900 + 70 * wave(t, 2, r()), q * 1140 - 30, TAU * (t * 2 + r()), 0.4 + 0.6 * Math.abs(wave(t, 4, r())), 0.7 + r() * 0.5, LF[i % 6]); });
};
export const P0936AutumnLeafPath: React.FC = () => { const t = useT(); return <AbsoluteFill><Cv draw={back} s={1} /><Cv draw={swirl(false)} /><S bg="transparent"><ellipse cx={960} cy={925} rx={400} ry={20} fill="#4a2413" opacity={0.5} /><Bike x={940} y={920} s={1.75} rot={-3} kind="city" a={8 * wave(t, 1)} k={36} n={18} deep={9} fender="#7a2a1a" c={{f: '#1f6b73', f2: '#2f8a8f', tire: '#2b1a14', rim: '#f2ddb0', sp: '#d9c49a', seat: '#7a3a1c', bar: '#7a3a1c', metal: '#d9c49a'}} /></S><Cv draw={swirl(true)} /></AbsoluteFill>; };
