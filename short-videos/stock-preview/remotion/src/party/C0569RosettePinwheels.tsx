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
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
/** Titik halftone dalam segi empat: saiz = f(x,y). */
const ht = (c: C, x0: number, y0: number, w: number, h: number, g: number, f: (x: number, y: number) => number, col: string) => { c.fillStyle = col; for (let j = 0; j * g * 0.866 <= h; j++) for (let i = 0; i * g <= w + g; i++) { const x = x0 + i * g + (j % 2 ? g / 2 : 0), y = y0 + j * g * 0.866, q = f(x, y); if (q > 0.3) { c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } } };

/** Risograf: corak roset anugerah berputar seperti kincir penuh bingkai. */
const PK = '#ff6a94', BL = '#3a6fe0', YL = '#ffd33a'; const bg = (c: C) => { full(c, '#fbf4e6'); ht(c, -20, -20, W + 40, H + 40, 28, () => 3.4, '#f5dfd0'); }; const draw = (c: C, t: number) => {
  c.globalCompositeOperation = 'multiply'; const ro = (x: number, y: number, r: number, d: number, a: string, b: string, e: string, ph: number) => { const n = 16, rt = (d * TAU * t * 4) / n; for (const s of [-1, 1]) at(c, x + s * 30, y + r * 0.72, -s * 0.24 + 0.05 * wave(t, 2, ph + s * 0.1), 1, () => { pg(c, [[-32, 0], [32, 0], [32, 130], [0, 104], [-32, 130]], s > 0 ? a : b); }); at(c, x + 4, y - 3, rt, 1, () => { for (let i = 0; i < n; i++) { const q = (i / n) * TAU, w = TAU / n; pg(c, [[0, 0], [Math.cos(q) * r, Math.sin(q) * r], [Math.cos(q + w * 0.5) * r * 1.05, Math.sin(q + w * 0.5) * r * 1.05]], a); } }); at(c, x, y, rt, 1, () => { for (let i = 0; i < n; i++) { const q = ((i + 0.5) / n) * TAU, w = TAU / n; pg(c, [[0, 0], [Math.cos(q) * r * 1.05, Math.sin(q) * r * 1.05], [Math.cos(q + w * 0.5) * r, Math.sin(q + w * 0.5) * r]], b); } }); c.globalCompositeOperation = 'source-over'; el(c, x, y, r * 0.64, r * 0.64, '#fbf4e6'); c.globalCompositeOperation = 'multiply'; at(c, x + 3, y + 2, -rt, 1, () => { for (let i = 0; i < 12; i++) { const q = (i / 12) * TAU; pg(c, [[0, 0], [Math.cos(q) * r * 0.62, Math.sin(q) * r * 0.62], [Math.cos(q + 0.26) * r * 0.62, Math.sin(q + 0.26) * r * 0.62]], e); } }); c.globalCompositeOperation = 'source-over'; el(c, x, y, r * 0.4, r * 0.4, '#fbf4e6'); c.globalCompositeOperation = 'multiply'; el(c, x + 3, y - 2, r * 0.37, r * 0.37, b); c.globalCompositeOperation = 'source-over'; star(c, x, y, r * (0.25 + 0.03 * wave(t, 4, ph)), 0.48, 5, 0.25 * wave(t, 2, ph), '#fbf4e6'); c.globalCompositeOperation = 'multiply'; }; const S3 = [[PK, YL, BL], [BL, PK, YL], [YL, BL, PK]]; for (let j = -1; j < 4; j++) for (let i = -1; i < 7; i++) { const x = i * 340 + ((j + 1) % 2) * 170 + 60, y = j * 318 + 100, k = S3[(((i - j) % 3) + 3) % 3]; ro(x, y, 148 * (1 + 0.035 * wave(t, 2, (i + j) * 0.13)), (i + j) % 2 ? 1 : -1, k[0], k[1], k[2], i * 0.13 + j * 0.2); } c.globalCompositeOperation = 'source-over';
};
export const C0569RosettePinwheels: React.FC = () => <Cv draw={draw} bg={bg} />;
