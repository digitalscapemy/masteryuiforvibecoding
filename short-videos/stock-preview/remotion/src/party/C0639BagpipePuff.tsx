import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bagpipe felt mengembang dan kempis, not gumpal terbang. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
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

const st = (c: C, d: string, f: string, e: string, w = 5) => { dsh(c, 4, 7, 9, '#1a2a2255', () => P(c, d, f)); c.save(); c.setLineDash([17, 13]); P(c, d, null, e, w); c.restore(); };
const bg = (c: C) => { c.fillStyle = '#b9c6cc'; c.fillRect(0, 0, W, H); el(c, 1500, 260, 110, 110, '#f3ead2'); dsh(c, 0, 6, 10, '#3a4a5055', () => { [[300, 190, 1], [1050, 150, 0.8], [1720, 380, 0.9]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { [[-90, 10, 60], [-20, -20, 80], [70, 0, 66], [0, 24, 90]].forEach(([a, b, r]) => el(c, a, b, r, r * 0.7, '#f4f2ea')); })); }); st(c, 'M-40 760Q300 560 680 700T1400 640T1980 720V1120H-40Z', '#8a9fae', '#dfe7ea'); st(c, 'M-40 880Q400 700 900 840T1980 800V1120H-40Z', '#8c7aa0', '#d9c9e6'); st(c, 'M-40 980Q500 860 1000 950T1980 920V1120H-40Z', '#5f8a5c', '#cfe3b8'); nz(c, 0.3, 4, 3); nz(c, 0.14, 9, 2); };
const draw = (c: C, t: number) => {
  const p = 0.5 + 0.5 * wave(t, 4), k = lp(0.86, 1.12, p), cx = 640, cy = 640; sd(c, cx, 960, 420, 40, 0.4, '#1a2a22');
  const pipe = (x: number, y: number, a: number, L: number, w: number) => at(c, x, y, a + 0.04 * wave(t, 4, 0.2), 1, () => { dsh(c, 4, 6, 8, '#1a1a1a66', () => rr(c, -w / 2, -L, w, L, 12, '#4a3226')); [0.16, 0.5, 0.84].forEach((q) => rr(c, -w / 2 - 7, -L * q - 12, w + 14, 24, 9, '#efe3c8')); rr(c, -w * 0.75, -L - 26, w * 1.5, 34, 12, '#efe3c8'); c.save(); c.setLineDash([12, 10]); ln(c, -w * 0.2, -L + 14, -w * 0.2, -10, '#8a6a50', 3.5); c.restore(); });
  const ty = cy - 150 * k; pipe(cx + 60, ty + 30, 0.42, 420, 42); pipe(cx - 20, ty + 20, 0.16, 470, 42); pipe(cx - 100, ty + 40, -0.1, 360, 38); pipe(cx - 250 * k, cy - 60, -1.0, 230, 30);
  at(c, cx, cy, 0, [k * 1.02, k], () => { const d = 'M-290 -60C-280 -170 -120 -190 20 -170C200 -150 330 -80 330 40C330 170 170 230 -10 220C-180 214 -300 100 -290 -60Z'; dsh(c, 6, 12, 14, '#1a2a2288', () => P(c, d, '#2f6a4a')); c.save(); c.clip(new Path2D(d)); c.transform(1, 0.12, -0.12, 1, 0, 0); for (let i = -5; i < 7; i++) { c.fillStyle = '#1d4634aa'; c.fillRect(i * 92, -320, 34, 640); c.fillRect(-420, i * 92, 860, 34); c.fillStyle = '#d9b23c'; c.fillRect(i * 92 + 58, -320, 5, 640); c.fillRect(-420, i * 92 + 58, 860, 5); c.fillStyle = '#c8402c'; c.fillRect(i * 92 + 46, -320, 4, 640); c.fillRect(-420, i * 92 + 46, 860, 4); } c.restore(); c.save(); c.setLineDash([18, 13]); P(c, 'M-272 -56C-262 -154 -116 -172 20 -152C188 -134 310 -70 310 38C310 154 164 212 -8 202C-170 196 -280 92 -272 -56Z', null, '#f4e9cf', 5); c.restore(); el(c, -60, -10, 15, 17, '#1a1a1a'); el(c, 90, 0, 15, 17, '#1a1a1a'); el(c, -65, -16, 5, 5, '#fff'); el(c, 85, -6, 5, 5, '#fff'); P(c, `M-16 34Q14 ${60 + 12 * (1 - p)} 46 38`, null, '#1a1a1a', 7); el(c, -104, 30, 26, 17, '#e88f7a99'); el(c, 136, 40, 26, 17, '#e88f7a99'); });
  at(c, cx + 250 * k, cy + 120 * k, -0.4 + 0.05 * wave(t, 4), 1, () => { dsh(c, 4, 6, 8, '#1a1a1a66', () => P(c, 'M-22 0H22L30 250H-30Z', '#4a3226')); for (let i = 0; i < 6; i++) el(c, 0, 46 + i * 32, 7, 7, '#1e130c'); rr(c, -40, 240, 80, 26, 12, '#efe3c8'); rr(c, -28, -6, 56, 24, 9, '#efe3c8'); }); for (let i = 0; i < 3; i++) P(c, `M${cx - 160 + i * 110} ${ty + 40}Q${cx - 120 + i * 110} ${ty + 110 + 10 * p} ${cx - 50 + i * 110} ${ty + 30}`, null, '#c8402c', 9);
  const note = (x: number, y: number, s: number, a: number, q: string, i: number) => at(c, x, y, a, s, () => { const f = (f2: () => void) => dsh(c, 3, 5, 6, '#1a2a2255', f2); f(() => { rr(c, 14, -84, 13, 92, 6, q); if (i % 2) { rr(c, 84, -96, 13, 92, 6, q); pl(c, [[14, -84], [97, -100], [97, -72], [14, -56]], q); } }); const ball2 = (X: number, Y: number) => { const r = mulberry32(i + 3); blob(c, Array.from({length: 14}, (_, j) => { const A = j * TAU / 14, R = 26 + r() * 7; return [X + Math.cos(A) * R, Y + Math.sin(A) * R * 0.8]; }), q); for (let j = 0; j < 8; j++) P(c, `M${X - 16 + r() * 32} ${Y - 12 + r() * 24}q6 -6 12 0`, null, '#ffffff66', 2.5); }; ball2(0, 8); if (i % 2) ball2(70, -4); });
  const N = 10; for (let i = 0; i < N; i++) { const u = fr(t * 1 + i / N), e = 1 - (1 - u) ** 1.6, x = cx + 250 + 190 + e * 900, y = cy + 300 - 620 * Math.sin(u * 1.9) + 40 * wave(t, 2, i * 0.3), s = ss(0, 0.12, u) * (1 - ss(0.86, 1, u)) * (0.8 + 0.4 * u); if (s > 0.02) note(x - 60, y, s, 0.2 * wave(t, 2, i * 0.2), ['#c8402c', '#efe3c8', '#d9b23c', '#3a5a8a'][i % 4], i); }
};
export const C0639BagpipePuff: React.FC = stage(bg, draw);
