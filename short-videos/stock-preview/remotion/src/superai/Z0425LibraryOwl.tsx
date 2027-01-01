import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** burung hantu mekanikal di atas buku; mata berputar, kepala menoleh. Teknik: scratchboard. */
const WH = '#f4efe2', OR = '#f08a24';
const scr = (c: any, x: number, y: number, a: number, L: number, w: number, k = WH) => { line(c, [[x, y], [x + Math.cos(a) * L, y + Math.sin(a) * L]], k, w); };
const BG = (c: any) => {
  fill(c, '#0d0d0f'); const r = mulberry32(2); for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * H, d = Math.hypot(x - 1340, y - 420); if (r() * 1500 > d * 0.9 && d > 330) scr(c, x, y, Math.atan2(y - 420, x - 1340), 10 + r() * 34, 1.2, al(WH, 0.35)); }
  // buku bertimbun
  [[1090, 880, 560, 74], [1060, 954, 620, 66], [1120, 1020, 520, 70]].forEach(([x, y, w, h], i) => { rr(c, x, y, w, h, 8, '#0d0d0f', WH, 4); rr(c, x + 26, y + 10, w - 26, h - 20, 3, '#0d0d0f', WH, 2); for (let k = 0; k < 7; k++) line(c, [[x + 34, y + 16 + k * ((h - 32) / 6)], [x + w - 8, y + 16 + k * ((h - 32) / 6)]], al(WH, 0.75), 1.6); for (let k = 0; k < 9; k++) scr(c, x + 5, y + 8 + k * 7, 0, 15, 2, i === 1 ? OR : WH); });
};
const DR = (c: any, t: number) => {
  const X = 1340, tl = kf(t, [[0, 0], [0.12, 0], [0.24, -0.32], [0.42, -0.32], [0.58, 0.32], [0.76, 0.32], [0.9, 0]]), br = 6 * wave(t, 2);
  path(c, `M${X - 190} 880 Q${X - 260} 640 ${X - 170} ${450 + br} L${X + 170} ${450 + br} Q${X + 260} 640 ${X + 190} 880Z`, '#0d0d0f'); const r = mulberry32(6);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 13; i++) { const u = (i - 6 + (j % 2) * 0.5) / 6.5; if (Math.abs(u) > 1) continue; const w = 205 + 25 * Math.sin((j / 12) * 3), x = X + u * w, y = 486 + j * 34 + br * (1 - j / 12) + Math.abs(u) * 16; path(c, `M${x - 15} ${y} Q${x} ${y + 36} ${x + 15} ${y}`, '#0d0d0f', al(WH, 0.9), 2.4); for (let k = -1; k < 2; k++) scr(c, x + k * 6, y + 3, Math.PI / 2, 9 + r() * 7, 1.6, Math.abs(u) < 0.35 && j > 1 ? OR : al(WH, 0.8)); }
  for (const s of [-1, 1]) { const q = 0.06 * wave(t, 2, 0.1); at(c, X + s * 190, 520 + br, s * (0.1 + q), [s, 1], () => { path(c, 'M-20 0 Q70 110 34 350 Q-20 320 -46 200 Q-50 80 -20 0Z', '#0d0d0f', WH, 4); for (let k = 0; k < 15; k++) path(c, `M${-34 + k} ${60 + k * 18} Q${10} ${90 + k * 19} ${46 - k * 0.6} ${70 + k * 18}`, null, al(WH, 0.85), 2); }); for (let k = 0; k < 3; k++) path(c, `M${X + s * 80 + k * 22 - 22} 862 q-8 34 6 40 q12 -8 6 -40`, '#0d0d0f', OR, 4); }
  at(c, X, 360 + br, tl, 1, () => {
    const sx = tl * 90; path(c, 'M-200 -60 Q-214 -210 -176 -226 Q-120 -190 -70 -186 Q0 -200 70 -186 Q120 -190 176 -226 Q214 -210 200 -60 Q210 120 0 170 Q-210 120 -200 -60Z', '#0d0d0f', WH, 5); for (let i = 0; i < 90; i++) { const a = (i / 90) * TAU; for (const s of [-1, 1]) scr(c, s * 92 + sx * 0.3 + Math.cos(a) * 88, -36 + Math.sin(a) * 88, a, 16 + 14 * ((i * 7) % 3), 1.8, al(WH, 0.85)); }
    for (const s of [-1, 1]) at(c, s * 92 + sx * 0.3, -36, 0, 1, () => { circ(c, 0, 0, 82, '#0d0d0f', WH, 4); at(c, 0, 0, s * TAU * t * 1, 1, () => { poly(c, gear(0, 0, 18, 76, 10), '#0d0d0f', OR, 3); for (let k = 0; k < 48; k++) { const a = (k / 48) * TAU; line(c, [[Math.cos(a) * 34, Math.sin(a) * 34], [Math.cos(a) * 58, Math.sin(a) * 58]], OR, 2.4); } }); const p = 24 + 9 * wave(t, 3); circ(c, sx * 0.2, 0, p + 7, '#0d0d0f', OR, 4); circ(c, sx * 0.2 - 9, -10, 7, WH); const bl = pulse(t, 0.5, 0.012) + pulse(t, 0.04, 0.012); if (bl > 0.05) { c.beginPath(); c.arc(0, 0, 80, Math.PI + 0.9 * (1 - bl) * 1.5, TAU - 0.9 * (1 - bl) * 1.5); paint(c, '#0d0d0f', WH, 3); } });
    poly(c, [[-22, 20], [22, 20], [0, 76]], '#0d0d0f', OR, 5); line(c, [[0, 24], [0, 66]], OR, 3); for (let k = 0; k < 9; k++) scr(c, -40 + k * 10, -176 + Math.abs(k - 4) * -5, Math.PI / 2, 44 - Math.abs(k - 4) * 4, 2, WH);
  });
  for (let i = 0; i < 26; i++) { const q = mulberry32(i + 50), u = fr(t + q()), x = 90 + q() * 780, y = 1050 - u * 1000; at(c, x + 30 * Math.sin(u * 6 + i), y, u * 4 + i, Math.sin(u * Math.PI), () => { if (i % 3) line(c, [[-9, 0], [9, 0]], al(WH, 0.5), 2); else { line(c, [[-10, 0], [10, 0]], OR, 2.4); line(c, [[0, -10], [0, 10]], OR, 2.4); } }); }
};
export const Z0425LibraryOwl: React.FC = () => <Scene bg={BG} draw={DR} />;
