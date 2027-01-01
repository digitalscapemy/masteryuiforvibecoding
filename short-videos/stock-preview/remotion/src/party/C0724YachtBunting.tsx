import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bot layar berbunting terumbang-ambing. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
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

const NV = '#12305a', CR = '#fff6e4', RD = '#e0483f';
const bg = (c: C) => { c.fillStyle = '#a8dce4'; c.fillRect(0, 0, W, H); ['#b8e4e8', '#c8ecea', '#daf2ea', '#ecf6e4'].forEach((q, i) => el(c, 1240, 760, 980 - i * 200, 820 - i * 170, q)); el(c, 1240, 300, 150, 150, '#ffe2a0'); [[260, 230, 1], [700, 130, 0.75], [1760, 190, 0.8]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { rr(c, -150, 0, 300, 44, 22, '#ffffff'); el(c, -50, 2, 58, 50, '#ffffff'); el(c, 30, -6, 70, 62, '#ffffff'); })); nz(c, 0.06, 3, 3); };
const draw = (c: C, t: number) => {
  const wl = (y: number, a: number, L: number, sp: number, q: string, h: number, l?: string) => { let d = `M-20 1100L-20 ${y}`; const p: number[][] = []; for (let x = -20; x <= 1960; x += 40) p.push([x, y + a * Math.sin(x / L * TAU - TAU * sp * t) + a * 0.3 * Math.sin(x / L * TAU * 2 + TAU * sp * t)]); d += p.map((q2) => `L${q2[0]} ${q2[1]}`).join('') + 'L1960 1100Z'; P(c, d, q); if (l) cv(c, p.map(([x, y2]) => [x, y2 + h]), l, 7); }; wl(700, 10, 420, 2, '#5ab4cc', 18, '#c8ecf0');
  const X = 1240, b = 14 * wave(t, 2), a = 0.045 * wave(t, 2, 0.22); at(c, X, 800 + b, a, 1, () => { rr(c, -9, -690, 18, 640, 6, NV); rr(c, 0, -106, 330, 15, 7, NV); const pf = 20 * wave(t, 2, 0.1); P(c, `M14 -660Q${210 + pf} -400 318 -118Q160 ${-126 + pf * 0.3} 14 -120Z`, CR, NV, 7); for (let i = 1; i < 5; i++) { const u = i / 5; P(c, `M14 ${lp(-660, -120, u)}Q${lp(60, 180, u) + pf * 0.5} ${lp(-640, -130, u)} ${lp(40, 306, u)} ${lp(-630, -130, u)}`, null, '#d8d0c0', 4); } P(c, `M20 -500Q${160 + pf} -430 ${190 + pf * 0.7} -330L24 -330Z`, RD); P(c, `M-16 -640Q${-190 + pf} -360 -330 -110Q-170 ${-130 + pf * 0.4} -16 -140Z`, CR, NV, 7); P(c, `M-16 -640Q${-190 + pf} -360 -330 -110L-270 -116Q${-150 + pf} -360 -16 -560Z`, RD); ln(c, 0, -690, 372, -40, NV, 4); ln(c, 0, -690, -392, -46, NV, 4); const fg = (x0: number, y0: number, x1: number, y1: number, n: number, k: number) => { for (let i = 1; i < n; i++) { const u = i / n, x = lp(x0, x1, u), y = lp(y0, y1, u) + 20 * Math.sin(PI * u), w = 9 * wave(t, 4, u * 1.3 + k); const q = [RD, '#ffc83a', '#ffffff', '#2f8ac0', NV][i % 5]; pl(c, [[x - 15, y], [x + 15, y + (y1 - y0 > 0 ? 9 : 0)], [x + w, y + 50]], q, NV, 3); } }; fg(0, -690, 372, -40, 15, 0); fg(0, -690, -392, -46, 15, 0.4); const fw = Array.from({length: 9}, (_, j) => [j * 11, -700 + Math.sin(j * 0.8 - TAU * 4 * t) * j * 1.3]); pl(c, [...fw, ...fw.map(([x, y], j) => [x, y + 40 - j * 2]).reverse()], RD, NV, 4);
    rr(c, -140, -94, 250, 54, [26, 26, 0, 0], CR, NV, 7); [-96, -36, 24, 74].forEach((d) => el(c, d, -66, 15, 15, '#8ad0e0', NV, 6)); P(c, 'M-410 -46H390C380 20 320 76 250 90H-250C-330 74 -390 20 -410 -46Z', NV); P(c, 'M-404 -28H386L380 -4H-396Z', CR); P(c, 'M-352 42H342C316 66 286 82 250 90H-250C-290 82 -326 66 -352 42Z', RD); for (let i = 0; i < 13; i++) ln(c, -370 + i * 61, -46, -370 + i * 61, -76, NV, 5); ln(c, -372, -74, 366, -74, NV, 4); el(c, 230, 18, 30, 30, null, CR, 11); [0, 1, 2, 3].forEach((k) => { c.beginPath(); c.arc(230, 18, 30, k * PI / 2 - 0.3, k * PI / 2 + 0.3); c.strokeStyle = RD; c.lineWidth = 11; c.stroke(); }); });
  wl(850, 20, 520, 2, '#2f8ab0', 26, '#8ad0e0'); [-1, 1].forEach((k) => { for (let i = 0; i < 9; i++) { const u = fr(t * 4 + i / 9); el(c, X + k * (300 + u * 130), 856 - 40 * Math.sin(PI * u) + b * 0.4, 15 * (1 - u) + 3, 12 * (1 - u) + 3, '#ffffff'); } }); wl(930, 24, 640, -1, '#1f6a98', 30, '#5ab4cc'); wl(1010, 20, 480, 2, NV, 24, '#2f8ab0');
  for (let i = 0; i < 5; i++) { const u = fr(t + i * 0.23), x = -80 + u * 2100, y = 200 + (i * 97) % 300 + 40 * Math.sin(u * 8 + i), f = 20 * wave(t, 8, i * 0.3); P(c, `M${x - 46} ${y - f}Q${x - 20} ${y - 18} ${x} ${y}Q${x + 20} ${y - 18} ${x + 46} ${y - f}Q${x + 22} ${y - 4} ${x} ${y + 9}Q${x - 22} ${y - 4} ${x - 46} ${y - f}Z`, '#ffffff', NV, 4); }
};
export const C0724YachtBunting: React.FC = stage(bg, draw);
