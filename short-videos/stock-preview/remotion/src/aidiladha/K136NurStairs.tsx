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

/** Cukil kayu: gunung batu dengan tangga berliku, titik lampu mendaki ke mulut gua. */
const PK = [1290, 170];
const ridgeY = (x: number) => { const d = (x - PK[0]) / 100, a = Math.abs(d); return PK[1] + a * (d < 0 ? 104 : 128) - 34 * Math.sin(d * 1.9 + 0.5) * Math.min(1, a / 2) + 14 * Math.sin(d * 5.3); };
const CUT = (() => { const r = mulberry32(37), o: {x: number; y: number; l: number; a: number; w: number; k: number}[] = []; for (let i = 0; i < 1500; i++) { const x = 260 + r() * 1720, top = ridgeY(x), y = top + 14 + Math.pow(r(), 1.15) * (1120 - top), d = (x - PK[0]) / 700, side = x < PK[0] + 60 * Math.sin(y / 90) - (y - 170) * 0.12; o.push({x, y, l: 20 + r() * 52, a: side ? 2.25 + d * 0.25 + (r() - 0.5) * 0.35 : 0.85 + d * 0.2 + (r() - 0.5) * 0.35, w: 1.5 + r() * 5 * (side ? 1.15 : 0.5), k: side ? 1 : 0}); } return o; })();
const STEP = (() => { const p: number[][] = [[690, 1060], [980, 1000], [1120, 920], [960, 852], [1050, 776], [1230, 716], [1120, 642], [1180, 570], [1310, 512], [1228, 444], [1262, 384], [1330, 336]], o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const n = Math.round(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) / 15); for (let q = 0; q < n; q++) { const u = q / n; o.push([p[i][0] + (p[i + 1][0] - p[i][0]) * u, p[i][1] + (p[i + 1][1] - p[i][1]) * u + 9 * Math.sin(u * Math.PI)]); } } o.push(p[p.length - 1]); return o; })();
const STAR = (() => { const r = mulberry32(6); return Array.from({length: 90}, () => ({x: r() * W, y: r() * 700, s: 3 + r() * 8, p: r()})); })();
const gouge = (c: C, x: number, y: number, l: number, a: number, w: number) => { const dx = Math.cos(a), dy = Math.sin(a), nx = -dy * w, ny = dx * w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * l * 0.35 + nx, y + dy * l * 0.35 + ny, x + dx * l, y + dy * l); c.quadraticCurveTo(x + dx * l * 0.35 - nx, y + dy * l * 0.35 - ny, x, y); c.fill(); };

export const K136NurStairs: React.FC = () => {
  const t = useT(), INK = '#12162b', PAP = '#e8e0cb', OR = '#f0843c', BL = '#3f6f9c';
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = INK; c.fillRect(0, 0, W, H);
    // langit: alur melengkung mengelilingi puncak, mengalir
    c.fillStyle = BL; for (let q = 0; q < 26; q++) { const R = 250 + q * 62, n = Math.round(R / 24), off = (q % 2 ? 1 : -1) * t * 2; for (let i = 0; i < n; i++) { const a = -((i + fr(off)) / n) * Math.PI * 1.25 + 0.4, x = PK[0] + Math.cos(a) * R * 1.12, y = 330 + Math.sin(a) * R; if (y > 820 || x < -40 || x > W + 40) continue; gouge(c, x, y, 34 + (q * 7) % 16, a - Math.PI / 2, (2.2 + (q % 4) * 0.9) * Math.min(1, (i + fr(off)) * 0.8, (n - i - fr(off)) * 0.8)); } }
    c.fillStyle = PAP; for (const s of STAR) { const k = s.s * (0.6 + 0.4 * wave(t, 2 + Math.floor(s.p * 3), s.p)); if (s.y > ridgeY(s.x) - 30 && s.x > 600) continue; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, r = i % 2 ? k * 0.3 : k; c.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r); } c.fill(); }
    // cahaya gua memancar
    c.save(); c.translate(1348, 318); for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU + (TAU * t * 2) / 26, l = 190 + (i % 2) * 70 + 22 * wave(t, 2, (i % 2) / 2); c.fillStyle = i % 2 ? OR : '#f6b25c'; gouge(c, Math.cos(a) * 74, Math.sin(a) * 74, l * 0.72, a, 5); } c.restore();
    // jisim gunung
    c.fillStyle = INK; c.beginPath(); c.moveTo(-20, 1100); for (let x = 200; x <= W + 20; x += 10) c.lineTo(x, Math.min(1100, ridgeY(x))); c.lineTo(W + 20, 1100); c.fill();
    c.strokeStyle = PAP; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); for (let x = 420; x <= W + 20; x += 10) { const y = ridgeY(x); x === 420 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    const near = (x: number, y: number) => STEP.some((s) => Math.abs(s[0] - x) < 30 && Math.abs(s[1] - y) < 24);
    for (const g of CUT) { if (g.y > 1100 || near(g.x + Math.cos(g.a) * g.l * 0.5, g.y + Math.sin(g.a) * g.l * 0.5)) continue; const gl = pulse(t, fr((1080 - g.y) / 1000), 0.12); c.fillStyle = g.k ? (gl > 0.35 && g.w > 4 ? OR : PAP) : BL; gouge(c, g.x, g.y, g.l, g.a, g.w * (g.k ? 0.85 : 0.9)); }
    // batu besar
    for (const [x, y, s] of [[820, 930, 1.1], [1420, 700, 1], [1560, 860, 1.5], [1080, 540, 0.7], [1490, 520, 0.8]]) { poly(c, INK, [x - 52 * s, y + 30 * s], [x - 40 * s, y - 24 * s], [x + 6 * s, y - 44 * s], [x + 50 * s, y - 12 * s], [x + 56 * s, y + 32 * s]); c.fillStyle = PAP; for (let i = 0; i < 6; i++) gouge(c, x - 34 * s + i * 7 * s, y - 18 * s + i * 3, 34 * s, 1.9, 3.4 * s); c.strokeStyle = PAP; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - 52 * s, y + 30 * s); c.lineTo(x - 40 * s, y - 24 * s); c.lineTo(x + 6 * s, y - 44 * s); c.lineTo(x + 50 * s, y - 12 * s); c.stroke(); }
    // mulut gua
    c.fillStyle = '#ffd98c'; c.beginPath(); c.moveTo(1300, 356); c.lineTo(1312, 300); c.lineTo(1350, 268); c.lineTo(1392, 300); c.lineTo(1400, 356); c.fill(); c.fillStyle = OR; c.beginPath(); c.moveTo(1316, 356); c.lineTo(1326, 312); c.lineTo(1350, 290); c.lineTo(1378, 312); c.lineTo(1384, 356); c.fill(); c.fillStyle = INK; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) gouge(c, 1350 + s * (54 + i * 9), 356 - i * 20, 34, s < 0 ? -1.1 : -2, 4);
    // tangga dan lampu mendaki
    STEP.forEach(([x, y], i) => { const w = 17 + (y - 330) * 0.016; c.fillStyle = INK; c.fillRect(x - w - 5, y - 6, w * 2 + 10, 15); c.fillStyle = PAP; c.fillRect(x - w, y - 2, w * 2, 6.4); if (i % 4 === 0) { c.fillStyle = BL; c.fillRect(x + w + 2, y - 20, 3.4, 22); } });
    for (let i = 0; i < 15; i++) { const u = fr(i / 15 + t / 15 * 3), q = u * (STEP.length - 1), k = Math.floor(q), a = STEP[k], b = STEP[Math.min(STEP.length - 1, k + 1)], x = a[0] + (b[0] - a[0]) * (q - k), y = a[1] + (b[1] - a[1]) * (q - k) - 22, s = Math.min(1, u * 14, (1 - u) * 14); if (s <= 0) continue; c.fillStyle = OR; for (let g = 0; g < 10; g++) { const an = (g / 10) * TAU + t * TAU; gouge(c, x + Math.cos(an) * 15 * s, y + Math.sin(an) * 15 * s, 15 * s, an, 2.6 * s); } c.fillStyle = '#ffe2a2'; c.beginPath(); c.arc(x, y, 10 * s, 0, TAU); c.fill(); }
    // kota kecil di kaki kiri
    c.fillStyle = INK; c.fillRect(-10, 930, 700, 170); for (let i = 0; i < 15; i++) { const x = i * 46 - 12, h = 44 + ((i * 37) % 62); c.fillStyle = INK; c.fillRect(x, 960 - h, 44, h + 160); c.strokeStyle = PAP; c.lineWidth = 3; c.strokeRect(x, 960 - h, 44, h + 170); c.fillStyle = PAP; for (let k = 0; k < 4; k++) gouge(c, x + 33 + (k % 2) * 5, 966 - h + k * 26, 24, 1.57, 2.2); for (let k = 0; k < 3; k++) { c.fillStyle = Math.max(0, wave(t, 1, i * 0.23 + k * 0.4)) > 0.12 ? OR : BL; c.fillRect(x + 9, 974 - h + k * 34, 11, 17); } }
    c.strokeStyle = PAP; c.lineWidth = 16; c.strokeRect(8, 8, W - 16, H - 16);
  }} /></AbsoluteFill>;
};
