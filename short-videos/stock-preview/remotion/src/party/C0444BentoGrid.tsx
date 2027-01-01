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
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));

/** Geometri Bauhaus: petak bento terisi sushi, telur, edamame dan nasi sebagai bentuk asas. */
const CO = {r: '#e0402f', k: '#1f1d24', c: '#f6ead2', g: '#4f9a4a', y: '#f5b82e', b: '#2a5caa', o: '#f58a4a', w: '#fffdf6'};
const G: [number, number, number, number, string, number][] = [[0, 0, 2, 2, CO.r, 0], [2, 0, 1, 1, CO.c, 1], [3, 0, 2, 1, CO.g, 2], [5, 0, 1, 2, CO.k, 3], [6, 0, 2, 2, CO.y, 4], [2, 1, 2, 1, CO.k, 5], [4, 1, 1, 1, CO.b, 6], [0, 2, 1, 2, CO.b, 7], [1, 2, 2, 1, CO.c, 8], [3, 2, 2, 2, CO.o, 9], [5, 2, 2, 1, CO.r, 10], [7, 2, 1, 2, CO.g, 11], [1, 3, 1, 1, CO.y, 6], [2, 3, 1, 1, CO.r, 1], [5, 3, 1, 1, CO.c, 12], [6, 3, 1, 1, CO.k, 13], [0, 4, 2, 0.5, CO.k, 14], [2, 4, 3, 0.5, CO.y, 14], [5, 4, 3, 0.5, CO.b, 14]];
const sq = (c: C, x: number, y: number, r: number, a0: number, a1: number, f: string) => { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, a0, a1); c.closePath(); c.fillStyle = f; c.fill(); };
const FD: ((c: C, w: number, h: number, t: number) => void)[] = [
  (c, w, h, t) => { at(c, w / 2, h / 2, TAU * t / 1, 1, () => { el(c, 0, 0, 180, 180, CO.k); el(c, 0, 0, 158, 158, CO.w); for (let i = 0; i < 3; i++) sq(c, 0, 0, 92, (i / 3) * TAU, ((i + 1) / 3) * TAU, [CO.o, CO.g, CO.y][i]); }); },
  (c, w, h, t) => { const q = 0.5 + 0.5 * wave(t, 1); pg(c, [[w / 2, 40], [w - 40, h - 46], [40, h - 46]], CO.w === CO.c ? CO.w : '#ffffff'); rr(c, w / 2 - 34, h - 46 - 78 - 12 * q, 68, 78 + 12 * q, 0, CO.k); },
  (c, w, h, t) => { for (let i = 0; i < 5; i++) { const s = 34 + 8 * wave(t, 2, -i / 5); el(c, 72 + i * 84, h / 2, s + 8, s + 8, '#2f6e35'); el(c, 72 + i * 84, h / 2, s, s, '#a8d86a'); sq(c, 72 + i * 84, h / 2, s, Math.PI / 2 + TAU * t, Math.PI * 1.5 + TAU * t, '#c9ec8e'); } },
  (c, w, h, t) => { for (let i = 0; i < 4; i++) { const y = 62 + i * 118, k = wave(t, 2, i * 0.25) * 12; rr(c, 40 + k, y - 34, 160, 76, 38, CO.w); rr(c, 32 + k, y - 48, 176, 50, 25, CO.o); for (const x of [72, 112, 152]) ln(c, [[x + k, y - 46], [x + 16 + k, y]], '#ffd0b0', 7); } },
  (c, w, h, t) => { const s = 1 + 0.05 * wave(t, 2); el(c, w / 2, h / 2, 190 * s, 190 * s, CO.w); el(c, w / 2 + 26 * Math.cos(TAU * t), h / 2 + 26 * Math.sin(TAU * t), 86, 86, '#ff9a1f'); sq(c, w / 2 + 26 * Math.cos(TAU * t), h / 2 + 26 * Math.sin(TAU * t), 86, Math.PI, Math.PI * 1.5, '#ffc46a'); },
  (c, w, h, t) => { for (let i = 0; i < 4; i++) { const x = 66 + i * 116; at(c, x, h / 2, (i % 2 ? 1 : -1) * TAU * t / 2 * 2, 1, () => { el(c, 0, 0, 50, 50, CO.w); rr(c, -26, -26, 52, 52, 0, [CO.r, CO.y, CO.g, CO.o][i]); }); } },
  (c, w, h, t) => { for (let i = 0; i < 8; i++) sq(c, w / 2, h / 2, 90, (i / 8 + t / 4) * TAU, (i / 8 + t / 4) * TAU + TAU / 16, i % 2 ? CO.w : CO.y); es(c, w / 2, h / 2, 98, 98, CO.w, 11); },
  (c, w, h, t) => { for (let i = 0; i < 9; i++) { const y = 30 + i * 54 + fr(t) * 0, k = 30 * wave(t, 1, i / 9); ps(c, `M30 ${y}C90 ${y - 40 - k} 150 ${y + 40 + k} 210 ${y}`, i % 2 ? CO.y : CO.w, 17); } },
  (c, w, h, t) => { for (let i = 0; i < 3; i++) { const x = 90 + i * 150, o = 26 * Math.max(0, wave(t, 1, i / 3)); sq(c, x, h / 2 - o + 30, 62, Math.PI, TAU, CO.r); sq(c, x, h / 2 + o + 36, 62, 0, Math.PI, '#ff8a70'); el(c, x, h / 2 - o + 2, 8, 8, CO.w); } },
  (c, w, h, t) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const q = 0.55 + 0.45 * wave(t, 1, (i + j) / 12); rr(c, 45 + i * 70 - 0, 45 + j * 70, 58 * q, 58 * q, 29 * (1 - q), (i * j + i) % 3 ? CO.w : CO.r); } },
  (c, w, h, t) => { const x = 110 * wave(t, 1); pg(c, [[60 + x + 60, h / 2], [180 + x + 60, 46], [180 + x + 60, h - 46]], CO.y); el(c, 250 + x, h / 2, 92, 62, CO.y); el(c, 292 + x, h / 2 - 14, 11, 11, CO.k); for (const k of [-34, 4, 38]) ln(c, [[226 + x + k * 0.6, h / 2 - 34], [226 + x + k * 0.6, h / 2 + 34]], CO.o, 9); },
  (c, w, h, t) => { for (let i = 0; i < 5; i++) { const y = 52 + i * 94, a = wave(t, 1, i / 5) * 0.5; at(c, w / 2, y, a, 1, () => { rr(c, -84, -30, 168, 60, 30, '#cfe98f'); rr(c, -66, -15, 132, 30, 15, '#8fc957'); }); } },
  (c, w, h, t) => { at(c, w / 2, h / 2, TAU * t, 1, () => { for (let i = 0; i < 5; i++) el(c, Math.cos((i / 5) * TAU) * 46, Math.sin((i / 5) * TAU) * 46, 42, 42, '#ff9ab0'); el(c, 0, 0, 26, 26, CO.y); }); },
  (c, w, h, t) => { const a = 0.14 + 0.1 * wave(t, 2); at(c, 50, h - 40, 0, 1, () => { for (const s of [-1, 1]) at(c, 0, 0, -Math.PI / 4 + s * a, 1, () => pg(c, [[0, -9], [230, -5], [230, 5], [0, 9]], s < 0 ? CO.y : CO.r)); }); },
  (c, w, h, t) => { const n = Math.round(w / 60); for (let i = 0; i <= n; i++) sq(c, i * 60 + fr(t * 2) * 60 - 30, h, 30, Math.PI, TAU, i % 1 ? CO.c : CO.c); },
];
const draw = (c: C, t: number) => {
  full(c, CO.k); G.forEach(([x, y, w, h, col, k], i) => { const p = fr(t + 0.5 - (x + y) * 0.022), o = ud(p, 0.06, 0.13, 0.9, 0.97), bo = o + 0.12 * Math.sin(Math.PI * Math.min(1, Math.max(0, (p - 0.1) / 0.1))), X = x * 240, Y = y * 240, PW = w * 240, PH = h * 240; c.save(); c.beginPath(); c.roundRect(X + 6, Y + 6, PW - 12, PH - 12, 14); c.clip(); c.fillStyle = col; c.fillRect(X, Y, PW, PH); if (bo > 0.01) { c.translate(X + PW / 2, Y + PH / 2); c.scale(bo, bo); c.rotate((1 - o) * (i % 2 ? 1.2 : -1.2)); c.translate(-PW / 2, -PH / 2); FD[k](c, PW, PH, t); } c.restore(); });
};
export const C0444BentoGrid: React.FC = () => <Cv draw={draw} />;
