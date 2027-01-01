import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

type I = {x: number; y: number; r: number; p: number; k: number; s: number; v: number[]; a: number};
const IC: I[] = (() => { const r = mulberry32(77), o: I[] = []; for (let n = 0; n < 9000 && o.length < 330; n++) { const x = r() * 2400, y = r() * 1500, R = n < 1200 ? 62 + r() * 46 : n < 4000 ? 34 + r() * 26 : 14 + r() * 16; if (o.some((q) => { let dx = Math.abs(q.x - x), dy = Math.abs(q.y - y); dx = Math.min(dx, 2400 - dx); dy = Math.min(dy, 1500 - dy); return dx * dx + dy * dy < (q.r + R + 5) ** 2; })) continue; o.push({x, y, r: R, p: r(), k: r(), s: r() > 0.5 ? 1 : -1, v: seq(14).map(() => 0.93 + r() * 0.1), a: r() * TAU}); } return o; })();
const proj = (x: number, y: number) => { const z = y / 1500, k = 0.42 + 0.75 * z; return [960 + (x - 1200) * k, -60 + 1210 * (0.42 * z + 0.375 * z * z) / 0.795 , k]; };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f0b79a'); g.addColorStop(0.2, '#8a8fa6'); g.addColorStop(0.55, '#33536e'); g.addColorStop(1, '#16304a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  rg(5, 190, (r, i) => { const y = -20 + r() ** 1.5 * 1100, k = 0.4 + y / 1000, x = mod(r() + (t * (1 + (i % 2)) * (i % 3 ? 1 : 1)) * 1) * (W + 300) - 150, a = 0.5 + 0.5 * wave(t, 2, r()); c.strokeStyle = `rgba(${i % 2 ? '255,214,184' : '150,190,214'},${0.5 * a * Math.sin(Math.PI * cl((x + 150) / (W + 300)))})`; c.lineWidth = 1.5 + 3 * k; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 50 * k, y); c.quadraticCurveTo(x, y - 6 * k, x + 50 * k, y); c.stroke(); return 0; });
  const L = IC.map((q) => { const sw = TAU * (2 * t - q.x / 2400 - (q.y / 1500) * 2), x = mod((q.x + 2400 * t * 0 + 16 * Math.sin(sw) + 7 * wave(t, 1, q.p)) / 2400) * 2400, y = mod((q.y + 1500 * t) / 1500) * 1500, h = Math.cos(sw); const [X, Y, k] = proj(x, y); return {q, X, Y: Y - h * 15 * k, k, h, y}; }).sort((a, b) => a.y - b.y);
  for (const {q, X, Y, k, h, y} of L) { const R = q.r * k, ang = q.a + 0.28 * q.s * Math.sin(TAU * (t + q.p)), e = 0.56 + 0.05 * h, tl = h * 0.06; if (X < -R * 1.3 || X > W + R * 1.3) continue; const z = y / 1500, ed = (s: number, dy: number) => { c.beginPath(); for (let i = 0; i <= 14; i++) { const a0 = ((i % 14) / 14) * TAU + ang, a1 = (((i + 0.5) % 14) / 14) * TAU + ang, v = q.v[i % 14], rx = R * s * v; const px = X + Math.cos(a0) * rx, py = Y + Math.sin(a0) * rx * e + dy + Math.cos(a0) * rx * tl; if (!i) c.moveTo(px, py); else { const b = a0 - TAU / 28, w = R * s * 1.03; c.quadraticCurveTo(X + Math.cos(b) * w, Y + Math.sin(b) * w * e + dy + Math.cos(b) * w * tl, px, py); } void a1; } c.closePath(); };
    c.globalAlpha = ss(0, 0.05, z); ed(1.07, R * 0.2); c.fillStyle = 'rgba(8,24,40,.5)'; c.fill(); ed(1.02, R * 0.1); c.fillStyle = mix('#7f95aa', '#48708f', z); c.fill(); ed(1, 0); c.fillStyle = mix('#ffe2cc', '#f4f8fb', cl(z * 1.4)); c.fill(); ed(0.84, R * 0.02); g = c.createLinearGradient(X - R, Y - R * e, X + R, Y + R * e); g.addColorStop(0, mix('#d9b8ad', '#a9c3d6', cl(z * 1.5))); g.addColorStop(1, mix('#f3cdb5', '#dde9f1', cl(z * 1.5))); c.fillStyle = g; c.fill();
    if (q.r > 30) { for (let i = 0; i < 6; i++) { const a = q.a * 3 + i * 1.1 + ang - q.a, d = R * (0.2 + 0.1 * i); c.fillStyle = i % 2 ? 'rgba(255,255,255,.65)' : 'rgba(120,156,182,.45)'; c.beginPath(); c.ellipse(X + Math.cos(a) * d * 0.8, Y + Math.sin(a) * d * 0.8 * e, R * 0.15, R * 0.06, ang, 0, TAU); c.fill(); } } c.globalAlpha = 1; }
  g = c.createLinearGradient(0, 0, 0, 430); g.addColorStop(0, 'rgba(255,214,180,.75)'); g.addColorStop(1, 'rgba(255,200,170,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 430);
};
export const X0142PancakeIce: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#33536e'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
