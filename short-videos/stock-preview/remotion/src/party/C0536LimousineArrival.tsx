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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const fr = (x: number) => ((x % 1) + 1) % 1;
const clip = (c: C, d: string, f: () => void) => { c.save(); c.clip(new Path2D(d)); f(); c.restore(); };

/** Vektor rata: limousin hitam bergerak di bulevar malam, lampu jalan dan permaidani merah berlalu. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 800, '#160f34', '#3a2168', '#8a3a7a')); el(c, 1520, 220, 84, 84, '#ffe9c8'); el(c, 1492, 200, 74, 74, '#1f1544'); rr(c, 0, 700, W, 130, 0, '#4a3a5c'); rr(c, 0, 830, W, 250, 0, '#231c38'); rr(c, 0, 824, W, 14, 0, '#8a7aa0'); };
const sc = (t: number, n: number, w: number, f: (x: number, j: number) => void) => { const o = fr(t * n) * w; for (let j = -1; j < Math.ceil(W / w) + 2; j++) f(j * w - o, j); };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 50; i++) el(c, (i * 389) % W, (i * 127) % 460, 2.4, 2.4, ca('#fff2d8', 0.35 + 0.5 * Math.max(0, wave(t, 1 + (i % 3), i * 0.37)))); sc(t, 1, 960, (X) => { for (let i = 0; i < 9; i++) { const x = X + i * 106.7, h = 150 + ((i * 97) % 170); rr(c, x, 700 - h, 98, h, 0, '#33225e'); for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(h / 40); b++) if ((a * 3 + b * 5 + i) % 4) rr(c, x + 14 + a * 26, 716 - h + b * 40, 15, 20, 0, '#6a4a92'); } }); sc(t, 2, 960, (X) => { for (let i = 0; i < 3; i++) { const x = X + i * 320, h = 250 + i * 46; rr(c, x, 700 - h, 250, h, [i * 20, i * 20, 0, 0], '#281a4a'); rr(c, x, 690 - h + 30, 250, 10, 0, '#4a3478'); for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) rr(c, x + 22 + a * 44, 744 - h + b * 46, 28, 30, [14, 14, 0, 0], (a * 7 + b * 3 + i) % 3 ? '#ffcf7a' : '#41306a'); } });
  sc(t, 4, 960, (X) => { rr(c, X, 760, 961, 64, 0, '#c9283e'); rr(c, X, 760, 961, 8, 0, '#f0647a'); for (let k = 0; k < 4; k++) { const x = X + 120 + k * 240; ps(c, `M${x} 690Q${x + 120} 760 ${x + 240} 690`, '#8a1630', 17); ps(c, `M${x} 688Q${x + 120} 756 ${x + 240} 688`, '#e0405a', 8); } for (let k = 0; k < 4; k++) { const x = X + 120 + k * 240; rr(c, x - 7, 676, 14, 120, 4, '#e0a93f'); rr(c, x - 7, 676, 5, 120, 2, '#ffe9a6'); el(c, x, 672, 15, 15, '#f2c45a'); el(c, x, 797, 28, 9, '#b9812a'); } const q = X + 480; rr(c, q - 9, 250, 18, 560, 6, '#1a1230'); ps(c, `M${q} 280Q${q} 210 ${q + 74} 210`, '#1a1230', 13); rr(c, q + 46, 204, 70, 22, 11, '#1a1230'); rr(c, q + 52, 222, 58, 10, 5, '#fff3cf'); glow(c, q + 81, 230, 210, '#ffd98a', 0.5); pg(c, [[q + 54, 232], [q + 108, 232], [q + 250, 824], [q - 90, 824]], lg(c, 0, 232, 0, 824, 'rgba(255,226,160,.34)', 'rgba(255,226,160,.03)')); });
  sc(t, 4, 960, (X) => { for (let k = 0; k < 4; k++) rr(c, X + k * 240, 1016, 130, 12, 6, '#8f84ac'); }); const bo = 3 * wave(t, 6) + 1.6 * wave(t, 13), Y = 900 + bo; el(c, 950, 974, 760, 24, 'rgba(6,3,16,.6)'); const body = `M240 ${Y + 30}C236 ${Y - 40} 250 ${Y - 70} 330 ${Y - 80}L430 ${Y - 88}C500 ${Y - 150} 540 ${Y - 172} 640 ${Y - 174}L1240 ${Y - 174}C1330 ${Y - 172} 1370 ${Y - 140} 1430 ${Y - 90}C1560 ${Y - 84} 1660 ${Y - 66} 1680 ${Y - 10}L1684 ${Y + 30}C1684 ${Y + 44} 1676 ${Y + 46} 1660 ${Y + 46}L262 ${Y + 46}C246 ${Y + 46} 240 ${Y + 42} 240 ${Y + 30}Z`; pf(c, body, lg(c, 0, Y - 174, 0, Y + 46, '#3a3450', '#15111f', '#0a0812')); clip(c, body, () => { const o = fr(t * 4) * 960; for (let j = -1; j < 4; j++) { const x = j * 960 + 560 - o; pg(c, [[x - 60, Y - 180], [x + 60, Y - 180], [x - 30, Y + 50], [x - 150, Y + 50]], lg(c, x - 150, 0, x + 60, 0, 'rgba(255,217,138,0)', 'rgba(255,217,138,.5)', 'rgba(255,217,138,0)')); } rr(c, 230, Y - 18, 1470, 7, 0, '#c9c4d8'); rr(c, 230, Y + 30, 1470, 20, 0, '#4a4460'); });
  pf(c, `M470 ${Y - 90}C520 ${Y - 140} 560 ${Y - 156} 640 ${Y - 156}L700 ${Y - 156}L700 ${Y - 90}Z`, '#5a6f9a'); for (let i = 0; i < 3; i++) rr(c, 718 + i * 166, Y - 156, 150, 66, 5, '#46587e'); pf(c, `M1216 ${Y - 156}L1240 ${Y - 156}C1310 ${Y - 154} 1344 ${Y - 130} 1386 ${Y - 90}L1216 ${Y - 90}Z`, '#5a6f9a'); c.save(); c.beginPath(); c.rect(470, Y - 156, 920, 66); c.clip(); const o2 = fr(t * 4) * 480; for (let j = -1; j < 5; j++) pg(c, [[j * 480 - o2 + 60, Y - 90], [j * 480 - o2 + 130, Y - 156], [j * 480 - o2 + 200, Y - 156], [j * 480 - o2 + 130, Y - 90]], 'rgba(255,240,210,.22)'); c.restore(); for (const x of [709, 876, 1042, 1207]) ln(c, [[x, Y - 92], [x, Y + 40]], '#07050e', 4); for (const x of [650, 826, 992, 1158]) rr(c, x, Y - 62, 40, 9, 4, '#c9c4d8');
  rr(c, 1636, Y - 52, 46, 24, 11, '#fff6d8'); glow(c, 1680, Y - 40, 130, '#ffe9b0', 0.8); pg(c, [[1680, Y - 50], [W, Y - 110], [W, Y + 100], [1680, Y - 30]], lg(c, 1680, 0, W, 0, 'rgba(255,240,190,.55)', 'rgba(255,240,190,.05)')); rr(c, 240, Y - 54, 20, 34, 6, '#ff4a5a'); glow(c, 246, Y - 38, 80, '#ff3a4a', 0.6); for (const x of [440, 1500]) { el(c, x, Y + 32, 82, 82, '#07050e'); el(c, x, 940, 68, 68, '#1f1a2e'); at(c, x, 940, TAU * t * 9, 1, () => { el(c, 0, 0, 46, 46, '#d8d4e4'); for (let k = 0; k < 5; k++) at(c, 0, 0, (k / 5) * TAU, 1, () => pf(c, 'M-9 -14L-17 -42L17 -42L9 -14Z', '#4a4460')); el(c, 0, 0, 12, 12, '#8f8aa4'); }); }
};
export const C0536LimousineArrival: React.FC = () => <Cv draw={draw} bg={bg} />;
