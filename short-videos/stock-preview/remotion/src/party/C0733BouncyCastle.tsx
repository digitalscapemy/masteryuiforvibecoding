import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Istana lantun kembung bergoyang dengan bola melantun. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
const ball = (c: C, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const g = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02); g.addColorStop(0, hi); g.addColorStop(0.45, mid); g.addColorStop(1, lo); el(c, x, y, r, r, g); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 800, '#8ad4f8', '#d8f2fc'); c.fillRect(0, 0, W, H); bl(c, 8, (c) => { [[280, 200, 1.1], [1640, 160, 1]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { [[-100, 10, 60], [-20, -20, 80], [70, 0, 66], [0, 24, 90]].forEach(([a, b, r]) => el(c, a, b, r, r * 0.68, '#ffffff')); })); for (let i = 0; i < 24; i++) el(c, i * 86 - 20, 800, 80, 90 + (i * 37) % 60, ['#8ac87a', '#a0d48a', '#7abc6e'][i % 3]); }); c.fillStyle = lg(c, 0, 790, 0, H, '#8ad468', '#5fb048'); c.fillRect(0, 800, W, 280); const r = mulberry32(4); for (let i = 0; i < 700; i++) { const x = r() * W, y = 805 + r() * 275; ln(c, x, y, x + r() * 8 - 4, y - 12, r() > 0.5 ? '#a0e47c' : '#4f9c3c', 3); } bl(c, 22, (c) => el(c, 980, 990, 620, 50, '#2a5a1e99')); };
const tube = (c: C, x0: number, y0: number, x1: number, y1: number, R: number, q: string) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); at(c, x0, y0, a, 1, () => { rr(c, -R, -R, L + R * 2, R * 2, R, lg(c, 0, -R, 0, R, mix(q, '#ffffff', 0.5), q, q, mix(q, '#2a1040', 0.35))); rr(c, -R * 0.4, -R * 0.66, L + R * 0.5, R * 0.3, R * 0.15, '#ffffff66'); }); };
const draw = (c: C, t: number) => {
  const X = 960, Y = 960, wb = wave(t, 4), w2 = wave(t, 4, 0.25), Y0 = '#ffc81f', R0 = '#ff4f5e', B0 = '#2f8af0', G0 = '#3fc86a', sk = 0.014 * wave(t, 2); c.save(); c.translate(X, Y); c.transform(1, 0, sk, 1, 0, 0); c.translate(-X, -Y); rr(c, X - 430, Y - 480, 860, 400, 40, lg(c, 0, Y - 480, 0, Y - 80, '#2a6ad0', '#1f52a8')); for (let i = 0; i < 7; i++) { const x = X - 360 + i * 120; rr(c, x - 54, Y - 470, 108, 400, 50, lg(c, x - 54, 0, x + 54, 0, '#5aa8ff', '#2f7ae0', '#2260c0')); } for (let i = 0; i < 7; i++) tube(c, X - 420 + i * 140, Y - 480 + 4 * wave(t, 4, i * 0.14), X - 420 + i * 140 + 1, Y - 480, 62, i % 2 ? R0 : Y0);
  const tw = (x: number, h: number, q: string, k: number, fr0: number) => { const s = 6 * wave(t, 4, k * 0.2), n = 6; for (let i = 0; i < n; i++) { const y = Y - 40 - i * h / n, xx = x + s * (i / n) ** 2 * 2; const R = 94 + 3 * wave(t, 4, i * 0.13 + k); el(c, xx, y, R, h / n * 0.72, lg(c, xx - R, 0, xx + R, 0, mix(q, '#ffffff', 0.25), mix(q, '#ffffff', 0.5), q, mix(q, '#2a1040', 0.38))); el(c, xx - R * 0.45, y - h / n * 0.2, R * 0.2, h / n * 0.28, '#ffffff77'); } const tx = x + s * 2, ty = Y - 40 - h; P(c, `M${tx - 112} ${ty + 26}C${tx - 60} ${ty - 40} ${tx - 30} ${ty - 130} ${tx} ${ty - 190}C${tx + 30} ${ty - 130} ${tx + 60} ${ty - 40} ${tx + 112} ${ty + 26}Q${tx} ${ty + 70} ${tx - 112} ${ty + 26}Z`, lg(c, tx - 110, 0, tx + 110, 0, '#ff8a94', '#ff6a78', R0, '#a81f38')); P(c, `M${tx - 60} ${ty + 6}Q${tx - 30} ${ty - 60} ${tx - 12} ${ty - 120}`, null, '#ffffff66', 15); el(c, tx, ty - 194, 20, 20, rg(c, tx - 6, ty - 200, 26, '#fff6b0', Y0, '#d88a10')); const f = Array.from({length: 8}, (_, j) => [tx + j * 11, ty - 290 + Math.sin(j * 0.8 - TAU * 4 * t + k) * j]); ln(c, tx, ty - 200, tx, ty - 292, '#e8eef4', 6); pl(c, [...f, ...f.map(([a, b], j) => [a, b + 40 - j * 3]).reverse()], G0); void fr0; }; tw(X - 430, 470, Y0, 0, 0); tw(X + 430, 470, Y0, 2, 0);
  const BL: [number, number, string, number, number][] = [[-270, 46, '#ff7ac0', 0, 5], [-130, 38, '#ffd83a', 0.3, 7], [10, 54, '#3fd0c0', 0.55, 5], [150, 40, '#ff8a3a', 0.8, 6], [280, 46, '#b07af0', 0.15, 5], [-60, 34, '#8ae05a', 0.45, 8]]; BL.forEach(([d, R, q, p, n]) => { const u = fr(t * n + p), h = 4 * u * (1 - u) * (330 - n * 20), gq = Math.exp(-u * 14) + Math.exp(-(1 - u) * 14), y = Y - 130 - h - R, x = X + d + 20 * wave(t, 1, p); el(c, x, Y - 124, R * (1 - h / 600), 11, '#10306055'); at(c, x, y + R * gq * 0.18, 0, [1 + 0.18 * gq, 1 - 0.18 * gq], () => { ball(c, 0, 0, R, mix(q, '#ffffff', 0.75), q, mix(q, '#2a1040', 0.4)); at(c, 0, 0, TAU * u * 1 + p * 6, 1, () => star(c, 0, 0, R * 0.5, R * 0.23, 5, 0, '#ffffffbb')); el(c, -R * 0.4, -R * 0.45, R * 0.2, R * 0.13, '#ffffffdd', null, 0, -0.6); }); });
  for (let j = 0; j < 2; j++) tube(c, X - 440, Y - 96 + j * 74 + 4 * wb * (1 - j), X + 440, Y - 96 + j * 74 + 4 * w2 * (1 - j), 46, j ? R0 : Y0); [-1, 1].forEach((s, i) => { const x = X + s * 300, h = 250; for (let k = 0; k < 4; k++) { const y = Y - 70 - k * h / 4; el(c, x + 4 * wave(t, 4, k * 0.15 + i * 0.5) * k / 3, y, 62, 48, lg(c, x - 62, 0, x + 62, 0, mix(B0, '#ffffff', 0.3), mix(B0, '#ffffff', 0.5), B0, '#143a80')); el(c, x - 30, y - 12, 12, 20, '#ffffff66'); } const ty = Y - 70 - h; ball(c, x + 4 * wave(t, 4, i * 0.5), ty + 6, 58, '#ffa0a8', R0, '#8a1428'); }); P(c, `M${X - 150} ${Y - 60}L${X - 210} ${Y + 66}Q${X} ${Y + 96} ${X + 210} ${Y + 66}L${X + 150} ${Y - 60}Z`, lg(c, 0, Y - 60, 0, Y + 80, '#4ae080', '#2a9a50')); for (let i = -2; i < 3; i++) { ln(c, X + i * 56, Y - 50, X + i * 78, Y + 66, '#ffffff44', 13); } c.restore();
};
export const C0733BouncyCastle: React.FC = stage(bg, draw);
