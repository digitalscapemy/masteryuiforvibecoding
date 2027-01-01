import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
/** Titik halftone dalam segi empat: saiz = f(x,y). */
const ht = (c: C, x0: number, y0: number, w: number, h: number, g: number, f: (x: number, y: number) => number, col: string) => { c.fillStyle = col; for (let j = 0; j * g * 0.866 <= h; j++) for (let i = 0; i * g <= w + g; i++) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g * 0.866, q = f(x, y); if (q > 0.3) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } } };

/** Kartun garis tebal: barisan kamera atas tripod memancar kilat bergilir di hadapan sepanduk kosong. */
const K = '#1c1a2c'; const bg = (c: C) => { full(c, '#ffc93a'); ht(c, 0, 0, W, 860, 40, (x, y) => 11 * Math.max(0, Math.abs(x - 960) / 960 - 0.2) + (y > 700 ? 2 : 0), '#f5a81c'); rr(c, 270, 70, 1380, 520, 10, K); rr(c, 280, 80, 1360, 500, 6, '#fffdf4'); for (let i = 0; i < 9; i++) rr(c, 280 + i * 152, 80, 76, 500, 0, 'rgba(60,160,220,.07)'); for (const x of [330, 1560]) { rr(c, x, 575, 22, 300, 0, K); rr(c, x + 5, 575, 10, 300, 0, '#8f96b0'); } rr(c, 0, 866, W, 220, 0, '#3f9ad0'); ln(c, [[0, 866], [W, 866]], K, 10); ht(c, 0, 890, W, 190, 30, (_, y) => (y - 880) / 20, '#2f7fb4'); };
const CC = [['#3a3f58', '#e8503a'], ['#5f6a8a', '#ffc93a'], ['#2f3448', '#3fc0a8'], ['#4a5070', '#ff8fb0'], ['#3a3f58', '#8fd0ff']];
const draw = (c: C, t: number) => {
  const F = CC.map((_, i) => { const p = fr(t * 2 - i * 0.19 - (i % 2) * 0.1 - 0.1); return p < 0.1 ? 1 - p / 0.1 : 0; }), all = Math.max(...F); if (all > 0) { c.fillStyle = `rgba(255,255,255,${0.34 * all})`; rr(c, 280, 80, 1360, 500, 6, `rgba(255,255,240,${0.7 * all})`); }
  CC.forEach(([h, a], i) => { const x = 200 + i * 380, y = 560 + (i % 2) * 54, f = F[i], k = f > 0.4 ? 1 : 0; el(c, x, 1010, 130, 18, 'rgba(20,30,70,.3)'); for (const [dx, w] of [[-110, 26], [110, 26], [6, 26]]) { ln(c, [[x, y + 110], [x + dx, 1005]], K, w); ln(c, [[x, y + 110], [x + dx, 1005]], '#9aa3bf', w - 15); el(c, x + dx, 1005, 15, 9, K); } rr(c, x - 26, y + 76, 52, 60, 8, K); rr(c, x - 17, y + 84, 34, 42, 5, '#9aa3bf');
    at(c, x, y - 7 * k, 0.05 * wave(t, 1, i * 0.23), 1 + 0.035 * f, () => { if (f > 0) { star(c, 0, -158, 230 * (0.6 + 0.4 * f), 0.4, 12, i + f, K); star(c, 0, -158, 214 * (0.6 + 0.4 * f), 0.4, 12, i + f, '#ffffff'); star(c, 0, -158, 140 * (0.6 + 0.4 * f), 0.5, 12, i + f, '#fff3a0'); } rr(c, -66, -206, 132, 88, 14, K); rr(c, -56, -196, 112, 68, 9, f > 0 ? '#ffffff' : '#dfe6f2'); for (let q = 0; q < 4; q++) ln(c, [[-40 + q * 27, -190], [-40 + q * 27, -134]], 'rgba(28,26,44,.22)', 4); rr(c, -18, -124, 36, 30, 0, K); rr(c, -132, -96, 264, 180, 24, K); rr(c, -122, -86, 244, 160, 17, h); rr(c, -122, -86, 244, 42, 17, mx(h, '#ffffff', 0.22)); rr(c, -122, -28, 244, 26, 0, a); rr(c, 74, -108, 42, 22, 7, K); rr(c, 79, -104 + 6 * k, 32, 14, 4, '#e8503a'); el(c, 0, 4, 84, 84, K); el(c, 0, 4, 74, 74, '#c9d2e6'); el(c, 0, 4, 59, 59, K); const r = 44 + 6 * wave(t, 2, i * 0.2); el(c, 0, 4, 50, 50, '#2a3f7a'); el(c, 0, 4, r * 0.8, r * 0.8, '#1a2450'); el(c, 0, 4, r * 0.4, r * 0.4, '#5f8fe0'); el(c, -17, -15, 13, 10, '#ffffff', -0.6); el(c, 20, 23, 6, 5, 'rgba(255,255,255,.6)'); el(c, 96, 54, 7, 7, fr(t * 4 + i * 0.3) < 0.5 ? '#ff5f5f' : '#7a2a3a'); ln(c, [[-102, -70], [-64, -70]], 'rgba(255,255,255,.75)', 7); }); });
};
export const C0511FlashTripods: React.FC = () => <Cv draw={draw} bg={bg} />;
