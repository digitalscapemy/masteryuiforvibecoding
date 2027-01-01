import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Arnab tidur atas bulan sabit berayun, gaya cat minyak. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#0f1a42', '#1f3166', '#3a4a86', '#5a5f98'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, d = Math.hypot(x - 1290, y - 480), a = Math.atan2(y - 480, x - 1290) + PI / 2 + (r() - 0.5) * 0.5, k = cl(1 - d / 900), L = 26 + r() * 50, q = mix(mix('#16234f', '#5560a0', y / H), '#c8b890', k * k * 0.6 + (r() - 0.5) * 0.16); ln(c, x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, al(q, 0.3), 7 + r() * 10); } for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * 760; el(c, x, y, 2.6, 2.6, '#fdf4d8cc'); } };
const MM = (() => { let M: HTMLCanvasElement | null = null; return () => { if (M) return M; const [e, c] = mk(1500, 1500); M = e; c.scale(1.5, 1.5); c.translate(500, 500); c.lineCap = 'round'; const mp = 'M130 -350C-60 -330 -250 -180 -250 40C-250 260 -60 400 140 380C280 364 380 270 420 150C340 240 200 270 90 210C-40 140 -70 -10 -20 -140C10 -230 70 -300 130 -350Z'; P(c, mp, lg(c, -250, -100, 300, 300, '#fff6d4', '#f8dc98', '#d8a860')); c.save(); c.clip(new Path2D(mp)); const r = mulberry32(5); for (let i = 0; i < 1500; i++) { const a = r() * TAU, d = 150 + r() * 300, x = 90 + Math.cos(a) * d, y = 20 + Math.sin(a) * d, b = a + PI / 2 + (r() - 0.5) * 0.4, l = cl(0.5 + (-(x - 90) * 0.5 - (y - 20)) / 560 + (r() - 0.5) * 0.4); ln(c, x - Math.cos(b) * 20, y - Math.sin(b) * 20, x + Math.cos(b) * 20, y + Math.sin(b) * 20, al(mix('#c8924a', '#fffbe8', l), 0.4), 5 + r() * 9); } c.restore(); return M; }; })();
const fb = (c: C, x: number, y: number, rx: number, ry: number, rot: number, s: number, q0: string, q1: string) => at(c, x, y, rot, 1, () => { const r = mulberry32(s), n = Math.round(rx * ry / 22); el(c, 0, 0, rx, ry, mix(q0, q1, 0.45)); for (let i = 0; i < n; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 0.96, px = Math.cos(a) * rx * d, py = Math.sin(a) * ry * d, b = a + PI / 2 + (r() - 0.5) * 0.9, l = cl(0.56 - Math.sin(a) * d * 0.44 - Math.cos(a) * d * 0.2 + (r() - 0.5) * 0.34), L = 9 + r() * 13; ln(c, px - Math.cos(b) * L / 2, py - Math.sin(b) * L / 2, px + Math.cos(b) * L / 2, py + Math.sin(b) * L / 2, al(mix(q0, q1, l), 0.55), 5 + r() * 6); } });
const PC: Record<string, HTMLCanvasElement> = {};
const part = (k: string, w: number, h: number, f: (c: C) => void) => { if (!PC[k]) { const [e, c] = mk(w * 2, h * 2); c.scale(2, 2); c.translate(w / 2, h / 2); c.lineCap = 'round'; f(c); PC[k] = e; } return PC[k]; };
const draw = (c: C, t: number) => {
  const A = '#a8a0b8', B = '#fffaf0'; for (let i = 0; i < 46; i++) { const r = mulberry32(i + 50), k = Math.max(0, wave(t, 2 + i % 2, r())), x = r() * W, y = r() * 700; gl(c, x, y, 34 * k, '#fff0c0', k * 0.8); star(c, x, y, 15 * k, 3.4 * k, 4, 0, '#fffbe8'); } const a = 0.07 * wave(t, 1), MX = 1270, MY = 500 + 10 * wave(t, 2); gl(c, MX, MY, 720, '#f8dc98', 0.34); at(c, MX, MY - 420, a, 1, () => { at(c, 0, 420, -0.1, 1, () => { c.drawImage(MM(), -500, -500, 1000, 1000); const b = 1 + 0.025 * wave(t, 3); at(c, 130, 190, 0.05, 1, () => { at(c, -176, -12, 0, 1, () => c.drawImage(part('t', 140, 140, (d) => fb(d, 0, 0, 44, 42, 0, 9, '#c8c0d4', '#ffffff')), -70, -70, 140, 140)); at(c, -40, 44, 0, [1, b], () => c.drawImage(part('b', 420, 320, (d) => { fb(d, 0, -50, 152, 104, -0.05, 2, A, B); fb(d, -84, -6, 78, 62, 0.1, 3, A, B); fb(d, 110, 36, 64, 24, 0.05, 4, A, B); fb(d, -70, 42, 74, 23, 0, 5, A, B); }), -210, -160, 420, 320)); at(c, 120, -60 - (b - 1) * 120, 0.03 * wave(t, 3, 0.1), 1, () => { [[-64, -58, -1.25, 0], [-26, -76, -0.92, 1]].forEach(([x, y, r, k]) => at(c, x, y, r + 0.05 * wave(t, 3, 0.2 + k * 0.1) + 0.18 * Math.max(0, wave(t, 1, k * 0.3)) ** 14, 1, () => c.drawImage(part('e' + k, 100, 260, (d) => { fb(d, 0, -14, 31, 100, 0, 11 + k, A, B); fb(d, 2, -8, 15, 76, 0, 15 + k, '#d890a0', '#f8ccd0'); }), -50, -210, 100, 260))); c.drawImage(part('h', 260, 240, (d) => { fb(d, 0, 0, 104, 88, 0.06, 6, A, B); fb(d, 44, 34, 48, 34, 0.1, 7, '#d8d0dc', '#ffffff'); [[10, -4], [84, 2]].forEach(([x, y]) => P(d, `M${x - 20} ${y}Q${x} ${y + 17} ${x + 18} ${y + 2}`, null, '#3a3050', 7)); el(d, 62, 22, 11, 8, '#e08898'); P(d, 'M62 30v9q-9 9 -18 3M62 39q9 8 17 1', null, '#3a3050', 4); fb(d, -10, 34, 24, 15, 0, 8, '#f0a8b0', '#fbd0d0'); }), -130, -120, 260, 240); }); }); }); }); for (let i = 0; i < 3; i++) { const u = fr(t + i / 3); star(c, 1560 + 150 * u + 20 * Math.sin(u * 8), 500 - 320 * u, 30 * Math.sin(PI * u), 13 * Math.sin(PI * u), 5, u * 2, al('#ffe8a8', Math.sin(PI * u))); }
  const cl2 = (x: number, y: number, s: number, k: number) => { const im = part('c' + k, 760, 300, (d) => { const r = mulberry32(k + 80); for (let i = 0; i < 560; i++) { const u = r() * 2 - 1, v = r(), R = Math.sqrt(1 - u * u), px = u * 320, py = 80 - v * 150 * R * (0.7 + 0.3 * Math.sin(u * 9 + k)), l = cl(v * 1.1 + (r() - 0.5) * 0.3), an = -u * 0.5 + (r() - 0.5) * 0.7; ln(d, px - Math.cos(an) * 24, py - Math.sin(an) * 24, px + Math.cos(an) * 24, py + Math.sin(an) * 24, al(mix('#4f578e', '#e8dcd8', l), 0.5), 13 + r() * 17); } }); c.drawImage(im, x - 380 * s, y - 150 * s, 760 * s, 300 * s); }; [[260, 960, 1.2, 0, 40], [900, 1010, 1.4, 1, -50], [1560, 980, 1.3, 2, 44], [1900, 860, 0.9, 1, -36], [560, 880, 0.7, 2, -30]].forEach(([x, y, s, k, d], i) => cl2(x + d * wave(t, 1, i * 0.2), y + 6 * wave(t, 2, i * 0.3), s, k));
};
export const C0782BunnyMoon: React.FC = stage(bg, draw);
