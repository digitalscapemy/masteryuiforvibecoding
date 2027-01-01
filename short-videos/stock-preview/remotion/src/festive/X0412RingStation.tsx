import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;
const rot = (p: number[], ax: number, ay: number) => { const [x, y, z] = p, a = Math.cos(ay), b = Math.sin(ay), c = Math.cos(ax), s = Math.sin(ax), X = x * a + z * b, Z = -x * b + z * a; return [X, y * c - Z * s, y * s + Z * c]; };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, W, H, [[0, '#050a24'], [0.6, '#0d1a4a'], [1, '#2a1a5a']]); c.fillRect(0, 0, W, H);
  rng(3, 260, (r) => { const s = r(); dot(c, r() * W, r() * H, 0.6 + s * s * 2, rgba('#ffffff', 0.3 + 0.5 * (0.5 + 0.5 * wave(t, 1 + Math.floor(r() * 3), r())))); });
  dot(c, 250, 1180, 820, rad(c, 250, 1180, 820, [[0.77, 'rgba(90,180,255,0.75)'], [1, 'rgba(90,180,255,0)']])); dot(c, 250, 1180, 640, rad(c, 420, 760, 1000, [[0, '#9fe6ff'], [0.35, '#2d86d0'], [0.8, '#0b2560']]));
  c.save(); c.beginPath(); c.arc(250, 1180, 640, 0, TAU); c.clip(); rng(8, 30, (r) => { const y = 560 + r() * 520, x = mod(r() + t) * 1300 - 350; c.fillStyle = 'rgba(255,255,255,0.2)'; c.beginPath(); c.ellipse(x, y, 60 + r() * 170, 7 + r() * 14, -0.1, 0, TAU); c.fill(); }); c.restore();
  const cx = 1220, cy = 500, ax = 1.08, tilt = -0.32, V = (p: number[]) => { const q = rot(p, ax, 0), a = Math.cos(tilt), b = Math.sin(tilt), k = 1500 / (1500 + q[2]); return [cx + (q[0] * a - q[1] * b) * k, cy + (q[0] * b + q[1] * a) * k, q[2], k]; };
  const L = [-0.5, -0.62, -0.6], F: {z: number; f: () => void}[] = [];
  const quad = (P: number[][], n: number[], col: string) => { const q = P.map(V), m = rot(n, ax, 0), d = clamp(0.5 + 0.55 * (m[0] * L[0] + m[1] * L[1] + m[2] * L[2])); if ((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]) > 0) return; F.push({z: q.reduce((s, e) => s + e[2], 0) / 4, f: () => { c.fillStyle = c.strokeStyle = mix('#151b3c', col, d); c.lineWidth = 1; c.beginPath(); q.forEach((e, i) => i ? c.lineTo(e[0], e[1]) : c.moveTo(e[0], e[1])); c.closePath(); c.fill(); c.stroke(); }}); };
  const N = 72, a0 = t * TAU, R = 400, w = 58, h = 52;
  for (let i = 0; i < N; i++) { const a = a0 + (i / N) * TAU, b = a0 + ((i + 1) / N) * TAU, m = (a + b) / 2, col = i % 6 === 0 ? '#ff6b6b' : i % 6 === 3 ? '#4fc08a' : '#eef3ff', G = (r: number, an: number, y: number) => [Math.cos(an) * r, Math.sin(an) * r, y];
    quad([G(R + w, a, -h), G(R + w, b, -h), G(R + w, b, h), G(R + w, a, h)], [Math.cos(m), Math.sin(m), 0], col); quad([G(R - w, b, -h), G(R - w, a, -h), G(R - w, a, h), G(R - w, b, h)], [-Math.cos(m), -Math.sin(m), 0], col);
    quad([G(R - w, a, -h), G(R - w, b, -h), G(R + w, b, -h), G(R + w, a, -h)], [0, 0, -1], col); quad([G(R + w, a, h), G(R + w, b, h), G(R - w, b, h), G(R - w, a, h)], [0, 0, 1], col);
    const p = V(G(R + w + 4, m, 0)), q = V(G(R, m, -h - 3)), on = 0.4 + 0.6 * (0.5 + 0.5 * wave(t, 4, i / 12)), k = ['#ffd76a', '#ff7a7a', '#7fe8ff'][i % 3]; [p, q].forEach((e, j) => { const nz = rot(j ? [0, 0, -1] : [Math.cos(m), Math.sin(m), 0], ax, 0)[2]; if (nz < 0.05) F.push({z: e[2] - 26, f: () => { dot(c, e[0], e[1], 24 * on, rad(c, e[0], e[1], 24 * on, [[0, rgba(k, 0.8)], [1, rgba(k, 0)]])); dot(c, e[0], e[1], 4.5, '#fffbe8'); }}); }); }
  ar(6, (s) => { const a = a0 + (s * TAU) / 6; ar(10, (i) => { const r = 70 + i * 28, p = V([Math.cos(a) * r, Math.sin(a) * r, 0]); F.push({z: p[2], f: () => dot(c, p[0], p[1], 15 * p[3], rad(c, p[0] - 5, p[1] - 6, 20, [[0, '#dfe7fb'], [1, '#4a568a']]))}); }); });
  ar(9, (i) => { const p = V([0, 0, 110 - i * 30]), r = [40, 62, 76, 80, 80, 76, 62, 44, 24][i]; F.push({z: p[2] - 30, f: () => dot(c, p[0], p[1], r * p[3], rad(c, p[0] - r * 0.4, p[1] - r * 0.4, r * 1.5, [[0, '#ffffff'], [0.5, i % 3 === 1 ? '#e2485a' : '#b9c5e6'], [1, '#27305e']]))}); });
  F.sort((p, q) => q.z - p.z).forEach((f) => f.f());
  const top = V([0, 0, -190]); dot(c, top[0], top[1], 110, rad(c, top[0], top[1], 110, [[0, 'rgba(255,230,140,0.9)'], [0.3, 'rgba(255,220,120,0.3)'], [1, 'rgba(255,220,120,0)']])); c.fillStyle = '#fff3b8'; c.fill(new Path2D(star(top[0], top[1], 40 + 5 * wave(t, 3), 5, 0.42)));
  ar(3, (i) => { const k = mod(t + i / 3), e = ss(0, 0.8, k), x = lerp(-120, top[0] - 190, e), y = lerp(560 - i * 190, top[1] + 60 + i * 30, e), s = lerp(1.5, 0.35, e), o = ss(0, 0.06, k) * (1 - ss(0.82, 0.95, k)); c.save(); c.globalAlpha = o; c.translate(x, y); c.scale(s, s); c.fillStyle = lin(c, -190, 0, -40, 0, [[0, 'rgba(120,210,255,0)'], [1, 'rgba(170,230,255,0.9)']]); c.beginPath(); c.moveTo(-50, -20); c.lineTo(-190 - 24 * wave(t, 20), 0); c.lineTo(-50, 20); c.fill(); const q = ['#e6394f', '#2f9f70', '#3e7be0'][i]; c.fillStyle = lin(c, 0, -46, 0, 46, [[0, mix(q, '#ffffff', 0.4)], [0.5, q], [1, mix(q, '#050a24', 0.6)]]); c.beginPath(); c.roundRect(-54, -44, 108, 88, 20); c.fill(); c.fillStyle = '#ffe9ae'; c.fillRect(-10, -44, 20, 88); c.fillRect(-54, -9, 108, 18); c.beginPath(); c.ellipse(-20, -56, 22, 13, 0.5, 0, TAU); c.ellipse(20, -56, 22, 13, -0.5, 0, TAU); c.fill(); c.restore(); });
};
export const X0412RingStation: React.FC = () => <Cv d={draw} />;
