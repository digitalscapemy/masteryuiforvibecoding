import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Djembe melompat bergilir dengan corak geometri Afrika. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const K = '#22130d', O = '#e0a13a', R = '#b5402a', CR = '#f6e6c4', G = '#3f6b52';
const bg = (c: C) => { c.fillStyle = '#eec27a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 24; i++) { const x = i * 80; c.fillStyle = K; c.fillRect(0, 900, W, 180); void x; } for (let i = 0; i < 25; i++) { const x = i * 80; pl(c, [[x - 40, 990], [x, 920], [x + 40, 990], [x, 1060]], i % 2 ? O : R); pl(c, [[x - 18, 990], [x, 958], [x + 18, 990], [x, 1022]], CR); pl(c, [[x, 900], [x + 80, 900], [x + 40, 930]], CR); } for (let i = 0; i < 40; i++) { el(c, i * 50 + 10, 30, 8, 8, K); pl(c, [[i * 50 - 14, 60], [i * 50 + 34, 60], [i * 50 + 10, 92]], i % 2 ? R : K); } ln(c, 0, 52, W, 52, K, 7); nz(c, 0.1, 3, 3); };
const SH = 'M-150 -330C-150 -210 -70 -150 -58 -90C-52 -40 -84 -10 -90 0H90C84 -10 52 -40 58 -90C70 -150 150 -210 150 -330Z';
const draw = (c: C, t: number) => {
  const n = 5, seq = [0, 2, 4, 1, 3, 2, 0, 4]; for (let i = 0; i < n; i++) { const x = 260 + i * 350, sc = [0.9, 1.08, 1.24, 1.08, 0.9][i], y = 905; let h = 0, rg2 = -1; seq.forEach((s, j) => { if (s !== i) return; const u = fr(t * 2 - j / 8) * 4.2; if (u < 1) { h = Math.max(h, 4 * u * (1 - u)); rg2 = u; } }); const A = [R, K, O, G, R][i], B = [O, O, K, CR, CR][i], sq = 1 - 0.06 * (rg2 > 0.9 || (rg2 >= 0 && rg2 < 0.1) ? 1 : 0);
    el(c, x, y + 2, 105 * sc * (1 - 0.3 * h), 13, '#0c0604aa'); if (rg2 >= 0) for (let k = 0; k < 3; k++) { const v = cl(rg2 * 1.25 - k * 0.13); if (v > 0 && v < 1) { c.globalAlpha = 1 - v; c.beginPath(); c.ellipse(x, y - 330 * sc - h * 90, (150 + v * 130) * sc, (40 + v * 120) * sc, 0, PI * 1.06, PI * 1.94); c.strokeStyle = k % 2 ? R : K; c.lineWidth = 12 * (1 - v) + 3; c.stroke(); c.globalAlpha = 1; } }
    at(c, x, y - h * 90, 0.07 * h * (i % 2 ? 1 : -1), [sc * (2 - sq), sc * sq], () => { P(c, SH, A, K, 9); c.save(); c.clip(new Path2D(SH)); for (let k = 0; k < 11; k++) { const X = -150 + k * 30; ln(c, X, -322, X + 15, -250, CR, 5); ln(c, X + 30, -322, X + 15, -250, CR, 5); } rr(c, -160, -246, 320, 14, 0, K); for (let k = -3; k <= 3; k++) { pl(c, [[k * 46 - 20, -196], [k * 46, -226], [k * 46 + 20, -196], [k * 46, -166]], B, K, 4); el(c, k * 46, -196, 7, 7, CR); } rr(c, -160, -158, 320, 12, 0, CR); rr(c, -100, -112, 200, 34, 0, B); for (let k = -3; k <= 3; k++) pl(c, [[k * 24 - 12, -80], [k * 24 + 12, -80], [k * 24, -110]], A === B ? CR : A === K ? R : K); for (let k = 0; k < 4; k++) P(c, `M-100 ${-62 + k * 16}L-75 ${-52 + k * 16}L-50 ${-62 + k * 16}L-25 ${-52 + k * 16}L0 ${-62 + k * 16}L25 ${-52 + k * 16}L50 ${-62 + k * 16}L75 ${-52 + k * 16}L100 ${-62 + k * 16}`, null, k % 2 ? CR : K, 5); c.fillStyle = '#22130d33'; c.fillRect(50, -340, 120, 360); c.restore(); rr(c, -100, -8, 200, 16, 6, K); el(c, 0, -330, 158, 38, K); el(c, 0, -334, 146, 32, CR); el(c, 0, -334, 90, 19, '#e8cf9c'); });
  }
  for (let i = 0; i < 9; i++) { const x = 180 + i * 196, y = 190 + (i % 2) * 60, a = TAU / 8 * 2 * t * (i % 2 ? 1 : -1); void x; void y; void a; } [[170, 250], [1750, 250]].forEach(([x, y], i) => { const a = TAU / 12 * 2 * t * (i ? -1 : 1); el(c, x, y, 110, 110, K); for (let k = 0; k < 12; k++) { const q = a + k * TAU / 12; pl(c, [[x + Math.cos(q - 0.2) * 70, y + Math.sin(q - 0.2) * 70], [x + Math.cos(q) * 104, y + Math.sin(q) * 104], [x + Math.cos(q + 0.2) * 70, y + Math.sin(q + 0.2) * 70]], k % 2 ? O : CR); } el(c, x, y, 62, 62, R); el(c, x, y, 40 + 5 * wave(t, 8), 40 + 5 * wave(t, 8), CR); el(c, x, y, 20, 20, K); });
};
export const C0636DjembePattern: React.FC = stage(bg, draw);
