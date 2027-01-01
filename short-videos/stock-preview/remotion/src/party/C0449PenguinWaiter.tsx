import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const SILV: Stop[] = [[0, '#3b434d'], [0.13, '#9aa5b0'], [0.27, '#ffffff'], [0.38, '#bcc6cf'], [0.56, '#5d6873'], [0.73, '#aab5bf'], [0.85, '#f4f8fb'], [0.94, '#87929d'], [1, '#2f363f']];

/** Buku cerita: penguin pelayan berjalan atas ais sambil menatang dulang gelas dalam pesta musim sejuk. */
const bg = (c: C) => { full(c, lg(c, 0, 0, 0, 800, '#1f3a7a', '#4a7fc4', '#a8d8f0')); const r = mulberry32(5); for (let i = 0; i < 90; i++) el(c, r() * W, r() * 460, 1.5 + r() * 2.5, 1.5 + r() * 2.5, 'rgba(255,255,255,.8)'); for (let k = 0; k < 4; k++) { c.fillStyle = lg(c, 0, 90, 0, 420, 'rgba(120,255,200,0)', `rgba(${k % 2 ? '150,255,210' : '170,190,255'},.2)`, 'rgba(120,255,200,0)'); c.beginPath(); c.moveTo(0, 200 + k * 30); for (let x = 0; x <= W; x += 40) c.lineTo(x, 180 + k * 36 + 50 * Math.sin(x * 0.004 + k)); for (let x = W; x >= 0; x -= 40) c.lineTo(x, 300 + k * 36 + 50 * Math.sin(x * 0.004 + k)); c.fill(); } };
const scr = (t: number, k: number, x: number, P = 1920) => ((((x - k * P * t) % P) + P) % P) - 260;
const draw = (c: C, t: number) => {
  for (let j = 0; j < 2; j++) for (const [x, y, h] of [[0, 700, 210], [480, 700, 290], [960, 700, 190], [1440, 700, 250]]) { const X = x * 1 + j * W - W * t; pf(c, `M${X - 260} 760L${X - 90} ${y - h * 0.7}L${X - 20} ${y - h * 0.5}L${X + 60} ${y - h}L${X + 300} 760Z`, '#8fc4e6'); pf(c, `M${X + 60} ${y - h}L${X + 300} 760L${X + 110} 760L${X + 30} ${y - h * 0.5}Z`, '#6aa6d2'); }
  pf(c, 'M0 740C480 716 1440 716 1920 740L1920 1080L0 1080Z', lg(c, 0, 720, 0, H, '#e9f7ff', '#b9def2', '#8fc2e2'));
  for (let i = 0; i < 2; i++) { const X = scr(t, 2, 500 + i * 1920, 3840); el(c, X, 806, 230, 22, 'rgba(60,110,160,.25)'); pf(c, `M${X - 210} 800C${X - 210} 560 ${X + 210} 560 ${X + 210} 800Z`, '#f6fcff'); for (let q = 0; q < 4; q++) { ps(c, `M${X - 206 + q * 10} ${760 - q * 48}C${X - 100} ${772 - q * 56} ${X + 100} ${772 - q * 56} ${X + 206 - q * 10} ${760 - q * 48}`, '#b9d9ec', 4); } pf(c, `M${X - 66} 800C${X - 66} 690 ${X + 66} 690 ${X + 66} 800Z`, '#4a6a9a'); glow(c, X, 770, 90, '#ffc45a', 0.6); pf(c, `M${X - 46} 800C${X - 46} 716 ${X + 46} 716 ${X + 46} 800Z`, '#ffcf72'); }
  for (let i = 0; i < 14; i++) { const X = scr(t, 2, i * 274.29, 3840), y = 250 + 44 * Math.cos((i / 7) * TAU) * 0.6, sw = wave(t, 2, i * 0.2) * 5; ps(c, `M${X - 137} ${y - 24}Q${X} ${y + 30} ${X + 137} ${y - 24 + 0}`, '#2a3f6a', 4); at(c, X, y + 4, sw * 0.02, 1, () => { const h = ['#ff6a5a', '#ffc12e', '#58c48a', '#f58ab0'][i % 2 ? i % 4 : i % 4]; glow(c, 0, 44, 110, h, 0.4); rr(c, -11, 4, 22, 12, 3, '#3a2a3a'); el(c, 0, 46, 31, 34, h); el(c, -9, 38, 9, 16, 'rgba(255,255,255,.5)'); }); }
  for (let i = 0; i < 22; i++) { const X = scr(t, 3, i * 261.8, 5760), y = 850 + ((i * 53) % 200); ps(c, `M${X} ${y}l${60 + (i % 3) * 40} 0`, 'rgba(255,255,255,.75)', 6); }
  // penguin
  const st = TAU * t * 8, sw = Math.sin(st), X = 1260, Y = 940 - 14 * Math.abs(Math.cos(st)); sh(c, X, 956, 210, 26, 0.4, '#23507a');
  for (const s of [-1, 1]) { const l = Math.max(0, s * Math.cos(st)) * 26, dx = s * 52 - s * Math.sin(st) * 16; at(c, X + dx, 944 - l, -l * 0.008, 1, () => { pf(c, 'M-56 8C-60 -22 30 -30 48 -12C62 -4 60 14 40 14L-44 14Z', '#f59a2a'); for (const q of [-20, 8]) ln(c, [[q - 20, 12], [q - 16, -6]], '#d9781a', 5); }); }
  at(c, X, Y, 0.075 * sw, 1, () => {
    pf(c, 'M-170 -150C-190 -350 -120 -520 10 -524C140 -520 196 -350 172 -150C160 -30 90 0 0 0C-90 0 -156 -30 -170 -150Z', lg(c, -180, 0, 180, 0, '#1d2742', '#35466e', '#151d34')); pf(c, 'M-128 -140C-146 -290 -96 -390 -20 -386C40 -400 130 -330 126 -150C120 -46 60 -18 -4 -18C-70 -18 -118 -50 -128 -140Z', lg(c, -120, -300, 120, 0, '#ffffff', '#e2eef8')); pf(c, 'M-112 -400C-120 -480 -50 -500 -18 -448C14 -500 92 -478 84 -398C70 -340 -96 -340 -112 -400Z', '#ffffff');
    const b = pulse(fr(t * 2), 0.4, 0.02); for (const x of [-54, 26]) { el(c, x, -420, 15, 18 * (1 - b) + 2, '#16192a'); if (b < 0.5) el(c, x - 5, -427, 5, 6, '#fff'); } el(c, -84, -386, 20, 12, 'rgba(255,130,120,.5)'); el(c, 58, -386, 20, 12, 'rgba(255,130,120,.5)'); pf(c, 'M-52 -404C-40 -424 10 -424 24 -404C6 -376 -36 -372 -52 -404Z', '#f59a2a'); ps(c, 'M-46 -402C-30 -394 4 -394 18 -402', '#c96a12', 4);
    pf(c, 'M-14 -332L-70 -366L-70 -298Z', '#e0304a'); pf(c, 'M-14 -332L44 -366L44 -298Z', '#e0304a'); el(c, -13, -332, 15, 17, '#b01f38'); for (const y of [-270, -222, -174]) el(c, -8, y, 7, 7, '#2a3552');
    at(c, 160, -300, 0.24 + 0.16 * sw, 1, () => pf(c, 'M-20 -20C20 -10 60 90 40 190C6 170 -30 90 -36 10Z', '#1d2742'));
    // sayap menatang dulang
    at(c, -150, -300, 0, 1, () => { pf(c, 'M26 -30C-40 -40 -110 -80 -150 -130C-176 -120 -170 -90 -150 -60C-110 0 -40 50 30 60Z', '#26335a'); });
    at(c, -310, -440, -0.075 * sw, 1, () => { const sl = 30 * Math.sin(st + 0.6); el(c, 0, 12, 176, 20, '#7a8796'); el(c, 0, 4, 176, 20, lg(c, -176, 0, 176, 0, ...SILV)); [['#ff6a5a', -96], ['#ffc12e', -10], ['#58c48a', 76]].forEach(([h, x], i) => at(c, +x + sl * (0.7 + i * 0.1), 0, -0.05 * Math.cos(st), 1, () => { pf(c, 'M-28 -100L28 -100L20 -2L-20 -2Z', 'rgba(255,255,255,.45)'); const q = 7 * Math.cos(st + i); pf(c, `M-26 ${-76 + q}L26 ${-76 - q}L20 -4L-20 -4Z`, h as string); ps(c, 'M-28 -100L28 -100L20 -2L-20 -2Z', 'rgba(255,255,255,.9)', 3.5); ln(c, [[6, -60], [22, -134]], '#fff', 6); el(c, -22, -102, 14, 14, '#fff0a0'); es(c, -22, -102, 14, 14, '#f2a52a', 4); })); });
  });
  for (let i = 0; i < 80; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = fr(i * 0.377 - t) * 2000 - 40 + 24 * Math.sin(u * 7 + i); el(c, x, -20 + 1120 * u, 3 + (i % 4), 3 + (i % 4), 'rgba(255,255,255,.85)'); }
};
export const C0449PenguinWaiter: React.FC = () => <Cv draw={draw} bg={bg} />;
