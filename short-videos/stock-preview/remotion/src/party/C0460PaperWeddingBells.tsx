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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };

/** Loceng kertas sarang lebah mengembang dan berayun di latar pastel dengan reben papercut. */
const pap = (c: C, d: string, f: string, o = 9) => { c.save(); c.translate(o * 0.6, o); pf(c, d, 'rgba(150,70,70,.18)'); c.restore(); pf(c, d, f); };
const bg = (c: C) => { full(c, '#fbdcd6'); ['#f9d0ca', '#f6c3be', '#f2b5b3'].forEach((h, i) => pap(c, `M0 ${760 + i * 90}C300 ${690 + i * 90} 620 ${830 + i * 80} 960 ${760 + i * 90}S1620 ${690 + i * 90} 1920 ${770 + i * 90}L1920 1080L0 1080Z`, h, -10)); for (let i = 0; i < 15; i++) pap(c, `M${i * 136 - 10} 0L${i * 136 + 126} 0C${i * 136 + 126} 60 ${i * 136 + 90} 84 ${i * 136 + 58} 84C${i * 136 + 26} 84 ${i * 136 - 10} 60 ${i * 136 - 10} 0Z`, i % 2 ? '#fff6f0' : '#f6b9b2', 8); grain(c, 0.04, 3, 26000, '#8a3a3a'); };
const PR = crv([[10, 0], [44, 12], [78, 50], [98, 110], [112, 180], [140, 236], [186, 262], [176, 276], [20, 282]], 8);
const bell = (c: C, x: number, y: number, s: number, a: number, o: number, h: string, h2: string, t: number) => at(c, x, y, a, s, () => {
  const n = 15, w = (r: number, k: number) => r * o * Math.sin((k / n) * (Math.PI / 2)); ps(c, 'M0 -230L0 0', '#fff6f0', 5); c.save(); c.translate(12, 20); pg(c, [...PR.map((p) => [p[0] * o, p[1]]), ...[...PR].reverse().map((p) => [-p[0] * o, p[1]])], 'rgba(150,70,70,.16)'); c.restore();
  pg(c, [...PR.map((p) => [p[0] * o, p[1]]), ...[...PR].reverse().map((p) => [-p[0] * o, p[1]])], h); for (let k = -n; k < n; k++) { const f = (q: number, sg: number) => PR.map((p) => [sg * w(p[0], Math.abs(q)), p[1]]), A = f(k, k < 0 ? -1 : 1), B = f(k + 1, k + 1 <= 0 ? -1 : 1), l = 0.5 + 0.5 * Math.cos(((k + 4) / n) * 1.5); pg(c, [...A, ...[...B].reverse()], mx(h2, h, l * (k % 2 ? 1 : 0.72))); for (let j = 2; j < PR.length - 4; j += 4) { const z = j + (Math.abs(k) % 2) * 2; if (B[z] && A[z]) el(c, (A[z][0] + B[z][0]) / 2, A[z][1], Math.abs(B[z][0] - A[z][0]) * 0.36, 9, mx(h2, '#8a3a44', 0.12)); } }
  el(c, 0, 284, 176 * o, 12 * o, mx(h2, '#8a3a44', 0.2)); at(c, 0, 270, -a * 1.6 + 0.12 * wave(t, 2), 1, () => { ps(c, 'M0 0L0 40', '#fff6f0', 7); el(c, 4, 62, 27, 27, 'rgba(150,70,70,.2)'); el(c, 0, 56, 27, 27, '#f2b66a'); el(c, -8, 48, 9, 7, '#ffe2b0'); }); rr(c, -16, -16, 32, 22, 6, '#f2b66a'); });
const draw = (c: C, t: number) => {
  const o = (p: number) => 0.3 + 0.7 * sm(0.05, 0.95, 0.5 - 0.5 * Math.cos(TAU * (t + 0.5 + p)));
  bell(c, 420, 220, 0.8, 0.07 * wave(t, 2, 0.1), o(0.12), '#ffffff', '#f2c4bc', t); bell(c, 1500, 220, 0.8, 0.07 * wave(t, 2, 0.6), o(-0.12), '#ffffff', '#f2c4bc', t); bell(c, 760, 230, 1.28, 0.06 * wave(t, 2), o(0.03), '#ffb7a6', '#d9786e', t); bell(c, 1160, 230, 1.28, 0.06 * wave(t, 2, 0.5), o(-0.03), '#ffffff', '#eab6ac', t);
  at(c, 960, 190, 0.02 * wave(t, 1), 1.15, () => { for (const s of [-1, 1]) { pap(c, `M0 0C${s * 60} ${60} ${s * 90} ${170 + 10 * wave(t, 2, s * 0.2)} ${s * 64} 300L${s * 30} 268L${s * 6} 300C${s * 30} 170 ${s * 20} 80 0 0Z`, '#e8877e', 9); pap(c, `M0 0C${s * 60} -110 ${s * 220} -120 ${s * 210} -10C${s * 214} 70 ${s * 70} 70 0 0Z`, '#f09a90', 10); pap(c, `M${s * 20} 0C${s * 70} -60 ${s * 160} -66 ${s * 160} -10C${s * 160} 34 ${s * 70} 36 ${s * 20} 0Z`, '#d9786e', 4); } pap(c, 'M-36 -34C-20 -44 20 -44 36 -34C44 -10 44 20 34 36C16 44 -16 44 -34 36C-44 20 -44 -10 -36 -34Z', '#f5aba0', 7); });
  for (let i = 0; i < 22; i++) { const u = fr(t + i * 0.618), x = ((i * 281) % W) + 50 * Math.sin(u * 7 + i), y = 90 + 1040 * u; at(c, x, y, u * 9 + i, Math.min(1, u * 7), () => { c.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(u * 10 + i))); if (i % 3) pap(c, 'M0 12C-26 -6 -16 -26 0 -12C16 -26 26 -6 0 12Z', i % 2 ? '#fff6f0' : '#e8877e', 4); else pap(c, 'M-10 -10L10 -10L10 10L-10 10Z', '#f2b66a', 4); }); }
};
export const C0460PaperWeddingBells: React.FC = () => <Cv draw={draw} bg={bg} />;
