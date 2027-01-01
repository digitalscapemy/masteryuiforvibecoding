import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const Q = 20, OX = 250, OY = 96;
type St = {i: number; j: number; c: string};
const ST: St[] = (() => { const o: St[] = []; const put = (i: number, j: number, c: string) => o.push({i, j, c}); const C = 18;
  for (let j = 0; j < 44; j++) for (let i = -18; i <= 18; i++) { const a = Math.abs(i); let c = '';
    if (j < 7) { const d = Math.abs(j - 3); if (a + d <= 3 || (i === 0) || (d === 0 && a < 5)) c = '#c8912f'; }
    else if (j < 36) { const k = j < 14 ? 0 : j < 24 ? 1 : 2, s = [7, 14, 24][k], w = [0, 3, 6][k] + Math.floor((j - s) * [1, 1, 0.92][k]); if (a <= w) { c = (i + j) % 7 === 0 ? '#5f9a62' : (i * 3 + j) % 5 === 0 ? '#2b6a45' : '#3a7f52'; if (j === [13, 23, 35][k] || a === w) c = '#22543a'; if ((j - s) % 5 === 3 && (a + k) % 4 === 0) c = '#c9302f'; if ((j - s) % 5 === 3 && (a + k) % 4 === 2) c = '#f6ead0'; } }
    else if (j < 39) { if (a < 2) c = '#7a4c2c'; } else if (a < 6 - (j - 39) * 0.5) c = (i + j) % 2 ? '#c9302f' : '#a52327';
    if (c) put(i + C, j, c); } return o; })();
const X = (c: CanvasRenderingContext2D, x: number, y: number, col: string, k: number) => { const s = Q / 2 - 1.5; const ln = (a: number, b: number, e: number, f: number, q: number) => { if (q <= 0) return; c.strokeStyle = 'rgba(70,45,20,.28)'; c.lineWidth = 6; c.beginPath(); c.moveTo(a + 1.5, b + 2.5); c.lineTo(a + (e - a) * q + 1.5, b + (f - b) * q + 2.5); c.stroke(); c.strokeStyle = col; c.lineWidth = 5.6; c.beginPath(); c.moveTo(a, b); c.lineTo(a + (e - a) * q, b + (f - b) * q); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(a - 1, b - 1); c.lineTo(a + (e - a) * q - 1, b + (f - b) * q - 1); c.stroke(); }; ln(x - s, y + s, x + s, y - s, cl(k * 2)); ln(x - s, y - s, x + s, y + s, cl(k * 2 - 1)); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#e9dcc2'; c.fillRect(0, 0, W, H); c.lineCap = 'round';
  for (let i = 0; i < W / 5; i++) { c.fillStyle = `rgba(120,90,50,${0.07 + 0.05 * Math.abs(Math.sin(i * 7.3))})`; c.fillRect(i * 5, 0, 1.6, H); } for (let j = 0; j < H / 5; j++) { c.fillStyle = `rgba(120,90,50,${0.07 + 0.05 * Math.abs(Math.sin(j * 5.1))})`; c.fillRect(0, j * 5, W, 1.6); }
  c.fillStyle = 'rgba(110,80,45,.35)'; for (let i = 0; i <= W / Q; i++) for (let j = 0; j <= H / Q; j++) c.fillRect(i * Q + 9, j * Q + 15, 2.4, 2.4);
  const u = mod(t + 0.72), n = ss(0, 0.62, u) * 0 + cl((u - 0.03) / 0.62) * ST.length, e = ss(0.88, 0.99, u) * 46;
  for (let j = 0; j < 54; j++) { const k = ((j % 4) < 2 ? j % 4 : 4 - (j % 4)); X(c, W - 70 + k * Q - 20, j * Q + 16, j % 4 === 2 ? '#3a7f52' : '#c9302f', 1); if (j % 4 === 0) X(c, W - 30, j * Q + 16, '#c8912f', 1); }
  let tip: number[] | null = null;
  ST.forEach((s, i) => { const k = cl(n - i) * (1 - cl(e - s.j)); const x = OX + s.i * Q + 10, y = OY + s.j * Q; if (k > 0) X(c, x, y, s.c, k); if (i === Math.floor(n) && n < ST.length) { const f = n - i; tip = f < 0.5 ? [x - 8.5 + 34 * f, y + 8.5 - 34 * f] : [x - 8.5 + 34 * (f - 0.5), y - 8.5 + 34 * (f - 0.5)]; } });
  const rest = [1120, 560], a = tip ?? [OX + 24 * Q, OY + 43 * Q], g = tip ? ss(0.03, 0.06, u) * (1 - ss(0.61, 0.65, u)) : 0, nx = rest[0] + (a[0] - rest[0]) * g, ny = rest[1] + (a[1] - rest[1]) * g + 8 * wave(t, 3) * (1 - g), an = -0.62 + 0.12 * wave(t, 20) * g;
  const col = tip ? ST[Math.min(ST.length - 1, Math.floor(n))].c : '#a52327'; c.save(); c.translate(nx, ny); c.rotate(an); c.strokeStyle = 'rgba(70,45,20,.2)'; c.lineWidth = 9; c.beginPath(); c.moveTo(16, 24); c.lineTo(250, 40); c.stroke();
  c.strokeStyle = mix(col, '#c9302f', 1 - g); c.lineWidth = 5; c.beginPath(); c.moveTo(226, 0); c.bezierCurveTo(330, 60 + 20 * wave(t, 2), 300, 170, 420, 150 + 14 * wave(t, 1)); c.bezierCurveTo(520, 130, 560, 220, 640, 210); c.stroke();
  const gr = c.createLinearGradient(0, -6, 0, 7); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#c9ced6'); gr.addColorStop(1, '#7f8793'); c.fillStyle = gr; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(120, -8, 232, -6); c.quadraticCurveTo(246, 0, 232, 6); c.quadraticCurveTo(120, 7, 0, 0); c.fill(); c.fillStyle = '#5b4a3a'; c.beginPath(); c.ellipse(222, 0, 13, 2.2, 0, 0, TAU); c.fill(); c.restore();
  const v = c.createRadialGradient(700, 380, 200, 900, 540, 1250); v.addColorStop(0, 'rgba(255,248,225,.25)'); v.addColorStop(1, 'rgba(110,70,30,.35)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};
export const X0021StitchTree: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#e9dcc2'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
