import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Majlis atas permaidani di bukit pasir. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const bg = (c: C) => { ['#2a2a62', '#4a3878', '#8a4a80', '#d06a6a', '#f4985a', '#ffc878'].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 98, W, 1080); }); const r = mulberry32(5); for (let i = 0; i < 70; i++) star(c, r() * W, r() * 260, 6, 1.8, 4, 0, '#fff0d0aa'); el(c, 460, 520, 110, 110, '#fff0c8'); P(c, 'M0 600C300 480 560 560 820 620S1400 480 1920 600V1080H0Z', '#e8804a'); P(c, 'M1180 548C1400 500 1560 520 1920 600V720C1640 620 1400 640 1060 700C1120 650 1150 600 1180 548Z', '#b8523a'); P(c, 'M0 700C360 600 700 720 1000 740S1600 640 1920 740V1080H0Z', '#f09a56'); P(c, 'M300 656C420 640 560 680 700 712C520 760 260 740 0 830V700C120 668 220 660 300 656Z', '#c8643e'); P(c, 'M0 850C500 780 1100 800 1920 860V1080H0Z', '#f8b46a'); for (let i = 0; i < 16; i++) P(c, `M${-60 + i * 130} ${900 + (i % 3) * 50}q70 -16 150 0`, null, '#e08a4a', 6); nz(c, 0.1, 3, 3); };
const draw = (c: C, t: number) => {
  const pt = (u: number, v: number) => { const y = lp(820, 1040, v), w = lp(380, 620, v); return [1060 + (u - 0.5) * 2 * w, y + 12 * Math.sin(u * 7)]; }, qd = (u0: number, v0: number, u1: number, v1: number, q: string) => pl(c, [pt(u0, v0), pt((u0 + u1) / 2, v0), pt(u1, v0), pt(u1, v1), pt((u0 + u1) / 2, v1), pt(u0, v1)], q); c.save(); c.translate(10, 18); qd(-0.01, 0, 1.01, 1, '#8a3a2a55'); c.restore(); qd(0, 0, 1, 1, '#a82f3a'); qd(0.03, 0.06, 0.97, 0.94, '#2a3a7a'); qd(0.06, 0.13, 0.94, 0.87, '#c83f42'); for (let i = 0; i < 9; i++) { const u = 0.1 + i * 0.1; pl(c, [pt(u - 0.045, 0.5), pt(u, 0.24), pt(u + 0.045, 0.5), pt(u, 0.76)], i % 2 ? '#ffc86a' : '#2a3a7a'); pl(c, [pt(u - 0.02, 0.5), pt(u, 0.38), pt(u + 0.02, 0.5), pt(u, 0.62)], i % 2 ? '#a82f3a' : '#fff0d0'); } for (let i = 0; i < 34; i++) { [0, 1].forEach((e) => { const p = pt(e, i / 33); ln(c, p[0], p[1], p[0] + (e ? 20 : -20), p[1] + 5, '#fff0d0', 4); }); }
  const P0 = [[430, 870], [760, 800], [1360, 800], [1690, 880]]; P0.forEach(([x, y]) => { ln(c, x, y, x, y - 420, '#4a2a2a', 11); el(c, x, y - 424, 10, 10, '#ffc86a'); }); for (let k = 0; k < 3; k++) { const A = [P0[k][0], P0[k][1] - 416], B = [P0[k + 1][0], P0[k + 1][1] - 416], f = (u: number) => [lp(A[0], B[0], u), lp(A[1], B[1], u) + 90 * 4 * u * (1 - u) + 7 * wave(t, 2, u + k * 0.3)]; cv(c, Array.from({length: 17}, (_, i) => f(i / 16)), '#4a2a2a', 4); for (let i = 1; i < 8; i++) { const [x, y] = f(i / 8), q = ['#e8503f', '#ffc86a', '#3f6ab0', '#fff0d0', '#d86a9a'][(i + k) % 5], w = 22 + 12 * wave(t, 3, i * 0.13 + k * 0.2); P(c, `M${x - 20} ${y}H${x + 20}Q${x + 20 + w * 0.5} ${y + 40} ${x + 12 + w} ${y + 92}Q${x - 2 + w} ${y + 80} ${x - 20 + w} ${y + 94}Q${x - 20 + w * 0.4} ${y + 46} ${x - 20} ${y}Z`, q); } }
  const cu = (x: number, y: number, s: number, a: number, q: string, l: string) => at(c, x, y, a, s, () => { el(c, 6, 44, 78, 13, '#5a1a1a55'); P(c, 'M-70 -40Q0 -58 70 -40Q84 0 70 42Q0 56 -70 42Q-84 0 -70 -40Z', q); pl(c, [[-30, 0], [0, -24], [30, 0], [0, 26]], l); [[-70, -40], [70, -40], [70, 42], [-70, 42]].forEach(([a2, b]) => el(c, a2, b, 9, 9, l)); }); cu(730, 850, 0.8, -0.1, '#3f6ab0', '#ffc86a'); cu(880, 830, 0.8, 0.06, '#ffc86a', '#c83f42'); cu(1240, 830, 0.8, -0.05, '#d86a9a', '#fff0d0'); cu(1400, 852, 0.85, 0.12, '#3fa090', '#fff0d0'); el(c, 1062, 1000, 250, 26, '#5a1a1a55'); P(c, 'M820 890H1304L1280 990H844Z', '#6a3a2a'); el(c, 1062, 890, 242, 44, '#a8643a', '#5a2f20', 6); [[940, 884, '#ffffff'], [1190, 884, '#ffffff'], [1060, 908, '#ffffff']].forEach(([x, y, q], i) => { el(c, x as number, y as number, 54, 11, q as string, '#3f6ab0', 4); for (let k = 0; k < 6; k++) el(c, (x as number) - 26 + k * 10, (y as number) - 8 - (k % 2) * 9, 10, 9, [['#e8903a', '#ffc86a'], ['#8ab84a', '#c8d86a'], ['#8a3a5a', '#c8507a']][i][k % 2]); }); at(c, 1066, 868, 0, 1, () => { P(c, 'M-34 0C-50 -40 -30 -70 0 -76C30 -70 50 -40 34 0Z', '#d8dce4', '#8a90a0', 4); P(c, 'M34 -30C60 -34 64 -60 82 -70', null, '#d8dce4', 11); P(c, 'M-34 -50C-66 -54 -66 -6 -34 -10', null, '#d8dce4', 8); el(c, 0, -82, 7, 9, '#ffc86a'); for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); P(c, `M84 ${-76 - u * 80}q12 -12 0 -24t0 -24`, null, al('#fff0d0', Math.sin(PI * u) * 0.7), 6); } });
  [[560, 1000, 1.1], [1600, 1010, 1.15], [660, 900, 0.7], [1500, 900, 0.7]].forEach(([x, y, s], i) => { const f = 1 + 0.12 * wave(t, 7, i * 0.3); gl(c, x, y - 60 * s, 210 * s * f, '#ffc05a', 0.6); at(c, x, y, 0, s, () => { P(c, 'M-36 0L-44 -76L-22 -108H22L44 -76L36 0Z', '#ffe0a0', '#4a2a2a', 7); [-14, 14].forEach((d) => ln(c, d, -104, d * 1.2, 0, '#4a2a2a', 5)); ln(c, -42, -70, 42, -70, '#4a2a2a', 5); P(c, `M-9 -10Q-13 -32 0 ${-58 * f}Q13 -32 9 -10Z`, '#ff9a3a'); P(c, 'M-24 -108Q0 -150 24 -108Z', '#4a2a2a'); el(c, 0, -146, 12, 12, null, '#4a2a2a', 5); }); }); for (let i = 0; i < 24; i++) { const u = fr(t * 2 + i * 0.618), y = 620 + (i * 73) % 400; rr(c, -60 + u * 2040, y + 18 * Math.sin(u * 9 + i), 50 + (i % 3) * 30, 3, 2, al('#fff0d0', 0.5 * Math.sin(PI * u))); }
};
export const C0743DesertRug: React.FC = stage(bg, draw);
