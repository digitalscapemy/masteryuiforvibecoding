import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Letupan berbentuk palma di atas pulau palma. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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

const M = '#5a1230';
const bg = (c: C) => { ['#ffd89a', '#ffc27a', '#ffa862', '#ff8c55', '#f26b4e', '#dc4f4e'].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 118, W, 122); }); el(c, 960, 690, 250, 250, '#ffe9b8'); for (let i = 0; i < 5; i++) rr(c, 700, 560 + i * 30, 520, 7 + i * 2, 0, '#f26b4e'); c.fillStyle = '#a8324a'; c.fillRect(0, 700, W, 380); c.fillStyle = '#8a2442'; c.fillRect(0, 800, W, 280); c.fillStyle = '#701a3a'; c.fillRect(0, 930, W, 150); nz(c, 0.1, 3, 3); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 26; i++) { const y = 716 + i * 13, w = (260 - i * 6) * (0.6 + 0.4 * wave(t, 2, i * 0.17)); rr(c, 960 - w / 2 + 14 * wave(t, 1, i * 0.1), y, w, 6, 3, '#ffd89a' + (i < 14 ? 'bb' : '66')); } for (let i = 0; i < 16; i++) { const y = 760 + (i % 8) * 38, x = fr(i * 0.618 + t * (i % 2 ? 1 : -1)) * 2200 - 140; rr(c, x, y, 90 + (i % 3) * 50, 5, 3, '#f26b4e88'); }
  const B: [number, number, number, number, string, string][] = [[430, 330, 250, 0, '#fff3d0', '#ffd25a'], [1500, 300, 270, 0.33, '#fff3d0', '#ff5a5a'], [960, 210, 220, 0.66, '#ffe08a', '#c8325a']];
  B.forEach(([x, y, R, o, a, b], k) => { const u = fr(t * 2 - o); const lift = 0.14; if (u < lift) { const v = u / lift, yy = lp(700, y, 1 - (1 - v) ** 2); for (let j = 0; j < 6; j++) el(c, x + 4 * Math.sin(j * 2), yy + j * 22, 8 - j, 8 - j, a); return; } const w = (u - lift) / 0.84; if (w > 1) return; const e = 1 - (1 - w) ** 3, f0 = ss(0.5, 1, w), n = 11; for (let L = 0; L < 2; L++) for (let i = 0; i < n; i++) { const an = -PI / 2 + (i - (n - 1) / 2) * (TAU / n) + L * TAU / n / 2, R1 = R * (L ? 0.66 : 1), pt = (s: number) => [x + Math.cos(an) * R1 * s, y + Math.sin(an) * R1 * s * 0.8 + R1 * 0.5 * s * s], s1 = e, s0 = e * f0; if (s1 - s0 < 0.02) continue; const A: number[][] = [], D: number[][] = []; for (let j = 0; j <= 10; j++) { const s = lp(s0, s1, j / 10), p = pt(s), q = pt(s + 0.01), nx = -(q[1] - p[1]), ny = q[0] - p[0], l = Math.hypot(nx, ny) || 1, wd = 17 * Math.sin(PI * (0.12 + 0.88 * j / 10)) * (1 - 0.4 * w) + (j % 2 ? 4 : 0); A.push([p[0] + nx / l * wd, p[1] + ny / l * wd]); D.push([p[0] - nx / l * wd, p[1] - ny / l * wd]); } pl(c, [...A, ...D.reverse()], L ? b : a); const E = pt(Math.min(1.12, s1 + 0.06)); el(c, E[0], E[1], 7 * (1 - w) + 2, 7 * (1 - w) + 2, L ? a : b); } void k; });
  P(c, 'M560 800C700 740 860 752 960 748S1240 744 1370 800Z', M); P(c, 'M640 800C760 766 900 770 980 768S1180 770 1290 800Z', '#3e0c24'); const palm = (x: number, y: number, h: number, b: number, p: number, s: number) => { const sw = 8 * wave(t, 1, p); const X = x + b + sw, Y = y - h; P(c, `M${x - 11} ${y}Q${x + b * 0.2} ${y - h * 0.5} ${X - 6} ${Y}H${X + 6}Q${x + b * 0.2 + 16} ${y - h * 0.5} ${x + 13} ${y}Z`, '#3e0c24'); for (let i = 0; i < 9; i++) { const a = -PI * 0.5 + (i - 4) * 0.42 + 0.05 * wave(t, 2, p + i * 0.1); at(c, X, Y, a, s, () => { P(c, `M0 0Q70 ${a < -PI / 2 ? 34 : -34} 150 ${a < -PI / 2 ? -30 : 30}Q70 ${a < -PI / 2 ? 4 : -4} 0 9Z`, '#3e0c24'); for (let j = 1; j < 7; j++) ln(c, j * 21, 0, j * 21 + 12, a < -PI / 2 ? -26 : 26, '#3e0c24', 6); }); } el(c, X - 9, Y + 9, 10, 10, M); el(c, X + 9, Y + 11, 10, 10, M); }; palm(860, 764, 250, -70, 0, 1); palm(960, 760, 330, 40, 0.3, 1.15); palm(1080, 766, 220, 90, 0.6, 0.95); rr(c, 1130, 738, 70, 30, 0, M); pl(c, [[1112, 742], [1165, 700], [1218, 742]], '#3e0c24');
};
export const C0670PalmBurst: React.FC = stage(bg, draw);
