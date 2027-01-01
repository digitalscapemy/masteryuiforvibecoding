import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const r = mulberry32(663);
const ST = Array.from({length: 620}, () => [r() ** 0.7 * 1500 + 20, r() * TAU, 0.8 + r() * 2.2, r(), Math.floor(r() * 3)]);
const EM = Array.from({length: 40}, () => [r(), r() * 2 - 1, r()]);
/** Buai berayun antara dua pokok pain di bawah putaran bintang dan api lampu perkhemahan. */
export const N0663HammockPines: React.FC = () => {
  const t = useT();
  const sw = wave(t, 2) * 46, fl = 0.85 + 0.1 * wave(t, 11) + 0.05 * wave(t, 23);
  const draw = (c: CanvasRenderingContext2D) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070c26'); g.addColorStop(0.55, '#1f2a66'); g.addColorStop(0.8, '#5a4a8c'); g.addColorStop(1, '#d98a6a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.lineCap = 'round'; ST.forEach(([q, a, s, p, k]) => { const A = a + (TAU / 1) * 0 + 0.0, L = 0.16; for (let j = 0; j < 1; j++) { c.strokeStyle = ['rgba(255,255,255,', 'rgba(180,205,255,', 'rgba(255,225,180,'][k] + (0.3 + 0.5 * p) + ')'; c.lineWidth = s; const th = A + TAU * t * (q > 0 ? 1 : 1) / 1; c.beginPath(); c.arc(960, 250, q, th, th + L); c.stroke(); } }); c.fillStyle = '#fff'; c.beginPath(); c.arc(960, 250, 5, 0, TAU); c.fill();
    c.fillStyle = '#2b2a60'; c.beginPath(); c.moveTo(0, H); [[0, 760], [260, 600], [480, 720], [760, 560], [1060, 730], [1330, 590], [1600, 720], [1920, 610]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W, H); c.fill();
    c.fillStyle = '#17183e'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 24) c.lineTo(x, 800 - (x % 48 ? 0 : 50 + ((x * 7) % 60))); c.lineTo(W, H); c.fill();
    const lg = c.createRadialGradient(960, 950, 10, 960, 950, 560); lg.addColorStop(0, `rgba(255,190,100,${0.75 * fl})`); lg.addColorStop(1, 'rgba(255,160,80,0)'); c.fillStyle = '#0e1130'; c.fillRect(0, 900, W, 180); c.fillStyle = lg; c.fillRect(0, 300, W, H);
    [[420, 1], [1500, -1]].forEach(([x, s]) => { c.fillStyle = '#120d20'; c.beginPath(); c.moveTo(x - 46, H); c.lineTo(x - 22, -20); c.lineTo(x + 22, -20); c.lineTo(x + 46, H); c.fill(); c.fillStyle = `rgba(255,170,90,${0.28 * fl})`; c.beginPath(); c.moveTo(x + s * 22, 500); c.lineTo(x + s * 46, H); c.lineTo(x + s * 30, H); c.fill(); for (let i = 0; i < 9; i++) for (const d of [-1, 1]) { const y = 20 + i * 52, l = 90 + i * 27, b = Math.sin(TAU * (t * 2 + i * 0.1 + (d > 0 ? 0.3 : 0))) * 7; c.fillStyle = i % 2 ? '#1b2c4e' : '#14213e'; c.beginPath(); c.moveTo(x, y - 20); c.quadraticCurveTo(x + d * l * 0.6, y - 10, x + d * l, y + 60 + b); for (let k = 8; k >= 0; k--) c.lineTo(x + (d * l * k) / 9, y + 30 + (k % 2) * 34 + b * (k / 9)); c.fill(); } });
    const cy = 760, mx = 960 + sw; c.strokeStyle = '#e9d6b0'; c.lineWidth = 5; for (const [x, s] of [[442, 1], [1478, -1]]) for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(x, 560); c.lineTo(mx - s * 330, 650 + k * 16); c.stroke(); }
    const ham = (o: number, col: string) => { c.fillStyle = col; c.beginPath(); c.moveTo(mx - 334, 644 + o); c.quadraticCurveTo(mx + sw * 0.5, cy + 130 + o, mx + 334, 644 + o); c.lineTo(mx + 334, 720); c.quadraticCurveTo(mx + sw * 0.6, cy + 250, mx - 334, 720); c.fill(); }; ham(-30, '#7a2f3c'); ham(14, '#e0684a'); c.strokeStyle = '#ffd08a'; c.lineWidth = 9; for (const o of [34, 62]) { c.beginPath(); c.moveTo(mx - 330, 646 + o * 0.7); c.quadraticCurveTo(mx + sw * 0.55, cy + 130 + o * 1.5, mx + 330, 646 + o * 0.7); c.stroke(); } c.fillStyle = '#f6ead0'; c.beginPath(); c.ellipse(mx - 190, 706, 82, 36, 0.35, 0, TAU); c.fill(); for (let i = 0; i < 24; i++) { const u = (i + 0.5) / 24, X = mx - 320 + u * 640, Y = 716 + (1 - (2 * u - 1) ** 2) * 126; c.strokeStyle = '#ffd08a'; c.lineWidth = 4; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + sw * 0.2 + Math.sin(i + TAU * t * 4) * 3, Y + 30); c.stroke(); }
    c.fillStyle = '#2a2030'; c.fillRect(930, 1000, 60, 16); c.fillRect(936, 916, 48, 12); c.strokeStyle = '#2a2030'; c.lineWidth = 7; c.beginPath(); c.arc(960, 918, 34, Math.PI, 0); c.stroke(); c.fillStyle = `rgba(255,222,150,${0.65 + 0.3 * fl})`; c.fillRect(938, 928, 44, 72); c.fillStyle = '#fff6d8'; c.beginPath(); c.ellipse(960, 970, 10, 22 * fl, 0, 0, TAU); c.fill();
    EM.forEach(([p, x, k]) => { const u = md(p + t * 2); c.fillStyle = `rgba(210,255,140,${Math.sin(Math.PI * u) * (0.5 + 0.5 * Math.sin(TAU * (t * 5 + k)))})`; c.beginPath(); c.arc(960 + x * 820 + Math.sin(TAU * (u + k)) * 50, 960 - u * 240 * k, 5, 0, TAU); c.fill(); });
  };
  return (
    <AbsoluteFill style={{background: '#0b1230'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
