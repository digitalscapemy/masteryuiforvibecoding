import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Perahu sungai bawah bunga api gaya cetakan kayu. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

const IN = '#16305a', CR = '#f1e6cb', RD = '#c8452f';
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 620, '#0f2448', '#1d4070', '#4f7a9c', '#b8c8bc'); c.fillRect(0, 0, W, 640); const r = mulberry32(4); for (let i = 0; i < 140; i++) { c.globalAlpha = 0.09; ln(c, 0, i * 5, W, i * 5 + Math.sin(i) * 4, r() > 0.5 ? '#0a1a38' : '#a8c8d8', 2); } c.globalAlpha = 1; P(c, 'M0 620C140 560 300 540 420 580C560 520 700 560 820 600C1000 570 1200 590 1400 560C1560 530 1760 560 1920 600V660H0Z', '#2f5878'); for (let i = 0; i < 34; i++) { const x = i * 58 + r() * 20, s = 14 + r() * 16; P(c, `M${x} 636q${s * 0.2} ${-s} ${s} ${-s}q${s * 0.8} 0 ${s} ${s}Z`, IN); } c.fillStyle = lg(c, 0, 630, 0, H, '#7aa0b0', '#3a6a8c', '#1d4070'); c.fillRect(0, 632, W, 450); P(c, 'M1180 640C1400 540 1700 540 1960 600V640C1700 580 1420 590 1240 660Z', '#8a5a3a', IN, 5); for (let i = 0; i < 11; i++) { const x = 1250 + i * 66, y = 626 - 62 * Math.sin((i + 1) / 12 * PI * 0.8); ln(c, x, y + 20, x, 720, IN, 9); ln(c, x, y - 24, x, y + 10, IN, 6); } P(c, 'M1200 612C1410 512 1700 512 1960 572', null, IN, 7); rr(c, 20, 20, W - 40, H - 40, 0, null, CR, 40); rr(c, 42, 42, W - 84, H - 84, 0, null, IN, 5); nz(c, 0.16, 6, 3); };
const boat = (c: C, x: number, y: number, s: number, a: number, t: number, k: number) => at(c, x, y, a, s, () => { P(c, 'M-250 -40C-160 10 160 10 270 -66L250 -14C180 46 -140 50 -226 6Z', '#a8744a', IN, 6); P(c, 'M-236 -22C-140 26 160 26 258 -44', null, IN, 4); [-110, -30, 50, 130].forEach((X) => ln(c, X, -14, X, -130, IN, 6)); P(c, 'M-140 -128Q10 -176 170 -128L180 -112Q10 -156 -150 -112Z', '#d8c08a', IN, 5); for (let i = 0; i < 9; i++) ln(c, -126 + i * 34, -126 - 20 * Math.sin((i + 0.5) / 9 * PI), -130 + i * 35, -112 - 22 * Math.sin((i + 0.5) / 9 * PI), IN, 3); for (let i = 0; i < 5; i++) { const X = -116 + i * 62, sw = 5 * wave(t, 2, i * 0.15 + k); ln(c, X, -118, X + sw * 0.4, -98, IN, 3); el(c, X + sw, -78, 17, 22, i % 2 ? RD : '#f4d28a', IN, 4); ln(c, X + sw - 15, -84, X + sw + 15, -84, IN, 2); ln(c, X + sw - 15, -72, X + sw + 15, -72, IN, 2); } P(c, 'M-100 -14H130V-44H-100Z', '#4f7a9c', IN, 4); });
const draw = (c: C, t: number) => {
  c.save(); c.beginPath(); c.rect(44, 44, W - 88, H - 88); c.clip(); const F: [number, number, number, number, string, string][] = [[620, 280, 200, 0, CR, RD], [1330, 250, 230, 0.33, '#f4d28a', CR], [980, 400, 130, 0.62, '#f0a88a', CR], [300, 400, 120, 0.8, CR, '#a8c8d8']];
  F.forEach(([x, y, R, o, a, b], k) => { const u = fr(t - o) / 0.9, rs = ss(0, 0.09, u); if (u > 1) return; const fd = 1 - ss(0.6, 1, u); c.globalAlpha = fd * ss(0, 0.02, u); P(c, `M${x + 14} 636Q${x - 20} ${(y + 636) / 2} ${x} ${lp(636, y, rs)}`, null, al(a, 0.55 * (1 - ss(0.2, 0.5, u))), 3); const e = ss(0.07, 0.5, u) ** 0.7; if (u > 0.07) { for (let i = 0; i < 28; i++) { const an = i * TAU / 28 + k, L = R * e * (i % 2 ? 1 : 0.72); P(c, `M${x + Math.cos(an) * L * 0.24} ${y + Math.sin(an) * L * 0.24}Q${x + Math.cos(an) * L * 0.7} ${y + Math.sin(an) * L * 0.66} ${x + Math.cos(an) * L} ${y + Math.sin(an) * L + 40 * e * e + 30 * u}`, null, i % 2 ? a : b, 3.4); el(c, x + Math.cos(an) * L, y + Math.sin(an) * L + 40 * e * e + 30 * u, i % 2 ? 7 : 5, i % 2 ? 7 : 5, i % 2 ? b : a); } el(c, x, y, 10, 10, b); } c.globalAlpha = 1; });
  for (let j = 0; j < 15; j++) { const y = 668 + j * j * 1.4 + j * 9, w = 60 + j * 14, n = Math.ceil(W / w) + 3, off = ((t * (j % 2 ? 2 : -2)) % 1 + 1) % 1 * w; let d = ''; for (let i = -2; i < n; i++) { const x = i * w + off; d += `M${x} ${y}q${w * 0.25} ${-5 - j * 0.9} ${w * 0.5} 0t${w * 0.5} 0`; } P(c, d, null, j % 3 ? al(IN, 0.55) : al(CR, 0.6), 2.4 + j * 0.16); }
  [[420, 760, 0.62, 0.1], [1420, 840, 0.85, 0.5], [820, 950, 1.1, 0.3]].forEach(([x, y, s, k]) => { const X = x + 26 * wave(t, 1, k), b = 6 * wave(t, 2, k); el(c, X, y + 16, 250 * s, 18 * s, '#0f244866'); boat(c, X, y + b, s, 0.02 * wave(t, 2, k + 0.2), t, k); }); c.restore();
};
export const C0677UkiyoBoats: React.FC = stage(bg, draw);
