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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };

/** Corak geometri: payung kuning diraja terbuka dan berputar dalam alunan, dilihat dari atas. */
const bg = (c: C) => { full(c, '#2f8a5a'); for (let j = 0; j < 10; j++) for (let i = 0; i < 17; i++) { const x = i * 120 + (j % 2) * 60, y = j * 120; pg(c, [[x, y - 60], [x + 60, y], [x, y + 60], [x - 60, y]], (i + j) % 2 ? '#35945f' : '#2a7f52'); pg(c, [[x, y - 18], [x + 18, y], [x, y + 18], [x - 18, y]], '#4aa873'); } };
const um = (c: C, x: number, y: number, r: number, o: number, rot: number, v: number) => { const R = r * (0.16 + 0.84 * o), A = v ? ['#fffaf0', '#f3e3c0'] : ['#ffc928', '#eda310'], Bq = v ? ['#ffc928', '#eda310'] : ['#fffaf0', '#f3e3c0']; el(c, x + 16 * o + 5, y + 20 * o + 6, R * 1.01, R * 1.01, 'rgba(8,50,30,.32)'); at(c, x, y, rot, 1, () => { for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, b = ((i + 1) / 16) * TAU, m = (a + b) / 2, q = R * (1 - 0.07 * o), f = i % 2 ? Bq : A; c.fillStyle = rg(c, 0, 0, R, f[0], [0.6, f[0]], f[1]); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * R, Math.sin(a) * R); c.quadraticCurveTo(Math.cos(m) * q * 0.96, Math.sin(m) * q * 0.96, Math.cos(b) * R, Math.sin(b) * R); c.fill(); } for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; ln(c, [[0, 0], [Math.cos(a) * R, Math.sin(a) * R]], 'rgba(150,90,10,.4)', 2); el(c, Math.cos(a) * R * 1.02, Math.sin(a) * R * 1.02, 5.5, 5.5, '#d8323c'); } for (const k of [0.84, 0.5]) { c.beginPath(); for (let i = 0; i <= 16; i++) { const a = (i / 16) * TAU; c.lineTo(Math.cos(a) * R * k, Math.sin(a) * R * k); } c.strokeStyle = '#e07a14'; c.lineWidth = k > 0.6 ? 7 * o + 1 : 4; c.stroke(); } star(c, 0, 0, R * 0.24, 0.6, 8, 0, '#e07a14'); el(c, 0, 0, R * 0.1 + 3, R * 0.1 + 3, '#fff3c0'); el(c, 0, 0, 7, 7, '#b9812a'); }); const g = c.createLinearGradient(x - R, y - R, x + R, y + R); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(110,60,0,.22)'); el(c, x, y, R, R, g); };
const draw = (c: C, t: number) => { for (let j = -1; j < 5; j++) for (let i = -1; i < 7; i++) { const x = i * 320 + ((j + 2) % 2) * 160 + 160, y = j * 277 + 130, d = Math.hypot(x - 960, y - 540) / 1100, q = fr(t * 2 - d * 0.7 + 0.5), o = 0.5 - 0.5 * Math.cos(TAU * (q + 0.07 * Math.sin(TAU * q))), v = (i + j + 4) % 2; um(c, x, y, 152, o, ((v ? 1 : -1) * TAU * (t * 2 - d * 0.7)) / 8 * 2, v); } };
export const C0537UmbrellaSalute: React.FC = () => <Cv draw={draw} bg={bg} />;
