import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** planet melintasi bintang dengan lengkung cahaya menurun | lintasan, titik graf */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };

const TL = R(7, 64 * 36, (r, i) => { const x = (i % 64) * 30 + 15, y = Math.floor(i / 64) * 30 + 15; return {x: x + (r() - 0.5) * 5, y: y + (r() - 0.5) * 5, a: (r() - 0.5) * 0.3, k: r(), s: 12.4 + r() * 1.4}; });
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
c.fillStyle = '#0a0f2e'; c.fillRect(0, 0, W, H);
const px = 960 + 1250 * (mod(t + 0.5) - 0.5) * 2, dip = (x: number) => 905 + 74 * (ss(-330, -230, x) - ss(230, 330, x)), SX = 960, SY = 410;
for (const q of TL) { const ds = Math.hypot(q.x - SX, q.y - SY), dp = Math.hypot(q.x - px, q.y - SY - 20); let col; if (dp < 92) col = cm('#16306e', '#3f7fd0', ss(70, -70, q.x - px + (q.y - SY)) * 0.8 + q.k * 0.2); else if (ds < 300) col = cm(cm('#ffe48a', '#f08a24', (ds / 300) ** 2), '#fff6cf', 0.35 * q.k + 0.2 * Math.max(0, Math.sin(ds / 34 - TAU * t * 3))); else if (q.y > 830) { const Y = dip((q.x - 960) * 1), d = q.y - Y; col = Math.abs(d) < 16 ? '#ffd35c' : d > 0 ? cm('#1d2c6e', '#28408f', q.k) : cm('#0f1a4a', '#17245e', q.k); } else { const ray = Math.cos(Math.atan2(q.y - SY, q.x - SX) * 12 + TAU * t) * 0.5 + 0.5, f = Math.exp(-(ds - 300) / 190) * (0.35 + 0.65 * ray); col = cm(cm('#141d54', '#22307a', q.k), '#f2a33a', f); if (q.k > 0.975) col = cm(col, '#ffffff', 0.5 + 0.5 * wave(t, 3, q.x / 90)); }
  const C = Math.cos(q.a) * q.s, D = Math.sin(q.a) * q.s; c.fillStyle = col; c.beginPath(); c.moveTo(q.x - C + D, q.y - D - C); c.lineTo(q.x + C + D, q.y + D - C); c.lineTo(q.x + C - D, q.y + D + C); c.lineTo(q.x - C - D, q.y - D + C); c.closePath(); c.fill(); c.strokeStyle = al('#ffffff', 0.13 + 0.12 * q.k); c.lineWidth = 2.2; c.beginPath(); c.moveTo(q.x - C + D, q.y - D + C * 0.8); c.lineTo(q.x - C + D, q.y - D - C + 1); c.lineTo(q.x + C * 0.8, q.y - C + 1); c.stroke(); }
if (px > 40 && px < 1880) { const y = dip(px - 960); glc(c, px, y, 110, '#fff2b8', 0.9); bal(c, px, y, 24, '#ff6b4a'); }
};

export const Z0637ExoplanetTransit: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
