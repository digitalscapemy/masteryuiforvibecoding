import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Obor tiki berbaris, api beralun, gaya ukiran kayu. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const K = '#14100e', OR = '#ff7a1f', YE = '#ffd04a', GR = '#1f6a4a', CR = '#fbe8c0';
const bg = (c: C) => { c.fillStyle = K; c.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < 90; i++) { const y = r() * 560; ln(c, r() * W, y, r() * W * 0 + r() * W, y + r() * 4, '#2a2420', 3); } for (let i = 0; i < 50; i++) star(c, r() * W, r() * 460, 8, 2, 4, 0, CR); P(c, 'M0 640Q500 610 1000 640T1920 620V760H0Z', '#123a3f'); for (let i = 0; i < 30; i++) { const y = 650 + r() * 90, x = r() * W; P(c, `M${x} ${y}q40 -10 80 0t80 0`, null, '#3f8a80', 4); } P(c, 'M0 760Q700 700 1920 740V1080H0Z', '#3a2414'); P(c, 'M560 742Q700 860 200 1080H1500Q1000 900 760 738Z', '#c8863a'); for (let i = 0; i < 90; i++) { const u = r(), y = lp(750, 1080, u), x = lp(660, 860, u) + (r() - 0.5) * lp(160, 1200, u); ln(c, x, y, x + 20 + 50 * u, y + 2, r() > 0.5 ? '#8a5420' : YE, 2 + 5 * u); } for (let i = 0; i < 140; i++) { const x = r() * W, y = 770 + r() * 300; if (Math.abs(x - lp(660, 860, (y - 740) / 340)) > lp(110, 660, (y - 740) / 340)) ln(c, x, y, x + 16, y - 26, r() > 0.6 ? GR : '#5a3a20', 5); } };
const draw = (c: C, t: number) => {
  const T: [number, number, number, number][] = [[640, 760, 0.34, 0], [820, 764, 0.36, 0.2], [560, 800, 0.5, 0.4], [930, 806, 0.54, 0.1], [440, 870, 0.74, 0.7], [1110, 878, 0.8, 0.5], [300, 1000, 1.1, 0.3], [1420, 1000, 1.2, 0.85]]; T.forEach(([x, y, s, p]) => { const h = 560, f = (k: number) => 0.9 + 0.12 * wave(t, 5, p + k * 0.23) + 0.06 * wave(t, 9, p + k * 0.5); for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + TAU / 7 * t, d0 = (150 + 12 * wave(t, 4, p)) * s, d1 = d0 + (50 + (i % 2) * 40) * s; ln(c, x + Math.cos(a) * d0, y - (h + 90) * s + Math.sin(a) * d0, x + Math.cos(a) * d1, y - (h + 90) * s + Math.sin(a) * d1, i % 2 ? '#8a3a10' : '#b85a1a', 9 * s); } at(c, x, y, 0, s, () => { rr(c, -15, -h, 30, h, 4, '#a8702a', K, 6); for (let i = 0; i < 7; i++) { ln(c, -15, -60 - i * 74, 15, -66 - i * 74, K, 6); ln(c, -6, -50 - i * 74, -6, -14 - i * 74, YE, 4); } P(c, `M-46 ${-h - 84}L-26 ${-h + 24}H26L46 ${-h - 84}Z`, '#c8863a', K, 7); for (let i = 0; i < 4; i++) { P(c, `M${-44 + i * 5} ${-h - 70 + i * 26}L${44 - i * 5} ${-h - 58 + i * 26}M${44 - i * 5} ${-h - 70 + i * 26}L${-44 + i * 5} ${-h - 58 + i * 26}`, null, K, 5); } const fl = (w: number, hh: number, q: string, k: number, st: boolean) => { const sw = 26 * wave(t, 4, p + k * 0.2) * (w / 60), H2 = hh * f(k), y0 = -h - 84; P(c, `M${-w} ${y0}C${-w * 1.5} ${y0 - H2 * 0.4} ${-w * 0.3 + sw * 0.4} ${y0 - H2 * 0.52} ${sw - w * 0.2} ${y0 - H2}C${sw + w * 0.3} ${y0 - H2 * 0.7} ${w * 0.5 + sw * 0.5} ${y0 - H2 * 0.66} ${w * 0.7 + sw * 0.6} ${y0 - H2 * 0.84}C${w * 1.5} ${y0 - H2 * 0.45} ${w * 1.3} ${y0 - H2 * 0.2} ${w} ${y0}Z`, q, st ? K : null, 8); }; fl(56, 220, OR, 0, true); fl(40, 156, YE, 1, false); fl(22, 92, CR, 2, false); for (let i = 0; i < 4; i++) P(c, `M${-34 + i * 20} ${-h - 110}q${-8 + 6 * wave(t, 4, i * 0.2)} -30 4 -56`, null, '#c83f10', 5); }); for (let i = 0; i < 5; i++) { const u = fr(t * 3 + i / 5 + p); star(c, x + 40 * s * Math.sin(u * 7 + i * 2), y - (700 + u * 260) * s, 13 * s * (1 - u), 4 * s * (1 - u), 4, u * 3, YE); } });
  [[-60, 40, 0.3, 0.9], [-60, 420, 0.1, 0.85], [1950, 90, PI - 0.3, 1.5], [1960, 340, PI + 0.12, 1.3], [1960, 620, PI + 0.5, 1]].forEach(([x, y, a, s], k) => at(c, x, y, a + 0.05 * wave(t, 2, k * 0.2), s, () => { for (let i = 0; i < 10; i++) [-1, 1].forEach((d) => P(c, `M${i * 32} 0Q${i * 32 + 40} ${d * (64 - i * 4)} ${i * 32 + 86} ${d * (84 - i * 7)}Q${i * 32 + 56} ${d * 22} ${i * 32 + 26} 0Z`, GR, K, 4)); ln(c, 0, 0, 350, 0, '#3fa070', 6); }));
};
export const C0728TikiTorches: React.FC = stage(bg, draw);
