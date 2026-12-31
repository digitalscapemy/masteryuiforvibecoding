import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Cat air: hujan mencurah dari pancur emas di bucu bumbung ke lantai marmar. */
const blob = (seed: number, x: number, y: number, rx: number, ry: number, n = 26) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 0.82 + r() * 0.36; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }); };
const smooth = (c: C, p: number[][]) => { c.beginPath(); const n = p.length; for (let i = 0; i <= n; i++) { const a = p[i % n], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; i ? c.quadraticCurveTo(a[0], a[1], m[0], m[1]) : c.moveTo(m[0], m[1]); } };
const WASH = (() => { const r = mulberry32(21), cols = ['120,150,178', '90,122,156', '172,186,198', '208,196,190', '70,98,136']; return Array.from({length: 34}, (_, i) => ({p: blob(100 + i, r() * W, r() * 720, 200 + r() * 330, 80 + r() * 150), c: cols[i % 5], o: 0.05 + r() * 0.08})); })();
const RAIN = (() => { const r = mulberry32(5); return Array.from({length: 330}, () => ({x: r() * (W + 200), y: r(), l: 26 + r() * 60, k: 9 + Math.floor(r() * 5), o: 0.12 + r() * 0.3, w: 0.8 + r() * 1.6})); })();
const DROP = (() => { const r = mulberry32(8); return Array.from({length: 150}, () => ({p: r(), k: 8 + Math.floor(r() * 5), o: r() - 0.5, s: 1.6 + r() * 4.2, v: r()})); })();
const arc = (u: number) => { const s = u * 1; return [872 + 250 * s, 330 + 40 * s + 560 * s * s]; };

export const K106MizabRain: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#a9bccb'], [0.5, '#d7dfe2'], [0.8, '#efeae0'], [1, '#c9d3da']); c.fillRect(0, 0, W, H);
    for (const w of WASH) { smooth(c, w.p.map(([x, y]) => [x + 18 * wave(t, 1, w.o * 9), y])); c.fillStyle = `rgba(${w.c},${w.o})`; c.fill(); c.strokeStyle = `rgba(${w.c},${w.o * 0.9})`; c.lineWidth = 2; c.stroke(); }
    // serambi jauh yang kabur dalam hujan
    for (let i = 0; i < 15; i++) { const x = 720 + i * 86; c.fillStyle = 'rgba(116,120,140,0.28)'; c.beginPath(); c.moveTo(x, 742); c.lineTo(x, 660); c.quadraticCurveTo(x + 32, 606, x + 64, 660); c.lineTo(x + 64, 742); c.fill(); }
    c.fillStyle = 'rgba(150,146,158,0.3)'; c.fillRect(690, 590, W, 26); c.fillStyle = 'rgba(150,146,158,0.22)'; c.fillRect(690, 742, W, 12);
    for (const [x, h] of [[1500, 330], [1770, 380]]) { c.fillStyle = 'rgba(126,130,152,0.32)'; c.fillRect(x, 592 - h, 40, h); c.fillRect(x - 12, 560 - h * 0.6, 64, 12); c.beginPath(); c.moveTo(x - 2, 592 - h); c.quadraticCurveTo(x + 20, 540 - h, x + 20, 500 - h); c.quadraticCurveTo(x + 20, 540 - h, x + 42, 592 - h); c.fill(); }
    // lantai basah
    c.fillStyle = lin(c, 0, 750, 0, H, [0, 'rgba(196,206,214,0.9)'], [1, 'rgba(134,158,180,0.95)']); c.fillRect(0, 752, W, H);
    for (let i = 0; i < 16; i++) { smooth(c, blob(300 + i, 700 + i * 90, 800 + (i * 67) % 260, 170, 14)); c.fillStyle = `rgba(255,255,255,${0.14 + 0.08 * wave(t, 2, i * 0.17)})`; c.fill(); }
    c.fillStyle = lin(c, 0, 760, 0, H, [0, 'rgba(38,34,44,0.6)'], [1, 'rgba(38,34,44,0.12)']); c.fillRect(0, 900, 640, 200);
    // dinding hitam berkain, birai emas
    c.fillStyle = lin(c, 0, 0, 660, 0, [0, '#17151c'], [0.7, '#2b2831'], [1, '#403b45']); c.fillRect(0, 262, 640, 640);
    for (let i = 0; i < 12; i++) { smooth(c, blob(400 + i, 60 + i * 52, 620, 30, 330)); c.fillStyle = i % 2 ? 'rgba(120,124,150,0.09)' : 'rgba(0,0,0,0.16)'; c.fill(); }
    c.fillStyle = '#c69a48'; c.fillRect(0, 400, 640, 8); c.fillRect(0, 484, 640, 8);
    for (let i = 0; i < 8; i++) { const x = 40 + i * 80; poly(c, 'rgba(231,190,104,0.92)', [x, 414], [x + 32, 446], [x, 478], [x - 32, 446]); poly(c, '#2a2630', [x, 428], [x + 18, 446], [x, 464], [x - 18, 446]); poly(c, '#e7be68', [x, 437], [x + 9, 446], [x, 455], [x - 9, 446]); }
    c.fillStyle = lin(c, 0, 220, 0, 270, [0, '#f6f1e6'], [1, '#a9a7ad']); c.fillRect(0, 222, 668, 44); c.fillStyle = 'rgba(80,84,104,0.45)'; c.fillRect(0, 262, 660, 10);
    c.fillStyle = 'rgba(236,232,224,0.95)'; c.fillRect(0, 900, 690, 34); c.fillStyle = 'rgba(160,166,182,0.8)'; c.fillRect(0, 932, 690, 12);
    // pancur emas
    poly(c, 'rgba(40,36,48,0.35)', [640, 330], [760, 330], [700, 420], [640, 470]);
    poly(c, lin(c, 0, 262, 0, 350, [0, '#fff0b8'], [0.35, '#e0ab4a'], [1, '#8f5e1c']), [500, 226], [872, 292], [880, 344], [640, 330], [500, 300]);
    poly(c, '#f9dd8f', [500, 214], [880, 282], [872, 296], [500, 230]); poly(c, '#7a4f16', [872, 292], [880, 282], [896, 336], [880, 344]);
    for (let i = 0; i < 6; i++) { const x = 566 + i * 52, y = 266 + i * 9; poly(c, '#fff3c8', [x, y - 12], [x + 13, y + 2], [x, y + 16], [x - 13, y + 2]); poly(c, '#a9721f', [x + 1, y - 5], [x + 7, y + 2], [x + 1, y + 9], [x - 6, y + 2]); }
    c.save(); c.translate(872, 338); c.rotate(0.1 * wave(t, 2)); poly(c, '#d09a3c', [-34, 0], [22, 0], [10, 62], [-6, 80], [-22, 62]); poly(c, '#f7dc92', [-30, 0], [-8, 0], [-10, 66], [-20, 58]); c.restore();
    // jurai air
    c.lineCap = 'round';
    for (let j = 0; j < 9; j++) { c.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, [x, y] = arc(u), o = (j - 4) * (3 + 7 * u) + 5 * u * wave(t, 6, -u * 1.5 + j * 0.2); i ? c.lineTo(x + o, y) : c.moveTo(x + o, y); } c.strokeStyle = j % 3 ? 'rgba(235,245,250,0.55)' : 'rgba(110,148,180,0.5)'; c.lineWidth = 7 - Math.abs(j - 4) * 0.8; c.stroke(); }
    for (const d of DROP) { const u = fr(d.p + d.k * t), [x, y] = arc(u); c.fillStyle = `rgba(255,255,255,${0.85 * Math.min(1, u * 8)})`; c.beginPath(); c.ellipse(x + d.o * (24 + 74 * u), y, d.s * 0.7, d.s * 1.7, 0, 0, TAU); c.fill(); }
    // percikan dan riak
    for (let i = 0; i < 7; i++) { const u = fr(3 * t + i / 7); c.strokeStyle = `rgba(255,255,255,${0.75 * (1 - u) * Math.min(1, u * 6)})`; c.lineWidth = 4 * (1 - u) + 1; c.beginPath(); c.ellipse(1122, 934, 40 + 330 * u, 8 + 58 * u, 0, 0, TAU); c.stroke(); }
    for (const d of DROP) { const u = fr(d.v + d.k * 0.5 * 2 * t), dx = d.o * 300, h = (60 + 130 * d.p) * 4 * u * (1 - u); c.fillStyle = `rgba(240,248,252,${0.9 * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(1122 + dx * u, 930 - h, d.s * 0.75, 0, TAU); c.fill(); }
    c.fillStyle = rad(c, 1122, 926, 130, [0, 'rgba(255,255,255,0.8)'], [1, 'rgba(255,255,255,0)']); c.save(); c.translate(0, 926 * 0.72); c.scale(1, 0.28); c.fillStyle = rad(c, 1122, 926, 150, [0, 'rgba(255,255,255,0.85)'], [1, 'rgba(255,255,255,0)']); c.fillRect(900, 700, 450, 450); c.restore();
    for (const r of RAIN) { const y = fr(r.y + r.k * t) * (H + 160) - 80, x = r.x - (y / H) * 90; c.strokeStyle = `rgba(250,252,255,${r.o})`; c.lineWidth = r.w; c.beginPath(); c.moveTo(x, y); c.lineTo(x - r.l * 0.085, y + r.l); c.stroke(); }
    const g = mulberry32(3); for (let i = 0; i < 700; i++) { c.fillStyle = g() > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(60,70,90,0.05)'; c.fillRect(g() * W, g() * H, 2 + g() * 3, 2 + g() * 3); }
  }} /></AbsoluteFill>;
};
