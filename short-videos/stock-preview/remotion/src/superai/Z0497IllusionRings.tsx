import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** cincin ilusi optik menguji mata mesin; jubin cincin berputar berlawanan. Teknik: op art. */
const BG = (c: any) => fill(c, '#f6f4ee');
const DR = (c: any, t: number) => {
  const X = 960, Y = 540; for (let i = 0; i < 64; i++) { const a = (i / 64) * TAU, b = ((i + 0.5) / 64) * TAU; poly(c, [[X + Math.cos(a) * 560, Y + Math.sin(a) * 560], [X + Math.cos(b) * 560, Y + Math.sin(b) * 560], [X + Math.cos(b) * 1300, Y + Math.sin(b) * 1300], [X + Math.cos(a) * 1300, Y + Math.sin(a) * 1300]], '#141416'); } circ(c, X, Y, 566, '#f6f4ee');
  const RG = [[520, 72, 60], [420, 58, 50], [326, 45, 42], [240, 33, 34], [164, 23, 28]] as any[]; RG.forEach(([R, n, s], ri) => { circ(c, X, Y, R + s * 0.74, ri % 2 ? '#8e8c86' : '#a8a69e'); const d = ri % 2 ? 1 : -1, M = n - (n % 2), rot = (d * t * TAU * 6) / M * 2; for (let i = 0; i < M; i++) { const a = (i / M) * TAU + rot, x = X + Math.cos(a) * R, y = Y + Math.sin(a) * R, tl = a + d * 0.3; at(c, x, y, tl, 1, () => { const q = s * 0.36; c.fillStyle = i % 2 ? '#141416' : '#ffffff'; c.fillRect(-q, -q, q * 2, q * 2); c.fillStyle = i % 2 ? '#3a3a40' : '#dcdad2'; c.fillRect(-q * 0.5, -q * 0.5, q, q); }); } });
  const ey = 26 * wave(t, 1), ex = 26 * wave(t, 1, 0.25); circ(c, X, Y, 118, '#f8c81e'); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + (TAU * t) / 12 * 2; poly(c, [[X + Math.cos(a) * 62, Y + Math.sin(a) * 62], [X + Math.cos(a + 0.13) * 62, Y + Math.sin(a + 0.13) * 62], [X + Math.cos(a + 0.05) * 110, Y + Math.sin(a + 0.05) * 110]], '#141416'); } circ(c, X + ex * 0.4, Y + ey * 0.4, 58, '#141416'); circ(c, X + ex, Y + ey, 24, '#f8c81e'); circ(c, X + ex + 9, Y + ey - 9, 8, '#ffffff');
};
export const Z0497IllusionRings: React.FC = () => <Scene bg={BG} draw={DR} />;
