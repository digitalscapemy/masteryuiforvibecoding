import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tingkap gerbang dengan glob, pena dan pelita; cahaya bergerak di kaca. Teknik: kaca warna. */
const PL = ['#1f4fa8', '#2f6fd0', '#173a7e', '#3f8fd8', '#25589a'];
const ld = (c: any, p: any[], k: string, g = 0) => { const x = p.reduce((a, q) => a + q[0], 0) / p.length, y = p.reduce((a, q) => a + q[1], 0) / p.length, R = Math.max(...p.map((q) => Math.hypot(q[0] - x, q[1] - y))); poly(c, p, rad(c, x, y, R, mix(k, '#ffffff', 0.34 + g * 0.5), [0.6, mix(k, '#ffffff', g * 0.35)], mix(k, '#05040c', 0.35 - g * 0.3)), '#0b0a10', 9); };
const arch = (x: number, y: number) => y > 400 || Math.hypot(x - 960, (y - 400) * 0.86) < 380;
const BG = (c: any) => { fill(c, '#15121c'); for (let j = 0; j < 12; j++) for (let i = -1; i < 14; i++) { const r = mulberry32(j * 17 + i); rr(c, i * 160 + (j % 2) * 80, j * 92, 154, 86, 6, mix('#1c1826', '#2b2436', r())); } c.fillStyle = rad(c, 960, 500, 1000, al('#4a5aa0', 0.3), al('#000000', 0.45)); c.fillRect(0, 0, W, H); };
const DR = (c: any, t: number) => {
  const sx = 960 + 430 * wave(t, 1), gl = (x: number, y: number) => 0.85 * Math.exp(-(((x - sx - (y - 540) * 0.35) / 190) ** 2));
  c.beginPath(); c.moveTo(560, 1020); c.lineTo(560, 400); c.ellipse(960, 400, 400, 356, 0, Math.PI, 0); c.lineTo(1360, 1020); c.closePath(); paint(c, '#0b0a10', '#3a3044', 34);
  c.save(); c.beginPath(); c.moveTo(580, 1002); c.lineTo(580, 400); c.ellipse(960, 400, 380, 338, 0, Math.PI, 0); c.lineTo(1340, 1002); c.closePath(); c.clip();
  // latar: sinar berpusat + jubin
  for (let ring = 0; ring < 6; ring++) for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU, b = ((i + 1) / 24) * TAU, r0 = 70 + ring * 130, r1 = r0 + 130, p = [[a, r0], [b, r0], [b, r1], [a, r1]].map(([q, r]) => [960 + Math.cos(q + (ring % 2) * 0.13) * r, 560 + Math.sin(q + (ring % 2) * 0.13) * r]), k = ring === 1 && i % 2 ? '#e0a63a' : ring === 3 && i % 3 === 0 ? '#a82a4a' : PL[(i * 3 + ring * 2) % 5]; const m = [p[0][0], p[0][1]]; if (m[1] < 1150) ld(c, p, k, gl((p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2)); }
  circ(c, 960, 560, 74, '#e0a63a', '#0b0a10', 8);
  // glob
  const gx = 770, gy = 650; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const a = (i / 8) * TAU, b = ((i + 1) / 8) * TAU, r0 = j * 32, r1 = r0 + 32; ld(c, [[a, r0], [b, r0], [b, r1], [a, r1]].map(([q, r]) => [gx + Math.cos(q) * r, gy + Math.sin(q) * r]), (i * 5 + j * 3) % 4 === 0 ? '#3f9a5a' : (i + j) % 3 ? '#4fc0d8' : '#2f8f6a', gl(gx, gy) + 0.1); } c.beginPath(); c.arc(gx, gy, 150, -0.9, 2.6); paint(c, null, '#0b0a10', 26); c.beginPath(); c.arc(gx, gy, 150, -0.9, 2.6); paint(c, null, '#e0a63a', 12); ld(c, [[740, 800], [800, 800], [820, 856], [720, 856]], '#e0a63a', gl(gx, 830)); ld(c, [[670, 856], [870, 856], [890, 900], [650, 900]], '#a8622a', gl(gx, 870));
  // pelita, nyala berdenyut
  const f = 0.5 + 0.35 * wave(t, 5) * 0.6 + 0.15 * wave(t, 9); ld(c, [[1090, 560], [1210, 560], [1180, 620], [1120, 620]], '#a82a4a', gl(1150, 590)); ld(c, [[1120, 620], [1180, 620], [1240, 720], [1150, 740], [1060, 720]], '#c9405a', gl(1150, 680)); ld(c, [[1060, 720], [1150, 740], [1240, 720], [1220, 856], [1080, 856]], '#a82a4a', gl(1150, 800)); ld(c, [[1040, 856], [1260, 856], [1280, 900], [1020, 900]], '#a8622a', gl(1150, 870)); ld(c, [[1150, 330 - 20 * f], [1196, 440], [1180, 520], [1150, 556], [1120, 520], [1104, 440]], '#f2902a', f); ld(c, [[1150, 420 - 14 * f], [1172, 480], [1150, 536], [1128, 480]], '#ffe27a', 0.5 + f * 0.5);
  // pena
  ld(c, [[930, 880], [954, 800], [972, 806]], '#e0a63a', gl(950, 850)); ld(c, [[954, 800], [972, 806], [985, 360], [925, 470], [912, 660]], '#f2ead8', gl(950, 620)); ld(c, [[972, 806], [985, 360], [1048, 460], [1042, 660]], '#c9d8f0', gl(1010, 600)); ld(c, [[580, 900], [1340, 900], [1340, 952], [580, 952]], '#6a3a8a', gl(960, 920)); for (let i = 0; i < 12; i++) ld(c, [[580 + i * 64, 952], [644 + i * 64, 952], [644 + i * 64, 1002], [580 + i * 64, 1002]], i % 2 ? '#e0a63a' : '#2f8f6a', gl(612 + i * 64, 976)); c.restore();
  for (const s of [-1, 1]) poly(c, [[960 + s * 200, 1030], [960 + s * 60, 1030], [960 + s * 300 + (sx - 960) * 0.4, H], [960 + s * 620 + (sx - 960) * 0.4, H]], al('#ffd890', 0.1)); glow(c, 1150, 470, 260, '#ffb040', 0.34 + f * 0.3);
};
export const Z0443StudyWindow: React.FC = () => <Scene bg={BG} draw={DR} />;
