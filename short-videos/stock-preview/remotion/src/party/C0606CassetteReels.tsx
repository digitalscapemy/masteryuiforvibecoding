import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaset risograf dua warna: gelendong berputar, pita terburai beralun. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const PK = '#ff4d7d', BU = '#2a3fa8', PA = '#f6efe2';
const bg = (c: C) => { c.fillStyle = PA; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.arc(960, 430, 560, 0, TAU); c.clip(); for (let y = -140; y < 1010; y += 16) for (let x = 380; x < 1560; x += 16) { const X = x + ((y / 16) % 2 ? 8 : 0), r = 8.4 * cl((y + 200) / 1100); el(c, X, y, r, r, '#ff8ea8'); } c.restore(); nz(c, 0.12, 5); };
const draw = (c: C, t: number) => {
  const tape = (dx: number, dy: number, col: string) => { const p: number[][] = []; for (let i = 0; i <= 240; i++) { const u = i / 240, x = lp(-180, 2100, u), loop = Math.sin(u * TAU * 5 + TAU * t * 2); p.push([x + 165 * Math.cos(u * TAU * 5 + TAU * t * 2) + dx, 830 + 62 * loop + 26 * Math.sin(u * TAU - TAU * t) + dy]); } cv(c, p, col, 17); };
  tape(8, 7, PK); c.globalCompositeOperation = 'multiply'; tape(0, 0, BU); c.globalCompositeOperation = 'source-over';
  at(c, 960, 410 + 10 * wave(t, 2), 0.03 * wave(t, 1), 1, () => {
    rr(c, -410 + 10, -262 + 9, 820, 524, 36, PK); c.globalCompositeOperation = 'multiply'; P(c, 'M-374 -262H374Q410 -262 410 -226V226Q410 262 374 262H-374Q-410 262 -410 226V-226Q-410 -262 -374 -262ZM-350 -206V70H350V-206Z', BU); c.globalCompositeOperation = 'source-over';
    rr(c, -350, -206, 700, 276, 16, PA); rr(c, -350, -206, 700, 74, [16, 16, 0, 0], PK); for (let i = 0; i < 3; i++) ln(c, -310, -106 + i * 26 - 0, 310, -106 + i * 26, '#2a3fa855', 4);
    rr(c, -230, -48, 460, 108, 54, BU); rr(c, -78, -36, 156, 84, 8, '#ffb5c4');
    const k = 0.5 + 0.5 * wave(t, 1); [[-150, 40 + 42 * k], [150, 82 - 42 * k]].forEach(([x, r], i) => { c.save(); c.beginPath(); c.roundRect(-78, -36, 156, 84, 8); c.clip(); el(c, x, 6, r + 40, r + 40, BU); c.restore(); at(c, x, 6, -TAU * 5 * t, 1, () => { el(c, 0, 0, 44, 44, PA); for (let j = 0; j < 6; j++) at(c, 0, 0, j * TAU / 6, 1, () => rr(c, -6, -42, 12, 20, 3, BU)); el(c, 0, 0, 13, 13, i ? PK : PK); }); });
    pl(c, [[-250, 262], [-215, 130], [215, 130], [250, 262]], PK); c.globalCompositeOperation = 'multiply'; pl(c, [[-244, 256], [-210, 136], [210, 136], [244, 256]], '#8fa0e8'); c.globalCompositeOperation = 'source-over'; [-150, -60, 60, 150].forEach((x, i) => el(c, x, 205, i % 3 ? 11 : 17, i % 3 ? 11 : 17, PA)); [[-380, -232], [380, -232], [-380, 232], [380, 232]].forEach(([x, y]) => { el(c, x, y, 12, 12, PA); ln(c, x - 7, y - 7, x + 7, y + 7, BU, 4); });
  });
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + 0.13, p = 0.5 + 0.5 * Math.cos(TAU * (20 * t + i * 0.5)); const r = 600 + 30 * p, x = 960 + Math.cos(a) * r * 1.22, y = 430 + Math.sin(a) * r * 0.72; if (y < 690) at(c, x, y, a + PI / 2, 1, () => rr(c, -8, -26 - 20 * p, 16, 52 + 20 * p, 8, i % 2 ? BU : PK)); }
};
export const C0606CassetteReels: React.FC = stage(bg, draw);
