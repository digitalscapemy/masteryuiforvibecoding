import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga api gouache di atas kubu batu tepi sungai. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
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
/** Pantulan air: salin jalur atas garis y0 ke bawah dengan riak. */
const refl = (c: C, y0: number, h: number, t: number, amp: number, o: number, st = 6, sq = 1) => { const src = c.canvas as HTMLCanvasElement; for (let y = 0; y < h; y += st) { const k = y / h, dx = Math.sin(y * 0.11 - TAU * 3 * t) * amp * (0.3 + k) + Math.sin(y * 0.041 + TAU * 2 * t) * amp * 0.8 * k, sy = y0 - (y * sq) - st; if (sy < 0) break; c.globalAlpha = o * (1 - k * 0.55); c.drawImage(src, 0, sy * 2, W * 2, st * 2, dx - 10, y0 + y, W + 20, st + 0.6); } c.globalAlpha = 1; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 860, '#1c1f52', '#2f3478', '#5a508e', '#a87a90'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 200; i++) { c.globalAlpha = 0.07; const y = r() * 800; P(c, `M${r() * W} ${y}q${100 + r() * 160} ${r() * 30 - 15} ${240 + r() * 300} ${r() * 20 - 10}`, null, r() > 0.5 ? '#8a90e0' : '#0f1238', 14 + r() * 26); } c.globalAlpha = 1; for (let i = 0; i < 70; i++) el(c, r() * W, r() * 480, 1.5 + r() * 2, 1.5 + r() * 2, '#f6ecd0aa'); P(c, 'M0 760Q300 690 620 740T1200 720V900H0Z', '#343668'); P(c, 'M620 880C800 800 900 620 1100 560C1300 500 1620 510 1740 560C1840 620 1880 700 1940 720V920H620Z', '#3d3a5e'); P(c, 'M700 880C900 820 980 680 1140 610C1300 560 1600 560 1720 620C1800 680 1860 740 1940 760V920H700Z', '#4a4664'); for (let i = 0; i < 70; i++) { const x = 760 + r() * 1160, y = 690 + r() * 160; el(c, x, y, 24 + r() * 34, 16 + r() * 20, ['#2c3a4e', '#34465a', '#26324a'][i % 3]); }
  const S = ['#e8d6b4', '#cdb592', '#a78f78'], tw = (x: number, y: number, w: number, h: number, roof: number) => { rr(c, x, y - h, w, h, 0, S[1]); rr(c, x, y - h, w * 0.55, h, 0, S[0]); rr(c, x + w * 0.8, y - h, w * 0.2, h, 0, S[2]); for (let i = 0; i < 14; i++) rr(c, x + r() * (w - 16), y - r() * (h - 14), 16, 7, 2, r() > 0.5 ? '#b8a07c77' : '#f4e8cc77'); if (roof) { pl(c, [[x - 12, y - h], [x + w / 2, y - h - roof], [x + w + 12, y - h]], '#8a4450'); pl(c, [[x + w * 0.5, y - h - roof], [x + w + 12, y - h], [x + w * 0.55, y - h]], '#6a3448'); ln(c, x + w / 2, y - h - roof, x + w / 2, y - h - roof - 46, '#3a2f4a', 5); } else for (let k = 0; k < w; k += 26) rr(c, x + k, y - h - 18, 15, 20, 0, S[0]); rr(c, x + w * 0.4, y - h * 0.72, 14, 32, 7, '#ffcf7a'); }; tw(1180, 640, 380, 110, 0); tw(1060, 690, 120, 190, 0); tw(1180, 640, 76, 220, 90); tw(1330, 600, 130, 260, 0); tw(1480, 640, 84, 250, 100); tw(1570, 660, 220, 120, 0); tw(1760, 690, 90, 200, 84); tw(990, 740, 100, 110, 0); rr(c, 1360, 560, 60, 80, [30, 30, 0, 0], '#3a2f4a'); P(c, 'M0 850H1920V1080H0Z', '#23285a'); nz(c, 0.15, 5, 3); };
const draw = (c: C, t: number) => {
  const F: [number, number, number, number, string[]][] = [[1390, 200, 210, 0, ['#f6d27a', '#fff0c4', '#e8944a']], [980, 270, 180, 0.3, ['#f0808a', '#ffd0c8', '#c84a6a']], [1700, 250, 170, 0.55, ['#8ad0d8', '#e0f6f0', '#4a90b8']], [1180, 130, 130, 0.78, ['#f4ecd8', '#ffffff', '#d8b0d0']]];
  F.forEach(([x, y, R, o, q], k) => { const u = fr(t * 2 - o) / 0.86; if (u > 1) return; const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.55, 1, u)) * ss(0, 0.05, u); gl(c, x, y, R * 1.6, q[0], fd * 0.35, false); for (let L = 0; L < 4; L++) { const n = 9 + L * 5; for (let i = 0; i < n; i++) { const a = i * TAU / n + L * 0.4 + k, d = R * e * (0.2 + L * 0.27), r = mulberry32(i + L * 40), l = (34 - L * 4) * (1 - u * 0.5), X = x + Math.cos(a) * d + r() * 8, Y = y + Math.sin(a) * d + 46 * u * u * (L * 0.4 + 0.4); at(c, X, Y, a + (r() - 0.5) * 0.2, 1, () => P(c, `M${-l} -2Q0 ${-9 - r() * 5} ${l} 0Q0 ${8 + r() * 4} ${-l} 3Z`, q[(i + L) % 3].concat(Math.round(fd * 235).toString(16).padStart(2, '0')))); } } });
  [[1086, 482], [1226, 400], [1400, 322], [1520, 372], [1680, 520], [1806, 470], [1040, 612]].forEach(([x, y], i) => { const f = 1 + 0.25 * wave(t, 12, i * 0.3) + 0.15 * wave(t, 17, i * 0.7); gl(c, x, y, 80 * f, '#ffb04a', 0.6, false); P(c, `M${x - 9} ${y + 8}Q${x - 12} ${y - 12} ${x + 3 * wave(t, 9, i)} ${y - 32 * f}Q${x + 13} ${y - 10} ${x + 9} ${y + 8}Z`, '#ffcf6a'); P(c, `M${x - 4} ${y + 8}Q${x - 6} ${y - 4} ${x} ${y - 14 * f}Q${x + 6} ${y - 4} ${x + 4} ${y + 8}Z`, '#fff6d8'); });
  c.fillStyle = '#23285a'; c.fillRect(0, 850, W, 230); refl(c, 850, 230, t, 9, 0.5, 7, 2.6); c.fillStyle = '#23285a66'; c.fillRect(0, 850, W, 230); for (let i = 0; i < 46; i++) { const r = mulberry32(i + 5), y = 860 + r() * 210, x = fr(r() + t * (r() > 0.5 ? 1 : -1) * 0 + 0.02 * wave(t, 1, r())) * W, w = 50 + r() * 130; P(c, `M${x} ${y}q${w / 2} ${6 * wave(t, 2, r())} ${w} 0`, null, ['#8a90d066', '#f6d27a55', '#10143a66'][i % 3], 5); }
};
export const C0666FortressRiver: React.FC = stage(bg, draw);
