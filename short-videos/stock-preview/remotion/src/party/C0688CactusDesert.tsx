import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Padang pasir kaktus dengan letupan bergilir. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { ['#3a1f5a', '#5a2a6e', '#8a3a72', '#c0526a', '#e8805a', '#f6b05a'].forEach((q, i) => P(c, `M0 ${i * 110 - 10}Q960 ${i * 110 - 50 + i * 12} 1920 ${i * 110 - 10}V1080H0Z`, q)); const r = mulberry32(8); for (let i = 0; i < 90; i++) star(c, r() * W, r() * 420, 4 + r() * 5, 1.6, 4, 0, '#ffe8b0aa'); P(c, 'M0 700H180L220 560H430L470 640H560L600 700H1200L1260 520H1560L1600 620H1700L1740 700H1920V900H0Z', '#8a3a5a'); P(c, 'M220 560H430L440 585H212ZM1260 520H1560L1568 548H1250Z', '#b0506a'); P(c, 'M0 780Q400 700 900 770T1920 740V1080H0Z', '#b8502f'); P(c, 'M0 860Q500 790 1100 860T1920 830V1080H0Z', '#8a3424'); nz(c, 0.09, 3, 3); };
const cac = (c: C, x: number, y: number, s: number, q: string, l: string, arms: number[][]) => at(c, x, y, 0, s, () => { P(c, 'M-110 30Q-60 -14 0 -12T110 30Z', '#6a281c'); const tb = (d: string) => { P(c, d, null, q, 64); c.save(); c.translate(-13, 0); P(c, d, null, l, 9); c.restore(); c.save(); c.translate(9, 0); P(c, d, null, l, 5); c.restore(); }; arms.forEach(([d, h, H1]) => tb(`M0 ${-h}H${d * 0.7}Q${d} ${-h} ${d} ${-h - 46}V${-h - H1}`)); tb('M0 -20V-420'); for (let i = 0; i < 9; i++) { ln(c, -32, -30 - i * 44, -42, -36 - i * 44, l, 3); ln(c, 32, -50 - i * 44, 42, -56 - i * 44, l, 3); } el(c, -10, -456, 13, 11, '#ff7a9a'); el(c, 8, -460, 13, 12, '#ffe08a'); });
const draw = (c: C, t: number) => {
  const F: [number, number, number, number, string, string][] = [[960, 330, 230, 0, '#ffd84a', '#fff0c0'], [500, 260, 170, 0.24, '#ff7a5a', '#ffd84a'], [1430, 250, 190, 0.46, '#7ae0d0', '#fff0c0'], [720, 520, 120, 0.68, '#ff9ac0', '#ffffff'], [1240, 500, 130, 0.84, '#ffb04a', '#fff0c0']];
  F.forEach(([x, y, R, o, a, b], k) => { const u0 = fr(t * 2 - o), lf = 0.12; if (u0 < lf) { const v = u0 / lf; ln(c, x, lp(780, y, v), x, Math.min(780, lp(780, y, v) + 90), a, 6); return; } const u = (u0 - lf) / 0.8; if (u > 1) return; const e = 1 - (1 - u) ** 3, ou = ss(0.35, 1, u); for (let i = 0; i < 16; i++) { const an = i * TAU / 16 + k, L = R * (i % 2 ? 1 : 0.68), r1 = L * e, r0 = L * Math.max(0.12, ou); if (r1 > r0) ln(c, x + Math.cos(an) * r0, y + Math.sin(an) * r0, x + Math.cos(an) * r1, y + Math.sin(an) * r1, i % 2 ? a : b, 11 * (1 - ou * 0.7)); const dt = L * e * 1.16; el(c, x + Math.cos(an) * dt, y + Math.sin(an) * dt, 9 * (1 - ou), 9 * (1 - ou), i % 2 ? b : a); } el(c, x, y, 24 * (1 - ou), 24 * (1 - ou), b); });
  cac(c, 300, 900, 1.15, '#2f6a4a', '#5a9a5a', [[-120, 190, 190], [110, 120, 230]]); cac(c, 1600, 880, 1, '#2f6a4a', '#5a9a5a', [[120, 210, 150], [-105, 110, 180]]); cac(c, 1180, 800, 0.42, '#3f5a4a', '#5a7a5a', [[110, 170, 160]]); cac(c, 780, 800, 0.36, '#3f5a4a', '#5a7a5a', [[-110, 170, 160], [110, 110, 190]]); const rl = fr(t) * 2300 - 190, ry = 950 - Math.abs(Math.sin(fr(t) * PI * 7)) * 46; el(c, rl, 984, 46, 9, '#5a201855'); at(c, rl, ry, fr(t) * TAU * 7, 1, () => { for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(0, 0, 40, 14 + i * 3, i * 0.7, 0, TAU); c.strokeStyle = i % 2 ? '#c89a5a' : '#8a6234'; c.lineWidth = 3; c.stroke(); } }); for (let i = 0; i < 14; i++) { const x = 60 + i * 140, y = 1010 + (i % 3) * 20; for (let k = 0; k < 5; k++) ln(c, x, y, x + (k - 2) * 13 + 4 * wave(t, 2, i * 0.1), y - 30 - (k % 2) * 12, '#5a2018', 5); }
};
export const C0688CactusDesert: React.FC = stage(bg, draw);
