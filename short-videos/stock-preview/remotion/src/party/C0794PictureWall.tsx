import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bingkai gambar terbang dan tersusun di dinding. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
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

const FR: [number, number, number, number, string, number][] = [[880, 90, 190, 250, '#a8703f', 0], [1100, 70, 260, 180, '#3f4a44', 1], [1390, 90, 180, 180, '#d8a468', 2], [1600, 70, 200, 260, '#a8703f', 3], [1100, 280, 150, 190, '#d8a468', 4], [1280, 300, 290, 200, '#a8703f', 5], [900, 370, 170, 140, '#3f4a44', 6], [1600, 360, 190, 150, '#d8a468', 7]];
const bg = (c: C) => { c.fillStyle = '#b4c4ac'; c.fillRect(0, 0, W, 850); rr(c, 0, 610, W, 240, 0, '#c4d2bc'); rr(c, 0, 602, W, 14, 0, '#dce6d4'); for (let i = 0; i < 11; i++) rr(c, i * 180 + 20, 640, 140, 170, 3, null, '#b4c4ac', 7); rr(c, 0, 836, W, 30, 0, '#eef2e8'); rr(c, 0, 866, W, 220, 0, '#d8ac78'); for (let j = 0; j < 4; j++) { ln(c, 0, 866 + j * 56, W, 866 + j * 56, '#c4945e', 4); for (let i = 0; i < 6; i++) ln(c, (i * 370 + j * 160) % W, 866 + j * 56, (i * 370 + j * 160) % W, 922 + j * 56, '#c4945e', 4); } P(c, 'M620 960H1800L1880 1060H540Z', '#f0e8d8'); P(c, 'M650 976H1776L1838 1044H580Z', null, '#c4785a', 7); pl(c, [[40, 866], [520, 866], [300, 1080], [-200, 1080]], '#fff4d433'); };
const art = (c: C, k: number, w: number, h: number) => { c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.fillStyle = ['#f4e4cc', '#dce8e4', '#f8dcc8', '#e4ecd8', '#f4e8d4', '#f8ecd8', '#f0d8c8', '#dce4ec'][k]; c.fillRect(-w / 2, -h / 2, w, h); if (k === 0) { el(c, 0, -30, 44, 44, '#d8805a'); P(c, `M${-w / 2} 40Q-20 -10 ${w / 2} 50V${h}H${-w / 2}Z`, '#5a7a62'); P(c, `M${-w / 2} 80Q20 40 ${w / 2} 90V${h}H${-w / 2}Z`, '#8aa880'); } else if (k === 1) { P(c, `M${-w / 2} 60L-50 -40L0 20L46 -50L${w / 2} 60Z`, '#5a7a8a'); P(c, 'M-50 -40L-28 -14L-46 -8L-68 -12ZM46 -50L70 -16L44 -10L26 -22Z', '#ffffff'); rr(c, -w / 2, 34, w, 60, 0, '#8ab0b8'); } else if (k === 2) { el(c, -18, 0, 38, 38, '#d8805a'); el(c, 22, -14, 28, 28, '#e8b84a'); el(c, 14, 28, 22, 22, '#5a7a62'); } else if (k === 3) { ln(c, 0, 90, 0, -60, '#5a7a62', 5); for (let i = 0; i < 6; i++) [-1, 1].forEach((d) => at(c, 0, 60 - i * 22, d * 0.9 - PI / 2, 1, () => P(c, 'M0 0Q24 -14 50 0Q24 14 0 0Z', '#5a7a62'))); } else if (k === 4) for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0, 40, 22 + i * 17, PI, TAU); c.strokeStyle = ['#e8b84a', '#d8805a', '#c4785a', '#5a7a62'][i]; c.lineWidth = 11; c.stroke(); } else if (k === 5) { rr(c, -w / 2, 20, w, 90, 0, '#8ab0b8'); for (let i = 0; i < 4; i++) P(c, `M${-w / 2} ${32 + i * 15}q20 -9 40 0t40 0t40 0t40 0t40 0t40 0`, null, '#ffffff', 4); el(c, 70, -30, 25, 25, '#e8b84a'); P(c, 'M-60 30H10L-4 46H-46ZM-26 26V-50L16 20Z', '#d8805a'); } else if (k === 6) { P(c, 'M-36 30C-44 0 -30 -18 0 -18C30 -18 44 0 36 30Z', '#5a7a8a'); for (let i = 0; i < 5; i++) el(c, -28 + i * 14, -26 - (i % 2) * 11, 11, 11, i % 2 ? '#e8b84a' : '#d8805a'); } else { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) if ((i * 3 + j) % 2 === 0) pl(c, [[-70 + i * 30, -50 + j * 28], [-44 + i * 30, -50 + j * 28], [-57 + i * 30, -28 + j * 28]], ['#d8805a', '#5a7a8a', '#e8b84a'][(i + j) % 3]); } c.restore(); };
const draw = (c: C, t0: number) => {
  const t = fr(t0 + 0.55); FR.forEach(([x, y, w, h, q, k]) => { const s = 0.04 + k * 0.045, e = 0.8 + k * 0.018, g = ss(s, s + 0.12, t) * (1 - ss(e, e + 0.07, t)), ld = (t - s - 0.12), wb = ld > 0 && t < e ? 0.16 * Math.exp(-ld * 22) * Math.cos(ld * 90) * (1 - ss(0.14, 0.2, ld)) : 0, hd = ss(s + 0.02, s + 0.08, t) * (1 - ss(e, e + 0.05, t)), cx = x + w / 2, cy = y + h / 2, sx = k % 2 ? 2240 : -320, sy = 200 + (k * 211) % 700; if (hd > 0.01) el(c, cx, y - 20, 6 * hd, 6 * hd, '#6a5a4a'); if (g < 0.002) return; const X = lp(sx, cx, g), Y = lp(sy, cy, g) - 170 * Math.sin(PI * g); at(c, X, y - 20 + Y - cy, (1 - g) * (k % 2 ? 2.6 : -2.6) + wb + (g > 0.99 ? 0.16 * (1 - ss(0, 0.005, ld)) * 1 : 0.16 * g) * (ld > 0 ? 0 : 1) + (ld > 0 && ld < 0.005 ? 0 : 0), 1 + 0.16 * Math.sin(PI * g), () => { c.translate(0, cy - y + 20); const d = 9 + 40 * Math.sin(PI * g); c.save(); c.translate(d * 0.7, d); rr(c, -w / 2, -h / 2, w, h, 3, '#3a4a3a33'); c.restore(); ln(c, -w * 0.3, -h / 2, 0, -h / 2 - 20, '#6a5a4a', 3); ln(c, w * 0.3, -h / 2, 0, -h / 2 - 20, '#6a5a4a', 3); rr(c, -w / 2, -h / 2, w, h, 3, q); rr(c, -w / 2, -h / 2, w, 6, 0, '#ffffff33'); rr(c, -w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 0, '#fffaf0'); art(c, k, w - 64, h - 64); pl(c, [[-w / 2 + 14, h / 2 - 14], [-w / 2 + 14, -h * 0.05], [w * 0.05, -h / 2 + 14], [w * 0.28, -h / 2 + 14]], '#ffffff1c'); }); });
  const X = 1210; el(c, X, 978, 440, 16, '#8a5a2a44'); [-350, 350].forEach((d) => pl(c, [[X + d - 11, 920], [X + d + 11, 920], [X + d + 5, 978], [X + d - 5, 978]], '#8a5a34')); rr(c, X - 380, 640, 760, 200, 44, '#5a7a62'); [-1, 0, 1].forEach((d) => rr(c, X - 118 + d * 236, 656, 232, 170, 30, '#6a8c72')); rr(c, X - 400, 800, 800, 126, 26, '#4f6e58'); [-1, 0, 1].forEach((d) => rr(c, X - 116 + d * 230, 792 + 1.5 * wave(t0, 1, d * 0.3), 226, 74, 22, '#7a9c80')); [-1, 1].forEach((d) => rr(c, X + d * 400 - 44, 722, 88, 200, 36, '#6a8c72')); [[-260, 740, -0.16, '#d8805a'], [-180, 752, 0.1, '#f4e4cc'], [256, 744, 0.16, '#e8b84a']].forEach(([x, y, a, q], i) => at(c, X + (x as number), y as number, a as number, 1, () => { P(c, 'M-60 -52Q0 -62 60 -52Q68 0 60 54Q0 64 -60 54Q-68 0 -60 -52Z', q as string); if (i === 1) for (let k = 0; k < 4; k++) ln(c, -44, -30 + k * 20, 44, -30 + k * 20, '#c4785a', 5); else el(c, 0, 0, 7, 7, '#ffffff99'); })); at(c, 300, 0, 0, 1, () => { el(c, 0, 984, 90, 12, '#8a5a2a44'); ln(c, 0, 980, 0, 420, '#3f4a44', 9); el(c, 0, 980, 62, 11, '#3f4a44'); gl(c, 0, 420, 300, '#ffe8a8', 0.5 + 0.05 * wave(t0, 2), false); P(c, 'M-92 430L-56 300H56L92 430Z', '#fdf2d8'); P(c, 'M-92 430L-88 414H88L92 430Z', '#e8d4a8'); }); at(c, 590, 0, 0, 1, () => { for (let i = 0; i < 9; i++) { const a = -PI / 2 + (i - 4) * 0.27 + 0.03 * wave(t0, 2, i * 0.11), L = 250 - Math.abs(i - 4) * 16; at(c, 0, 850, a, 1, () => { ln(c, 0, 0, L * 0.5, 0, '#4f7a58', 6); P(c, `M${L * 0.35} 0C${L * 0.5} -46 ${L * 0.86} -44 ${L} 0C${L * 0.86} 44 ${L * 0.5} 46 ${L * 0.35} 0Z`, i % 2 ? '#4f7a58' : '#6a9a6c'); ln(c, L * 0.4, 0, L * 0.94, 0, '#a8c8a0', 3); }); } P(c, 'M-62 850H62L48 976H-48Z', '#e8dcc8'); for (let i = 0; i < 6; i++) pl(c, [[-52 + i * 18, 920], [-43 + i * 18, 896], [-34 + i * 18, 920]], '#c4785a'); });
};
export const C0794PictureWall: React.FC = stage(bg, draw);
