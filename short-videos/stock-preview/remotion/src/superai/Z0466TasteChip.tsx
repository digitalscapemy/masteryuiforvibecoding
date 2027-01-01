import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lima titisan rasa jatuh atas cip perasa; titisan jatuh, petak berubah warna. Teknik: claymation. */
const KS = ['#ff7ab0', '#ffd23a', '#7fdcc0', '#ff9a5a', '#a98af0'];
const clay = (c: any, x: number, y: number, r: number, k: string, sx = 1, sy = 1) => at(c, x, y, 0, [sx, sy], () => { circ(c, 0, 0, r, rad(c, -r * 0.35, -r * 0.45, r * 1.7, mix(k, '#ffffff', 0.55), [0.35, k], mix(k, '#4a1a4a', 0.5))); ell(c, -r * 0.34, -r * 0.44, r * 0.2, r * 0.13, -0.6, al('#ffffff', 0.7)); });
const BG = (c: any) => { fill(c, rad(c, 960, 380, 1300, '#fff0f4', '#f4b8cc')); c.fillStyle = lin(c, 0, 620, 0, H, al('#e890b0', 0), al('#d8709a', 0.5)); c.fillRect(0, 620, W, 460); sh(c, 960, 930, 820, 120, 0.3, '#8a2a5a'); };
const DR = (c: any, t: number) => {
  const bx = (x: number, y: number, w: number, h: number, d: number, k: string, r = 40) => { rr(c, x, y + d, w, h, r, mix(k, '#4a1a4a', 0.45)); for (let i = d; i > 0; i -= 4) rr(c, x, y + i, w, h, r, mix(k, '#4a1a4a', 0.22 + 0.2 * (i / d))); rr(c, x, y, w, h, r, lin(c, 0, y, 0, y + h, mix(k, '#ffffff', 0.3), k)); };
  for (let i = 0; i < 12; i++) for (const s of [0, 1]) { const x = 300 + i * 120; rr(c, x - 22, s ? 880 : 560, 44, 84, 20, lin(c, x - 22, 0, x + 22, 0, '#fff6d8', '#e0b24a', '#9a6a1a')); } bx(210, 610, 1500, 290, 62, '#6fcfb2', 66);
  KS.forEach((k, i) => { const x = 360 + i * 300, y = 756, u = fr(t * 2 + i / 5), fall = clamp(u / 0.3), hit = u > 0.3 ? (u - 0.3) / 0.7 : 0, g = u > 0.3 ? Math.exp(-hit * 2.2) * ss(0, 0.06, hit) : 0; bx(x - 118, y - 96, 236, 192, 16, mix('#fff8f0', k, 0.18 + 0.75 * g), 46); for (let q = 0; q < 3; q++) { const R = (hit * 1.3 - q * 0.16) * 110; if (hit > 0 && R > 4 && R < 104) ell(c, x, y, R, R * 0.72, 0, null, al(mix(k, '#4a1a4a', 0.2), (1 - R / 104) * 0.8), 12); } if (hit > 0) { const q = Math.sin(Math.min(1, hit * 1.4) * Math.PI); clay(c, x, y, 52 * (0.5 + 0.5 * (1 - hit)) * ss(1, 0.85, hit), k, 1 + 0.35 * Math.exp(-hit * 8), 1 - 0.4 * Math.exp(-hit * 8)); for (let m = 0; m < 6; m++) { const a = (m / 6) * TAU + i; if (hit < 0.5) clay(c, x + Math.cos(a) * 190 * hit, y - 40 * q + Math.sin(a) * 100 * hit - 130 * Math.sin(clamp(hit * 2) * Math.PI), 13 * (1 - hit * 2), k); } } else { const yy = lerp(-90, y - 46, fall * fall); sh(c, x, y + 10, 60 * fall, 30 * fall, 0.35 * fall, '#4a1a4a'); c.beginPath(); c.moveTo(x, yy - 96 - 20 * fall); c.bezierCurveTo(x + 20, yy - 50, x + 52, yy - 24, x + 52, yy + 8); c.arc(x, yy + 8, 52, 0, Math.PI); c.bezierCurveTo(x - 52, yy - 24, x - 20, yy - 50, x, yy - 96 - 20 * fall); paint(c, rad(c, x - 18, yy - 14, 96, mix(k, '#ffffff', 0.55), [0.4, k], mix(k, '#4a1a4a', 0.5))); ell(c, x - 20, yy - 8, 9, 18, 0.3, al('#ffffff', 0.75)); }
    at(c, x, 428 + 9 * wave(t, 1, i / 5) - 26 * g, 0.1 * wave(t, 1, i / 4), 0.82 + 0.34 * g, () => { const K = mix(k, '#ffffff', 0.05); c.globalAlpha = 0.35 + 0.65 * Math.min(1, g * 1.6); if (i === 0) for (let m = 0; m < 3; m++) { bx(-34 + m * 14, -34 + m * 16, 40, 40, 10, '#ffffff', 9); } else if (i === 1) { clay(c, 0, 0, 44, K, 1.25, 1); } else if (i === 2) { path(c, 'M-44 10 Q0 -60 50 -30 Q36 40 -44 10Z', K); line(c, [[-50, 20], [34, -22]], '#3a9a7a', 7); } else if (i === 3) { path(c, 'M-44 -20 Q-10 70 56 20 Q20 26 -8 -30Z', '#f04a3a'); path(c, 'M-28 -24 q-6 -24 -24 -26', null, '#3f9a5a', 10); } else { clay(c, 0, -14, 40, '#c9a070', 1.3, 0.8); rr(c, -16, -6, 32, 50, 14, '#f4e6d0'); } c.globalAlpha = 1; }); });
};
export const Z0466TasteChip: React.FC = () => <Scene bg={BG} draw={DR} />;
