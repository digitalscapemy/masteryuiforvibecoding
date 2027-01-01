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
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Pelamin Melayu kuning diraja: kerusi berkembar kosong, bunga manggar berayun dan lampu berkelip. */
const X = 960; const bg = (c: C) => {
  full(c, '#0f5a4a'); for (let y = 0; y < 14; y++) for (let x = 0; x < 25; x++) { const q = x * 80 + (y % 2) * 40, w = y * 80; pg(c, [[q, w - 26], [q + 26, w], [q, w + 26], [q - 26, w]], '#0c5042'); el(c, q, w, 7, 7, '#16705c'); }
  rr(c, 0, 930, W, 150, 0, '#7c1f2a'); for (let i = 0; i < 26; i++) { pg(c, [[i * 76, 930], [i * 76 + 38, 980], [i * 76 + 76, 930]], '#a62c38'); el(c, i * 76 + 38, 1030, 8, 8, '#f2b632'); } rr(c, 260, 860, 1400, 80, 8, '#f2b632'); rr(c, 320, 800, 1280, 66, 8, '#ffd45a'); for (let i = 0; i < 40; i++) pg(c, [[340 + i * 31, 832], [355 + i * 31, 814], [370 + i * 31, 832], [355 + i * 31, 850]], '#d9901e'); for (let i = 0; i < 28; i++) el(c, 286 + i * 50, 900, 12, 12, i % 2 ? '#0f5a4a' : '#c93a3a');
  const arch = (w: number, top: number, f: string) => pf(c, `M${X - w} 800L${X - w} ${top + 220}C${X - w} ${top + 110} ${X - w * 0.5} ${top + 90} ${X - w * 0.34} ${top + 40}C${X - w * 0.2} ${top} ${X - 40} ${top + 10} ${X} ${top - 50}C${X + 40} ${top + 10} ${X + w * 0.2} ${top} ${X + w * 0.34} ${top + 40}C${X + w * 0.5} ${top + 90} ${X + w} ${top + 110} ${X + w} ${top + 220}L${X + w} 800Z`, f); arch(540, 190, '#d9901e'); arch(516, 214, '#ffd45a'); arch(470, 256, '#1f8a6a'); arch(456, 270, '#14705a'); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const x = X - 320 + i * 80 + (j % 2) * 40, y = 420 + j * 66; if (Math.abs(x - X) < 420) { star(c, x, y, 17, 0.42, 8, 0, '#2aa07c'); el(c, x, y, 4, 4, '#ffd45a'); } }
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#fff3cf' : '#ffe08a'; c.beginPath(); c.moveTo(X + s * (456 - i * 18), 430 + i * 4); c.quadraticCurveTo(X + s * (380 - i * 22), 640, X + s * (456 - i * 2), 800); c.lineTo(X + s * 456, 800); c.lineTo(X + s * 456, 430); c.fill(); } };
const fl = (c: C, x: number, y: number, r: number, a: string, k = 0) => { for (let i = 0; i < 6; i++) el(c, x + Math.cos(i * 1.047 + k) * r * 0.6, y + Math.sin(i * 1.047 + k) * r * 0.6, r * 0.46, r * 0.46, a); el(c, x, y, r * 0.34, r * 0.34, '#ffd45a'); };
const draw = (c: C, t: number) => {
  for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const u = i / 15, x = X + s * (528 - 528 * sm(0.35, 1, u)), y = 790 - 620 * Math.sin(u * 1.5), g = 0.5 + 0.5 * wave(t, 3, i / 5); glow(c, x, y, 44, '#fff0b0', 0.7 * g); el(c, x, y, 8, 8, mx('#d9901e', '#fffbe0', g)); }
  // kerusi berkembar
  for (const s of [-1, 1]) at(c, X + s * 130, 800, 0, 1, () => { pf(c, 'M-112 0L-112 -250C-112 -330 -60 -330 -40 -360C-20 -388 20 -388 40 -360C60 -330 112 -330 112 -250L112 0Z', '#d9901e'); pf(c, 'M-94 0L-94 -240C-94 -306 -50 -310 -30 -338C-14 -358 14 -358 30 -338C50 -310 94 -306 94 -240L94 0Z', '#c93a3a'); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) el(c, -50 + i * 50, -260 + j * 50, 6, 6, '#ffd45a'); rr(c, -112, -96, 224, 62, 24, '#e8554e'); rr(c, -112, -96, 224, 20, 10, '#ff8a7a'); rr(c, -126, -150, 30, 150, 13, '#ffd45a'); rr(c, 96, -150, 30, 150, 13, '#ffd45a'); rr(c, -112, -36, 224, 36, 6, '#d9901e'); el(c, 0, -360, 15, 15, '#ffd45a'); });
  for (const [x, a] of [[X - 130, -0.12], [X + 130, 0.12]]) at(c, x, 690 + 3 * wave(t, 1), a, 1, () => { rr(c, -54, -44, 108, 74, 20, '#1f8a6a'); rr(c, -42, -34, 84, 54, 14, '#2fb088'); star(c, 0, -7, 20, 0.42, 8, TAU * t / 8, '#ffd45a'); });
  // tepak sirih
  at(c, X, 800, 0, 1, () => { rr(c, -64, -40, 128, 40, 8, '#d9901e'); rr(c, -54, -60, 108, 26, 8, '#ffd45a'); for (let i = 0; i < 5; i++) leaf(c, -34 + i * 17, -58, -1.57 + (i - 2) * 0.3 + 0.05 * wave(t, 2, i * 0.2), 54, 20, i % 2 ? '#2f9a52' : '#58b868'); });
  // bunga manggar + gubahan
  for (const s of [-1, 1]) for (const [dx, h] of [[640, 560], [760, 470]]) { const sw = s * 0.02 + 0.035 * wave(t, 1, dx * 0.001 + (s > 0 ? 0.3 : 0)); at(c, X + s * dx, 940, sw, 1, () => { rr(c, -7, -h, 14, h, 6, '#fff3cf'); for (let i = 0; i < h / 40; i++) pg(c, [[-7, -i * 40], [7, -i * 40 - 12], [7, -i * 40 - 26], [-7, -i * 40 - 14]], '#c93a3a'); for (let i = 0; i < 15; i++) { const a = -Math.PI * 0.98 + (i / 14) * Math.PI * 0.96, d = wave(t, 2, i * 0.13) * 8; const ex = Math.cos(a) * 130, ey = -h + Math.sin(a) * 90 + 60 * Math.abs(Math.cos(a)) + d; ps(c, `M0 ${-h}Q${ex * 0.6} ${-h + Math.sin(a) * 150} ${ex} ${ey}`, ['#ff6a8a', '#ffd45a', '#3fc49a'][i % 3], 7); for (const u of [0.45, 0.7, 1]) el(c, ex * u, -h + (ey + h) * u - 40 * Math.sin(Math.PI * u) * Math.abs(Math.sin(a)), 9, 9, ['#ff9ab0', '#fff0a0', '#8fe6c8'][i % 3]); } el(c, 0, -h, 19, 19, '#f2b632'); }); }
  for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) leaf(c, X + s * 400, 800, -1.57 + (i - 3) * 0.42 + 0.03 * wave(t, 1, i * 0.2), 150, 34, i % 2 ? '#2f9a52' : '#1f7a44', '#8fd08a'); for (const [a, b, r, h] of [[0, -40, 46, '#fff3ea'], [-46, -6, 38, '#ff8aa0'], [48, -10, 40, '#ffb0c0'], [-6, 14, 34, '#ffffff'], [26, -76, 30, '#ff6a8a'], [-40, -70, 30, '#ffd0d8']] as [number, number, number, string][]) fl(c, X + s * 400 + a, 800 + b, r * (1 + 0.04 * wave(t, 1, a * 0.01)), h, a); }
};
export const C0454PelaminMelayu: React.FC = () => <Cv draw={draw} bg={bg} />;
