import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga hidrangea bertukar warna berombak. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Gumpalan organik tertutup licin. */
const blob = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3) => { const n = pts.length; c.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const o = pts[n - 1]; c.moveTo((o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#fbf4e4', '#f8eedc', '#f0e2ca'); c.fillRect(0, 0, W, H); for (let k = 0; k < 9; k++) { const r = mulberry32(k); blob(c, Array.from({length: 12}, (_, i) => [1240 + Math.cos(i * 0.524) * (430 + r() * 210), 470 + Math.sin(i * 0.524) * (340 + r() * 160)]), al(['#f4d4d8', '#d4e0ec', '#f8ecd0'][k % 3], 0.13)); } P(c, 'M0 890Q960 850 1920 896V1080H0Z', '#e8d4b4'); for (let k = 0; k < 50; k++) { const r = mulberry32(k + 20), y = 890 + r() * 180; P(c, `M${r() * W} ${y}q140 ${r() * 16 - 8} 300 0`, null, al(k % 2 ? '#fff6e4' : '#c8ac84', 0.26), 5 + r() * 10); } bl(c, 16, (c) => el(c, 1290, 966, 250, 24, '#8a6a4066')); nz(c, 0.12, 6, 4); };
const HD = [[1010, 420, 185, 0], [1470, 430, 190, 1], [1240, 270, 200, 2], [1110, 590, 160, 3], [1390, 600, 165, 4]].map(([x, y, R, k]) => { const o: number[][] = []; for (let i = 0; i < 74; i++) { const r = mulberry32(i + k * 100), d = Math.sqrt((i + 0.5) / 74), a = i * 2.39996 + k; o.push([x + Math.cos(a) * R * d, y + Math.sin(a) * R * d * 0.9, d, r() * TAU, 0.86 + r() * 0.34, r()]); } return {x, y, R, k, f: o.sort((p, q) => q[2] - p[2])}; });
const draw = (c: C, t: number) => {
  const lf = (x: number, y: number, a: number, s: number, q: string, k: number) => at(c, x, y, a + 0.025 * wave(t, 2, k), s, () => { P(c, 'M0 0C40 -76 170 -96 250 0C170 82 40 74 0 0Z', q); P(c, 'M0 0C60 -8 170 -10 240 0C170 70 50 64 0 0Z', al('#1f4a34', 0.2)); ln(c, 6, 0, 236, 0, '#c8e0a8', 5); for (let i = 0; i < 6; i++) { const u = 40 + i * 32; P(c, `M${u} 0q22 -24 34 -46M${u} 0q22 20 34 40`, null, al('#c8e0a8', 0.6), 3); } }); const V = 'M1130 660C1120 700 1146 730 1130 780C1100 850 1110 950 1170 960H1320C1380 950 1390 850 1360 780C1344 730 1370 700 1360 660Z'; P(c, V, lg(c, 1110, 0, 1380, 0, '#b4d0d4aa', '#e8f4f444', '#ffffff33', '#a8c8d0aa')); c.save(); c.clip(new Path2D(V)); const wl = 770 + 2 * wave(t, 2); c.fillStyle = lg(c, 0, wl, 0, 960, '#a8d4d8aa', '#7ab4bcaa'); c.fillRect(1080, wl, 330, 220); [[1170, -30], [1210, 16], [1245, 0], [1285, 24], [1320, -20]].forEach(([x, d]) => { ln(c, x, 640, x + d, 950, '#4f8a54', 13); ln(c, x - 3, 640, x + d - 3, 950, '#8ab87a', 4); }); el(c, 1245, wl, 130, 11, '#dff2f2aa'); c.restore(); P(c, V, null, '#ffffffcc', 6); P(c, 'M1136 800C1116 850 1122 910 1146 936', null, '#ffffffdd', 11); [[1060, 620, 2.75, 1.05, '#5a9a5e', 0], [1440, 640, 0.35, 1.05, '#4f8f58', 0.3], [1000, 520, 3.5, 0.95, '#6fab66', 0.5], [1500, 520, -0.42, 0.95, '#5a9a5e', 0.7], [1180, 680, 2.2, 0.8, '#6fab66', 0.2], [1330, 690, 0.95, 0.8, '#4f8f58', 0.9], [1120, 190, 3.9, 0.7, '#5a9a5e', 0.4], [1370, 190, -0.8, 0.7, '#6fab66', 0.6]].forEach(([x, y, a, s, q, k]) => lf(x as number, y as number, a as number, s as number, q as string, k as number));
  HD.forEach(({x, y, R, k, f}) => { const bx = 4 * wave(t, 2, k * 0.2), by = 3 * wave(t, 2, k * 0.2 + 0.25); el(c, x + bx + 10, y + by + 16, R * 0.98, R * 0.9, '#3a4a4a33'); el(c, x + bx, y + by, R * 0.96, R * 0.86, mix('#5a6a9a', '#a85a80', 0.5)); f.forEach(([fx, fy, d, rot, s, v]) => { const w = ss(0.25, 0.75, 0.5 + 0.5 * Math.cos(TAU * t - (fx * 0.0042 + fy * 0.0026) + v * 0.5)), base = mix('#f490b0', '#7aa8ec', w), sh = cl(0.5 - (1 - d) * 0.5 + ((fy - y) / R) * 0.22 + ((fx - x) / R) * 0.12), q = mix(base, '#4a3a7a', sh * 0.42), L = mix(base, '#ffffff', 0.5 * (1 - sh)); at(c, fx + bx, fy + by, rot + 0.05 * wave(t, 2, v), s * (R / 185), () => { for (let p = 0; p < 4; p++) at(c, 0, 0, p * PI / 2, 1, () => { P(c, 'M0 0C-24 -8 -24 -34 0 -36C24 -34 24 -8 0 0Z', p % 2 ? q : mix(q, '#ffffff', 0.14), al('#4a3a7a', 0.16), 1.6); P(c, 'M0 -5C-10 -12 -11 -27 -2 -31', null, al(L as string, 0.75), 4); }); el(c, 0, 0, 5, 5, '#fdf4d0', al('#7a8a5a', 0.5), 1.5); }); }); }); for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618), x = 420 + fr(i * 0.377) * 1200 - 190 * u + 50 * Math.sin(u * 8 + i), y = 160 + u * 860, k = Math.min(1, Math.sin(PI * u) * 4), q = mix('#f490b0', '#7aa8ec', 0.5 + 0.5 * Math.cos(TAU * t - x * 0.0042)); at(c, x, y, i + u * 8, [k, k * (0.45 + 0.5 * Math.sin(u * 14 + i))], () => P(c, 'M0 16C-24 8 -24 -18 0 -20C24 -18 24 8 0 16Z', q)); } [[1010, 980, 0.4], [1080, 1010, 2], [1540, 990, 1.2], [880, 1000, 3]].forEach(([x, y, a], i) => at(c, x, y, a, [1, 0.6], () => P(c, 'M0 16C-24 8 -24 -18 0 -20C24 -18 24 8 0 16Z', i % 2 ? '#f4a4be' : '#94b8ec')));
};
export const C0780RevealHydrangea: React.FC = stage(bg, draw);
