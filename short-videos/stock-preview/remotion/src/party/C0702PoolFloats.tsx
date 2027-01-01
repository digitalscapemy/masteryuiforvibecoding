import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelampung kolam hanyut dengan kaustik air. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

let CA: readonly [HTMLCanvasElement, C] | null = null; const CW = 384, CH = 216;
const caust = (t: number) => { CA = CA ?? mk(CW, CH); const g = CA[1], d = g.createImageData(CW, CH), D = d.data, T = TAU * t; for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) { const X = x * 0.052, Y = y * 0.052; let px = X, py = Y; px += 0.9 * Math.sin(Y * 0.9 + T * 2) + 0.5 * Math.sin(Y * 1.9 - T + X * 0.6); py += 0.9 * Math.cos(X * 0.8 - T * 2) + 0.5 * Math.cos(X * 1.7 + T + Y * 0.7); const a = Math.abs(Math.sin(px * 1.15)) + 0.0, b = Math.abs(Math.sin(py * 1.15 + 1)), e = Math.abs(Math.sin((px + py) * 0.82 + 2)), v = Math.pow(1 - Math.min(a, b, e), 7) * 0.9 + Math.pow(1 - Math.min(a + b, b + e, a + e) * 0.6, 3) * 0.24, i = (y * CW + x) * 4; D[i] = D[i + 1] = 255; D[i + 2] = 240; D[i + 3] = cl(v) * 190; } g.putImageData(d, 0, 0); return CA[0]; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#3fd0d8', '#25b8cc', '#149ab8'); c.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) for (let j = 0; j < 12; j++) rr(c, i * 98 + 2, j * 98 + 2, 94, 94, 3, (i * 7 + j * 3) % 5 ? '#ffffff0a' : '#0a6a8a12'); };
const ring = (c: C, R: number, r0: number, f: (i: number) => string, n: number) => { const m = (R + r0) / 2, w = R - r0; c.lineCap = 'butt'; for (let i = 0; i < n; i++) { c.beginPath(); c.arc(0, 0, m, i * TAU / n, (i + 1) * TAU / n + 0.01); c.strokeStyle = f(i); c.lineWidth = w; c.stroke(); } c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r0 + w * 0.12, 0, TAU); c.strokeStyle = '#00305028'; c.lineWidth = w * 0.24; c.stroke(); c.beginPath(); c.arc(0, 0, R - w * 0.1, 0, TAU); c.strokeStyle = '#00305022'; c.lineWidth = w * 0.2; c.stroke(); c.beginPath(); c.arc(0, 0, m, 0, TAU); c.strokeStyle = '#ffffff33'; c.lineWidth = w * 0.3; c.stroke(); };
const draw = (c: C, t: number) => {
  c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.55; c.imageSmoothingQuality = 'high'; c.drawImage(caust(t), 0, 0, W, H); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  const F: [number, number, number, number, (c: C, a: number) => void, number][] = [
    [380, 300, 1, 0, (c) => { ring(c, 210, 84, () => '#f0b878', 1); blob(c, Array.from({length: 22}, (_, i) => { const a = i * TAU / 22, R = 186 + (i % 2) * 18; return [Math.cos(a) * R, Math.sin(a) * R]; }), '#ff8fb8'); el(c, 0, 0, 92, 92, '#ffb0cc'); for (let i = 0; i < 34; i++) { const a = i * 2.4, R = 112 + (i * 37) % 58; at(c, Math.cos(a) * R, Math.sin(a) * R, i, 1, () => rr(c, -12, -4, 24, 8, 4, ['#ffffff', '#ffe04a', '#5fd8e8', '#8a6ae0'][i % 4])); } c.save(); c.globalCompositeOperation = 'destination-out'; c.restore(); }, 84],
    [1560, 270, -1, 0.3, (c) => { ring(c, 190, 84, (i) => (i % 2 ? '#ffffff' : '#ff5a5a'), 8); }, 84], [1480, 810, 1, 0.55, (c) => { ring(c, 220, 96, () => '#3fb85a', 1); ring(c, 190, 110, () => '#f4f8d8', 1); ring(c, 178, 116, () => '#ff5a6a', 1); for (let i = 0; i < 16; i++) { const a = i * TAU / 16; el(c, Math.cos(a) * 148, Math.sin(a) * 148, 6, 11, '#2a1a1c', null, 0, a + PI / 2); } }, 96], [330, 800, -1, 0.7, (c) => { rr(c, -120, -220, 240, 440, 50, '#ffd84a'); for (let i = 0; i < 5; i++) { rr(c, -112 + i * 46, -206, 38, 412, 19, i % 2 ? '#ffffff' : '#ffe27a'); rr(c, -106 + i * 46, -200, 9, 400, 5, '#ffffff88'); } rr(c, -112, -212, 224, 84, 34, '#ffb83a'); rr(c, -98, -200, 196, 18, 9, '#ffffff66'); }, 0]];
  F.forEach(([x, y, d, p, f, hole], k) => { const X = x + 46 * wave(t, 1, p) + 14 * wave(t, 2, p), Y = y + 34 * wave(t, 1, p + 0.3), a = 0.35 * wave(t, 1, p + 0.1) * d + k, R = [210, 190, 220, 240][k]; c.save(); c.globalAlpha = 0.3; c.translate(X + 34, Y + 50); c.rotate(a); if (hole) { c.beginPath(); c.arc(0, 0, R, 0, TAU); c.arc(0, 0, hole, 0, TAU, true); c.fillStyle = '#05506a'; c.fill(); } else rr(c, -120, -220, 240, 440, 50, '#05506a'); c.restore(); for (let i = 0; i < 2; i++) { const u = fr(t * 2 + i / 2 + p); c.globalAlpha = (1 - u) * 0.35; el(c, X, Y, R * (1 + u * 0.28), R * (1 + u * 0.28) * (hole ? 1 : 1), null, '#ffffff', 5 * (1 - u) + 1); } c.globalAlpha = 1; at(c, X, Y, a, 1, () => { if (k === 0) { const [e, g] = DN ?? (DN = mk(900, 900)); if (!DONE) { g.setTransform(2, 0, 0, 2, 450, 450); g.lineCap = 'round'; f(g, a); g.globalCompositeOperation = 'destination-out'; el(g, 0, 0, 82, 82, '#000'); DONE = true; } c.drawImage(e, -225, -225, 450, 450); el(c, 0, 0, 86, 86, null, '#00305033', 8); } else f(c, a); }); el(c, X - R * 0.42, Y - R * 0.62, R * 0.2, R * 0.07, '#ffffffbb', null, 0, -0.55); });
  const bx = 960 + 300 * wave(t, 1, 0.1), by = 620 + 130 * wave(t, 1, 0.42); el(c, bx + 24, by + 38, 84, 84, '#05506a4a'); at(c, bx, by, TAU * t, 1, () => { for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 84, i * TAU / 6, (i + 1) * TAU / 6); c.closePath(); c.fillStyle = ['#ff5a5a', '#ffffff', '#ffd23f', '#ffffff', '#3f8ae0', '#ffffff'][i]; c.fill(); } el(c, 0, 0, 14, 14, '#ffffff', '#dfe8f0', 3); }); el(c, bx, by, 84, 84, rg(c, bx - 30, by - 34, 120, '#ffffff88', '#ffffff00', '#00305055')); for (let i = 0; i < 24; i++) { const k = Math.max(0, wave(t, 3 + (i % 3), i * 0.37)) ** 4; gl(c, fr(i * 0.618) * W, fr(i * 0.377 + 0.1) * H, 34, '#ffffff', k); }
};
let DN: readonly [HTMLCanvasElement, C] | null = null, DONE = false;
export const C0702PoolFloats: React.FC = stage(bg, draw);
