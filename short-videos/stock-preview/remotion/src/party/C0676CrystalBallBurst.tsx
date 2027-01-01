import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Letupan terbalik dalam bola kristal. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Letupan bunga api: u = umur 0..1, zarah balistik dengan seretan + ekor. */
const burst = (c: C, x: number, y: number, R: number, u: number, n: number, seed: number, cols: string[], o: {g?: number; w?: number; tail?: number; flat?: number; shell?: number; glit?: number} = {}) => {
  if (u <= 0 || u >= 1) return;
  const {g = 0.35, w = 3, tail = 0.12, flat = 1, shell = 0.25, glit = 0} = o, r = mulberry32(seed), pos = (k: number) => 1 - Math.exp(-3.4 * k), fade = ss(0, 0.03, u) * (1 - ss(0.5, 1, u));
  if (u < 0.16) gl(c, x, y, R * 0.75, cols[0], (1 - u / 0.16) * 0.75);
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const z = 1 - 2 * ((i + 0.5) / n), a = i * 2.39996 + r() * 0.35, q = Math.sqrt(1 - z * z), v = R * (1 - shell * r()), dx = Math.cos(a) * q * v, dy = (flat === 1 ? z : z * flat) * v, tw = glit ? 0.45 + 0.55 * Math.sin(u * 90 * glit + i * 7) : 1, k = Math.max(0, u - tail * (0.5 + u)), e0 = pos(k), e1 = pos(u);
    const col = cols[i % cols.length], X = x + dx * e1, Y = y + dy * e1 + g * R * u * u, X0 = x + dx * e0, Y0 = y + dy * e0 + g * R * k * k;
    c.globalAlpha = cl(fade * 0.55 * tw); c.strokeStyle = col; c.lineWidth = w * (1 - u * 0.45); c.beginPath(); c.moveTo(X0, Y0); c.lineTo(X, Y); c.stroke();
    c.globalAlpha = cl(fade * tw); c.fillStyle = mix(col, '#ffffff', 0.55); c.beginPath(); c.arc(X, Y, w * 0.72, 0, TAU); c.fill();
  }
  c.restore();
};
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

const X = 1240, Y = 540, R = 330;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#16202f', '#2a3a52', '#4a5568'); c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 60; i++) { const x = r() * W, y = 560 + r() * 260, s = 16 + r() * 34; el(c, x, y, s, s, al(['#ffc46a', '#ffe2b0', '#8fb8e0', '#ff9a6a'][i % 4], 0.07 + r() * 0.16), al('#ffe2b0', 0.12), 2); } c.fillStyle = lg(c, 0, 850, 0, H, '#5a5f68', '#2a2d34'); c.fillRect(0, 850, W, 230); for (let i = 0; i < 700; i++) el(c, r() * W, 855 + r() * 225, 3 + r() * 16, 2 + r() * 6, r() > 0.5 ? '#ffffff0d' : '#0000001c'); ln(c, 0, 852, W, 852, '#8a909a', 4); nz(c, 0.07, 3, 2); bl(c, 24, (c) => el(c, X, 888, 290, 32, '#05080ecc')); };
const FW = (c: C, t: number, k: number, blr: number) => { [[960, 330, 330, 0, ['#ffc85a', '#fff0c0']], [480, 260, 250, 0.3, ['#ff8a6a', '#ffe0d0']], [1480, 240, 270, 0.55, ['#8fc8ff', '#f0f8ff']], [1180, 480, 190, 0.78, ['#ffe08a', '#ffffff']]].forEach(([x, y, r0, o, q], i) => { const u = fr(t * 2 - (o as number)) / 0.9; if (u > 1) return; const Q = q as string[]; if (blr) { const e = 1 - (1 - u) ** 3, fd = (1 - ss(0.5, 1, u)) * ss(0, 0.04, u); for (let j = 0; j < 40; j++) { const a = j * 2.4, d = (r0 as number) * e * Math.sqrt((j + 1) / 40); el(c, (x as number) + Math.cos(a) * d, (y as number) + Math.sin(a) * d, 24, 24, al(Q[j % 2], fd * 0.22)); } gl(c, x as number, y as number, (r0 as number) * 1.6, Q[0], fd * 0.4); } else burst(c, x as number, y as number, (r0 as number) * k, u, 130, i + 4, Q, {w: 10, tail: 0.25, g: 0.35}); }); };
const draw = (c: C, t: number) => {
  FW(c, t, 1, 1); c.save(); c.beginPath(); c.arc(X, Y, R, 0, TAU); c.clip(); c.fillStyle = lg(c, 0, Y - R, 0, Y + R, '#3a4456', '#1c2738', '#0c1420', '#0a101a'); c.fillRect(X - R, Y - R, R * 2, R * 2); c.save(); c.translate(X, Y); c.scale(-0.36, -0.42); c.translate(-960, -520); FW(c, t, 1.05, 0); const r = mulberry32(8); for (let i = 0; i < 26; i++) { const h = 50 + r() * 130; rr(c, 60 + i * 70, 720 - h, 64, h + 400, 0, '#0a0f1a'); for (let j = 0; j < 6; j++) if (r() > 0.4) rr(c, 72 + i * 70 + r() * 36, 735 - h + r() * h * 0.7, 9, 12, 1, '#ffd08a'); } rr(c, 0, 720, W, 500, 0, '#3a3f48'); c.restore(); c.fillStyle = rg(c, X, Y, R, '#00000000', '#00000000', '#0a141f22', '#05090fcc'); c.fillRect(X - R, Y - R, R * 2, R * 2); c.restore();
  el(c, X, Y, R - 3, R - 3, null, lg(c, X - R, Y - R, X + R, Y + R, '#ffffffcc', '#8fb0d044', '#ffd89a88'), 5); c.save(); c.beginPath(); c.arc(X, Y, R - 12, 0, TAU); c.clip(); P(c, `M${X - 262} ${Y - 60}C${X - 250} ${Y - 190} ${X - 130} ${Y - 270} ${X - 20} ${Y - 284}C${X - 120} ${Y - 240} ${X - 210} ${Y - 170} ${X - 262} ${Y - 60}Z`, '#ffffff66'); el(c, X + 190, Y + 190, 80, 26, '#ffffff22', null, 0, -0.75); c.restore(); const g = 0.5 + 0.5 * wave(t, 2); gl(c, X - 150, Y - 220, 60 + 30 * g, '#ffffff', 0.7); ln(c, X - 150 - 70 * g, Y - 220, X - 150 + 70 * g, Y - 220, '#ffffffaa', 3); ln(c, X - 150, Y - 220 - 70 * g, X - 150, Y - 220 + 70 * g, '#ffffffaa', 3); gl(c, X, 880, 200, '#ffd08a', 0.35 + 0.12 * wave(t, 4)); el(c, X, 872, 110, 10, '#ffe2b055'); vg(c, 0.45);
};
export const C0676CrystalBallBurst: React.FC = stage(bg, draw);
