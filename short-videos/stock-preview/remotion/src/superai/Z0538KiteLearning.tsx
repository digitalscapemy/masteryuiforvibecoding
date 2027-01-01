import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const hatch = (c: any, x: number, y: number, w: number, h: number, a: number, g: number, s: any, lw: number, wob = 0) => at(c, x + w / 2, y + h / 2, a, 1, () => { const R = Math.hypot(w, h) / 2; c.beginPath(); for (let v = -R; v < R; v += g) { c.moveTo(-R, v); if (wob) for (let u = -R; u <= R; u += 40) c.lineTo(u, v + Math.sin(u * 0.03 + v * 0.7) * wob); else c.lineTo(R, v); } paint(c, null, s, lw); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** layang-layang belajar menstabil di angin; layang-layang melukis lapan, ekor. Teknik: woodblock. */
const ID = '#1f3a63', CR = '#f4e8cf', RD = '#cf4530';
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#3a6a98', [0.35, '#9cc0cc'], [0.65, CR])); hatch(c, -100, 0, W + 200, H, 0, 8, al(ID, 0.05), 2, 2); const M = (x: number, y: number, s: number) => { poly(c, [[x - 520 * s, y], [x - 250 * s, y - 210 * s], [x - 70 * s, y - 400 * s], [x - 20 * s, y - 412 * s], [x + 30 * s, y - 398 * s], [x + 240 * s, y - 200 * s], [x + 560 * s, y]], '#4a78a0', ID, 5); poly(c, [[x - 118 * s, y - 350 * s], [x - 70 * s, y - 400 * s], [x - 20 * s, y - 412 * s], [x + 30 * s, y - 398 * s], [x + 92 * s, y - 340 * s], [x + 50 * s, y - 300 * s], [x + 20 * s, y - 344 * s], [x - 20 * s, y - 284 * s], [x - 60 * s, y - 340 * s], [x - 92 * s, y - 302 * s]], CR, ID, 4); }; M(560, 860, 1); for (const [y, h, s] of [[850, '#7aa08a', 4], [910, '#4f8070', 9], [985, '#2f5a5a', 14]] as any[]) { const r = mulberry32(s), p: any[] = [[-300, H + 90], [-60, y]]; for (let i = 0; i <= 11; i++) p.push([i * 190 - 50, y - (i % 2) * (30 + r() * 60)]); p.push([W + 300, y], [W + 300, H + 90]); smooth(c, p, h, ID, 4); } };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 4; i++) { const u = fr(t + i / 4), x = -360 + u * (W + 720), y = 130 + i * 160; for (let k = 0; k < 3; k++) path(c, `M${x + k * 34} ${y + k * 22} q90 ${-26 + 8 * k} 190 0 q60 18 84 -14 q-6 -24 -30 -10`, null, al(CR, 0.85), 6); }
  const KP = (T: number) => { const a = TAU * T * 2, w = 1 - 0.55 * (0.5 - 0.5 * Math.cos(TAU * T)); return [1180 + 400 * w * Math.sin(a), 330 + 210 * w * Math.sin(a * 2) * 0.62 + 20 * Math.sin(a * 5) * w]; }; const K0 = KP(t), K1 = KP(t + 0.004), an = Math.atan2(K1[1] - K0[1], K1[0] - K0[0]), tl = 0.5 * Math.cos(an) * (1) + 0.12 * wave(t, 6); for (let i = 1; i < 60; i++) { const a = KP(t - i * 0.006), b = KP(t - (i - 1) * 0.006); if (i % 3) line(c, [a, b], al(CR, 0.75 * (1 - i / 60)), 6); }
  // tiang angin dengan gegelung penggulung
  const hx = 470, hy = 820; smooth(c, [[hx, hy], [lerp(hx, K0[0], 0.35), lerp(hy, K0[1], 0.35) + 100], [lerp(hx, K0[0], 0.72), lerp(hy, K0[1], 0.72) + 54], K0], null, ID, 4, false); rr(c, hx - 10, hy - 10, 20, 150, 3, '#8a5a34', ID, 5); at(c, hx, hy - 6, TAU * t * 3, 1, () => { circ(c, 0, 0, 46, '#c98a4a', ID, 6); circ(c, 0, 0, 29, CR, ID, 4); for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); rr(c, -4, 0, 8, 46, 2, ID); } circ(c, 0, 0, 9, RD, ID, 3); });
  // ekor
  for (const s of [-1, 1]) { const T: any[] = []; for (let i = 0; i <= 26; i++) { const u = i / 26, b = KP(t - u * 0.045); T.push([lerp(K0[0], b[0], u) - Math.sin(tl) * -150 * u * 0 + s * 40 * (1 - u * 0.4) + 20 * Math.sin(u * 9 - TAU * t * 8 + s), K0[1] + 130 + u * 250 + (b[1] - K0[1]) * u * 0.5]); } line(c, T, ID, 15); line(c, T, s > 0 ? RD : CR, 8); for (let i = 5; i < 26; i += 6) at(c, T[i][0], T[i][1], 0.5 * Math.sin(i), 1, () => { poly(c, [[0, 0], [-24, -13], [-24, 13]], s > 0 ? CR : RD, ID, 3); poly(c, [[0, 0], [24, -13], [24, 13]], s > 0 ? CR : RD, ID, 3); }); }
  at(c, K0[0], K0[1], tl, 1, () => { rr(c, -112, -150, 224, 300, 4, CR, ID, 7); clip(c, () => { c.beginPath(); c.rect(-108, -146, 216, 292); }, () => { circ(c, 0, -46, 66, RD); for (let i = 0; i < 4; i++) { const p: any[] = [[-120, 160]]; for (let x = -120; x <= 120; x += 8) p.push([x, 46 + i * 30 - 24 * Math.abs(Math.sin(((x + i * 30 + t * 480) / 60) * Math.PI / 2))]); p.push([120, 160]); poly(c, p, ['#8fb4c4', '#4a78a0', '#2f5a88', ID][i], ID, 3.5); } }); line(c, [[0, -150], [0, 150]], al('#8a5a34', 0.6), 5); line(c, [[-112, -60], [112, -60]], al('#8a5a34', 0.6), 5); line(c, [[-112, -150], [112, 150]], al('#8a5a34', 0.35), 4); line(c, [[112, -150], [-112, 150]], al('#8a5a34', 0.35), 4); });
};
export const Z0538KiteLearning: React.FC = () => <Scene bg={BG} draw={DR} />;
