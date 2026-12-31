import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Gradasi monokrom: hanya kubah dan menara timbul dari lautan kabus yang mengalir berlapis. */
type Bl = {x: number; y: number; r: number; o: number};
const LAYERS = (() => { const r = mulberry32(56); return Array.from({length: 7}, (_, l) => { const per = 2600 + l * 180; return {per, k: 1 + (l % 2), y: 470 + l * 92, b: Array.from({length: 26}, () => ({x: r() * per, y: (r() - 0.5) * 90, r: 130 + r() * 200 + l * 14, o: 0.22 + r() * 0.34})) as Bl[]}; }); })();
const dm = (c: C, x: number, y: number, r: number) => { c.beginPath(); c.moveTo(x - r * 0.94, y + r * 3); c.lineTo(x - r * 0.94, y); c.bezierCurveTo(x - r * 1.16, y - r * 0.62, x - r * 0.56, y - r * 1.16, x, y - r * 1.56); c.bezierCurveTo(x + r * 0.56, y - r * 1.16, x + r * 1.16, y - r * 0.62, x + r * 0.94, y); c.lineTo(x + r * 0.94, y + r * 3); c.closePath(); c.fill(); c.fillRect(x - r * 0.022 - 1, y - r * 1.95, r * 0.044 + 2, r * 0.45); c.beginPath(); c.arc(x, y - r * 1.68, r * 0.06 + 1, 0, TAU); c.fill(); };
const mn = (c: C, x: number, y: number, h: number, s: number) => { c.fillRect(x - 13 * s, y - h, 26 * s, h + 500); for (const u of [0.55, 0.86]) { c.beginPath(); c.moveTo(x - 13 * s, y - h * u + 14 * s); c.lineTo(x - 25 * s, y - h * u); c.lineTo(x - 25 * s, y - h * u - 12 * s); c.lineTo(x + 25 * s, y - h * u - 12 * s); c.lineTo(x + 25 * s, y - h * u); c.lineTo(x + 13 * s, y - h * u + 14 * s); c.fill(); } c.beginPath(); c.moveTo(x - 15 * s, y - h); c.lineTo(x, y - h - 88 * s); c.lineTo(x + 15 * s, y - h); c.fill(); c.fillRect(x - 1.4 * s, y - h - 112 * s, 2.8 * s, 30 * s); };

export const K182FogDomes: React.FC = () => {
  const t = useT();
  const fog = (c: C, l: number, tone: string) => { const L = LAYERS[l]; for (const b of L.b) for (const d of [-L.per, 0]) { const x = ((b.x + L.k * t * L.per) % L.per) + d + (W - L.per) / 2 + 300, y = L.y + b.y + 10 * wave(t, 1, b.o); if (x < -b.r * 1.7 || x > W + b.r * 1.7) continue; c.save(); c.translate(x, y); c.scale(1.7, 0.5); c.fillStyle = rad(c, 0, 0, b.r, [0, `rgba(${tone},${b.o})`], [0.55, `rgba(${tone},${b.o * 0.55})`], [1, `rgba(${tone},0)`]); c.beginPath(); c.arc(0, 0, b.r, 0, TAU); c.fill(); c.restore(); } c.fillStyle = lin(c, 0, L.y - 40, 0, L.y + 190, [0, `rgba(${tone},0)`], [1, `rgba(${tone},0.6)`]); c.fillRect(0, L.y - 40, W, H); };
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#a9b4bf'], [0.34, '#d8d8d2'], [0.52, '#f8e6bd'], [1, '#e4e2dc']); c.fillRect(0, 0, W, H);
    const sy = 356; c.fillStyle = rad(c, 660, sy, 640, [0, 'rgba(255,248,220,1)'], [0.1, 'rgba(255,240,190,0.9)'], [0.4, 'rgba(255,226,160,0.35)'], [1, 'rgba(255,222,150,0)']); c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,252,236,0.95)'; c.beginPath(); c.arc(660, sy, 58, 0, TAU); c.fill();
    // bukit jauh
    for (const [k, y, a, s] of [['#c3c6c8', 470, 70, 0.7], ['#b4b9bf', 520, 56, 2.6]] as [string, number, number, number][]) { c.fillStyle = k; c.beginPath(); c.moveTo(-10, 900); for (let x = -10; x <= W + 10; x += 16) c.lineTo(x, y - a * Math.sin(x / 300 + s) - 14 * Math.sin(x / 83 + s)); c.lineTo(W + 10, 900); c.fill(); }
    fog(c, 0, '246,238,220');
    // lapisan masjid dari jauh ke dekat
    const far = '#a3abb6'; c.fillStyle = far; dm(c, 1420, 560, 44); dm(c, 1340, 580, 26); dm(c, 1500, 580, 26); mn(c, 1270, 640, 170, 0.7); mn(c, 1570, 640, 170, 0.7); dm(c, 300, 590, 34); mn(c, 366, 640, 130, 0.6); fog(c, 1, '244,236,220');
    c.fillStyle = '#818c9c'; dm(c, 860, 640, 64); dm(c, 750, 672, 36); dm(c, 970, 672, 36); mn(c, 660, 730, 250, 1); mn(c, 1060, 730, 250, 1); dm(c, 1780, 660, 44); mn(c, 1856, 740, 210, 0.86); fog(c, 2, '240,234,222'); fog(c, 3, '236,232,224');
    // cahaya fajar pada tepi kubah terdekat
    const nr = lin(c, 0, 440, 0, 940, [0, '#4d5a6e'], [1, '#6b7688']); c.fillStyle = nr; dm(c, 1370, 764, 138); dm(c, 1160, 822, 66); dm(c, 1580, 822, 66); mn(c, 1010, 900, 500, 1.7); mn(c, 1736, 900, 500, 1.7); c.fillStyle = 'rgba(255,226,166,0.6)'; for (const [x, y, r] of [[1370, 764, 138], [1160, 822, 66], [1580, 822, 66]]) { c.beginPath(); c.moveTo(x - r * 0.94, y); c.bezierCurveTo(x - r * 1.16, y - r * 0.62, x - r * 0.56, y - r * 1.16, x, y - r * 1.56); c.bezierCurveTo(x - r * 0.46, y - r * 1.12, x - r * 1.0, y - r * 0.6, x - r * 0.82, y); c.fill(); } for (const x of [1010, 1736]) c.fillRect(x - 22, 400, 7, 520);
    fog(c, 4, '238,234,226'); c.fillStyle = '#5b6678'; dm(c, 260, 900, 74); mn(c, 410, 960, 300, 1.2); mn(c, 110, 960, 300, 1.2); fog(c, 5, '240,236,228'); 
    // burung
    for (let i = 0; i < 9; i++) { const u = fr(t + i * 0.021), x = -60 + u * (W + 120), y = 250 + (i % 2 ? i * 9 : -i * 8) + 50 * Math.sin(u * TAU), f = 11 * wave(t, 11, i * 0.17), o = Math.min(1, u * 9, (1 - u) * 9); c.strokeStyle = `rgba(77,90,110,${0.85 * o})`; c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 20, y - f); c.quadraticCurveTo(x - 7, y - 6, x, y); c.quadraticCurveTo(x + 7, y - 6, x + 20, y - f); c.stroke(); }
    fog(c, 6, '246,243,236');
  }} /></AbsoluteFill>;
};
