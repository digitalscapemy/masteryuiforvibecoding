import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Menara pembesar suara dengan kon mengepam dan cincin bunyi. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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

const S = [[250, 760, 420, 400, 2], [250, 430, 420, 320, 1], [250, 150, 420, 270, 3], [690, 800, 360, 360, 1], [690, 520, 360, 270, 3]];
const bg = (c: C) => {
  c.fillStyle = lg(c, 0, 0, W, 0, '#160b07', '#2b1208', '#0b0605'); c.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { rr(c, 1020 + i * 110, 60, 84, 560, 4, al('#3a1a0c', 0.5)); } bl(c, 70, (c) => { el(c, 1250, 420, 420, 300, '#c24d0f44'); el(c, 1250, 420, 200, 150, '#ff8a2b44'); });
  P(c, 'M0 1000H1920V1080H0Z', lg(c, 0, 1000, 0, 1080, '#3a1b0d', '#0d0604')); sd(c, 640, 1040, 760, 60, 0.9); nz(c, 0.05);
  S.forEach(([x, y, w, h]) => { const Y = y - 120 + (y > 700 ? 0 : 20); rr(c, x - 20, Y, w, h, 16, lg(c, x, 0, x + w, 0, '#1d1a1a', '#2e2928', '#4a2a18'), '#000', 3); rr(c, x - 6, Y + 14, w - 28, h - 28, 10, null, '#ffffff12', 3); ln(c, x + w - 22, Y + 12, x + w - 22, Y + h - 12, '#ff9a4a', 3); [[18, 18], [w - 58, 18], [18, h - 18], [w - 58, h - 18]].forEach(([a, b]) => el(c, x + a - 6, Y + b, 6, 6, '#6e6460')); });
};
const cone = (c: C, x: number, y: number, r: number, p: number) => {
  el(c, x, y, r, r, lg(c, x - r, y - r, x + r, y + r, '#59504d', '#1a1716', '#8a4a22')); el(c, x, y, r * 0.9, r * 0.9, '#0d0b0b'); const k = 1 + p * 0.06; el(c, x, y, r * 0.84 * k, r * 0.84 * k, rg(c, x + r * 0.1, y, r * 0.9 * k, '#3a3331', '#1a1616', '#4b3a31', '#15110f')); el(c, x, y, r * 0.62 * k, r * 0.62 * k, null, '#00000066', 3); el(c, x, y, r * 0.48 * k, r * 0.48 * k, null, '#ffffff12', 2);
  const g = c.createRadialGradient(x + r * 0.1, y - r * 0.12, 1, x, y, r * 0.34 * k); g.addColorStop(0, '#ffb46a'); g.addColorStop(0.4, '#6b3a1d'); g.addColorStop(1, '#120c0a'); el(c, x, y, r * 0.3 * k, r * 0.3 * k, g); for (let i = 0; i < 8; i++) el(c, x + Math.cos(i * PI / 4) * r * 0.95, y + Math.sin(i * PI / 4) * r * 0.95, r * 0.025, r * 0.025, '#b0a29a');
};
const draw = (c: C, t: number) => {
  const B = (o: number, n = 20) => { const u = fr(t * n + o); return Math.exp(-5 * u) * ss(0, 0.16, u) * 1.5; }, k = B(0), h = B(0.5);
  for (let i = 0; i < 6; i++) { const u = fr(t * 5 + i / 6), R = 120 + u * 900; c.globalAlpha = (1 - u) ** 2 * 0.55; el(c, 450, 620, R, R * 0.82, null, '#ff8a2b', 3 + 26 * (1 - u)); } c.globalAlpha = 1;
  S.forEach(([x, y, w, h0]) => { const Y = y - 120 + (y > 700 ? 0 : 20); rr(c, x - 20, Y, w, h0, 16, '#00000000'); void w; });
  const sh = (o: number) => o * 3; c.save(); c.translate(sh(k) * 0.6, 0);
  [[450 - 20, 800, 176, k], [430, 610, 0, 0]].forEach(([x, y, r, p]) => r && cone(c, 440, 842, r, p)); cone(c, 440, 490, 132, h); [330, 530].forEach((x) => cone(c, x + 10, 215, 82, B(0.25, 20))); cone(c, 850, 860, 152, h); [770, 930].forEach((x) => cone(c, x, 555, 66, B(0.75, 20))); rr(c, 330, 88, 220, 22, 11, '#0c0a0a', '#5b4a40', 3); rr(c, 760, 770, 180, 0, 0, null); c.restore();
  gl(c, 430, 840, 330, '#ff7a1a', k * 0.3); gl(c, 850, 860, 300, '#ff7a1a', h * 0.3);
  for (let i = 0; i < 60; i++) { const a = i * 2.4, u = fr(t * (1 + (i % 2)) + i * 0.618), x = 700 + ((i * 173) % 1200) + 40 * wave(t, 1, i * 0.3), y = 1000 - u * 900; gl(c, x, y, 5 + (i % 4) * 4 + 6 * k, '#ffa050', Math.sin(PI * u) * 0.5 * (0.6 + 0.4 * Math.sin(a))); }
  vg(c, 0.5);
};
export const C0604SpeakerTower: React.FC = stage(bg, draw);
