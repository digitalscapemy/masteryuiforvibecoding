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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Pop art: cip nacho terjun ke dalam tiga mangkuk sos dengan percikan titik halftone. */
const K = '#16121c', CO = [['#e8332e', '#ff7a5c'], ['#ffc11a', '#ffe680'], ['#5cb531', '#a9e068']];
const bg = (c: C) => { full(c, '#27b7ea'); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; if (i % 2) pg(c, [[960, 760], [960 + Math.cos(a) * 2000, 760 + Math.sin(a) * 2000], [960 + Math.cos(a + TAU / 24) * 2000, 760 + Math.sin(a + TAU / 24) * 2000]], '#45c8f2'); } for (let y = 0; y < 32; y++) for (let x = 0; x < 56; x++) { const q = 11 * (1 - y / 15); if (q > 0.5) el(c, x * 36 + (y % 2) * 18, y * 36, q, q, '#1c93cf'); } pf(c, 'M0 900L1920 900L1920 1080L0 1080Z', '#ff5fa0'); ln(c, [[0, 900], [W, 900]], K, 10); for (let y = 0; y < 5; y++) for (let x = 0; x < 50; x++) el(c, x * 40 + (y % 2) * 20, 925 + y * 36, 8, 8, '#ff94c2'); };
const draw = (c: C, t: number) => {
  for (let k = 0; k < 3; k++) {
    const x = 400 + k * 560, Y = 720, [a, b] = CO[k], p = fr(t * 2 - k / 3 + 0.12), f = Math.min(1, p / 0.42), imp = p - 0.36;
    el(c, x, Y, 226, 54, K); el(c, x, Y, 216, 46, a); es(c, x, Y, 60 + 150 * fr(p * 1.0 + 0.64), 12 + 30 * fr(p + 0.64), b, 6 * (1 - fr(p + 0.64)));
    // cip jatuh, celup, naik
    const dep = p < 0.36 ? -560 * (1 - (p / 0.36) ** 2) : p < 0.62 ? 46 * Math.sin((Math.PI * (p - 0.36)) / 0.26) : -560 * ((p - 0.62) / 0.38) ** 1.7, rot = p < 0.36 ? (1 - p / 0.36) * 2.2 : p > 0.62 ? -(p - 0.62) * 3 : 0;
    c.save(); c.beginPath(); c.rect(x - 400, -400, 800, Y + 400); c.ellipse(x, Y, 216, 46, 0, 0, Math.PI); c.clip();
    at(c, x, Y - 66 + dep, rot, 1, () => { const d = 'M-112 -96C-40 -116 50 -112 116 -92C90 -20 50 50 4 100C-46 50 -90 -20 -112 -96Z'; pf(c, d, '#ffb62e'); clip(c, d, () => { for (let i = -6; i < 7; i++) for (let j = -6; j < 7; j++) el(c, i * 22 + (j % 2) * 11 + 40, j * 20, Math.max(0, 3 + i * 0.9), Math.max(0, 3 + i * 0.9), '#f08a1c'); if (p > 0.45) { pf(c, 'M-140 20C-60 -6 50 30 130 4L130 130L-140 130Z', a); ps(c, 'M-60 30C-20 20 20 40 50 26', b, 9); } }); ps(c, d, K, 10); });
    c.restore();
    if (p > 0.6) for (let i = 0; i < 3; i++) { const u = (p - 0.6) / 0.4; if (u < 0.75) el(c, x - 24 + i * 24, Y - 20 - 560 * u ** 1.7 * 0.5 + 200 * u * u, 9, 14, a); }
    const BW = `M${x - 226} ${Y}C${x - 210} ${Y + 190} ${x - 110} ${Y + 210} ${x - 90} ${Y + 212}L${x + 90} ${Y + 212}C${x + 110} ${Y + 210} ${x + 210} ${Y + 190} ${x + 226} ${Y}A226 54 0 0 1 ${x - 226} ${Y}Z`; pf(c, BW, '#ffffff'); c.save(); c.clip(new Path2D(BW)); for (let j = 0; j < 12; j++) for (let i = 0; i < 24; i++) { const q = (i - 9) * 0.75; if (q > 0.6) el(c, x - 226 + i * 20 + (j % 2) * 10, Y + 20 + j * 18, Math.min(9, q), Math.min(9, q), '#b9a4e0'); } pf(c, `M${x - 240} ${Y + 92}L${x + 240} ${Y + 92}L${x + 240} ${Y + 128}L${x - 240} ${Y + 128}Z`, a); c.restore(); ps(c, BW, K, 10); es(c, x, Y, 221, 50, '#fff', 7, 0, 0, Math.PI); es(c, x, Y, 226, 54, K, 8);
    if (imp > 0 && imp < 0.3) { const u = imp / 0.3, n = 11; c.globalAlpha = 1; for (let i = 0; i < n; i++) { const q = -Math.PI * (0.08 + (0.84 * i) / (n - 1)), v = 190 + ((i * 53) % 90), X = x + Math.cos(q) * v * u * 1.2, Yy = Y - 10 + Math.sin(q) * v * u * 1.9 + 300 * u * u, s = (24 - (i % 3) * 5) * (1 - u); el(c, X, Yy, s + 5, s + 5, K); el(c, X, Yy, s, s, a); el(c, X - s * 0.3, Yy - s * 0.3, s * 0.3, s * 0.3, b); } if (u < 0.5) for (let i = 0; i < 9; i++) { const q = -Math.PI * ((i + 0.5) / 9); ln(c, [[x + Math.cos(q) * (240 + 60 * u), Y - 30 + Math.sin(q) * (150 + 60 * u)], [x + Math.cos(q) * (290 + 90 * u), Y - 30 + Math.sin(q) * (200 + 90 * u)]], '#fff', 12 * (1 - 2 * u)); } }
  }
};
export const C0427NachoDip: React.FC = () => <Cv draw={draw} bg={bg} />;
