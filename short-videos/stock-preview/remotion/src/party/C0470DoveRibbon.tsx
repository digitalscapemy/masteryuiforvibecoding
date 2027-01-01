import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Papercut: dua merpati terbang membawa reben satin emas panjang melintasi langit berawan. */
const pap = (c: C, d: string, f: string | CanvasGradient, o = 9) => { c.save(); c.translate(o * 0.6, o); pf(c, d, 'rgba(20,50,90,.2)'); c.restore(); pf(c, d, f); };
const bg = (c: C) => { full(c, '#8ec9ea'); [['#9dd2ef', 620], ['#b0dcf3', 470], ['#c6e7f7', 320]].forEach(([h, r]) => { el(c, 1180 + 6, 420 + 12, +r, +r, 'rgba(20,60,110,.1)'); el(c, 1180, 420, +r, +r, h as string); }); grain(c, 0.035, 3, 26000, '#1f4a7a'); };
const cl = (c: C, x: number, y: number, s: number, h: string) => at(c, x, y, 0, s, () => pap(c, 'M-230 50C-280 40 -270 -20 -210 -20C-210 -80 -120 -100 -90 -50C-60 -120 60 -120 80 -50C130 -90 210 -50 196 0C250 0 260 50 210 50Z', h, 12));
const dove = (c: C, t: number, ph: number) => {
  const f = wave(t, 5, ph), g = wave(t, 5, ph - 0.07); at(c, 14, -30, 0.1, 1, () => at(c, 0, 0, 0, [1, -f * 0.9 + 0.1], () => pap(c, 'M40 0C30 -90 -40 -190 -150 -240C-140 -210 -146 -196 -176 -196C-150 -170 -154 -156 -184 -150C-146 -130 -150 -112 -176 -100C-110 -80 -80 -20 -60 8Z', '#dcebf5', 6))); pap(c, 'M170 -34C150 -74 96 -72 70 -40C20 -44 -60 -40 -110 0C-150 26 -210 30 -260 22C-230 40 -240 50 -268 56C-236 66 -226 76 -240 90C-170 84 -110 70 -60 62C10 70 90 50 120 4C130 -10 150 -20 170 -34Z', '#ffffff', 9); el(c, 126, -42, 6, 6, '#2a3a5a'); pf(c, 'M164 -48L196 -34L166 -28Z', '#f2a23a');
  at(c, 6, -14, 0, [1, -g], () => { pap(c, 'M70 0C66 -110 10 -220 -110 -290C-104 -256 -112 -240 -146 -236C-116 -210 -120 -194 -156 -184C-116 -164 -120 -146 -150 -130C-106 -116 -104 -96 -128 -78C-70 -66 -50 -20 -34 10Z', '#f6fbff', 8); for (let i = 0; i < 4; i++) ps(c, `M${46 - i * 20} ${-20}C${30 - i * 24} ${-110 - i * 6} ${-20 - i * 20} ${-170 + i * 22} ${-76 - i * 12} ${-210 + i * 40}`, 'rgba(120,160,195,.4)', 4); }); };
const draw = (c: C, t: number) => {
  for (let j = -1; j < 3; j++) { const o = W * (j - fr(t)); cl(c, o + 300, 250, 0.9, '#dff1fa'); cl(c, o + 1300, 170, 0.7, '#dff1fa'); cl(c, o + 900, 420, 0.6, '#d3ecf8'); cl(c, o + 1750, 380, 0.85, '#dff1fa'); }
  const Y = 430 + 24 * wave(t, 1), A = [1330, Y - 60 + 16 * wave(t, 2)], B = [850, Y + 70 + 16 * wave(t, 2, 0.4)];
  // reben: dari paruh A ke B kemudian ekor panjang
  const k0 = [A[0] + 176, A[1] - 24], k1 = [B[0] + 176, B[1] - 24], rib = (u: number) => { if (u < 0.34) { const v = u / 0.34; return [k0[0] + (k1[0] - k0[0]) * v, k0[1] + (k1[1] - k0[1]) * v + 230 * Math.sin(Math.PI * v) + 16 * Math.sin(v * 8 - TAU * t * 2)]; } const v = (u - 0.34) / 0.66; return [k1[0] - 1160 * v, k1[1] + 130 * v + (30 + 70 * v) * Math.sin(v * 8.5 - TAU * t * 2) + 40 * Math.sin(Math.PI * v)]; }; const n = 110;
  for (const s of [1, 0]) for (let i = 0; i < n; i++) { const a = rib(i / n), b = rib((i + 1.15) / n), w = (u: number) => 15 + 17 * Math.abs(Math.sin(u * 15 - TAU * t)) , wa = w(i / n), wb = w((i + 1.15) / n), q = Math.sin((i / n) * 15 - TAU * t); pg(c, [[a[0] + s * 8, a[1] - wa + s * 15], [b[0] + s * 8, b[1] - wb + s * 15], [b[0] + s * 8, b[1] + wb + s * 15], [a[0] + s * 8, a[1] + wa + s * 15]], s ? 'rgba(20,50,90,.16)' : mx(q > 0 ? '#f2b63a' : '#c98a24', '#fff0b8', 0.5 + 0.5 * Math.sin((i / n) * 30 - TAU * t * 2))); }
  at(c, B[0], B[1], -0.05 + 0.04 * wave(t, 2, 0.2), 0.96, () => dove(c, t, 0.35)); at(c, A[0], A[1], -0.08 + 0.04 * wave(t, 2), 1.08, () => dove(c, t, 0));
  for (let j = -1; j < 3; j++) { const o = W * (j - fr(t * 2)); cl(c, o + 200, 1030, 1.5, '#ffffff'); cl(c, o + 820, 1070, 1.3, '#f4fbff'); cl(c, o + 1420, 1020, 1.6, '#ffffff'); } for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618), x = W + 40 - 2000 * u, y = 160 + ((i * 131) % 700) + 40 * Math.sin(u * 8 + i); at(c, x, y, u * 9 + i, 1, () => pap(c, i % 2 ? 'M0 12C-26 -6 -16 -26 0 -12C16 -26 26 -6 0 12Z' : 'M-16 0Q0 -12 16 0Q0 12 -16 0Z', i % 2 ? '#f58aa0' : '#ffffff', 5)); }
};
export const C0470DoveRibbon: React.FC = () => <Cv draw={draw} bg={bg} />;
