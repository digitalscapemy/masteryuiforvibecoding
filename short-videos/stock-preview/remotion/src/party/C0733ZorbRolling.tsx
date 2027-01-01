import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola zorb gergasi bergolek di padang. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 800, '#4aa8ec', '#94d4fa', '#dff4fd'); c.fillRect(0, 0, W, H); bl(c, 9, (c) => { [[260, 240, 1.1], [860, 150, 0.8], [1560, 260, 1.2]].forEach(([x, y, s]) => { [[-90, 10, 50], [-30, -18, 66], [44, -8, 58], [104, 14, 42]].forEach(([a, b, r]) => el(c, x + a * s, y + b * s, r * s, r * s * 0.8, '#ffffff')); }); }); P(c, 'M0 760C400 690 800 730 1200 740S1700 700 1920 740V1080H0Z', lg(c, 0, 700, 0, H, '#a4dc78', '#6cb850', '#4a963e')); bl(c, 7, (c) => { const r = mulberry32(3); for (let i = 0; i < 26; i++) el(c, i * 78, 742 - 14 * Math.sin(i), 52 + r() * 26, 40 + r() * 30, mix('#5aa84a', '#8acb68', r())); }); const r = mulberry32(6); for (let i = 0; i < 800; i++) { const x = r() * W, y = 780 + r() * 300, s = 0.5 + (y - 760) / 260; ln(c, x, y, x + r() * 9 - 4, y - 13 * s, al(r() > 0.5 ? '#c0ec94' : '#3f8a38', 0.5), 3 * s); }  };
const GY = (x: number) => 850 + 0.05 * x + 12 * Math.sin(x * 0.004);
const zorb = (c: C, x: number, y: number, R: number, a: number, q: string, q2: string, sq: number) => at(c, x, y, 0, [1 + sq, 1 - sq], () => {
  const pr = (u: number, v: number, r: number) => { const X0 = Math.cos(v) * Math.cos(u), Y0 = Math.cos(v) * Math.sin(u), Z0 = Math.sin(v), A = u + a, px = Math.cos(v) * Math.cos(A), py = Math.cos(v) * Math.sin(A), ti = 0.5; void X0; void Y0; return [(px * Math.cos(ti) + Z0 * Math.sin(ti)) * r, py * r, Z0 * Math.cos(ti) - px * Math.sin(ti)]; };
  el(c, 0, 0, R, R, rg(c, -R * 0.3, -R * 0.35, R * 1.6, '#ffffff30', '#e4f6ff3c', '#8accf066'));
  const seg = (front: boolean) => { for (let g = 0; g < 5; g++) { const v0 = -0.86 + g * 0.43, col = g % 2 ? q2 : q; for (let i = 0; i < 48; i++) { const u0 = i * TAU / 48, u1 = (i + 1.06) * TAU / 48, A = pr(u0, v0, R * 0.97), B = pr(u1, v0, R * 0.97), C1 = pr(u1, v0 + 0.16, R * 0.97), D = pr(u0, v0 + 0.16, R * 0.97); if ((A[2] + C1[2] > 0) !== front) continue; const on = i % 8 < 5; if (on) pl(c, [A, B, C1, D], al(front ? col : mix(col, '#d8f0fc', 0.5) as string, front ? 0.86 : 0.4)); } } for (let i = 0; i < 90; i++) { const v = -1.2 + (i % 10) * 0.266, u = (i * 2.39996) % TAU, p = pr(u, v, R), o = pr(u, v, R * 0.68); if ((p[2] > 0) === front) { ln(c, p[0], p[1], o[0], o[1], front ? '#ffffffaa' : '#ffffff44', 2); el(c, p[0], p[1], 5, 5, front ? '#ffffffee' : '#ffffff66'); } } };
  seg(false); el(c, 0, 0, R * 0.68, R * 0.68, rg(c, -R * 0.2, -R * 0.25, R * 1.1, '#ffffff44', '#d4f0fc33', '#7cc0e866'), '#ffffff88', 4); { const p = pr(0.7, 0.02, R * 0.84); if (p[2] < 0) el(c, p[0], p[1], 30, 30, '#5aa0c866', '#ffffffaa', 6); } seg(true); { const p = pr(0.7, 0.02, R * 0.99); if (p[2] > 0) { const k = Math.max(0.12, p[2]); at(c, p[0], p[1], Math.atan2(p[1], p[0]), [k, 1], () => { el(c, 0, 0, R * 0.25, R * 0.25, '#3f88b466', q, R * 0.05); }); } }
  el(c, 0, 0, R - 2, R - 2, null, '#ffffffcc', 5); el(c, 0, 0, R, R, null, '#5aa8d466', 3); at(c, -R * 0.45, -R * 0.55, -0.7, 1, () => { el(c, 0, 0, R * 0.26, R * 0.1, '#ffffffcc'); el(c, R * 0.36, 8, R * 0.05, R * 0.05, '#ffffffbb'); }); c.beginPath(); c.arc(0, 0, R * 0.9, 0.3, 1.25); c.strokeStyle = '#ffffff88'; c.lineWidth = 9; c.stroke();
});
const draw = (c: C, t: number) => {
  [[0.05, 150, '#ffc92e', '#f0503a', 3], [0.38, 190, '#2f86e8', '#ffc92e', 2], [0.72, 165, '#f0503a', '#3fc08a', 3]].map(([p, R, q, q2, b]) => { const u = fr(t + (p as number)), r = R as number, x = lp(-260, 2180, u), bn = b as number, w = fr(u * bn * 2), h = 4 * w * (1 - w) * (34 + 46 * (1 - Math.abs(2 * u - 1))), sq = 0.05 * Math.exp(-((Math.min(w, 1 - w) / 0.07) ** 2)), gy = GY(x) + (r - 150) * 1.1; return {x, r, h, sq, gy, q: q as string, q2: q2 as string, a: u * 2440 / r}; }).sort((a, b) => a.gy - b.gy).forEach(({x, r, h, sq, gy, q, q2, a}) => { const k = 1 - h / 150; c.save(); c.translate(x + 26, gy); c.scale(1, 0.15); c.fillStyle = rg(c, 0, 0, r * 1.05, al('#1f4a20', 0.5 * k), al('#1f4a20', 0.3 * k), al('#1f4a20', 0)); c.beginPath(); c.arc(0, 0, r * 1.05, 0, TAU); c.fill(); c.restore(); zorb(c, x, gy - r * (1 - sq) - h, r, a, q, q2, sq); if (h < 9) for (let i = 0; i < 9; i++) { const rr2 = mulberry32(i + Math.floor(x / 60)); P(c, `M${x - r * 0.5 + rr2() * r} ${gy}l${rr2() * 20 - 10} ${-14 - rr2() * 20}`, null, '#b4e48a', 4); } }); for (let i = 0; i < 9; i++) { const x0 = 120 + i * 210, y0 = GY(x0) - 66 + (i % 2) * 6; if (i % 2) continue; void y0; } for (let i = 0; i < 26; i++) { const x = 20 + i * 76 + (i % 3) * 16, y = 1000 + (i * 37) % 60, s = 2.5 * wave(t, 2, i * 0.1); ln(c, x, y + 26, x + s, y, '#3f8a38', 4); for (let k = 0; k < 5; k++) el(c, x + s + Math.cos(k * 1.257) * 11, y + Math.sin(k * 1.257) * 10, 8.5, 8, ['#ffffff', '#ffe06a', '#ff9ab0'][i % 3]); el(c, x + s, y, 6, 6, '#f0a03a'); } for (let i = 0; i < 2; i++) { const a = TAU * (t + i * 0.5), x = 960 + Math.cos(a) * 560, y = 470 + Math.sin(a * 2) * 70, f = 0.3 + 0.7 * Math.abs(wave(t, 22, i * 0.2)); at(c, x, y, -0.3 * Math.sin(a), 1, () => { [-1, 1].forEach((d) => at(c, 0, 0, 0, [d * f, 1], () => P(c, 'M0 0C12 -42 56 -44 54 -14C52 4 40 7 34 9C42 26 18 38 0 7Z', i ? '#ffc92e' : '#ff8ab0'))); rr(c, -3.5, -16, 7, 38, 3, '#3a3a4a'); }); }
};
export const C0733ZorbRolling: React.FC = stage(bg, draw);
