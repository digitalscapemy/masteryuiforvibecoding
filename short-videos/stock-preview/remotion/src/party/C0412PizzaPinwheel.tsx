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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Piza dari atas: lapan hirisan berlainan topping berputar sambil merenggang dan bercantum. */
const X = 690, Y = 540, R = 400;
const bg = (c: C) => { full(c, '#c9603f'); for (let x = -1; x < 14; x++) for (let y = -1; y < 9; y++) at(c, x * 150 + (y % 2) * 75, y * 130, 0, 1, () => pg(c, [[0, -62], [68, 0], [0, 62], [-68, 0]], (x + y) % 2 ? '#c2583a' : '#cf6a47')); el(c, X + 16, Y + 24, 470, 470, 'rgba(80,20,10,.28)'); el(c, X, Y, 470, 470, '#f4e6cf'); el(c, X, Y, 448, 448, '#fbf3e3'); for (const [x, y, r] of [[1330, 170, 62], [1420, 240, 46], [1750, 900, 66]]) { el(c, x + 6, y + 9, r, r, 'rgba(80,20,10,.3)'); el(c, x, y, r, r, '#e3402f'); el(c, x - r * 0.3, y - r * 0.3, r * 0.25, r * 0.16, '#ff9b85', -0.6); star(c, x, y, r * 0.42, 0.34, 5, 0.3, '#4b9a3f'); } for (const [x, y, a] of [[1560, 950, 0.2], [1620, 900, -0.9], [1610, 980, 1], [1240, 90, 2.6]]) leaf(c, x, y, a, 96, 34, '#3d8f46', '#8fce7a'); };
const TOP = [
  (c: C) => { for (const [x, y, r] of [[190, -30, 34], [270, 46, 36], [300, -60, 30], [120, 22, 24]]) { el(c, x, y, r, r, '#b92f25'); el(c, x, y, r - 5, r - 5, '#d9452f'); el(c, x - 7, y - 7, 4, 4, '#f08a6a'); el(c, x + 8, y + 5, 3, 3, '#f08a6a'); } },
  (c: C) => { for (const [x, y, a] of [[150, 0, 0.3], [240, -44, 1.6], [260, 52, 2.6], [325, 0, 0.9]]) at(c, x, y, a, 1, () => { pf(c, 'M-34 4C-36 -34 36 -34 34 4C24 12 12 6 11 6L10 30C6 36 -6 36 -10 30L-11 6C-12 6 -24 12 -34 4Z', '#f2e2c6'); ps(c, 'M-26 0C-16 -18 16 -18 26 0', '#b99670', 5); }); },
  (c: C) => { for (const [x, y] of [[180, 20], [290, -50]]) { el(c, x, y, 40, 40, '#fffaf0'); el(c, x, y, 30, 30, '#fff'); } for (const [x, y, a] of [[230, 30, 0.4], [150, -20, -0.6], [310, 30, 1.2]]) leaf(c, x, y, a, 66, 25, '#3d8f46', '#8fce7a'); },
  (c: C) => { for (const [x, y] of [[130, 8], [200, -34], [215, 42], [285, -10], [310, 66], [320, -74]]) { el(c, x, y, 21, 21, '#2d2b3a'); el(c, x, y, 9, 9, '#ffd45a'); } },
  (c: C) => { for (const [x, y, a] of [[170, -20, 0.2], [230, 36, 1.9], [300, -46, 1], [320, 40, 2.6]]) at(c, x, y, a, 1, () => { es(c, 0, 0, 36, 26, '#2f9a52', 11, 0, 0.3, 5.6); es(c, 0, 0, 36, 26, '#8fd68a', 3, 0, 0.3, 5.6); }); },
  (c: C) => { for (const [x, y, a] of [[150, 10, 0.3], [235, -46, 2], [260, 44, 4], [325, -10, 1]]) at(c, x, y, a, 1, () => pg(c, [[-26, -20], [28, -12], [18, 24], [-22, 18]], '#ffe98a', '#e0a92c', 5)); for (const [x, y] of [[200, 6], [300, 74]]) rr(c, x, y, 40, 30, 6, '#f29aa0'); },
  (c: C) => { for (const [x, y] of [[150, 0], [230, -46], [245, 42], [325, -4]]) { el(c, x, y, 32, 32, '#c92f2a'); el(c, x, y, 25, 25, '#ec5a45'); for (let i = 0; i < 3; i++) el(c, x + 12 * Math.cos(i * 2.1), y + 12 * Math.sin(i * 2.1), 7, 5, '#ffc08a'); } },
  (c: C) => { for (const [x, y] of [[170, 10], [260, -40], [280, 50]]) { es(c, x, y, 32, 32, '#a94c8d', 8); es(c, x, y, 18, 18, '#d99ac6', 5); } for (const [x, y, a] of [[215, 0, 0], [330, 0, 1]]) leaf(c, x, y, a, 44, 15, '#5b9a3a'); },
];
const draw = (c: C, t: number) => {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8 + t) * TAU, d = 14 + 92 * (0.5 - 0.5 * Math.cos(TAU * (t * 2 - (i % 2) * 0.5))) * 0.55, w = Math.PI / 8 - 0.012;
    for (const s of [1, 0]) at(c, X + Math.cos(a) * d + s * 10, Y + Math.sin(a) * d + s * 16, a, 1, () => {
      const wedge = (r: number, f: string, x0 = 0) => { c.beginPath(); c.moveTo(x0, 0); c.arc(0, 0, r, -w, w); c.closePath(); c.fillStyle = f; c.fill(); };
      if (s) { wedge(R * 0.86, 'rgba(90,40,20,.3)'); return; } wedge(R * 0.86, '#d98a3d'); wedge(R * 0.84, '#eab061'); wedge(R * 0.745, '#d8402f', 8); wedge(R * 0.725, '#ffd45a', 16); el(c, 90, 6, 20, 12, '#ffe38f'); el(c, 230, -6, 30, 14, '#ffe38f'); c.scale(0.8, 0.8); TOP[i](c);
      for (let k = 0; k < 5; k++) { const q = -w * 0.8 + (k / 4) * w * 1.6; el(c, Math.cos(q) * R * 1.0, Math.sin(q) * R * 1.0, 9, 14, '#c97a30', q); }
    });
  }
};
export const C0412PizzaPinwheel: React.FC = () => <Cv draw={draw} bg={bg} />;
