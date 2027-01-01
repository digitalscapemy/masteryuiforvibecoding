import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kereta sorong berbunga cat air. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const wsh = (c: C, x: number, y: number, rx: number, ry: number, q: string, s: number, o = 0.1) => { for (let k = 0; k < 4; k++) { const r = mulberry32(s * 7 + k); blob(c, Array.from({length: 11}, (_, i) => { const a = i * TAU / 11, d = 0.72 + r() * 0.46; return [x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d]; }), al(q, o)); } };
const bg = (c: C) => { c.fillStyle = '#fffaf6'; c.fillRect(0, 0, W, H); wsh(c, 640, 420, 700, 400, '#fbe0e4', 1, 0.16); wsh(c, 1500, 260, 520, 220, '#eef4e6', 2, 0.18); wsh(c, 960, 930, 1100, 150, '#c8d8b8', 3, 0.2); wsh(c, 500, 980, 620, 120, '#a8c09a', 4, 0.16); const r = mulberry32(5); for (let i = 0; i < 60; i++) { const x = r() * W, y = 880 + r() * 180; P(c, `M${x} ${y}q${r() * 20 - 10} -30 ${r() * 30 - 15} -${40 + r() * 40}`, null, al('#8aa87a', 0.45), 4); if (i % 4 === 0) wsh(c, x, y - 60, 15, 15, ['#f0a8b4', '#ffffff', '#f8d0a8'][i % 3], i, 0.24); } wsh(c, 680, 950, 340, 34, '#7a8a70', 9, 0.16); nz(c, 0.1, 5, 4); };
const ros = (c: C, x: number, y: number, s: number, q: string, k: number) => at(c, x, y, k, s, () => { for (let L = 0; L < 3; L++) for (let i = 0; i < 7 - L; i++) { const a = i * TAU / (7 - L) + L * 0.5, d = 30 - L * 11; el(c, Math.cos(a) * d, Math.sin(a) * d, 22 - L * 4, 17 - L * 3, al(mix(q, L ? '#d86a84' : '#ffffff', L ? L * 0.16 : 0.2), 0.62), null, 0, a); } el(c, 0, 0, 8, 8, al('#d8788a', 0.8)); });
const leaf = (c: C, x: number, y: number, a: number, s: number, q: string) => at(c, x, y, a, s, () => { P(c, 'M0 0C24 -24 66 -22 96 0C66 20 24 22 0 0Z', al(q, 0.62)); ln(c, 4, 0, 88, 0, al('#5a7a54', 0.5), 2.5); });
const draw = (c: C, t: number) => {
  const a = 0.035 * wave(t, 3); const wh = (x: number, y: number, r: number) => { el(c, x, y, r, r, null, al('#7a8a74', 0.85), 13); el(c, x, y, r - 9, r - 9, null, al('#b8c8ac', 0.7), 5); at(c, x, y, 0.25 * wave(t, 3), 1, () => { for (let i = 0; i < 12; i++) ln(c, 0, 0, Math.cos(i * TAU / 12) * (r - 10), Math.sin(i * TAU / 12) * (r - 10), al('#7a8a74', 0.7), 4); }); el(c, x, y, 15, 15, '#e8a8b0'); }; const dx = 9 * wave(t, 3); wh(500 + dx, 850, 106); wh(840 + dx, 850, 106); P(c, `M${430 + dx} 760Q${670 + dx} 830 ${910 + dx} 760M${500 + dx} 850Q${670 + dx} 690 ${840 + dx} 850`, null, al('#7a8a74', 0.9), 12); at(c, 670 + dx, 740, a, 1, () => {
    P(c, 'M276 -190Q380 -230 430 -330', null, al('#7a8a74', 0.9), 14); P(c, 'M402 -338L462 -312', null, '#e8a8b0', 24); for (let i = 0; i < 34; i++) { const r = mulberry32(i + 3), x = -60 + r() * 320, y = -190 - r() * 130 * Math.sin((x + 90) / 360 * PI); leaf(c, x, y + 20, -PI / 2 + (x - 90) * 0.006 + 0.07 * wave(t, 2, r()) + (r() - 0.5), 0.8 + r() * 0.6, ['#9ab88a', '#7a9e74', '#c0d4a8'][i % 3]); } for (let i = 0; i < 24; i++) { const r = mulberry32(i + 50), x = -60 + (i % 8) * 46 + r() * 20, y = -180 - Math.floor(i / 8) * 44 * Math.sin((x + 100) / 380 * PI) - r() * 14; ros(c, x + 2 * wave(t, 2, r()), y, 0.75 + r() * 0.5, ['#f4b4c0', '#fbe0e0', '#f0949e', '#ffffff', '#f8d4b8'][i % 5], i); }
    P(c, 'M-290 -186H290C290 -50 190 50 0 54C-190 50 -290 -50 -290 -186Z', '#f8d4d8'); P(c, 'M-290 -186H290C288 -168 286 -150 282 -136Q-4 -110 -282 -136C-286 -150 -288 -168 -290 -186Z', al('#ffffff', 0.55)); for (let i = 0; i < 15; i++) P(c, `M${-284 + i * 38} -138q19 34 38 0`, al('#ffffff', 0.8), al('#e8a0ac', 0.7), 3.5); P(c, 'M-290 -186C-300 -360 -190 -470 -20 -470C-10 -380 -6 -280 -10 -186Z', '#f4bcc4'); [0.25, 0.5, 0.75].forEach((k) => P(c, `M-10 -186C${-60 - k * 120} ${-260 - k * 20} ${-60 - k * 190} ${-400 + k * 120} ${-20 - k * 230} ${-470 + k * 90}`, null, al('#e08a9a', 0.5), 5)); P(c, 'M-20 -470C-10 -380 -6 -280 -10 -186', null, al('#ffffff', 0.9), 15); el(c, -10, -186, 15, 15, '#e0b070'); ros(c, -40, -100 + 60, 0.9, '#f0949e', 1); leaf(c, -20, -34, 0.3, 0.8, '#7a9e74'); leaf(c, -70, -38, 2.8, 0.8, '#9ab88a'); });
  for (let i = 0; i < 44; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = fr(i * 0.377) * W + 60 * Math.sin(u * 7 + i), y = -30 + u * 1130; at(c, x, y, i + u * 9, [1, 0.5 + 0.5 * Math.sin(u * 16 + i)], () => { c.globalAlpha = 0.8 * Math.min(1, Math.sin(PI * u) * 3); P(c, 'M0 -14C13 -10 13 9 0 15C-13 9 -13 -10 0 -14Z', ['#f4b4c0', '#fbdce0', '#f0a0ac'][i % 3]); c.globalAlpha = 1; }); }
};
export const C0752FloralPram: React.FC = stage(bg, draw);
