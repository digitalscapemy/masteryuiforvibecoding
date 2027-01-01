import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pundi kacang terbang ke papan cornhole, gaya cetakan riso. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const PAP = '#f8ecd4', OR = '#f06a3a', TE = '#1f7f86', DK = '#173f4c', YE = '#f8be4a';
const hf = (c: C, x0: number, y0: number, x1: number, y1: number, q: string, f: (x: number, y: number) => number, s = 15) => { c.fillStyle = q; for (let y = y0, j = 0; y < y1; y += s * 0.86, j++) for (let x = x0 + (j % 2) * s / 2; x < x1; x += s) { const r = f(x, y) * s * 0.62; if (r > 0.6) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } } };
const bg = (c: C) => { c.fillStyle = PAP; c.fillRect(0, 0, W, H); el(c, 960, 560, 330, 330, YE); hf(c, 560, 220, 1360, 640, OR, (x, y) => Math.hypot(x - 960, y - 560) < 330 ? cl((y - 250) / 420) * 0.9 : 0); P(c, 'M-20 640C260 540 560 600 860 620S1500 540 1940 620V1100H-20Z', '#8cc4b4'); for (let i = 0; i < 9; i++) { const x = [60, 210, 340, 1580, 1690, 1800, 1900, 480, 1470][i], s = 0.8 + (i % 3) * 0.24; P(c, `M${x} ${420 - s * 60}C${x + 90 * s} ${470 - s * 60} ${x + 80 * s} 640 ${x} 650C${x - 80 * s} 640 ${x - 90 * s} ${470 - s * 60} ${x} ${420 - s * 60}Z`, TE); } hf(c, -10, 330, W + 10, 660, DK, (x, y) => { for (let i = 0; i < 9; i++) { const X = [60, 210, 340, 1580, 1690, 1800, 1900, 480, 1470][i], s = 0.8 + (i % 3) * 0.24; if (Math.hypot((x - X) / (72 * s), (y - 530) / 118) < 1) return cl((x - X) / (90 * s) + 0.35) * 0.8; } return 0; }, 13); rr(c, -10, 620, W + 20, 90, 0, PAP); for (let i = 0; i < 33; i++) P(c, `M${i * 62 - 20} 760V634L${i * 62 + 4} 606L${i * 62 + 28} 634V760Z`, PAP, TE, 5); rr(c, -10, 660, W + 20, 13, 0, TE); P(c, 'M-20 740Q960 690 1940 740V1100H-20Z', TE); hf(c, -10, 720, W + 10, H, '#8cc4b4', (x, y) => cl(1 - (y - 740) / 300) * 0.86, 17); nz(c, 0.2, 6, 2); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 24; i++) { const u = (i + 0.5) / 24, x = u * W, y = 54 + 70 * Math.sin(u * PI * 3) ** 2 + 4 * wave(t, 2, u), a = 0.14 * wave(t, 3, u * 2); at(c, x, y, a, 1, () => pl(c, [[-30, 0], [30, 0], [0, 58]], [OR, TE, YE][i % 3])); } cv(c, Array.from({length: 61}, (_, i) => { const u = i / 60; return [u * W, 54 + 70 * Math.sin(u * PI * 3) ** 2 + 4 * wave(t, 2, u)]; }), DK, 5);
  const board = (x: number, d: number, q: string, q2: string, sh: number) => at(c, x + sh, 900, 0, [d, 1], () => { el(c, 20, 108, 300, 20, '#0f3a44'); pl(c, [[150, -128], [182, -128], [206, 104], [180, 104]], DK); pl(c, [[-280, 70], [170, -150], [270, -130], [-120, 108]], PAP, DK, 7); pl(c, [[-280, 70], [-120, 108], [-120, 124], [-280, 88]], '#d8b88a', DK, 5); pl(c, [[-120, 108], [270, -130], [270, -112], [-120, 124]], '#c89a64', DK, 5); pl(c, [[-226, 62], [140, -118], [180, -110], [-178, 74]], q); pl(c, [[-166, 78], [194, -106], [226, -100], [-132, 90]], q2); el(c, 116, -78, 54, 24, DK, null, 0, -0.36); el(c, 118, -76, 46, 18, '#0a2028', null, 0, -0.36); }); const bag = (x: number, y: number, a: number, s: number, q: string) => at(c, x, y, a, s, () => { P(c, 'M-46 -34Q0 -46 46 -34Q56 0 46 34Q0 46 -46 34Q-56 0 -46 -34Z', q, DK, 6); P(c, 'M-36 -24Q0 -32 36 -24M-36 24Q0 32 36 24', null, PAP, 4); hf(c, -38, -6, 42, 36, DK, (xx, yy) => cl((xx + yy) / 90 - 0.05) * 0.8, 10); }); const hit = (p: number) => { const u = fr(t * 3 + p); return 5 * Math.exp(-u * 9) * Math.sin(u * 60) * ss(0, 0.02, u) * (1 - ss(0.6, 0.8, u)); };
  board(360, -1, OR, YE, hit(0)); board(1560, 1, YE, OR, hit(0.5)); bag(420, 912, -0.2, 0.72, OR); bag(1400, 950, 0.16, 0.72, YE); [[1444, 0.5, 1, OR], [476, 0, -1, YE]].forEach(([, p, d, q], k) => { for (let m = 0; m < 2; m++) { const n = fr(t * 3 + (p as number)) , u = n; if (m) continue; const D = d as number, x0 = D > 0 ? 250 : 1670, x1 = D > 0 ? 1676 : 244, v = Math.min(1, u / 0.94), x = lp(x0, x1, v), y = lp(760, 824, v) - 4 * 470 * v * (1 - v) * 1, sc = (1 - ss(0.94, 1, u)) * ss(0, 0.05, u); for (let j = 1; j < 7; j++) { const w = Math.max(0, v - j * 0.022), X = lp(x0, x1, w), Y = lp(760, 824, w) - 4 * 470 * w * (1 - w); el(c, X, Y, (21 - j * 2.4) * sc, (21 - j * 2.4) * sc, al(q as string, 0.5)); } bag(x, y, D * u * TAU, sc, q as string); void k; } }); [[700, 1000, 0.9], [1180, 1010, 0.8]].forEach(([x, y, s], i) => at(c, x, y, 0, s, () => { P(c, 'M-30 30L-38 -70H38L30 30Z', i ? OR : YE, DK, 6); P(c, `M12 -66L30 -126`, null, PAP, 9); for (let k = 0; k < 3; k++) ln(c, -22 + k * 20, -46, -19 + k * 18, 16, PAP, 5); })); for (let i = 0; i < 30; i++) { const x = (i * 197) % W, y = 850 + (i * 83) % 220, s = 5 * wave(t, 2, i * 0.11); if (Math.abs(x - 360) < 320 || Math.abs(x - 1560) < 320) continue; P(c, `M${x - 12} ${y}L${x - 16 + s} ${y - 30}M${x} ${y}L${x + s} ${y - 42}M${x + 12} ${y}L${x + 17 + s} ${y - 28}`, null, DK, 5); }
};
export const C0712CornholeToss: React.FC = stage(bg, draw);
