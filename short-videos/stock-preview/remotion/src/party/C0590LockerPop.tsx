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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Geometri Bauhaus: deretan loker sekolah membuka bergilir, bola, buku dan bentuk melompat keluar. */
const CC = [['#2f5fd0', '#1f4296'], ['#ff8a2e', '#c9601a'], ['#ff8fb4', '#d65f8a'], ['#ffd03a', '#d6a012'], ['#1fa08a', '#147262']]; const bg = (c: C) => full(c, '#1c2140');
const it = (c: C, k: number, s: number, r: number) => at(c, 0, 0, r, s, () => { if (k === 0) { el(c, 0, 0, 62, 62, '#ff8a2e'); ps(c, 'M-62 0L62 0M0 -62L0 62M-44 -44Q-12 0 -44 44M44 -44Q12 0 44 44', '#1c2140', 6); } else if (k === 1) { rr(c, -52, -66, 104, 132, 6, '#2f5fd0'); rr(c, -52, -66, 22, 132, 6, '#1f4296'); el(c, 11, -12, 26, 26, '#ffd03a'); rr(c, -18, 32, 58, 10, 5, '#fff6e4'); } else if (k === 2) { star(c, 0, 0, 74, 0.5, 5, 0, '#ffd03a'); } else if (k === 3) { el(c, 0, 0, 58, 58, '#fff6e4'); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; ln(c, [[Math.cos(a) * 20, Math.sin(a) * 20], [Math.cos(a) * 58, Math.sin(a) * 58]], '#1c2140', 6); } star(c, 0, 0, 27, 0.81, 5, 0, '#1c2140'); } else if (k === 4) { c.fillStyle = '#ff8fb4'; c.beginPath(); c.arc(0, 20, 66, Math.PI, 0); c.fill(); c.fillStyle = '#2f5fd0'; c.beginPath(); c.arc(0, 20, 42, Math.PI, 0); c.fill(); c.fillStyle = '#ffd03a'; c.beginPath(); c.arc(0, 20, 20, Math.PI, 0); c.fill(); } else { rr(c, -15, -74, 30, 120, 0, '#ffd03a'); pg(c, [[-15, 46], [15, 46], [0, 82]], '#fff6e4'); pg(c, [[-5, 70], [5, 70], [0, 82]], '#1c2140'); rr(c, -15, -74, 30, 21, [8, 8, 0, 0], '#ff8fb4'); } });
const draw = (c: C, t: number) => {
  const w = 240, h = 540, P: (() => void)[] = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) { const x = i * w, y = j * h, n = (i * 2 + j * 3) % 5, q = fr(t * 2 - i * 0.09 - j * 0.43 + 0.3), o = ud(q, 0.05, 0.2, 0.6, 0.76), [a, b] = CC[n], k = (i * 5 + j * 2) % 6; rr(c, x + 6, y + 6, w - 12, h - 12, 8, b); rr(c, x + 20, y + 20, w - 40, h - 40, 4, '#12162e'); rr(c, x + 20, y + 190, w - 40, 12, 0, mx(b, '#12162e', 0.3)); rr(c, x + 40, y + 120, 24, 70, 0, CC[(n + 1) % 5][0]); rr(c, x + 68, y + 104, 20, 86, 0, CC[(n + 2) % 5][0]); rr(c, x + 92, y + 130, 26, 60, 0, '#fff6e4'); el(c, x + 160, y + 162, 27, 27, CC[(n + 3) % 5][0]); const ang = o * 1.75, dw = (w - 24) * Math.cos(ang), sk = 62 * Math.sin(ang), x0 = x + 12, D = (u: number, v: number) => [x0 + u * dw, y + 12 + v * (h - 24) + (v - 0.5) * 2 * sk * u]; const f = (us: number, vs: number, ue: number, ve: number, col: string) => pg(c, [D(us, vs), D(ue, vs), D(ue, ve), D(us, ve)], col); P.push(() => { f(0, 0, 1, 1, dw < 0 ? b : mx(a, '#000000', 0.16 * o)); if (dw > 8) { for (let m = 0; m < 4; m++) f(0.25, 0.08 + m * 0.032, 0.75, 0.092 + m * 0.032, b); f(0.82, 0.47, 0.92, 0.58, '#fff6e4'); const ce = D(0.5, 0.36), rx = Math.max(1, dw * 0.26); if (n % 3 === 0) el(c, ce[0], ce[1], rx, 56, CC[(n + 2) % 5][0]); else if (n % 3 === 1) pg(c, [D(0.24, 0.45), D(0.76, 0.45), D(0.5, 0.25)], CC[(n + 2) % 5][0]); else f(0.26, 0.26, 0.74, 0.46, CC[(n + 2) % 5][0]); c.fillStyle = CC[(n + 4) % 5][0]; f(0, 0.72, 1, 0.82, CC[(n + 3) % 5][0]); f(0, 0.86, 1, 0.9, '#fff6e4'); } }); const u = Math.max(0, Math.min(1, (q - 0.13) / 0.52)), ar = Math.sin(Math.PI * u), cx = x + w / 2; if (u > 0 && u < 1) P.push(() => { el(c, cx, y + h - 52, 62 * (1 - ar * 0.4), 11, 'rgba(8,10,28,.45)'); at(c, cx + 30 * Math.sin(u * TAU) * (i % 2 ? 1 : -1), y + h - 150 - 250 * ar, 0, 1, () => it(c, k, 0.7 + 0.72 * ar, (i % 2 ? 1 : -1) * (u - 0.5) * 2.6 * ar)); }); else at(c, cx, y + h - 124, 0, 0.7, () => it(c, k, 1, 0)); } P.sort(() => 0).forEach((f) => f());
};
export const C0590LockerPop: React.FC = () => <Cv draw={draw} bg={bg} />;
