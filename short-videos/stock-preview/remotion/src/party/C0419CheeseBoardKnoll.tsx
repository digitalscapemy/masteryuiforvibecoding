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
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

/** Susunan kemas dari atas: keju, anggur, kraker dan buah tin menggelongsor ke tempatnya di atas papan. */
const bg = (c: C) => { full(c, lg(c, 0, 0, W, H, '#f7f6f4', '#e6e5e3')); const r = mulberry32(14); for (let i = 0; i < 16; i++) { let x = r() * W, y = -40, d = 0.7 + r() * 0.6; const p = [[x, y]]; while (y < H + 60) { x += (r() - 0.35) * 90; y += 30 * d + r() * 30; p.push([x, y]); } ln(c, p, `rgba(140,140,150,${0.05 + r() * 0.13})`, 2 + r() * 7); ln(c, p.map((q) => [q[0] + 3, q[1]]), 'rgba(120,120,130,.16)', 1.3); }
  c.save(); c.shadowColor = 'rgba(50,30,20,.5)'; c.shadowBlur = 50; c.shadowOffsetX = 24; c.shadowOffsetY = 34; rr(c, 150, 130, 1060, 820, 46, '#a8693c'); c.restore(); rr(c, 150, 130, 1060, 820, 46, lg(c, 150, 0, 1210, 0, '#c58a55', '#d9a26a', '#b87c49')); c.save(); c.beginPath(); c.roundRect(150, 130, 1060, 820, 46); c.clip(); for (let i = 0; i < 44; i++) ps(c, `M130 ${140 + i * 19}C450 ${130 + i * 19 + Math.sin(i) * 16} 850 ${150 + i * 19 + Math.cos(i * 1.3) * 18} 1230 ${140 + i * 19}`, 'rgba(110,60,25,.22)', 1 + (i % 3)); c.restore(); rs(c, 156, 136, 1048, 808, 42, 'rgba(255,230,190,.5)', 3); el(c, 1150, 190, 20, 20, '#f0eeeb'); es(c, 1150, 190, 20, 20, '#8a5530', 4); };
type It = {x: number; y: number; r: number; f: (c: C) => void};
const IT: It[] = [
  {x: 330, y: 300, r: -0.1, f: (c) => { pf(c, 'M-120 70L110 90L90 -90C20 -70 -70 -20 -120 70Z', '#e0a52a'); pf(c, 'M-120 62L110 80L90 -96C20 -76 -70 -26 -120 62Z', '#ffd35c'); for (const [x, y, q] of [[30, 20, 19], [66, -36, 13], [-36, 36, 12], [74, 48, 9]]) { el(c, x, y, q, q * 0.9, '#e5ac34'); el(c, x + 2, y + 3, q * 0.75, q * 0.66, '#f4c24a'); } }},
  {x: 640, y: 300, r: 0, f: (c) => { el(c, 0, 0, 128, 128, '#efe4cc'); el(c, 0, 0, 120, 120, rg(c, -30, -30, 150, '#fffdf4', '#f4ead2')); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 122, 0.2, 1.0); c.fillStyle = '#c98f58'; c.fill(); c.beginPath(); c.moveTo(14, 10); c.arc(18, 13, 104, 0.22, 0.98); c.fillStyle = '#ffeaa8'; c.fill(); for (let i = 0; i < 20; i++) el(c, Math.cos(i * 2.4) * 90 - 10, Math.sin(i * 2.4) * 80 - 8, 9, 4, 'rgba(210,195,160,.4)', i); }},
  {x: 965, y: 300, r: 0.08, f: (c) => { for (const [x, y] of [[-70, -40], [14, -44], [-66, 42], [20, 40], [98, -2]]) { rr(c, x - 36, y - 36, 76, 76, 8, 'rgba(90,40,10,.3)'); rr(c, x - 40, y - 40, 76, 76, 8, '#f0a63c'); rr(c, x - 40, y - 40, 76, 70, 8, '#ffc35a'); } }},
  {x: 320, y: 560, r: 0.05, f: (c) => { const r = mulberry32(2); for (let i = 0; i < 30; i++) { const u = i / 30, x = (r() - 0.5) * 190 * (1 - u * 0.6), y = -90 + u * 190; el(c, x + 5, y + 7, 29, 29, 'rgba(40,10,40,.35)'); el(c, x, y, 28, 28, rg(c, x - 9, y - 10, 40, '#b47ad0', '#6a2f8a', '#381450')); el(c, x - 9, y - 10, 7, 5, 'rgba(255,255,255,.65)', -0.6); } ps(c, 'M0 -100C4 -130 20 -140 34 -146', '#6a8a3a', 10); }},
  {x: 620, y: 585, r: 0, f: (c) => { for (let i = 0; i < 7; i++) { const x = -132 + i * 44; el(c, x + 5, 8, 56, 72, 'rgba(90,40,10,.32)'); el(c, x, 0, 56, 72, '#c98a44'); el(c, x - 3, 0, 52, 68, '#eebd78'); for (let k = 0; k < 8; k++) el(c, x - 3 + Math.cos(k * 2.4) * 30, Math.sin(k * 2.4) * 44, 3, 3, '#b97a38'); } }},
  {x: 960, y: 570, r: 0, f: (c) => { el(c, 0, 0, 100, 100, '#cfd6da'); el(c, 0, 0, 92, 92, rg(c, -26, -30, 120, '#ffd978', '#f2a31c', '#c06f08')); el(c, -30, -36, 30, 14, 'rgba(255,255,255,.6)', -0.6); ln(c, [[10, 6], [140, -84]], '#8a5a30', 15); for (const d of [-16, -4, 8, 20]) el(c, d * 0.8 + 4, -d * 0.56 + 8, 9, 26, '#b87c42', -0.6); }},
  {x: 300, y: 815, r: -0.05, f: (c) => { for (const [x, y, k] of [[-66, 0, 1], [26, -18, 1], [94, 34, 0], [-14, 54, 0]]) { el(c, x + 6, y + 8, 50, 50, 'rgba(40,10,30,.35)'); if (k) { el(c, x, y, 50, 50, '#5a2850'); el(c, x, y, 43, 43, '#f6e2d0'); el(c, x, y, 34, 34, '#d8556a'); for (let i = 0; i < 22; i++) el(c, x + Math.cos(i * 2.4) * 6 * Math.sqrt(i), y + Math.sin(i * 2.4) * 6 * Math.sqrt(i), 2.4, 2.4, '#ffe6b0'); } else { el(c, x, y, 46, 50, rg(c, x - 14, y - 16, 62, '#8d4f86', '#4d2148')); ln(c, [[x, y - 46], [x + 6, y - 62]], '#6a8a3a', 9); } } }},
  {x: 610, y: 820, r: 0, f: (c) => { for (let i = 0; i < 4; i++) { const x = -120 + i * 76; rr(c, x - 30, -58, 72, 124, 8, 'rgba(90,40,10,.3)'); rr(c, x - 36, -64, 72, 124, 8, '#e98a2a'); rr(c, x - 36, -64, 72, 114, 8, '#ffab4a'); rr(c, x - 28, -56, 10, 90, 5, 'rgba(255,255,255,.35)'); } }},
  {x: 940, y: 815, r: 0, f: (c) => { const r = mulberry32(8); for (let i = 0; i < 15; i++) at(c, (r() - 0.5) * 210, (r() - 0.5) * 130, r() * 6, 1, () => { el(c, 4, 6, 27, 17, 'rgba(60,30,10,.35)'); pf(c, 'M-28 0C-20 -22 14 -20 28 0C14 20 -20 22 -28 0Z', '#b8763e'); ln(c, [[-18, -4], [14, -6]], '#dba46c', 3); ln(c, [[-18, 4], [14, 5]], '#8f5526', 2.5); }); }},
  {x: 1135, y: 560, r: 0, f: (c) => { rr(c, -12, 40, 26, 220, 12, 'rgba(60,30,10,.3)'); rr(c, -18, 34, 26, 220, 12, '#4f3326'); pf(c, 'M-18 34L-20 -200C-20 -250 30 -240 26 -180L8 34Z', lg(c, -20, 0, 26, 0, '#f2f5f7', '#aeb8bf')); for (const y of [80, 150, 220]) el(c, -5, y, 4.5, 4.5, '#d9c7a8'); }},
];
let SPR: HTMLCanvasElement[] | null = null;
const draw = (c: C, t: number) => {
  SPR ??= IT.map((q) => mk((k) => { k.translate(300, 300); k.lineCap = 'round'; q.f(k); }, 600, 600));
  IT.forEach((q, i) => { const d = i * 0.056, o = sm(0.06 + d, 0.2 + d, t) * (1 - sm(0.27 + d, 0.42 + d, t)), a = Math.atan2(q.y - 540, q.x - 680) + 0.25 * Math.sin(i * 3), D = 1250 * o; at(c, q.x + Math.cos(a) * D * (q.x > 680 ? -1 : 1) * (q.x > 680 ? -1 : 1), q.y + Math.sin(a) * D, q.r + o * (i % 2 ? 2.4 : -2.4) + wave(t, 2, i * 0.17) * 0.012, 1 + 0.12 * Math.sin(Math.PI * o), () => c.drawImage(SPR![i], -300, -300, 600, 600)); });
};
export const C0419CheeseBoardKnoll: React.FC = () => <Cv draw={draw} bg={bg} />;
