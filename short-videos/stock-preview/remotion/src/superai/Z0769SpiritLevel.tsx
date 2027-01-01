import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** gelembung aras air kembali ke tengah | gelembung gelongsor */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#e8c795', '#c9975a', '#8f5f30']); for (let i = 0; i < 46; i++) ln(c, N(13).map((m) => [m * 170 - 40, i * 25 + 14 * Math.sin(m * 0.7 + i * 0.35) + 9 * Math.sin(m * 1.9 + i)]), al(i % 3 ? '#7a4a20' : '#f7e0b8', 0.14 + (i % 4) * 0.03), 3 + (i % 5) * 1.5); [[330, 190], [1560, 950]].forEach(([x, y]) => N(7).forEach((j) => { c.strokeStyle = al('#6a3f1a', 0.35); c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, 26 + j * 21, 11 + j * 9, -0.12, 0, TAU); c.stroke(); }));
const a = 0.045 * wave(t, 1) * (0.55 + 0.45 * Math.cos(TAU * t * 2)) + 0.012 * wave(t, 3), bx = -a * 7600, dv = Math.cos(TAU * t * 3); c.save(); c.translate(960, 600); c.rotate(a);
c.save(); c.translate(16, 250); c.scale(1, 0.16); glc(c, 0, 0, 1200, '#2a1404', 0.8); c.restore(); const g = c.createLinearGradient(0, -240, 0, 240); g.addColorStop(0, '#ffe07a'); g.addColorStop(0.12, '#f7bf35'); g.addColorStop(0.8, '#e0a01f'); g.addColorStop(1, '#9a6508'); c.fillStyle = g; c.beginPath(); c.roundRect(-1200, -240, 2400, 480, 26); c.fill(); c.fillStyle = al('#ffffff', 0.5); c.fillRect(-1200, -228, 2400, 9); c.fillStyle = al('#6a4204', 0.35); c.fillRect(-1200, 196, 2400, 7); [-880, 880].forEach((x) => { c.fillStyle = '#8a5a08'; c.beginPath(); c.arc(x, 0, 74, 0, TAU); c.fill(); c.fillStyle = '#3a2806'; c.beginPath(); c.arc(x + 4, 6, 60, 0, TAU); c.fill(); });
c.fillStyle = '#3f3524'; c.beginPath(); c.roundRect(-620, -158, 1240, 316, 150); c.fill(); c.fillStyle = '#151a10'; c.beginPath(); c.roundRect(-596, -134, 1192, 268, 130); c.fill();
c.save(); c.beginPath(); c.roundRect(-580, -118, 1160, 236, 116); c.clip(); const q = c.createLinearGradient(0, -118, 0, 118); q.addColorStop(0, '#f2ff9a'); q.addColorStop(0.3, '#c8f03a'); q.addColorStop(0.75, '#86c41a'); q.addColorStop(1, '#3f7a0c'); c.fillStyle = q; c.fillRect(-600, -130, 1200, 260); N(16).forEach((i) => { const x = mod(i * 97.3 + 60 * wave(t, 1, i * 0.1), 1160) - 580, y = 20 + ((i * 53) % 80); glc(c, x, y, 20, '#eaff9a', 0.4); });
const B = Math.max(-430, Math.min(430, bx)), w = 150 + 12 * dv * Math.abs(a) * 20, h = 62; c.fillStyle = al('#2f5f06', 0.35); c.beginPath(); c.ellipse(B + 6, -34, w + 10, h + 9, 0, 0, TAU); c.fill(); const e = c.createRadialGradient(B - 30, -76, 8, B, -44, w); e.addColorStop(0, '#ffffff'); e.addColorStop(0.45, '#f4ffc4'); e.addColorStop(0.82, '#d2f27a'); e.addColorStop(1, '#8fc42a'); c.fillStyle = e; c.beginPath(); c.ellipse(B, -44, w, h, 0, 0, TAU); c.fill(); c.strokeStyle = al('#ffffff', 0.9); c.lineWidth = 5; c.beginPath(); c.ellipse(B, -44, w - 6, h - 6, 0, 2.6, 5.2); c.stroke(); c.strokeStyle = al('#3f6a08', 0.5); c.lineWidth = 4; c.beginPath(); c.ellipse(B, -44, w, h, 0, 0, TAU); c.stroke(); c.restore();
[-180, 180, -290, 290].forEach((x, i) => { c.fillStyle = i < 2 ? '#1a1f12' : al('#1a1f12', 0.6); c.fillRect(x - (i < 2 ? 7 : 4), -118, i < 2 ? 14 : 8, 236); }); c.fillStyle = al('#ffffff', 0.55); c.beginPath(); c.roundRect(-500, -98, 1000, 22, 11); c.fill(); c.fillStyle = al('#ffffff', 0.2); c.beginPath(); c.roundRect(-440, 78, 880, 12, 6); c.fill(); const ok = Math.exp(-((B / 30) ** 2)); c.strokeStyle = al('#ffffff', 0.7 * ok); c.lineWidth = 8; c.beginPath(); c.roundRect(-628, -166, 1256, 332, 158); c.stroke(); c.restore();
const v = c.createRadialGradient(960, 600, 560, 960, 560, 1250); v.addColorStop(0, al('#000000', 0)); v.addColorStop(1, al('#1a0c02', 0.6)); c.fillStyle = v; c.fillRect(0, 0, W, H);
};

export const Z0769SpiritLevel: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
