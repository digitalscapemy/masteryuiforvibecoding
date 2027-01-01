import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0286TeparyMonsoon: React.FC = () => {
  const t = useT(), q = fr(t + 0.3), cx = -520 + ss(0, 0.62, q) * 2900;
  const grain = useMemo(() => { const r = mulberry32(31); return [R(2400).map(() => [r() * W, r() * H, r()]), 0] as const; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#e6bd8a'; g.fillRect(0, 0, W, H); const poly = (p: number[][], c: string) => { g.fillStyle = c; g.beginPath(); p.forEach((a, i) => (i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1]))); g.closePath(); g.fill(); };
    poly([[0, 640], [0, 500], [180, 500], [210, 440], [470, 440], [500, 560], [700, 560], [720, 620], [1100, 620], [1120, 520], [1420, 520], [1440, 580], [1700, 580], [1730, 460], [1920, 460], [1920, 640]], '#c9744a'); poly([[0, 640], [0, 560], [190, 560], [220, 500], [460, 500], [490, 600], [1120, 640], [1140, 580], [1400, 580], [1430, 620], [1730, 620], [1750, 540], [1920, 540], [1920, 640]], '#a9533a'); g.fillStyle = '#d99a62'; g.fillRect(0, 636, W, 444);
    const wet = (x: number) => { const a = (cx - x) / 2900, p = q > 0.62 ? 1 : ss(0, 0.06, a); return p * (1 - ss(0.86, 1, q)); };
    for (let x = 0; x < W; x += 20) { const w = wet(x); if (w > 0) { g.fillStyle = `rgba(122,62,42,${w * 0.75})`; g.fillRect(x, 640, 21, 440); } }
    g.fillStyle = '#1d1a1a'; for (let y = 690; y < 1080; y += 78) for (let x = -20; x < W; x += 60) { g.fillStyle = 'rgba(110,52,34,.5)'; g.beginPath(); g.ellipse(x + ((y / 78) % 2) * 30, y, 26, 5, 0, 0, TAU); g.fill(); }
    g.save(); g.translate(1620, 220); g.rotate(t * TAU / 8 * 2); g.lineWidth = 11; g.strokeStyle = '#1d1a1a'; for (let i = 0; i < 16; i++) { g.rotate(TAU / 16); g.beginPath(); g.moveTo(112, 0); i % 2 ? g.lineTo(176, 0) : (g.lineTo(140, 15), g.lineTo(166, -15), g.lineTo(190, 0)); g.stroke(); } g.restore(); g.lineWidth = 12; g.beginPath(); for (let a = 0; a < 24; a += 0.1) g.lineTo(1620 + Math.cos(a) * a * 3.7, 220 + Math.sin(a) * a * 3.7); g.strokeStyle = '#c23b28'; g.stroke(); g.strokeStyle = '#1d1a1a'; g.beginPath(); g.arc(1620, 220, 98, 0, TAU); g.stroke();
    for (let i = 0; i < 9; i++) { const x = 90 + i * 132, y = 790 + (i % 3) * 100, a = Math.max(0, (cx - x) / 2900 - 0.05), gr = (q > 0.62 ? ss(0.0, 0.26, a + (q - 0.62)) : ss(0, 0.26, a)) * (1 - ss(0.88, 1, q)); if (gr <= 0.01) continue; const h = 210 * gr, sw = wave(t, 2, i * 0.13) * 10 * gr; g.strokeStyle = '#2f7a4a'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 16, y - h / 2, x + sw, y - h); g.stroke(); for (let j = 0; j < 4; j++) { const u = (j + 1) / 4, k = ss(u * 0.7, u * 0.7 + 0.3, gr); if (k <= 0) continue; for (const m of [-1, 1]) { const X = x + sw * u, Y = y - h * u; poly([[X, Y], [X + m * 22 * k, Y - 30 * k], [X + m * 64 * k, Y - 26 * k], [X + m * 40 * k, Y - 2 * k]], j % 2 ? '#3f9a5c' : '#247048'); } } for (let j = 0; j < 3; j++) { const k = ss(0.75, 1, gr); g.fillStyle = ['#f6ead0', '#8a4a2c', '#1d1a1a'][j]; g.beginPath(); g.ellipse(x - 30 + j * 32, y + 24, 14 * k, 9 * k, 0.4, 0, TAU); g.fill(); } }
    for (let s = 0; s < 3; s++) for (let i = 0; i < 5; i++) { const y = 210 - s * 46, x = cx + (i - 2) * 110 + s * 54; if (s + i > 5) continue; g.fillStyle = ['#2b8f96', '#1f6f80', '#8fd0c8'][s]; g.beginPath(); g.arc(x, y + 40, 76, Math.PI, 0); g.fill(); g.strokeStyle = '#1d1a1a'; g.lineWidth = 9; g.beginPath(); g.arc(x, y + 40, 76, Math.PI, 0); g.stroke(); } g.beginPath(); g.moveTo(cx - 300, 252); g.lineTo(cx + 300, 252); g.stroke();
    for (let i = 0; i < 26; i++) { const x = cx - 285 + i * 23, o = fr(t * 9 + i * 0.37); g.strokeStyle = i % 3 ? '#1f6f80' : '#f6ead0'; g.lineWidth = 7; for (let y = 276 + o * 70 - 70; y < 900; y += 70) { if (y < 262) continue; g.beginPath(); g.moveTo(x - (y - 260) * 0.12, y); g.lineTo(x - (y - 220) * 0.12, y + 38); g.stroke(); } } const zz = pulse(q, 0.3, 0.02) + pulse(q, 0.42, 0.016); if (zz > 0.15) { g.globalAlpha = Math.min(1, zz * 1.4); g.strokeStyle = '#fff3cf'; g.lineWidth = 13; g.beginPath(); g.moveTo(cx - 40, 256); g.lineTo(cx + 30, 380); g.lineTo(cx - 36, 420); g.lineTo(cx + 40, 620); g.stroke(); g.globalAlpha = 1; }
    for (const [x, y, k] of grain[0]) { g.fillStyle = k > 0.6 ? 'rgba(255,240,210,.4)' : k > 0.3 ? 'rgba(90,40,24,.3)' : 'rgba(200,120,70,.5)'; g.fillRect(x, y, 2.5 + k * 2, 2.5 + k * 2); }
  };
  return <Cv draw={draw} />;
};
