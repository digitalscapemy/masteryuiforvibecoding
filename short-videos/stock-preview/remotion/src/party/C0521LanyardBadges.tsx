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
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Vektor rata: lencana lanyard kosong tergantung pada penyangkut, berayun dan berpusing perlahan. */
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#fdeee2', '#f9dccb')); for (let i = 0; i < 13; i++) rr(c, i * 160, 0, 80, H, 0, 'rgba(255,255,255,.22)'); rr(c, 90, 110, 1740, 44, 22, 'rgba(160,90,60,.2)'); rr(c, 80, 92, 1760, 44, 22, '#c98a5c'); rr(c, 80, 92, 1760, 15, 8, '#e0ab80'); };
const BD = [['#f0705a', '#c94a38'], ['#4fbfa0', '#2f8f76'], ['#f2b53a', '#c9881c'], ['#5f8fe0', '#3f66b4'], ['#b07fd6', '#8457ac'], ['#f58ab0', '#cf5f88']];
const draw = (c: C, t: number) => {
  for (let i = 0; i < 6; i++) { const x = 250 + i * 284, L = 330 + (i % 2) * 90, a = 0.1 * wave(t, 2, i * 0.17) + 0.03 * wave(t, 3, i * 0.31), tw = Math.cos(0.85 * wave(t, 1, i * 0.19)), [h, d] = BD[i]; rr(c, x - 7, 120, 14, 42, 7, '#8a5a38'); for (const s of [1, 0]) at(c, x + s * 16, 152 + s * 18, a, 1, () => { const f = s ? 'rgba(160,90,60,.18)' : h, g = s ? 'rgba(160,90,60,.18)' : d; pg(c, [[-34, 0], [-14, 0], [10, L], [-10, L]], g); pg(c, [[14, 0], [34, 0], [10, L], [-10, L]], f); if (!s) for (let k = 0; k < 9; k++) { const u = (k + 0.5) / 9; el(c, 24 - 24 * u, L * u, 4, 4, 'rgba(255,255,255,.6)'); } rr(c, -13, L - 10, 26, 32, 6, s ? f : '#aab4c0'); if (!s) { rr(c, -13, L - 10, 26, 9, 5, '#dfe5ea'); es(c, 0, L + 34, 11, 13, '#8f9aa6', 5); } at(c, 0, L + 50, -a * 0.6, [Math.max(0.1, Math.abs(tw)), 1], () => { rr(c, -104, 0, 208, 290, 20, s ? f : '#ffffff'); if (s) return; rr(c, -26, 15, 52, 15, 8, '#f0e2d6'); rr(c, -104, 46, 208, 76, 0, tw > 0 ? h : d); for (let k = 0; k < 6; k++) pg(c, [[-104 + k * 34.67, 123], [-86.7 + k * 34.67, 104], [-69.3 + k * 34.67, 123]], '#ffffff'); if (i % 2) star(c, 0, 84, 22, 0.45, 5, 0, '#ffffff'); else { el(c, 0, 82, 19, 19, '#ffffff'); el(c, 0, 82, 9, 9, h); } rr(c, -64, 150, 128, 18, 9, '#ecdccf'); rr(c, -44, 182, 88, 12, 6, '#f4e8de'); for (let k = 0; k < 15; k++) rr(c, -62 + k * 8.4, 222, k % 3 ? 3 : 5, 44, 0, '#5a4a4a'); pg(c, [[-104, 190], [-104, 110], [60, 0], [104, 0]], `rgba(255,255,255,${0.16 + 0.14 * tw})`); }); }); }
};
export const C0521LanyardBadges: React.FC = () => <Cv draw={draw} bg={bg} />;
