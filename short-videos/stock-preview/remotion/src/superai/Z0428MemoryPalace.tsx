import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lorong gerbang tak berkesudahan dengan objek dalam ceruk; kamera maju. Teknik: 3D canvas. */
const SG = 9, ZL = 3.2, KO = ['#f6a58c', '#8f7fd0', '#f2c063', '#6fc2c0'];
const BG = (c: any) => fill(c, '#fbe3cf');
const ob = (c: any, k: number) => { if (k === 0) { rr(c, -30, -24, 60, 24, 3, '#8f4f8a'); rr(c, -26, -46, 54, 20, 3, '#f2c063'); rr(c, -30, -66, 58, 18, 3, '#6fc2c0'); } else if (k === 1) { path(c, 'M-22 0 Q-44 -46 -14 -74 L-14 -92 L14 -92 L14 -74 Q44 -46 22 0Z', '#4f7fc0'); rr(c, -19, -98, 38, 10, 4, '#f2c063'); } else if (k === 2) { circ(c, 0, -52, 32, '#6fc2c0', '#f2c063', 5); ell(c, 0, -52, 14, 32, 0, null, '#fbe3cf', 3); rr(c, -22, -12, 44, 12, 3, '#8f4f8a'); } else if (k === 3) { path(c, 'M-26 0 L26 0 L8 -46 L26 -92 L-26 -92 L-8 -46Z', '#f2c063'); rr(c, -32, -8, 64, 9, 2, '#8f4f8a'); rr(c, -32, -98, 64, 9, 2, '#8f4f8a'); } else if (k === 4) { path(c, 'M0 0 Q-6 -40 0 -60', null, '#4f9a7a', 8); for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; circ(c, Math.cos(a) * 18, -70 + Math.sin(a) * 18, 14, '#e86a7a'); } circ(c, 0, -70, 12, '#f2c063'); } else { poly(c, [[-26, 0], [26, 0], [0, -84]], '#e86a7a'); circ(c, 0, -90, 14, '#f2c063'); } };
const DR = (c: any, t: number) => {
  const F = 760, cx = 960, cy = 520, ease = t; // maju 6 segmen = corak objek berulang
  const P = (x: number, y: number, z: number) => [cx + (x * F) / z, cy - (y * F) / z]; const n = 30, off = fr(ease * 6), base = Math.floor(ease * 6);
  const fog = (h: string, z: number) => mix(h, '#fff1dc', clamp((z / (n * ZL)) ** 0.8 * 1.15));
  for (let s = n; s >= 0; s--) { const z0 = (s - off) * ZL + 0.7, z1 = z0 + ZL; if (z1 < 0.5) continue; const a = Math.max(0.42, z0), id = (((s + base) % 6) + 6) % 6;
    // lantai papan dam
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const q0 = Math.max(0.42, lerp(z0, z1, j / 2)), q1 = Math.max(0.42, lerp(z0, z1, (j + 1) / 2)), x = -3 + i; poly(c, [P(x, -1.7, q0), P(x + 1, -1.7, q0), P(x + 1, -1.7, q1), P(x, -1.7, q1)], fog((i + j) % 2 ? '#e88f78' : '#fbd9bd', q1)); }
    for (const sd of [-1, 1]) { const X = sd * 3; poly(c, [P(X, -1.7, a), P(X, -1.7, z1), P(X, 2.2, z1), P(X, 2.2, a)], fog(sd < 0 ? '#c98bb0' : '#e7a48f', (a + z1) / 2));
      // ceruk gerbang
      const m0 = lerp(z0, z1, 0.3), m1 = lerp(z0, z1, 0.82); if (m0 > 0.6) { const arcp: any[] = [P(X, -0.9, m0)]; for (let k = 0; k <= 12; k++) { const u = k / 12; arcp.push(P(X, 0.7 + Math.sin(u * Math.PI) * 0.75, lerp(m0, m1, u))); } arcp.push(P(X, -0.9, m1)); poly(c, arcp, fog('#5b3f86', m1 * 0.9), fog('#f2c063', m1), 30 / m1); const o = P(X * 0.99, -0.9, (m0 + m1) / 2), sc = F / ((m0 + m1) / 2) / 105; glow(c, o[0], o[1] - 50 * sc, 110 * sc, '#ffe0a0', 0.8); at(c, o[0], o[1], 0, [sc * 0.62, sc], () => ob(c, (id + (sd > 0 ? 3 : 0)) % 6)); } }
    // rusuk gerbang
    if (z0 > 0.45) { const w = 0.34, pts = (R: number, yy: number) => { const p: any[] = [P(-R, -1.7, z0)]; for (let k = 0; k <= 22; k++) { const u = Math.PI - (k / 22) * Math.PI; p.push(P(Math.cos(u) * R, yy + Math.sin(u) * R * 0.75, z0)); } p.push(P(R, -1.7, z0)); return p; }; const o = pts(3.05, 1.5), q = pts(3.05 - w, 1.5), top = [P(-9, -1.7, z0), P(-9, 7, z0), P(9, 7, z0), P(9, -1.7, z0)]; c.beginPath(); top.forEach((p, k) => (k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); q.slice().reverse().forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); paint(c, fog(KO[id % 2 ? 1 : 0], z0 * 0.9)); line(c, q, fog('#f2c063', z0), 46 / z0); line(c, o, fog('#fff1dc', z0), 14 / z0); } }
  glow(c, cx, cy - 10, 270, '#fffaf0', 1); for (let i = 0; i < 26; i++) { const r = mulberry32(i + 2), u = fr(r() + t * 2), z = 9 * (1 - u) + 0.9, p = P((r() - 0.5) * 4, (r() - 0.3) * 2.6, z); circ(c, p[0], p[1], (9 / z) * Math.sin(u * Math.PI), al('#fff4cf', 0.9)); }
};
export const Z0428MemoryPalace: React.FC = () => <Scene bg={BG} draw={DR} />;
