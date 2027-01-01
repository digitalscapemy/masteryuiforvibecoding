import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** magnet menyusun blok tidak sekata hingga seimbang; blok turun, menara condong dan stabil. Teknik: bauhaus. */
const BL = [[300, 62, '#1f2f5a', 0], [190, 92, '#e8604f', 34], [250, 54, '#f0b43a', -42], [120, 110, '#1f2f5a', 22], [210, 60, '#e8604f', -18], [90, 90, '#f0b43a', 8]] as any[];
const BG = (c: any) => { fill(c, '#f3eadb'); c.fillStyle = '#e8604f'; c.fillRect(1560, 0, 360, 360); circ(c, 1740, 540, 180, '#1f2f5a'); c.fillStyle = '#f0b43a'; c.beginPath(); c.arc(1560, 720, 360, 0, Math.PI / 2); c.lineTo(1560, 720); c.fill(); c.fillStyle = '#1f2f5a'; c.fillRect(0, 960, 1560, 120); for (let i = 0; i < 11; i++) { c.fillStyle = '#f3eadb'; c.fillRect(60 + i * 140, 1000, 70, 10); } for (let i = 0; i < 7; i++) line(c, [[90, 120 + i * 26], [90 + 200 - i * 22, 120 + i * 26]], '#1f2f5a', 9); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .62);
  const n = BL.length, D = 0.115, T0 = 0.03, TE = 0.86, X = 800; let y = 960; const out = ss(TE, 0.97, t), lean = BL.reduce((s, b, i) => { const q = t - T0 - i * D - 0.06; return s + (q > 0 ? 0.05 * Math.sign(b[3] || 1) * Math.exp(-q * 13) * Math.cos(q * 90) : 0); }, 0); line(c, [[0, 92], [1560, 92]], '#1f2f5a', 14); let mx = X, grip = 0, my = 250, act = -1;
  at(c, X, 960, lean * (1 - out), 1, () => { BL.forEach(([w, h, k, dx], i) => { y -= h; const q = (t - T0 - i * D) / D; if (q < 0) return; const dn = ss(0.12, 0.5, q), yy = lerp(330 - 960 + h / 2, y - 960 + h / 2, dn), sx = out * (i % 2 ? 1 : -1) * 1300; if (q < 0.55) { act = i; mx = X + lerp(dx * 3, dx, ss(0, 0.4, q)); my = 960 + yy - h / 2; grip = 1; } at(c, lerp(dx * 3, dx, ss(0, 0.4, q)) + sx, yy, out * (i % 2 ? 2 : -2), 1, () => { c.fillStyle = k; c.fillRect(-w / 2, -h / 2, w, h); if (i % 3 === 0) { circ(c, -w * 0.25, 0, h * 0.24, '#f3eadb'); circ(c, w * 0.25, 0, h * 0.24, '#f3eadb'); } else if (i % 3 === 1) poly(c, [[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h / 2]], al('#1f2f5a', 0.85)); else for (let m = 0; m < 4; m++) { c.fillStyle = '#1f2f5a'; c.fillRect(-w * 0.4 + m * w * 0.22, -h * 0.3, w * 0.1, h * 0.6); } }); }); });
  if (act < 0) { const i = Math.min(n - 1, Math.max(0, Math.floor((t - T0) / D))), nx = BL[(i + 1) % n][3] * 3; mx = X + (t > T0 + n * D || t < T0 ? lerp(BL[n - 1][3], BL[0][3] * 3, ss(T0 + n * D, 0.99, t)) : lerp(BL[i][3], i + 1 < n ? nx : 0, ss(0.55, 0.98, fr((t - T0) / D)))); const q = fr((t - T0) / D); my = t > T0 + n * D || t < T0 ? 250 : lerp(300, 250, q); } line(c, [[mx, 92], [mx, my - 62]], '#1f2f5a', 10); rr(c, mx - 46, 70, 92, 44, 6, '#e8604f'); for (const s of [-1, 1]) circ(c, mx + s * 26, 92, 13, '#f3eadb'); path(c, `M${mx - 62} ${my - 4} L${mx - 62} ${my - 36} A62 62 0 0 1 ${mx + 62} ${my - 36} L${mx + 62} ${my - 4} L${mx + 30} ${my - 4} L${mx + 30} ${my - 36} A30 30 0 0 0 ${mx - 30} ${my - 36} L${mx - 30} ${my - 4}Z`, '#e8604f'); for (const s of [-1, 1]) { c.fillStyle = '#f3eadb'; c.fillRect(mx + s * 46 - 16, my - 20, 32, 16); } if (grip) for (let k = 0; k < 3; k++) { const u = fr(t * 20 + k / 3); arc(c, mx, my - 20, 70 + u * 44, 0.5, Math.PI - 0.5, al('#f0b43a', 1 - u), 6); }
  const bal = clamp((t - T0) / (n * D)) * (1 - out); rr(c, 230, 560, 26, 320, 0, '#d8cbb4'); rr(c, 230, 880 - 320 * bal, 26, 320 * bal, 0, '#e8604f'); at(c, 243, 480, -lean * 12 * (1 - out), 1, () => { rr(c, -90, -7, 180, 14, 0, '#1f2f5a'); circ(c, -74, 0, 18, '#e8604f'); circ(c, 74, 0, 18, '#f0b43a'); }); poly(c, [[243, 486], [223, 530], [263, 530]], '#1f2f5a');
};
export const Z0508BalanceStack: React.FC = () => <Scene bg={BG} draw={DR} />;
