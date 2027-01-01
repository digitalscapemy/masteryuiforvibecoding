import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** makhluk batang maya belajar berjalan; kaki mengayun, tanah bergerak. Teknik: line art. */
const BG = (c: any) => { fill(c, '#fbfbf9'); for (let i = 0; i < 48; i++) line(c, [[i * 40, 0], [i * 40, 860]], i % 4 ? '#eef0f0' : '#e0e4e6', 1.5); for (let i = 0; i < 22; i++) line(c, [[0, i * 40 + 20], [W, i * 40 + 20]], i % 4 ? '#eef0f0' : '#e0e4e6', 1.5); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .55);
  const P = 480, o = t * P * 4, K = '#1b2430', BL = '#2f6fe0', OR = '#f08a2a', gy = (x: number) => 860 - 26 * Math.sin(((x + o) / P) * TAU) - 12 * Math.sin(((x + o) / P) * TAU * 2 + 1); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 10) c.lineTo(x, gy(x)); c.lineTo(W, H); c.closePath(); paint(c, '#eceff0'); line(c, Array.from({length: 193}, (_, i) => [i * 10, gy(i * 10)]), K, 7); for (let i = -1; i < 17; i++) { const x = i * 120 - (o % 120) + 60; line(c, [[x, gy(x) + 16], [x - 30, gy(x) + 60]], '#b8c0c6', 4); }
  const X = 960, bd = gy(X) - 300 + 10 * wave(t, 16), tl = 0.06 * wave(t, 8) + (gy(X - 100) - gy(X + 100)) / 700, hip = (d: number) => [X + d * Math.cos(tl), bd - d * Math.sin(tl)];
  const leg = (d: number, ph: number, far: boolean) => { const h = hip(d), q = fr(t * 8 + ph), sw = q < 0.4, u = sw ? q / 0.4 : (q - 0.4) / 0.6, fx = X + d + (sw ? lerp(-110, 120, u) : lerp(120, -110, u)), fy = gy(fx) - (sw ? Math.sin(u * Math.PI) * 96 : 0), dx = fx - h[0], dy = fy - h[1], D = Math.min(330, Math.hypot(dx, dy)), L = 172, a = Math.atan2(dy, dx) - Math.acos(clamp(D / (2 * L), -1, 1)) * (d > 0 ? -1 : 1) * -1, k = [h[0] + Math.cos(a) * L, h[1] + Math.sin(a) * L], m = far ? '#b8c4d0' : K; line(c, [h, k, [fx, fy]], m, far ? 15 : 19); if (!far) line(c, [h, k, [fx, fy]], '#ffffff', 8); circ(c, k[0], k[1], far ? 13 : 17, far ? '#b8c4d0' : BL); circ(c, h[0], h[1], far ? 13 : 18, far ? '#b8c4d0' : BL); circ(c, k[0], k[1], 6, '#ffffff'); circ(c, fx, fy - 4, far ? 11 : 15, far ? '#b8c4d0' : OR); if (!sw && !far) { const q2 = u; for (let i = 0; i < 3; i++) line(c, [[fx - 22 - i * 9, gy(fx) - 6 - i * 9 * q2], [fx - 40 - i * 12, gy(fx) - 12 - i * 14 * q2]], al(OR, 1 - q2), 4); } return [fx, fy]; };
  leg(-210, 0.5, true); leg(0, 0.0, true); leg(210, 0.5, true); const a = hip(-240), b = hip(240); line(c, [a, hip(-70), hip(90), b], K, 30); line(c, [a, b], '#ffffff', 14); for (let i = 0; i < 7; i++) { const p = hip(-210 + i * 70), e = [p[0] + 5 * wave(t, 8, i / 7), p[1] - 46 - 10 * Math.sin((i / 6) * Math.PI)]; line(c, [p, e], K, 9); circ(c, e[0], e[1], 9, BL); } at(c, b[0], b[1], -tl + 0.08 * wave(t, 8, 0.3), 1, () => { line(c, [[0, 0], [70, -66]], K, 24); line(c, [[0, 0], [70, -66]], '#ffffff', 10); path(c, 'M40 -110 L128 -126 L176 -84 L156 -52 L60 -44Z', '#ffffff', K, 9); circ(c, 118, -90, 15, OR); circ(c, 122, -94, 5, '#ffffff'); line(c, [[64, -112], [50, -160]], K, 7); circ(c, 50, -164, 9, OR); }); line(c, [a, [a[0] - 60, a[1] - 40 + 16 * wave(t, 8)], [a[0] - 130, a[1] - 60 + 34 * wave(t, 8, -0.1)]], K, 11); leg(-210, 0.0, false); leg(0, 0.5, false); leg(210, 0.0, false);
  // graf ganjaran
  const gp: any[] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; gp.push([150 + u * 380, 300 - 150 * (1 - Math.exp(-u * 3.4)) - 12 * Math.sin(u * 40) * (1 - u)]); } line(c, [[150, 120], [150, 310], [540, 310]], K, 5); line(c, gp, al(BL, 0.25), 6); const n = Math.floor(fr(t) * 60); line(c, gp.slice(0, n + 1), BL, 7); circ(c, gp[n][0], gp[n][1], 12, OR);
};
export const Z0511BoneWalker: React.FC = () => <Scene bg={BG} draw={DR} />;
