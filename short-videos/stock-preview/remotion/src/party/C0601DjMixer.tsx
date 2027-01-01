import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pengadun bunyi DJ: fader, tombol dan meter aras bergerak ikut rentak. */
type C = CanvasRenderingContext2D;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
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

const X = [1010, 1180, 1350, 1520], BEAT = 20;
const bg = (c: C) => {
  c.fillStyle = lg(c, 0, 0, W, H, '#0b0d16', '#151829', '#0a0b12'); c.fillRect(0, 0, W, H);
  bl(c, 60, (c) => { el(c, 300, 180, 420, 200, '#12566e88'); el(c, 1700, 1000, 520, 220, '#7a185566'); });
  c.translate(W / 2, H / 2); c.rotate(-0.1); c.translate(-W / 2, -H / 2);
  dsh(c, 24, 40, 50, '#000000cc', () => rr(c, 800, -120, 940, 1360, 34, '#1b1e2a'));
  rr(c, 800, -120, 940, 1360, 34, lg(c, 800, 0, 1740, 1000, '#343a4d', '#20232f', '#14161f'), '#4b5269', 3);
  rr(c, 832, -90, 876, 1290, 20, lg(c, 800, 0, 1700, 1100, '#1d202c', '#12141c'), '#000', 2);
  X.forEach((x) => { rr(c, x - 74, -60, 148, 950, 14, '#ffffff07', '#ffffff14', 2); rr(c, x - 9, 560, 18, 300, 9, '#05060a', '#3b4054', 2); for (let i = 0; i < 11; i++) ln(c, x - 46, 575 + i * 27, x - (i % 5 ? 30 : 20), 575 + i * 27, '#6c7590', 2); for (let j = 0; j < 4; j++) { sd(c, x - 8, 70 + j * 125, 74, 70, 0.8); for (let i = 0; i < 11; i++) { const a = 2.36 + i * 0.471; ln(c, x - 20 + Math.cos(a) * 50, 50 + j * 125 + Math.sin(a) * 50, x - 20 + Math.cos(a) * 57, 50 + j * 125 + Math.sin(a) * 57, '#7d86a3', 2.5); } } });
  rr(c, 1010, 985, 510, 18, 9, '#05060a', '#3b4054', 2); for (let i = 0; i < 15; i++) ln(c, 1030 + i * 33.5, 1020, 1030 + i * 33.5, i % 7 ? 1032 : 1042, '#6c7590', 2);
  nz(c, 0.03);
};
const knob = (c: C, x: number, y: number, a: number, col: string) => {
  el(c, x, y, 42, 42, lg(c, x - 40, y - 40, x + 40, y + 40, '#6b728a', '#23262f', '#0b0c11')); el(c, x, y, 33, 33, lg(c, x - 30, y - 34, x + 30, y + 30, '#3c4152', '#171a22')); for (let i = 0; i < 18; i++) { const q = a + i * TAU / 18; ln(c, x + Math.cos(q) * 36, y + Math.sin(q) * 36, x + Math.cos(q) * 41, y + Math.sin(q) * 41, '#00000077', 3); }
  ln(c, x + Math.cos(a) * 12, y + Math.sin(a) * 12, x + Math.cos(a) * 32, y + Math.sin(a) * 32, col, 6); gl(c, x + Math.cos(a) * 24, y + Math.sin(a) * 24, 30, col, 0.5);
};
const draw = (c: C, t: number) => {
  c.save(); c.translate(W / 2, H / 2); c.rotate(-0.1); c.translate(-W / 2, -H / 2);
  X.forEach((x, k) => {
    const col = k % 2 ? '#ff4fa3' : '#36e0ff', b = 0.5 + 0.5 * Math.cos(TAU * (BEAT * t + k * 0.25)), lv = 0.35 + 0.35 * b * b + 0.2 * wave(t, 3, k * 0.3) + 0.08 * wave(t, 13, k * 0.21);
    for (let j = 0; j < 4; j++) knob(c, x - 20, 50 + j * 125, -1.57 + 1.9 * wave(t, 1 + ((j + k) % 2), j * 0.23 + k * 0.31) * (j === k ? 1 : 0.6), j === 3 ? '#ffd35a' : col);
    for (let i = 0; i < 20; i++) { const on = i / 20 < lv, q = i > 16 ? '#ff4040' : i > 12 ? '#ffd35a' : col, y = 480 - i * 23; rr(c, x + 42, y, 24, 15, 3, on ? q : '#262a38'); if (on) gl(c, x + 54, y + 7, 30, q, 0.35); }
    const fy = 705 + 110 * wave(t, 1, k * 0.27) + 14 * wave(t, 4, k * 0.2);
    sd(c, x + 8, fy + 16, 66, 40, 0.8); rr(c, x - 42, fy - 24, 84, 48, 8, lg(c, 0, fy - 24, 0, fy + 24, '#eef2ff', '#8c93aa', '#3a3f50', '#9aa2ba')); ln(c, x - 38, fy, x + 38, fy, col, 5); gl(c, x, fy, 70, col, 0.45);
  });
  const cx = 1265 + 200 * wave(t, 2); sd(c, cx + 8, 1010, 50, 60, 0.8); rr(c, cx - 26, 952, 52, 84, 8, lg(c, cx - 26, 0, cx + 26, 0, '#f4f6ff', '#8087a0', '#3c4152', '#9aa2ba')); ln(c, cx, 958, cx, 1030, '#ffd35a', 5);
  c.restore(); const k = Math.pow(0.5 + 0.5 * Math.cos(TAU * BEAT * t), 3); gl(c, 200, 1080, 620, '#36e0ff', 0.1 + 0.08 * k); gl(c, 1780, 80, 560, '#ff4fa3', 0.12 + 0.1 * k); vg(c, 0.5);
};
export const C0601DjMixer: React.FC = stage(bg, draw);
