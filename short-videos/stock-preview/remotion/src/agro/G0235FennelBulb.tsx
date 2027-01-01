import React, {useLayoutEffect, useRef} from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0235FennelBulb: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#eaf3dc'); b.addColorStop(1, '#cfe3c2'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    g.fillStyle = '#dcebcb'; g.beginPath(); g.arc(1300, 470, 420, 0, TAU); g.fill(); g.lineCap = 'round';
    const lv: [Path2D, string, number][] = [[new Path2D(), '#4f8a4a', 7], [new Path2D(), '#5f9f52', 4], [new Path2D(), '#72b35c', 2.4], [new Path2D(), '#8cc76c', 1.5]], tips: number[][] = [];
    const br = (x: number, y: number, a: number, L: number, d: number, sd: number) => { const n = d === 3 ? 4 : 7, p = lv[d][0]; p.moveTo(x, y); let X = x, Y = y, A = a; for (let i = 1; i <= n; i++) { A += wave(t, 1, sd * 0.11 - i * 0.04 - d * 0.08) * 0.022 * (d + 1) + Math.sin(sd * 7 + d) * 0.035; X += Math.cos(A) * L / n; Y += Math.sin(A) * L / n; p.lineTo(X, Y); if (d < 3 && i > 1) for (const s of [-1, 1]) br(X, Y, A + s * (0.72 - i * 0.03), L * (d === 2 ? 0.34 : 0.4) * (1.15 - i / n * 0.6), d + 1, sd + i * 1.7 + s); } if (d === 1) tips.push([X, Y]); };
    R(6).forEach((i) => br(1300 + (i - 2.5) * 26, 640, -Math.PI / 2 + (i - 2.5) * 0.25, 400 + (i % 2) * 70 - Math.abs(i - 2.5) * 30, 0, i * 3.3));
    for (let i = 3; i >= 0; i--) { g.strokeStyle = lv[i][1]; g.lineWidth = lv[i][2]; g.stroke(lv[i][0]); }
    R(6).forEach((i) => { g.strokeStyle = '#a9d08a'; g.lineWidth = 30 - Math.abs(i - 2.5) * 4; g.beginPath(); g.moveTo(1300 + (i - 2.5) * 34, 800); g.quadraticCurveTo(1300 + (i - 2.5) * 32, 720, 1300 + (i - 2.5) * 26, 640); g.stroke(); });
    g.fillStyle = 'rgba(70,110,60,.22)'; g.beginPath(); g.ellipse(1310, 1010, 250, 24, 0, 0, TAU); g.fill();
    const lay = [[0, 210], [-46, 172], [50, 168], [-10, 126], [20, 78]]; lay.forEach(([dx, w], i) => { const q = g.createLinearGradient(1300 + dx - w, 0, 1300 + dx + w, 0); q.addColorStop(0, '#c5dca4'); q.addColorStop(0.35, '#fdfff4'); q.addColorStop(0.7, '#eef6dc'); q.addColorStop(1, '#a5c585'); g.fillStyle = q; g.strokeStyle = '#6a9a5a'; g.lineWidth = 3.5; const y0 = 740 + i * 12, y1 = 1006 - i * 4, B = 1 + wave(t, 1, i * 0.1) * 0.012; g.beginPath(); g.moveTo(1300 + dx - w * 0.42, y0); g.bezierCurveTo(1300 + dx - w * 1.15 * B, y0 + 70, 1300 + dx - w * 1.1, y1, 1300 + dx * 0.4, y1); g.bezierCurveTo(1300 + dx + w * 1.1, y1, 1300 + dx + w * 1.15 * B, y0 + 70, 1300 + dx + w * 0.42, y0); g.quadraticCurveTo(1300 + dx, y0 + 46, 1300 + dx - w * 0.42, y0); g.fill(); g.stroke(); g.strokeStyle = 'rgba(106,154,90,.4)'; g.lineWidth = 2; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(1300 + dx + k * w * 0.11, y0 + 34); g.quadraticCurveTo(1300 + dx + k * w * 0.27, (y0 + y1) / 2, 1300 + dx * 0.4 + k * w * 0.1, y1 - 8); g.stroke(); } });
    g.strokeStyle = '#8fae74'; g.lineWidth = 2; for (let k = 0; k < 11; k++) { g.beginPath(); g.moveTo(1284 + k * 3.4, 1004); g.quadraticCurveTo(1270 + k * 7, 1024, 1262 + k * 8 + wave(t, 1, k * 0.1) * 4, 1044); g.stroke(); }
    tips.forEach((p, i) => { const u = pulse(t, (i * 0.137) % 1, 0.05); if (u > 0.02) { g.fillStyle = `rgba(255,236,140,${u})`; g.beginPath(); g.arc(p[0], p[1], 9 * u, 0, TAU); g.fill(); } });
    for (let i = 0; i < 22; i++) { const u = fr(t + i / 22), x = 1000 + ((i * 173) % 620) - u * 700, y = 200 + ((i * 97) % 420) - Math.sin(u * 6 + i) * 60 - u * 80; g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#c9b64a'; g.beginPath(); g.ellipse(x, y, 7, 3.4, u * 9 + i, 0, TAU); g.fill(); } g.globalAlpha = 1;
  };
  return <Cv draw={draw} />;
};
