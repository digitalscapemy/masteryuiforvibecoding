import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neraca menimbang manik merah jambu dan biru. */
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
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 800, '#eceef2', '#f6f7f9'); c.fillRect(0, 0, W, H); P(c, 'M0 800Q960 770 1920 800V1080H0Z', lg(c, 0, 790, 0, H, '#ffffff', '#dfe2e9')); bl(c, 20, (c) => el(c, 980, 975, 300, 28, '#5a607a66')); };
const draw = (c: C, t: number) => {
  const X = 960, a = 0.15 * wave(t, 1) + 0.02 * wave(t, 3), PY = 330, L = 470; const mt = (w: number) => lg(c, -w, 0, w, 0, '#c8ccd8', '#ffffff', '#e4e7ee', '#a8aebe'); at(c, X, 0, 0, 1, () => { P(c, 'M-210 968C-210 930 -120 916 -40 900H40C120 916 210 930 210 968Z', lg(c, -210, 0, 210, 0, '#d4d8e2', '#ffffff', '#b8bdcc')); el(c, 0, 966, 210, 26, '#b8bdcc'); el(c, 0, 960, 210, 26, mt(210)); el(c, 0, 912, 72, 13, '#ffffff'); P(c, `M-24 912L-15 ${PY}H15L24 912Z`, mt(24)); [860, 600, 400].forEach((y) => el(c, 0, y, 31, 15, mt(31))); });
  const pan = (d: number, q: string, lq: string, k: number) => { const ex = X + Math.cos(a) * L * d, ey = PY + Math.sin(a) * L * d, sw = -0.07 * wave(t, 1, 0.14) * 1 + 0.02 * wave(t, 3, k); at(c, ex, ey, sw, 1, () => { [[-150, 0], [150, 0], [0, 26]].forEach(([x, y]) => { ln(c, 0, 8, x, 300 + y, '#8a90a4', 4); }); const pl0 = 300; const bd = Array.from({length: 17}, (_, i) => { const r = mulberry32(i + k * 60 + 3); const row = i < 8 ? 0 : i < 14 ? 1 : 2, n = [8, 6, 3][row], j = row === 0 ? i : row === 1 ? i - 8 : i - 14; return [(j - (n - 1) / 2) * 33 + (r() - 0.5) * 6, pl0 - 18 - row * 27 + Math.abs(j - (n - 1) / 2) * (row === 0 ? -1 : 2), 19 + r() * 4, r()]; }); el(c, 0, pl0, 158, 27, lg(c, -158, 0, 158, 0, '#a8aebe', '#e4e7ee', '#c4c9d6')); const SP = (x: number, y: number, R: number, v: number) => { const e = mix(q, '#ffffff', v * 0.4); el(c, x, y, R, R, rg(c, x - R * 0.35, y - R * 0.4, R * 1.6, '#ffffff', mix(e, '#ffffff', 0.3), e, mix(e, '#3a3a6a', 0.3))); }; bd.forEach(([x, y, R, v]) => SP(x, y + 4 * Math.max(0, d * wave(t, 1)) * 0, R, v)); for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3 + (d > 0 ? 0.5 : 0) * 0.33), yy = 300 - 60 - 560 * (1 - u * u); if (u < 0.97) { c.globalAlpha = ss(0, 0.12, u) * (1 - ss(0.9, 0.97, u)); SP((i - 1) * 50, yy, 20, 0.3); c.globalAlpha = 1; } } P(c, `M-158 ${pl0}A158 27 0 0 0 158 ${pl0}C150 ${pl0 + 60} 80 ${pl0 + 86} 0 ${pl0 + 86}C-80 ${pl0 + 86} -150 ${pl0 + 60} -158 ${pl0}Z`, lg(c, -158, 0, 158, 0, lq, '#ffffff', mix(lq, '#ffffff', 0.3), mix(lq, '#5a5a8a', 0.24))); P(c, `M-158 ${pl0}A158 27 0 0 0 158 ${pl0}`, null, '#ffffff', 7); P(c, `M-110 ${pl0 + 42}Q-80 ${pl0 + 64} -40 ${pl0 + 70}`, null, '#ffffffbb', 8); el(c, 0, 6, 15, 15, mt(15)); }); el(c, ex, 930 + d * 0, 130 - Math.sin(a) * d * 130, 13, al('#5a607a', 0.16 + Math.sin(a) * d * 0.3)); }; pan(-1, '#ff94b8', '#ffc4d8', 0); pan(1, '#7ab8f4', '#bcdcfb', 1); at(c, X, PY, a, 1, () => { P(c, `M${-L - 12} -7Q${-L * 0.5} -34 0 -26Q${L * 0.5} -34 ${L + 12} -7V9Q${L * 0.5} 4 0 22Q${-L * 0.5} 4 ${-L - 12} 9Z`, lg(c, 0, -30, 0, 22, '#ffffff', '#dfe3ec', '#a8aebe')); [-1, 1].forEach((d) => el(c, d * L, 0, 19, 19, rg(c, d * L - 5, -6, 28, '#ffffff', d < 0 ? '#ff94b8' : '#7ab8f4'))); }); el(c, X, PY, 46, 46, rg(c, X - 14, PY - 16, 70, '#ffffff', '#e4e7ee', '#a8aebe')); at(c, X, PY, a * 0.4, 1, () => P(c, 'M0 17C-28 -3 -17 -24 0 -11C17 -24 28 -3 0 17Z', lg(c, -20, 0, 20, 0, '#ff94b8', '#ff94b8', '#7ab8f4', '#7ab8f4'))); [[300, 900, 30, 0], [410, 950, 22, 0], [1560, 940, 32, 1], [1680, 890, 22, 1], [1460, 1000, 18, 1], [240, 990, 18, 0]].forEach(([x, y, R, k], i) => { const x1 = x + 22 * wave(t, 1, i * 0.2), q = k ? '#7ab8f4' : '#ff94b8'; el(c, x1 + 6, y + R - 3, R * 0.9, R * 0.22, '#5a607a33'); el(c, x1, y, R, R, rg(c, x1 - R * 0.35, y - R * 0.4, R * 1.6, '#ffffff', mix(q, '#ffffff', 0.3), q, mix(q, '#3a3a6a', 0.3))); });
};
export const C0778RevealScale: React.FC = stage(bg, draw);
