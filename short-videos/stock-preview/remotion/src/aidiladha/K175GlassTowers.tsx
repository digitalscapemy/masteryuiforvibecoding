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

/** Vektor bandar: masjid kecil antara menara kaca tinggi, matahari dan awan memantul naik di kaca. */
type Tw = {x: number; w: number; top: number; nx: number; ny: number; tint: number; d: number};
const TW: Tw[] = [{x: 40, w: 230, top: -40, nx: 7, ny: 26, tint: 0, d: 1}, {x: 292, w: 200, top: 130, nx: 6, ny: 22, tint: 1, d: 0}, {x: 510, w: 170, top: 330, nx: 5, ny: 18, tint: 2, d: 0}, {x: 1236, w: 176, top: 300, nx: 5, ny: 18, tint: 1, d: 0}, {x: 1430, w: 214, top: 70, nx: 6, ny: 24, tint: 2, d: 0}, {x: 1662, w: 250, top: -60, nx: 7, ny: 26, tint: 0, d: 1}];
const TI = [[34, 92, 140], [46, 116, 150], [58, 82, 138]];
const mx = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
const css = (a: number[]) => `rgb(${a.map((v) => Math.round(v)).join(',')})`;

export const K175GlassTowers: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 920, [0, '#5aa6dc'], [0.55, '#bfe0ee'], [1, '#ffe6bd']); c.fillRect(0, 0, W, H);
    c.fillStyle = rad(c, 960, 640, 640, [0, 'rgba(255,248,216,0.9)'], [1, 'rgba(255,236,190,0)']); c.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { const u = fr(i / 4 + t), x = 640 + ((i * 173) % 560), y = 820 - u * 1000; c.fillStyle = 'rgba(255,255,255,0.85)'; const o = Math.min(1, u * 5, (1 - u) * 5); c.globalAlpha = o; for (const [a, b, q] of [[-46, 5, 26], [0, -9, 38], [48, 5, 26]]) { c.beginPath(); c.arc(x + a, y + b, q, 0, TAU); c.fill(); } c.fillRect(x - 46, y + 5, 94, 26); c.globalAlpha = 1; }
    // bangunan jauh pudar
    for (let i = 0; i < 13; i++) { const x = 560 + i * 62, h = 150 + ((i * 71) % 190) * (Math.abs(i - 6) / 6 + 0.2); c.fillStyle = i % 2 ? '#b8d6e2' : '#a9cbdb'; c.fillRect(x, 850 - h, 54, h); c.fillStyle = 'rgba(255,255,255,0.35)'; for (let j = 0; j < h / 17; j++) c.fillRect(x + 6, 858 - h + j * 17, 42, 4); }
    // menara kaca: panel dengan pantulan matahari dan awan yang naik
    for (const b of [...TW].sort((p, q) => p.d - q.d)) {
      const side = b.x < 960 ? 1 : -1, bot = 936, h = bot - b.top, dw = 34; const pw = b.w / b.nx, ph = h / b.ny; poly(c, css(TI[b.tint].map((v) => v * 0.5)), side > 0 ? [b.x + b.w, b.top] : [b.x, b.top], side > 0 ? [b.x + b.w + dw, b.top + 30] : [b.x - dw, b.top + 30], side > 0 ? [b.x + b.w + dw, bot] : [b.x - dw, bot], side > 0 ? [b.x + b.w, bot] : [b.x, bot]);
      for (let j = 0; j < b.ny; j++) for (let i = 0; i < b.nx; i++) { const x = b.x + i * pw, y = b.top + j * ph, cx = x + pw / 2, cy = y + ph / 2, v = cy / 900; const cloud = 0.5 + 0.24 * Math.sin(TAU * (v * 1.0 + t) + cx / 90 + b.tint) + 0.2 * Math.sin(TAU * (v * 2 + 2 * t) - cx / 60 + 1.4) + 0.1 * Math.sin(TAU * (v * 3 + t) + cx / 37), sy = 980 - fr(t + b.tint * 0.0 + 0.1) * 1300, sun = Math.exp(-(((cx - (b.x + b.w * (side > 0 ? 0.62 : 0.38))) / 64) ** 2) - ((cy - sy) / 74) ** 2), j0 = ((i * 13 + j * 7 + b.tint * 5) % 9) / 9; let k = mx(TI[b.tint], [188, 226, 242], (cloud - 0.34) * 1.7); k = mx(k, [255, 214, 150], Math.max(0, v - 0.45) * 0.9); k = mx(k, [255, 250, 224], sun * 1.3); k = k.map((q) => q * (0.93 + j0 * 0.12)); c.fillStyle = css(k); c.fillRect(x + 1.6, y + 1.6, pw - 3.2, ph - 3.2); if (sun > 0.4) { c.fillStyle = `rgba(255,255,255,${(sun - 0.4) * 0.9})`; c.fillRect(x + 1.6, y + 1.6, pw - 3.2, ph - 3.2); } }
      c.fillStyle = 'rgba(230,244,250,0.75)'; for (let i = 0; i <= b.nx; i += 1) c.fillRect(b.x + i * pw - 1.3, b.top, 2.6, h); for (let j = 0; j <= b.ny; j++) c.fillRect(b.x, b.top + j * ph - (j % 4 ? 0.8 : 2.4), b.w, j % 4 ? 1.6 : 4.8); c.fillStyle = css(TI[b.tint].map((v) => v * 0.7)); c.fillRect(b.x - 5, b.top - 10, b.w + 10, 12); }
    // jalan dan taman
    c.fillStyle = '#d9cbb4'; c.fillRect(0, 920, W, 170); c.fillStyle = '#efe4cf'; c.fillRect(0, 920, W, 12); c.fillStyle = '#5d6b78'; c.fillRect(0, 992, W, 100); c.fillStyle = '#f4ead2'; for (let i = -1; i < 14; i++) c.fillRect(i * 150 + 30, 1036, 80, 7);
    // masjid emas di tengah
    c.save(); c.translate(958, 924); c.fillStyle = 'rgba(60,60,80,0.3)'; c.beginPath(); c.ellipse(0, 4, 290, 14, 0, 0, TAU); c.fill(); const wl = lin(c, -220, 0, 220, 0, [0, '#fff8e6'], [0.6, '#f7e6c4'], [1, '#d9bf94']); c.fillStyle = wl; c.fillRect(-214, -150, 428, 152); c.fillRect(-120, -206, 240, 60); c.fillStyle = '#e3b04c'; c.fillRect(-220, -158, 440, 10); c.fillRect(-126, -214, 252, 10); for (let i = 0; i < 15; i++) { c.fillStyle = '#fff8e6'; c.beginPath(); c.moveTo(-214 + i * 29, -158); c.lineTo(-204 + i * 29, -176); c.lineTo(-194 + i * 29, -158); c.fill(); }
    const dm = (x: number, y: number, r: number) => { c.fillStyle = lin(c, x - r, 0, x + r, 0, [0, '#fff0b8'], [0.35, '#f2bf4e'], [1, '#b07a1e']); c.beginPath(); c.moveTo(x - r * 0.9, y); c.bezierCurveTo(x - r * 1.2, y - r * 0.7, x - r * 0.5, y - r * 1.25, x, y - r * 1.6); c.bezierCurveTo(x + r * 0.5, y - r * 1.25, x + r * 1.2, y - r * 0.7, x + r * 0.9, y); c.fill(); c.save(); c.clip(); const g = x - r * 1.4 + fr(t * 2 + x / 900) * r * 2.8; c.fillStyle = 'rgba(255,255,240,0.5)'; c.beginPath(); c.ellipse(g, y - r * 0.7, r * 0.2, r, 0.2, 0, TAU); c.fill(); c.restore(); c.fillStyle = '#e3b04c'; c.fillRect(x - 2, y - r * 2, 4, r * 0.45); c.beginPath(); c.arc(x, y - r * 1.72, r * 0.08 + 2, 0, TAU); c.fill(); }; dm(0, -212, 92); dm(-168, -156, 36); dm(168, -156, 36);
    for (const x of [-252, 252]) { c.fillStyle = lin(c, x - 17, 0, x + 17, 0, [0, '#fffaf0'], [1, '#d9bf94']); c.fillRect(x - 16, -330, 32, 332); for (const y of [-240, -330]) { c.fillStyle = '#e3b04c'; c.fillRect(x - 24, y - 8, 48, 11); } c.fillStyle = '#fff8e6'; c.fillRect(x - 11, -372, 22, 40); dm(x, -372, 16); }
    for (let i = 0; i < 5; i++) { const x = -150 + i * 75, w = i === 2 ? 29 : 23, h = i === 2 ? 128 : 104; c.fillStyle = '#e3b04c'; const A = (g: number) => { c.beginPath(); c.moveTo(x - w - g, 2); c.lineTo(x - w - g, -h * 0.55); c.quadraticCurveTo(x - w - g, -h * 0.84 - g, x, -h - g * 1.5); c.quadraticCurveTo(x + w + g, -h * 0.84 - g, x + w + g, -h * 0.55); c.lineTo(x + w + g, 2); c.fill(); }; A(5); c.fillStyle = '#275a78'; A(0); c.fillStyle = `rgba(255,214,130,${0.6 + 0.2 * wave(t, 2, i * 0.2)})`; c.beginPath(); c.arc(x, -h * 0.5, 7, 0, TAU); c.fill(); } for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#e9dcc2' : '#f7eedb'; c.fillRect(-90 - i * 11, -2 + i * 7, 180 + i * 22, 7); } c.restore();
    // pokok jalan
    for (let i = 0; i < 12; i++) { const x = [30, 110, 250, 400, 540, 620, 1290, 1370, 1500, 1640, 1780, 1880][i], s = 0.8 + (i % 3) * 0.16, sw = 3 * wave(t, 2, i * 0.17); c.save(); c.translate(x, 930); c.scale(s, s); c.fillStyle = 'rgba(60,60,80,0.24)'; c.beginPath(); c.ellipse(8, 4, 40, 7, 0, 0, TAU); c.fill(); c.fillStyle = '#7a5a48'; c.fillRect(-4, -48, 8, 50); for (const [a, b, r, k] of [[-20, -62, 26, '#4f9a68'], [20, -66, 28, '#4f9a68'], [0, -90, 32, '#6db97c'], [-8, -98, 15, '#9ad69a']] as [number, number, number, string][]) { c.fillStyle = k; c.beginPath(); c.arc(a + sw, b, r, 0, TAU); c.fill(); } c.restore(); }
    // kenderaan lalu
    for (let i = 0; i < 5; i++) { const d = i % 2 ? -1 : 1, x = d > 0 ? -160 + fr(i / 5 + 2 * t) * (W + 320) : W + 160 - fr(i / 5 + 2 * t) * (W + 320), y = d > 0 ? 1064 : 1018, k = ['#e4604e', '#ffffff', '#f2bf4e', '#3f8fb5', '#e9eef2'][i], bus = i === 3; c.save(); c.translate(x, y); c.scale(d, 1); c.fillStyle = 'rgba(20,30,40,0.35)'; c.fillRect(-52, 9, bus ? 158 : 104, 6); c.fillStyle = k; if (bus) { c.beginPath(); c.roundRect(-54, -46, 160, 54, 10); c.fill(); c.fillStyle = '#cfe9f4'; for (let q = 0; q < 5; q++) c.fillRect(-44 + q * 29, -38, 23, 19); } else { c.beginPath(); c.roundRect(-50, -15, 102, 24, 9); c.fill(); c.beginPath(); c.moveTo(-30, -13); c.lineTo(-17, -33); c.lineTo(18, -33); c.lineTo(34, -13); c.fill(); c.fillStyle = '#cfe9f4'; c.beginPath(); c.moveTo(-22, -14); c.lineTo(-13, -28); c.lineTo(15, -28); c.lineTo(26, -14); c.fill(); } c.fillStyle = '#26323c'; for (const w of bus ? [-28, 78] : [-28, 30]) { c.beginPath(); c.arc(w, 9, 10, 0, TAU); c.fill(); } c.restore(); }
  }} /></AbsoluteFill>;
};
