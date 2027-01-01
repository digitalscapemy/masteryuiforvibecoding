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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Poster retro: kereta klasik mint menarik tin dan reben di jalan desa selepas majlis kahwin. */
const bg = (c: C) => { full(c, '#fdf0d0'); for (let i = 0; i < 7; i++) el(c, 1500, 330, 430 - i * 52, 430 - i * 52, ['#fdeac0', '#fce1ad', '#fbd69a', '#f9c988', '#f7bb78', '#f5ab6c', '#f29a62'][i]); };
const draw = (c: C, t: number) => {
  const rep = (P: number, sp: number, f: (x: number) => void) => { const o = (P * sp * t) % P; for (let x = -P - o; x < W + P; x += P) f(x); };
  rep(960, 1, (x) => { pf(c, `M${x} 780C${x + 160} 560 ${x + 330} 560 ${x + 480} 690C${x + 620} 580 ${x + 800} 600 ${x + 960} 780Z`, '#a9c9a0'); pf(c, `M${x + 200} 622l-26 44h52z`, '#7fa884'); }); rep(960, 2, (x) => { pf(c, `M${x} 860C${x + 200} 690 ${x + 420} 720 ${x + 560} 780C${x + 700} 720 ${x + 860} 740 ${x + 960} 860Z`, '#6fa67e'); for (const [d, h] of [[250, 690], [330, 700], [700, 725]]) { rr(c, x + d - 5, h, 10, 70, 3, '#5a4a3a'); pf(c, `M${x + d} ${h - 96}C${x + d + 34} ${h - 60} ${x + d + 30} ${h + 24} ${x + d} ${h + 30}C${x + d - 30} ${h + 24} ${x + d - 34} ${h - 60} ${x + d} ${h - 96}Z`, '#3f7a5c'); } rr(c, x + 480, 716, 90, 66, 0, '#fff6e0'); pg(c, [[x + 468, 720], [x + 525, 676], [x + 582, 720]], '#e8654a'); rr(c, x + 514, 744, 24, 38, 0, '#8a5a3a'); });
  rr(c, 0, 840, W, 240, 0, '#5a5f6e'); rr(c, 0, 840, W, 14, 0, '#8fc48a'); rr(c, 0, 852, W, 8, 0, '#fdf0d0'); rep(320, 9, (x) => rr(c, x, 1010, 170, 14, 4, '#fdf0d0')); rep(240, 12, (x) => { pf(c, `M${x + 40} 1080C${x + 50} 1040 ${x + 30} 1040 ${x + 40} 1012C${x + 62} 1040 ${x + 60} 1052 ${x + 66} 1080Z`, '#4f8a62'); el(c, x + 42, 1010, 12, 12, ['#ff8a72', '#fff'][Math.abs(Math.round(x / 240)) % 1]); });
  const bo = 5 * wave(t, 8) + 3 * wave(t, 11), X = 1180, Y = 900;
  // tali tin dan reben
  for (let i = 0; i < 6; i++) { const L = 250 + i * 62, by = Math.abs(wave(t, 5 + (i % 4), i * 0.19)) * (44 + (i % 3) * 16), ex = X - 400 - L, ey = 962 + (i % 3) * 16 - by; ps(c, `M${X - 392} ${Y - 60 + bo}Q${X - 400 - L * 0.5} ${940 - by * 1.1} ${ex + 30} ${ey - 20}`, '#8a6a4a', 4); el(c, ex, 986 + (i % 3) * 16, 40 - by * 0.25, 7, 'rgba(20,20,40,.3)'); at(c, ex, ey - 22, wave(t, 5 + (i % 4), i * 0.19 + 0.1) * 0.7 + 1.5, 1, () => { rr(c, -24, -32, 48, 64, 4, '#c9d2d6'); rr(c, -24, -18, 48, 36, 0, ['#e8654a', '#f5b942', '#4fa8a0'][i % 3]); el(c, 0, -32, 24, 7, '#eef3f4'); el(c, 0, 32, 24, 7, '#9aa6ac'); }); }
  for (let i = 0; i < 4; i++) { c.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20; c.lineTo(X - 396 - 330 * u, Y - 90 + i * 14 + bo + Math.sin(u * 9 - TAU * t * 6 + i) * 30 * u - 46 * u + i * 20 * u); } c.strokeStyle = ['#fff6e6', '#ff9a86', '#fff6e6', '#f5b942'][i]; c.lineWidth = 11; c.stroke(); }
  el(c, X, 976, 440, 20, 'rgba(20,20,40,.35)');
  at(c, X, Y + bo, 0.006 * wave(t, 8, 0.2), 1, () => {
    pf(c, 'M-420 30C-440 -60 -420 -110 -330 -122L-150 -128L-60 -128L60 -126C140 -130 330 -110 396 -70C430 -46 430 10 420 34Z', '#6fc9b4'); pf(c, 'M-420 30C-426 0 -426 -20 -422 -36L424 -36C428 -10 426 20 420 34Z', '#4fa893'); pf(c, 'M-404 -46C-200 -62 200 -62 412 -44L412 -32C200 -48 -200 -48 -404 -32Z', '#fdf6e6'); pf(c, 'M-200 -128C-200 -160 -150 -168 -120 -160L-100 -126Z', '#e8654a'); pf(c, 'M-60 -126C-64 -170 -20 -172 4 -164L20 -126Z', '#e8654a'); pf(c, 'M76 -126L128 -218L146 -216L112 -126Z', '#dfeff0'); ps(c, 'M76 -126L130 -220', '#fdf6e6', 9); ps(c, 'M40 -130C56 -150 70 -160 84 -158', '#3a3a4a', 7);
    ps(c, 'M-70 -120L-64 26M110 -120L104 26', '#3f8f7c', 4); rr(c, -40, -90, 34, 8, 4, '#fdf6e6'); el(c, 402, -52, 21, 24, '#fdf6e6'); el(c, 406, -52, 15, 18, '#ffe38a'); rr(c, 380, 6, 66, 20, 10, '#e9eef0'); rr(c, -446, 6, 66, 20, 10, '#e9eef0'); rr(c, -424, -70, 18, 30, 6, '#e8422f');
    for (const x of [-262, 258]) { c.beginPath(); c.arc(x, 34, 92, Math.PI, 0); c.fillStyle = '#3f8f7c'; c.fill(); }
    for (let i = 0; i < 9; i++) { const u = i / 8, x = -400 + u * 800, y = -98 + (1 - Math.sin(u * Math.PI)) * 30 + 26 * Math.sin(u * 4 * Math.PI) ** 2; for (let k = 0; k < 5; k++) el(c, x + Math.cos(k * 1.26) * 12, y + Math.sin(k * 1.26) * 12, 10, 10, i % 2 ? '#fff' : '#ffb3a4'); el(c, x, y, 7, 7, '#f5b942'); } });
  for (const x of [-262, 258]) at(c, X + x, 930, TAU * t * 5, 1, () => { el(c, 0, 0, 70, 70, '#2f3040'); el(c, 0, 0, 52, 52, '#fdf6e6'); el(c, 0, 0, 36, 36, '#c9d2d6'); for (let i = 0; i < 8; i++) ln(c, [[0, 0], [Math.cos(i * 0.785) * 34, Math.sin(i * 0.785) * 34]], '#7c8a92', 4); el(c, 0, 0, 12, 12, '#e8654a'); });
  for (let i = 0; i < 7; i++) { const u = fr(t * 3 + i / 7), s = 16 + 44 * u; el(c, X - 430 - 300 * u, 940 - 60 * u, s, s * 0.7, `rgba(253,246,230,${0.65 * (1 - u)})`); } for (let i = 0; i < 4; i++) { const u = fr(t + i / 4), x = W + 60 - 2050 * u, y = 190 + i * 54 + 20 * Math.sin(u * 10), f = 20 * wave(t, 7, i * 0.2); ps(c, `M${x - 36} ${y - f}Q${x - 14} ${y - f * 0.7} ${x} ${y}Q${x + 14} ${y - f * 0.7} ${x + 36} ${y - f}`, '#5a5f6e', 6); }
};
export const C0457TinCanCar: React.FC = () => <Cv draw={draw} bg={bg} />;
