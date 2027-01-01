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
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

/** Geometri rata: kerusi auditorium melipat turun naik mengikut gelombang memenuhi bingkai. */
const draw = (c: C, t: number) => {
  full(c, '#16233f'); const rows = 7; for (let j = 0; j < rows; j++) { const s = 0.72 + j * 0.085, y = 70 + j * 142 + j * j * 4, w = 176 * s, n = Math.ceil(W / w) + 2, off = (j % 2) * w * 0.5; rr(c, 0, y + 96 * s, W, 300, 0, mx('#16233f', '#243860', j / 7)); rr(c, 0, y + 96 * s, W, 8, 0, 'rgba(255,255,255,.08)'); for (let i = -1; i < n; i++) { const x = W / 2 + (i - Math.floor(n / 2)) * w + off, u = x / W, f = sm(0.1, 0.9, 0.5 + 0.5 * Math.sin(TAU * (t * 2 - u * 0.8 - j * 0.11))), hot = (i * 7 + j * 3 + 70) % 11 === 0, A = hot ? '#f2a93a' : '#d9483a', B = hot ? '#c9822a' : '#a8322c', D = hot ? '#8f5a1c' : '#7a2022'; at(c, x, y, 0, s, () => { rr(c, -84, 20, 16, 104, 7, '#0e172c'); rr(c, 68, 20, 16, 104, 7, '#0e172c'); rr(c, -68, -62, 136, 128, [46, 46, 12, 12], B); rr(c, -60, -54, 120, 112, [40, 40, 10, 10], A); rr(c, -60, -54, 120, 24, [40, 40, 0, 0], 'rgba(255,255,255,.16)'); for (const q of [-24, 8]) { el(c, -20, q, 4.5, 4.5, D); el(c, 20, q, 4.5, 4.5, D); } const h = 84 * (1 - f) + 30 * f, yy = 62 - h * (1 - f) * 0.92; rr(c, -62, yy, 124, h * 0.92, 14, D); rr(c, -62, yy - 6, 124, Math.max(20, h * 0.86), 14, mx(A, '#ffffff', 0.1 + 0.2 * f)); if (f < 0.6) rr(c, -46, yy + 10, 92, Math.max(4, h * 0.5), 9, `rgba(90,20,20,${0.3 * (1 - f)})`); else rr(c, -62, yy + 14, 124, 12, 6, B); rr(c, -92, 6, 30, 15, 7, '#e9ddc6'); rr(c, 62, 6, 30, 15, 7, '#e9ddc6'); rr(c, -92, 16, 30, 5, 3, '#b9a888'); rr(c, 62, 16, 30, 5, 3, '#b9a888'); }); } } c.fillStyle = lg(c, 0, 0, 0, 420, 'rgba(10,16,34,.66)', 'rgba(10,16,34,0)'); c.fillRect(0, 0, W, 420);
};
export const C0507FoldingSeats: React.FC = () => <Cv draw={draw} />;
