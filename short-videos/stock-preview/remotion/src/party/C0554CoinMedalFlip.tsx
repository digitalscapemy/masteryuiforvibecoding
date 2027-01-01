import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Geometri rata: pingat bintang berpusing seperti syiling dengan reben biru beralun di langit warna. */
const bg = (c: C) => { full(c, '#bfe3f5'); for (let i = 5; i > 0; i--) el(c, 620, 620, 190 + i * 150, 190 + i * 150, ['#fdf3d8', '#f4ecd6', '#def0f4', '#cfe9f5', '#c6e6f6'][i - 1]); rr(c, 0, 1000, W, 80, 0, '#2f5fb8'); for (let i = 0; i < 20; i++) pg(c, [[i * 100, 1000], [i * 100 + 50, 960], [i * 100 + 100, 1000]], '#2f5fb8'); };
const draw = (c: C, t: number) => {
  const sh0 = ['#ff8a5a', '#2f5fb8', '#ffc42e', '#ffffff']; for (let i = 0; i < 16; i++) { const u = fr(t + i * i * 0.137), x = 90 + ((i * 457) % 1780), y = H + 60 - 1240 * u, r = 17 + (i % 3) * 9, f = sh0[i % 4]; at(c, x, y, TAU * u * (i % 2 ? 1 : -1), 1, () => { if (i % 3 === 0) el(c, 0, 0, r, r, f); else if (i % 3 === 1) rr(c, -r, -r, 2 * r, 2 * r, 4, f); else pg(c, [[0, -r * 1.2], [r * 1.1, r * 0.8], [-r * 1.1, r * 0.8]], f); }); }
  const X = 620, Y = 660; for (const s of [-1, 1]) { const P = (u: number, w: number) => [X + s * (190 * (1 - u) + 14) + w * (1 - 0.1 * u) + 15 * (1 - u) * Math.sin(TAU * (t * 2 + u + (s > 0 ? 0.5 : 0))), -20 + u * 440]; const q = (a: number, b: number, f: string) => pg(c, [...arr(20, (i) => P(i / 19, a)), ...arr(20, (i) => P(1 - i / 19, b))], f); q(-76, 76, s > 0 ? '#2f5fb8' : '#3f78dc'); q(-26, 26, '#ffffff'); q(-76, -60, s > 0 ? '#234a94' : '#2f5fb8'); } rr(c, X - 58, 396, 116, 42, 12, '#e0951a'); rr(c, X - 58, 396, 116, 15, 8, '#ffd968'); const a = TAU * t * 2, k = Math.cos(a), e = 30 * Math.sin(a), w = Math.abs(k); for (let i = 14; i >= 0; i--) { const z = (i / 14 - 0.5) * e; el(c, X + z, Y, 240 * w, 240, i === 0 ? '#ffc42e' : '#c97a12'); } const fx = X - e / 2; at(c, fx, Y, 0, [Math.max(0.001, w), 1], () => { for (let i = 0; i < 24; i++) at(c, 0, 0, (i / 24) * TAU, 1, () => pg(c, [[-22, -214], [22, -214], [0, -240]], i % 2 ? '#ffdc7a' : '#ffffff')); el(c, 0, 0, 208, 208, '#f09a1e'); el(c, 0, 0, 190, 190, k > 0 ? '#ffd24a' : '#ffdf7a'); c.save(); c.beginPath(); c.arc(0, 0, 190, 0, TAU); c.clip(); pg(c, [[-220, 220], [220, -220], [220, 220]], 'rgba(224,140,20,.3)'); const g = fr(t * 4 + 0.25) * 900 - 450; pg(c, [[g - 60, -200], [g + 30, -200], [g - 90, 200], [g - 180, 200]], 'rgba(255,255,255,.5)'); c.restore(); if (k > 0) { star(c, 0, 10, 138, 0.46, 5, 0, '#e0951a'); star(c, 0, 0, 138, 0.46, 5, 0, '#ffffff'); for (let i = 0; i < 5; i++) { const b = -Math.PI / 2 + (i / 5) * TAU, d = b + Math.PI / 5; pg(c, [[0, 0], [Math.cos(b) * 138, Math.sin(b) * 138], [Math.cos(d) * 63, Math.sin(d) * 63]], '#dcecf7'); } } else { for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const b = Math.PI / 2 + s * (0.3 + i * 0.34); leaf(c, Math.cos(b) * 116, Math.sin(b) * 116, b - s * 1.15, 74, 23, '#ffffff'); } el(c, 0, 0, 44, 44, '#2f5fb8'); star(c, 0, 0, 28, 0.46, 5, 0, '#ffd24a'); } });
};
export const C0554CoinMedalFlip: React.FC = () => <Cv draw={draw} bg={bg} />;
