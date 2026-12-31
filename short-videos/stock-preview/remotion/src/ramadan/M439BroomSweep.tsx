import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pixel art 320x180: penyapu lidi menyapu sendiri di halaman rumah, daun terbang dan jatuh semula. */
const PW = 320, PH = 180;
const R = mulberry32(320);
const LEAF = Array.from({length: 46}, (_, i) => ({x: 96 + R() * 128, y: 150 + R() * 18, c: ['#e8743b', '#f2b33d', '#c8452f', '#8fae4a'][i % 4], h: 10 + R() * 38, p: R(), k: i % 2, s: R()}));
const FLY = Array.from({length: 9}, () => ({x: 20 + R() * 280, y: 60 + R() * 60, p: R(), a: 6 + R() * 14}));
const STARS = Array.from({length: 40}, () => [Math.floor(R() * PW), Math.floor(R() * 62), Math.floor(R() * 3)]);
export const M439BroomSweep: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.imageSmoothingEnabled = false;
    const r = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const line = (x0: number, y0: number, x1: number, y1: number, w: number, f: string) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (let i = 0; i <= n; i++) r(x0 + ((x1 - x0) * i) / n - w / 2, y0 + ((y1 - y0) * i) / n - w / 2, w, w, f); };
    const disc = (x: number, y: number, q: number, f: string) => { for (let j = -q; j <= q; j++) { const w = Math.floor(Math.sqrt(q * q - j * j + q * 0.6)); r(x - w, y + j, w * 2 + 1, 1, f); } };
    // langit senja berjalur + dither
    const sky = ['#2a2356', '#3b2d6b', '#5a3a7d', '#84478a', '#b85a86', '#e67a78', '#f7a46c', '#fbc978'];
    sky.forEach((f, i) => { r(0, i * 14, PW, 14, f); if (i) for (let x = (i % 2); x < PW; x += 2) { r(x, i * 14 - 1, 1, 1, f); if (x % 4 < 2) r(x, i * 14 - 3, 1, 1, f); } });
    STARS.forEach(([x, y, k], i) => { if (y < 48 && wave(t, 2 + k, i * 0.17) > -0.3) r(x, y, 1, 1, wave(t, 2 + k, i * 0.17) > 0.5 ? '#fff6d8' : '#a894cf'); });
    // awan
    [[40, 34, 0], [250, 24, 0.5]].forEach(([x, y, p]) => { const X = x + wave(t, 1, p) * 7; r(X, y, 36, 4, '#d5739a'); r(X + 6, y - 4, 20, 4, '#d5739a'); r(X + 12, y - 7, 9, 3, '#e98fa3'); r(X - 5, y + 4, 48, 3, '#a4558f'); });
    // bukit + pokok jauh
    for (let x = 0; x < PW; x++) { const h = 100 - Math.round(9 * Math.sin(x / 34) + 5 * Math.sin(x / 13 + 1)); r(x, h, 1, 60, '#6d4583'); const g = 112 - Math.round(6 * Math.sin(x / 22 + 2) + 3 * Math.sin(x / 7)); r(x, g, 1, 60, '#4a3a70'); }
    // rumah kanan
    r(214, 74, 106, 70, '#b5653b'); for (let x = 214; x < 320; x += 8) r(x, 74, 1, 70, '#8a4630'); r(214, 74, 106, 3, '#7a3a2c');
    for (let i = 0; i < 26; i++) { r(202 + i * 1.0, 73 - i, 118 - i * 1.0 + 4, 1, i % 4 === 0 ? '#5a2438' : '#8f3546'); }
    r(200, 72, 120, 4, '#5a2438'); r(200, 72, 120, 1, '#c5605c');
    const lit = wave(t, 3) > -0.6 ? '#ffd76a' : '#ffcb58';
    r(230, 90, 26, 26, '#5a2438'); r(232, 92, 22, 22, lit); r(242, 92, 2, 22, '#5a2438'); r(232, 102, 22, 2, '#5a2438'); r(234, 94, 4, 4, '#fff2b0');
    r(276, 88, 26, 56, '#5a2438'); r(278, 90, 22, 54, '#2f8577'); r(281, 94, 7, 20, '#3fa58f'); r(290, 94, 7, 20, '#3fa58f'); r(281, 119, 7, 20, '#3fa58f'); r(290, 119, 7, 20, '#3fa58f'); r(296, 116, 2, 2, '#ffd76a');
    // lampu gantung beranda
    const lx = 266 + wave(t, 2) * 1.6; line(266, 76, lx, 84, 1, '#3a1c30'); r(lx - 3, 84, 7, 2, '#3a1c30'); r(lx - 2, 86, 5, 6, '#ffe28a'); r(lx - 1, 87, 3, 4, '#fffbe0'); r(lx - 3, 92, 7, 1, '#3a1c30');
    // tanah
    r(0, 140, PW, 40, '#c98a52'); r(0, 140, PW, 2, '#e3ab6c'); r(0, 142, PW, 1, '#b57842'); for (let i = 0; i < 90; i++) r((i * 73) % PW, 144 + ((i * 29) % 34), 2 + (i % 3), 1, i % 2 ? '#b57842' : '#dba066'); r(208, 138, 112, 6, '#8d7f8f'); r(208, 138, 112, 1, '#bfb0b8'); for (let x = 208; x < 320; x += 14) r(x, 139, 1, 5, '#6b5f72');
    // pasu + pokok kiri
    const sway = Math.round(wave(t, 1) * 2); r(14, 128, 20, 14, '#c8452f'); r(12, 126, 24, 4, '#e8743b'); r(26, 130, 8, 12, '#93302c'); [[24, 104, -10], [24, 100, 0], [24, 104, 10], [24, 112, -14], [24, 112, 14]].forEach(([x, y, d]) => { line(x, 126, x + d + sway, y, 2, '#3f7f4a'); disc(x + d + sway, y, 4, '#5fa556'); r(x + d + sway - 2, y - 2, 2, 2, '#9fd06a'); });
    // pagar
    for (let x = 48; x < 200; x += 12) { r(x, 118, 5, 24, '#e6cfa6'); r(x + 4, 118, 1, 24, '#b08d66'); r(x + 1, 116, 3, 2, '#e6cfa6'); } r(44, 123, 158, 3, '#d3b589'); r(44, 134, 158, 3, '#d3b589');
    // pokok ketapang kiri tengah: batang + dahan luar bingkai
    r(56, 60, 9, 82, '#5a3440'); r(56, 60, 3, 82, '#7d4a4c'); [[60, 44, 22], [40, 54, 15], [80, 52, 17], [58, 30, 15], [92, 64, 10], [26, 64, 9]].forEach(([x, y, q], i) => { const X = x + Math.round(wave(t, 1, i * 0.12) * 1.5); disc(X, y, q, i % 2 ? '#c8562f' : '#e8743b'); disc(X - Math.floor(q / 4), y - Math.floor(q / 4), Math.floor(q * 0.6), i % 2 ? '#e8743b' : '#f2a03d'); for (let k = 0; k < q; k++) r(X - q + ((k * 7) % (q * 2)), y - q + ((k * 11) % (q * 2)), 2, 1, k % 2 ? '#a83c2c' : '#ffc95e'); });
    // penyapu: 4 sapuan satu gelung
    const s = wave(t, 4), bx = 160 + s * 34, by = 160, a = s * 0.42 - 0.12, tx = bx - Math.sin(a) * 62 - 6, ty = by - Math.cos(a) * 62;
    const v = Math.cos(TAU * 4 * t);
    r(bx - 24, 166, 48, 2, '#a06a3c');
    // daun: ditolak ikut penyapu, melambung ikut jarak
    const leaf = (x: number, y: number, f: string, fl: number) => { r(x, y, 3, 2, f); if (fl) r(x + 1, y - 1, 2, 1, f); else r(x - 1, y + 1, 2, 1, f); r(x + 1, y, 1, 1, '#7a2c20'); };
    LEAF.forEach((l) => { const s1 = wave(t, 4, -0.05 - l.s * 0.05), X = l.x + s1 * 30 * (0.5 + 0.5 * l.s), hop = Math.max(0, Math.sin(TAU * (4 * t - 0.12 - l.p * 0.2 + (l.k ? 0.5 : 0)))) ** 2 * l.h * 0.6; r(X, l.y + 3, 3, 1, '#a06a3c'); leaf(X, l.y - hop, l.c, hop > 4 && l.k ? 1 : 0); });
    // batang + lidi
    line(bx, by - 18, tx, ty, 3, '#7a4a2c'); line(bx - 1, by - 18, tx - 1, ty, 1, '#c98a52'); r(tx - 2, ty - 2, 4, 3, '#e8743b');
    for (let i = -7; i <= 7; i++) line(bx + i * 0.4, by - 20, bx + i * 1.9 - v * 7 - s * 2, by + 6 - Math.abs(i) * 0.25, 1, i % 3 ? '#e0b04a' : '#a87530');
    r(bx - 5, by - 22, 10, 3, '#c8452f'); r(bx - 5, by - 17, 10, 2, '#c8452f');
    // debu
    for (let i = 0; i < 7; i++) { const p = (t * 8 + i / 7) % 1, X = bx + (v > 0 ? 1 : -1) * (14 + p * 22) + i, Y = by + 4 - p * 12 - (i % 3) * 2; if (p < 0.8 && Math.abs(v) > 0.3) r(X, Y, p < 0.4 ? 3 : 2, p < 0.4 ? 3 : 2, '#e9c08c'); }
    // daun gugur dari pokok
    for (let i = 0; i < 6; i++) { const p = (t + i / 6) % 1, X = 44 + i * 16 + 12 * Math.sin(TAU * (p * 2 + i * 0.3)) + p * 30, Y = 58 + p * 100; if (p > 0.02 && p < 0.97) leaf(X, Y, ['#e8743b', '#f2b33d', '#c8452f'][i % 3], Math.floor(p * 12) % 2); }
    FLY.forEach((f) => { if (wave(t, 4, f.p) > 0) { const X = f.x + wave(t, 1, f.p) * f.a, Y = f.y + wave(t, 2, f.p) * 5; r(X, Y, 1, 1, '#fff3a0'); if (wave(t, 4, f.p) > 0.7) { r(X - 1, Y, 3, 1, '#f7d75e'); r(X, Y - 1, 1, 3, '#f7d75e'); r(X, Y, 1, 1, '#fff'); } } });
  });
  return <AbsoluteFill><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
