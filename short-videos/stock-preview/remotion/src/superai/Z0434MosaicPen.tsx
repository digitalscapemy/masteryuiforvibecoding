import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mata pena melukis ombak; jubin ombak menyala mengikut pena. Teknik: mozek. */
const S = 24, NX = W / S, NY = H / S, GO = ['#e7b643', '#f4d583', '#c98f22'], BLU = ['#0f4c8a', '#1f74b5', '#45a3cf', '#0b3566', '#8fd0e0'], IV = ['#f3ead2', '#e9dcbc', '#fbf5e6', '#dfd0ac'];
const wy = (x: number, t: number, k: number) => 560 + k * 105 + (64 - k * 6) * Math.sin((x / W) * TAU * (2 + (k % 2)) - TAU * t * (k % 2 ? 2 : 1) + k) + 26 * Math.sin((x / W) * TAU * 5 + TAU * t * 2 + k * 2);
const BG = (c: any) => fill(c, '#4f4638');
const DR = (c: any, t: number) => {
  const px = 1290 + 90 * wave(t, 1), py = wy(px, t, 0) - 14, A = -0.72 + 0.07 * wave(t, 1, 0.25), ca = Math.cos(A), sa = Math.sin(A);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const r = mulberry32(j * 331 + i * 7 + 1), x = (i + 0.5) * S, y = (j + 0.5) * S, v = r(), w = r(); let k: string, tilt = (v - 0.5) * 0.3;
    // koordinat pena: sepanjang paksi dari hujung
    const dx = x - px, dy = y - py, u = dx * ca + dy * sa, n = -dx * sa + dy * ca; let pen = ''; if (u > -4 && u < 640) { const hw = u < 130 ? 6 + u * 0.38 : u < 190 ? 44 : 50 - (u - 190) * 0.03; if (Math.abs(n) < hw) pen = u < 130 ? (Math.abs(n) < 5 && u > 20 ? '#7a4f12' : GO[(v * 3) | 0]) : u < 190 ? ['#7a1f2e', '#9c2c3c'][(v * 2) | 0] : u > 230 && u < 260 ? GO[(v * 3) | 0] : n < -18 ? '#4a4f78' : ['#1c2146', '#272d5c', '#12163a'][(v * 3) | 0]; }
    if (pen) { k = pen; tilt += A; } else { let L = -1; for (let q = 0; q < 5; q++) if (y > wy(x, t, q)) L = q; if (L >= 0) { const d = y - wy(x, t, L); k = d < 22 ? (L === 0 && Math.abs(x - px) < 420 ? GO[(v * 3) | 0] : '#eef8fa') : mix(BLU[(L + ((w * 2) | 0)) % 5], '#0b3566', L * 0.1); tilt += 0.4 * Math.cos((x / W) * TAU * 2 - TAU * t); } else { const s = Math.hypot(x - 420, y - 250); k = s < 130 ? GO[(v * 3) | 0] : s < 158 ? '#dd7a3a' : s < 330 && Math.floor((Math.atan2(y - 250, x - 420) / TAU) * 24 + 24) % 2 === 0 ? '#f0d9a0' : IV[(v * 4) | 0]; } }
    const g = pulse(t * 2, fr((x + y) / 2600 + w * 0.12), 0.05) * (k === '#eef8fa' || w > 0.72 ? 0.55 : 0.12); c.fillStyle = mix(mix(k, '#1a140c', w * 0.14), '#ffffff', g); const h = S * 0.44; c.beginPath(); const cs = Math.cos(tilt) * h, sn = Math.sin(tilt) * h; c.moveTo(x - cs + sn, y - sn - cs); c.lineTo(x + cs + sn, y + sn - cs); c.lineTo(x + cs - sn, y + sn + cs); c.lineTo(x - cs - sn, y - sn + cs); c.fill(); }
  glow(c, px, py, 130, '#fff0b0', 0.55);
};
export const Z0434MosaicPen: React.FC = () => <Scene bg={BG} draw={DR} />;
