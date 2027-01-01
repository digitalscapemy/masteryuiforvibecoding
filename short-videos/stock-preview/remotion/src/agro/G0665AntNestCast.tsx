import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas 3D: terowong dan kebuk sarang sebagai bola/cakera logam, diputar 360 darjah penuh. */
const r = mulberry32(15), SH: number[][] = [], CHM: number[][] = [];
[0, 1, 2, 3, 4].forEach((k) => { let a = r() * TAU, q = 14 + k * 20, x = Math.cos(a) * q, z = Math.sin(a) * q, tw = 0.16 + r() * 0.1; const n = 150 - k * 14; for (let i = 0; i < n; i++) { const y = i * 4.7; a += tw * (k % 2 ? 1 : -1) * 0.22; q += (r() - 0.36) * 2.8; x = Math.cos(a) * q; z = Math.sin(a) * q; SH.push([x, y, z, 13 - i * 0.03 + r() * 1.2]); if (i > 12 && i % (15 + k * 2) === 3) { const b = a + (r() - 0.5) * 2, L = 46 + r() * 60; for (let j = 1; j < 14; j++) SH.push([x + (Math.cos(b) * L * j) / 14, y + j * 0.6, z + (Math.sin(b) * L * j) / 14, 9.5]); CHM.push([x + Math.cos(b) * (L + 22), y + 9, z + Math.sin(b) * (L + 22), 36 + r() * 26, 11 + r() * 6]); } } });
const PT = [...SH.map((s) => [...s, 0]), ...CHM.flatMap((c) => R(64, (i) => { const a = i * 2.4, q = Math.sqrt(i / 64) * c[3]; return [c[0] + Math.cos(a) * q, c[1] + 3 * Math.sin(i), c[2] + Math.sin(a) * q, c[4] + 3, 0]; }))];
export const G0665AntNestCast: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g = c.createRadialGradient(960, 420, 40, 960, 500, 1050); g.addColorStop(0, '#3a4450'); g.addColorStop(0.45, '#171c23'); g.addColorStop(1, '#050608'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (const s of [-1, 1]) { const b = c.createLinearGradient(960 + s * 340, 0, 960 + s * 60, 700); b.addColorStop(0, s > 0 ? 'rgba(160,210,255,.16)' : 'rgba(255,210,160,.14)'); b.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = b; c.beginPath(); c.moveTo(960 + s * 360, -10); c.lineTo(960 + s * 260, -10); c.lineTo(960 - s * 260, 960); c.lineTo(960 + s * 420, 960); c.fill(); }
    // alas
    c.fillStyle = '#0b0d11'; c.beginPath(); c.ellipse(960, 985, 420, 62, 0, 0, TAU); c.fill(); const p = c.createLinearGradient(700, 0, 1220, 0); p.addColorStop(0, '#15181e'); p.addColorStop(0.4, '#4b5563'); p.addColorStop(1, '#0d0f13'); c.fillStyle = p; c.fillRect(730, 930, 460, 56); c.beginPath(); c.ellipse(960, 986, 230, 32, 0, 0, TAU); c.fill(); c.fillStyle = '#2a313b'; c.beginPath(); c.ellipse(960, 930, 230, 32, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(220,235,250,.5)'; c.lineWidth = 3; c.beginPath(); c.ellipse(960, 930, 230, 32, 0, 0.3, Math.PI - 0.3); c.stroke();
    c.strokeStyle = '#8d99a8'; c.lineWidth = 9; c.beginPath(); c.moveTo(960, 930); c.lineTo(960, 820); c.stroke();
    const ca = Math.cos(TAU * t), sa = Math.sin(TAU * t), q = PT.map((v) => { const x = v[0] * ca - v[2] * sa, z = v[0] * sa + v[2] * ca, f = 1 + z / 1500; return [960 + x * f * 1.28, 860 - v[1] * 1.12 + z * 0.2, z, v[3] * f * 1.3]; }).sort((a, b) => a[2] - b[2]);
    for (const [x, y, z, s] of q) { const d = Math.min(1, Math.max(0, 0.5 + z / 360)), nx = Math.min(1, Math.max(-1, (x - 960) / 260)); const e = c.createRadialGradient(x - s * 0.38, y - s * 0.45, s * 0.08, x, y, s * 1.05), L = mix(34, 74, d); e.addColorStop(0, `hsl(${nx > 0 ? 208 : 34},${Math.abs(nx) * 40}%,${Math.min(98, L + 36)}%)`); e.addColorStop(0.35, `hsl(212,12%,${L}%)`); e.addColorStop(0.72, `hsl(218,18%,${L * 0.3}%)`); e.addColorStop(1, `hsl(208,26%,${L * 0.72}%)`); c.fillStyle = e; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); }
    // kilauan
    for (let i = 0; i < 12; i++) { const v = PT[(i * 131) % PT.length], x = v[0] * ca - v[2] * sa, z = v[0] * sa + v[2] * ca, k = Math.max(0, wave(t, 3, i * 0.19)) ** 3 * (z > 0 ? 1 : 0) * 24, X = 960 + x * 1.28 - 6, Y = 860 - v[1] * 1.12 + z * 0.2 - 7; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(X, Y - k); c.lineTo(X + k * 0.1, Y - k * 0.1); c.lineTo(X + k, Y); c.lineTo(X + k * 0.1, Y + k * 0.1); c.lineTo(X, Y + k); c.lineTo(X - k * 0.1, Y + k * 0.1); c.lineTo(X - k, Y); c.lineTo(X - k * 0.1, Y - k * 0.1); c.fill(); }
  }} />;
};
