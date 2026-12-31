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

/** Pixel art 384×216: bas jemaah dengan bagasi di bumbung melintas gurun. Semua gerakan dalam piksel bulat. */
const PW = 384, PH = 216;
const DITH = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const SKY = ['#3b2a63', '#6a3676', '#a3447a', '#dd5f6d', '#f58a5f', '#fcb868', '#fee08f'];
const hash = (n: number) => { const r = mulberry32(n * 7919 + 13); return r(); };

export const K125HajjBus: React.FC = () => {
  const T = useT(), off = useRef<HTMLCanvasElement | null>(null);
  return <AbsoluteFill><Cv draw={(o) => {
    if (!off.current) { off.current = document.createElement('canvas'); off.current.width = PW; off.current.height = PH; }
    const c = off.current.getContext('2d', {willReadFrequently: true})!, R = (f: string, x: number, y: number, w = 1, h = 1) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    for (let y = 0; y < 140; y++) { const v = (y / 140) * (SKY.length - 1), i = Math.floor(v), f = v - i; R(SKY[i], 0, y, PW); if (f > 0.05) for (let x = 0; x < PW; x++) if (DITH[y & 3][x & 3] / 16 < f) R(SKY[Math.min(6, i + 1)], x, y); }
    for (let y = -26; y <= 26; y++) { const w = Math.floor(Math.sqrt(26 * 26 - y * y)); if (y > 6 && (y + Math.floor(T * 12 + 0.5)) % 6 < 2) continue; R(y < -6 ? '#fff3bd' : '#ffe08a', 96 - w, 92 + y, w * 2); }
    for (let i = 0; i < 24; i++) R('#e9c7e0', hash(i) * PW, hash(i + 50) * 40, 1, 1 + (Math.floor(T * 21 + i + 0.5) % 7 === 0 ? 1 : 0));
    // awan
    for (let i = 0; i < 5; i++) { const x = ((i * 90 - T * 450) % 450 + 450) % 450 - 50, y = 22 + (i % 3) * 15; R('#f9a27a', x, y, 40, 3); R('#ffd0a0', x + 6, y - 3, 24, 3); R('#c65c74', x + 4, y + 3, 30, 2); }
    // lapisan gunung dan bukit pasir
    const layer = (per: number, sp: number, y0: number, amp: number, a: string, b: string, sd: number) => { const s = Math.round(T * per * sp); for (let x = 0; x < PW; x++) { const q = ((x + s) % per) / per * TAU, h = Math.round(amp * (0.5 + 0.28 * Math.sin(q * 2 + sd) + 0.17 * Math.sin(q * 5 + sd * 2) + 0.08 * Math.sin(q * 13 + sd))); R(a, x, y0 - h, 1, 160 - y0 + h); const lit = Math.sin(q * 5 + sd * 2 + 1.2) > 0.1; if (lit) for (let k = 0; k < Math.min(h, 14); k++) if ((x + s + k) % 2 === 0 || k < 4) R(b, x, y0 - h + k); } };
    layer(520, 1, 126, 62, '#7a3b73', '#a5507b', 0.6); layer(480, 2, 136, 40, '#b45463', '#dd7a60', 2.4); layer(420, 4, 150, 30, '#e08a55', '#f8b56a', 1.3);
    // pokok kurma
    for (let i = 0; i < 6; i++) { const per = 560, x = ((i * 93 + (i % 2) * 20 - Math.round(T * per * 4)) % per + per) % per - 60, y = 152, h = 26 + (i % 3) * 6; for (let k = 0; k < h; k++) R(k % 4 < 2 ? '#5a2e4d' : '#7a4256', x + Math.round(k * k * 0.004), y - k, 3); const tx = x + Math.round(h * h * 0.004) + 1, ty = y - h, sw = Math.floor(T * 10 + i + 0.5) % 2; for (const [dx, dy] of [[1, 0], [1, -1], [-1, 0], [-1, -1], [1, 1], [-1, 1]]) for (let k = 0; k < 12; k++) { const yy = ty + Math.round(dy * k * 0.5 + (k * k) / 22) + (k > 7 ? sw : 0); R(k % 2 ? '#2f5a4d' : '#3f7a58', tx + dx * k, yy, 2, 2); } R('#c96a3f', tx - 2, ty + 3, 2, 3); R('#c96a3f', tx + 2, ty + 3, 2, 3); }
    // jalan
    R('#c9764c', 0, 152, PW, 8); R('#f8c47c', 0, 152, PW, 1); R('#3a2a4d', 0, 160, PW, 40); R('#57406a', 0, 160, PW, 2); R('#2a1e3c', 0, 198, PW, 2); for (let i = -1; i < 13; i++) R('#ffe08a', i * 32 - Math.round(T * 32 * 60) % 32, 186, 18, 2); R('#b0603f', 0, 200, PW, 16); for (let i = 0; i < 40; i++) { const x = ((hash(i + 200) * 400 - Math.round(T * 400 * 5)) % 400 + 400) % 400 - 8; R(i % 2 ? '#d88a55' : '#8b4636', x, 203 + hash(i + 300) * 12, 3 + (i % 3), 1); }
    for (let i = 0; i < 5; i++) { const x = ((i * 100 - Math.round(T * 500 * 4)) % 500 + 500) % 500 - 40; R('#e9d7c0', x, 144, 3, 16); R('#dd5f6d', x, 146, 3, 3); }
    // bas
    const b = Math.floor(T * 60 + 0.5) % 4 === 0 ? 1 : 0, X = 128, Y = 98 + b; R('#1d1430', X + 6, 180, 176, 4);
    // bagasi di rak
    const bag = (x: number, w: number, h: number, a: string, d: string) => { const j = Math.floor(T * 60 + x + 0.5) % 5 === 0 ? 1 : 0; R(a, X + x, Y - 6 - h - j, w, h); R(d, X + x, Y - 6 - 3 - j, w, 3); R('#fff0c4', X + x + 2, Y - 6 - h - j + 2, w - 4, 1); R('#2a1e3c', X + x + Math.floor(w / 2) - 3, Y - 8 - h - j, 6, 2); };
    bag(16, 22, 13, '#d1495b', '#8f2f48'); bag(40, 16, 18, '#2f8f83', '#1d5c5c'); bag(58, 26, 11, '#edae49', '#b87830'); bag(60, 20, 8, '#5c6bc0', '#3a4590'); bag(86, 18, 16, '#c96a3f', '#8b4636'); bag(106, 24, 12, '#2f8f83', '#1d5c5c'); bag(132, 14, 17, '#d1495b', '#8f2f48'); { const j = Math.floor(T * 60 + 0.5) % 6 === 0 ? 1 : 0; R('#5c6bc0', X + 62, Y - 26 - j, 18, 9); R('#3a4590', X + 62, Y - 19 - j, 18, 2); }
    R('#fff0c4', X + 12, Y - 6, 140, 2); for (let i = 0; i < 8; i++) R('#fff0c4', X + 12 + i * 20, Y - 6, 2, 6);
    R('#f6f1e4', X, Y, 184, 70); R('#d8cdc4', X, Y + 60, 184, 10); R('#2f8f83', X, Y + 42, 184, 6); R('#edae49', X, Y + 49, 184, 2); R('#fffdf4', X, Y, 184, 3); R('#f6f1e4', X + 184, Y + 6, 4, 62); R('#f6f1e4', X + 188, Y + 24, 3, 44);
    for (let i = 0; i < 6; i++) { const x = X + 8 + i * 24; R('#2a1e3c', x, Y + 9, 20, 24); R('#5b7fae', x + 1, Y + 10, 18, 22); R('#8fc3d6', x + 1, Y + 10, 18, 7); const g = (Math.round(T * 60 * 4) + i * 7) % 30; for (let k = 0; k < 22; k++) { const q = g - Math.floor(k / 2); if (q >= 0 && q < 15) R('#fbe6b4', x + 2 + q, Y + 10 + k, 3); } R('#dd5f6d', x + 1, Y + 10, 4, 14); R('#a3447a', x + 1, Y + 24, 3, 3); }
    R('#2a1e3c', X + 156, Y + 9, 28, 28); R('#8fc3d6', X + 158, Y + 11, 26, 24); R('#d8f0ec', X + 162, Y + 11, 4, 24); R('#2a1e3c', X + 152, Y + 8, 2, 58); R('#ffe08a', X + 187, Y + 46, 4, 6); R('#fff8d0', X + 191, Y + 47, 3, 4); for (let k = 0; k < 40; k++) if (k % 2 === 0) R('rgba(255,240,170,0.28)', X + 194 + k, Y + 48 - k * 0.12, 2, 6 + k * 0.3); R('#d1495b', X, Y + 46, 3, 6); R('#2a1e3c', X + 188, Y + 60, 5, 6);
    // hiasan bintang di sisi
    for (let i = 0; i < 5; i++) { const x = X + 62 + i * 14, y = Y + 54; R('#2f8f83', x, y - 2, 1, 5); R('#2f8f83', x - 2, y, 5, 1); R('#2f8f83', x - 1, y - 1, 3, 3); }
    for (const wx of [34, 146]) { const cx = X + wx, cy = 168; for (let y = -14; y <= 14; y++) { const w = Math.floor(Math.sqrt(200 - y * y)); R('#1d1430', cx - w, cy + y, w * 2); } for (let y = -8; y <= 8; y++) { const w = Math.floor(Math.sqrt(68 - y * y)); R('#b7a8bd', cx - w, cy + y, w * 2); } const a = T * TAU * 10; for (let q = 0; q < 4; q++) { const g = a + (q * TAU) / 4; R('#57406a', cx + Math.cos(g) * 5 - 1, cy + Math.sin(g) * 5 - 1, 3, 3); } R('#ffe08a', cx - 1, cy - 1, 3, 3); }
    // debu
    for (let i = 0; i < 16; i++) { const u = fr(T * 5 + i / 16), s = Math.round(2 + u * 9 * hash(i + 9) + 2), o = 1 - u; if (o * 16 > DITH[i & 3][(i >> 2) & 3]) R(i % 2 ? '#f8c47c' : '#e89f6a', X - 6 - u * 110, 176 - u * 22 * hash(i) - s / 2, s, s); }
    o.imageSmoothingEnabled = false; o.drawImage(off.current, 0, 0, W, H);
  }} /></AbsoluteFill>;
};
