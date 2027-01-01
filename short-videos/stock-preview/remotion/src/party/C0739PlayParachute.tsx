import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Payung terjun pelangi mengembang dengan bola melantun. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
const ball = (c: C, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const g = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02); g.addColorStop(0, hi); g.addColorStop(0.45, mid); g.addColorStop(1, lo); el(c, x, y, r, r, g); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const Q = ['#ff4f5e', '#ff9a2e', '#ffdc3a', '#4fc86a', '#2fa8e8', '#7a5af0'];
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#7ac858', '#5fb048', '#4f9c40'); c.fillRect(0, 0, W, H); const r = mulberry32(6); for (let i = 0; i < 2200; i++) { const x = r() * W, y = r() * H; ln(c, x, y, x + r() * 10 - 5, y - 11, r() > 0.5 ? '#94dc70' : '#3f8a34', 3); } for (let i = 0; i < 46; i++) { const x = r() * W, y = r() * H; for (let k = 0; k < 6; k++) el(c, x + Math.cos(k) * 7, y + Math.sin(k) * 7, 5, 5, '#ffffff'); el(c, x, y, 4, 4, '#ffdc3a'); } bl(c, 30, (c) => el(c, 1000, 590, 520, 480, '#1a4a1488')); };
const draw = (c: C, t: number) => {
  const CX = 960, CY = 540, N = 24, M = 22, H2 = (r: number, a: number) => { const br = 0.5 + 0.5 * wave(t, 2); return (1 - r * r) * (60 + 110 * br) + 24 * r * Math.sin(3 * a + TAU * 3 * t) * Math.sin(r * 6 - TAU * 3 * t) + 16 * r * Math.sin(5 * a - TAU * 2 * t); }, pt = (r: number, a: number) => { const h = H2(r, a), R = r * 470 * (1 + 0.014 * Math.sin(a * 12) * r) * (1 + h * 0.0005); return [CX + Math.cos(a) * R, CY + Math.sin(a) * R * 0.97 - h * 0.34, h]; }; for (let j = M - 1; j >= 0; j--) for (let i = 0; i < N * 2; i++) { const r0 = j / M, r1 = (j + 1.03) / M, a0 = i * TAU / N / 2, a1 = (i + 1.04) * TAU / N / 2, A = pt(r0, a0), B = pt(r1, a0), D = pt(r1, a1), E = pt(r0, a1), e = 0.03, nx = H2((r0 + r1) / 2 + e, a0) - H2((r0 + r1) / 2 - e, a0), ny = (H2(r1, a0 + 0.1) - H2(r1, a0 - 0.1)); const am = (a0 + a1) / 2, gx = Math.cos(am) * nx - Math.sin(am) * ny, gy = Math.sin(am) * nx + Math.cos(am) * ny, s = cl(0.5 - (gx * 0.55 + gy * 0.85) * 0.034), col = Q[Math.floor(i / 4) % 6]; pl(c, [A, B, D, E], s > 0.5 ? mix(col, '#ffffff', (s - 0.5) * 0.9) : mix(col, '#2a1040', (0.5 - s) * 0.9), null); } for (let i = 0; i < 12; i++) { const a = i * TAU / 12, p: number[][] = []; for (let j = 0; j <= 12; j++) p.push(pt(j / 12, a)); cv(c, p, '#ffffff55', 4); } const h = pt(0, 0); el(c, h[0], h[1], 36, 34, '#ffffff'); el(c, h[0], h[1], 24, 22, '#3f8a34'); for (let i = 0; i < 24; i++) { const a = i * TAU / 24 + TAU / 48, p = pt(1, a), q = pt(1.08, a); ln(c, p[0], p[1], q[0], q[1], '#ffffff', 11); ln(c, p[0], p[1], q[0], q[1], ['#ff4f5e', '#2fa8e8'][i % 2], 5); } const ring = Array.from({length: 97}, (_, i) => pt(1, i * TAU / 96)); cv(c, ring, '#ffffff', 9);
  const BL: [number, number, number, string, number][] = [[0.3, 0.4, 44, '#ff8ac0', 0], [0.5, 2.1, 54, '#ffffff', 0.3], [0.56, 3.6, 40, '#ffdc3a', 0.6], [0.4, 5.1, 48, '#8ae0ff', 0.15], [0.16, 2.9, 36, '#ff9a2e', 0.8], [0.7, 0.9, 38, '#b0ff8a', 0.45], [0.68, 4.5, 42, '#ff6a6a', 0.7]]; BL.forEach(([r, a, R, q, p], k) => { const u = fr(t * 4 + p), hh = 4 * u * (1 - u) * (200 + k * 16), aa = a + 0.3 * wave(t, 1, p), G = pt(r, aa), s = 1 + hh / 620, x = G[0] + 10 * wave(t, 1, p), y = G[1] - R * 0.6 - hh * 0.3; el(c, G[0] + 20 + hh * 0.34, G[1] + 14 + hh * 0.3, R * s * 0.95, R * s * 0.9, `rgba(30,10,50,${0.3 * (1 - hh / 330)})`); ball(c, x, y, R * s, '#ffffff', q, mix(q, '#2a1040', 0.45)); at(c, x, y, TAU * (t * 2 + p), s, () => { star(c, 0, 0, R * 0.46, R * 0.2, 5, 0, '#ffffffaa'); }); el(c, x - R * s * 0.36, y - R * s * 0.42, R * 0.2, R * 0.13, '#ffffffdd', null, 0, -0.6); });
};
export const C0739PlayParachute: React.FC = stage(bg, draw);
