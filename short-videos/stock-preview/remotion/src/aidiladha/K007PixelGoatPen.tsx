import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 320x180: kambing di kandang waktu petang, seekor melompat palang, asap dan awan hanyut. */
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
const GOAT = [
  '............hh..', '.............hh.', '..............h.', '...........aaaab', 'w..........aeaab', 'ww........aaaabb', '.wwwwwwwwwaaa.k.', '.wwwwwwwwwwa..k.', '.wwwwwwwwwww....', '.wwwwwwwwwww....', '.wswwwwwwsww....', '..sssssssss.....',
];
const LEGS = [['..ll......ll....', '..ll......ll....', '..kk......kk....'], ['..l.l....l.l....', '.l..l....l..l...', '.k..k....k..k...'], ['...ll....ll.....', '...ll....ll.....', '...kk....kk.....']];
const PAL = [{w: '#fdf1dc', s: '#d9b79a', a: '#8a4b36', b: '#5d2f2a', h: '#e8c27a', l: '#c79b7e', k: '#3a1d2b', e: '#1c0f1a'}, {w: '#7a4a3a', s: '#55302e', a: '#fdf1dc', b: '#e2b9a0', h: '#cfa56b', l: '#6a3d33', k: '#2a1524', e: '#1c0f1a'}, {w: '#4b3a4e', s: '#342638', a: '#4b3a4e', b: '#8d7a86', h: '#d9c08a', l: '#3d2d41', k: '#1c0f1a', e: '#ffd76b'}] as Record<string, string>[];
export const K007PixelGoatPen: React.FC = () => {
  const t = useT(), F = Math.floor(t * 120) % 120, T = F / 120; // 12 fps gaya permainan lama
  const draw = (c: CanvasRenderingContext2D) => {
    const R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), w, h); };
    const sky = ['#4a2a63', '#5e3170', '#7a3b78', '#9b477a', '#bd5674', '#db6a68', '#ee8560', '#f7a55f', '#fdc56b', '#ffdf8a'];
    sky.forEach((k, i) => { R(0, i * 11, 320, 11, k); if (i) for (let x = i % 2; x < 320; x += 2) R(x, i * 11 - 1, 1, 1, k); });
    const r = mulberry32(5);
    for (let i = 0; i < 26; i++) { const x = r() * 320, y = r() * 36; if ((F + Math.floor(r() * 120)) % 40 > 6) R(x, y, 1, 1, '#ffe7c2'); }
    for (let y = -22; y <= 22; y++) { const w = Math.floor(Math.sqrt(22.5 ** 2 - y * y)); R(226 - w, 84 + y, w * 2, 1, y > 4 && y % 4 === 0 ? '#fdc56b' : '#fff2c0'); }
    [[0, 26, 40], [150, 40, 52], [260, 20, 34]].forEach(([x0, y, w], i) => { const x = ((x0 + T * 384 * (i === 1 ? 1 : 1)) % 384) - 60; R(x, y, w, 4, '#f6a58a'); R(x + 6, y - 4, w - 18, 4, '#ffc9a0'); R(x + 14, y - 7, w - 32, 3, '#ffe0b4'); R(x + 4, y + 4, w - 10, 2, '#c9657a'); });
    const hill = (b: number, a: number, k: number, p: number, f: string, f2: string) => { for (let x = 0; x < 320; x++) { const y = Math.round(b + a * Math.sin((x / 320) * TAU * k + p) + a * 0.4 * Math.sin((x / 320) * TAU * k * 2.7 + p)); R(x, y, 1, 180 - y, f); R(x, y, 1, 2, f2); } };
    hill(98, 7, 1.5, 1, '#8d4a78', '#b8607c'); hill(108, 5, 2.4, 3, '#5f3a6b', '#7f4a78');
    for (let i = 0; i < 17; i++) { const x = i * 19 + (i * 7) % 9, h = 10 + (i * 5) % 9; R(x + 3, 112, 2, 6, '#3a2348'); for (let k = 0; k < h; k++) R(x + 4 - Math.ceil((k / h) * 5), 113 - h + k, Math.ceil((k / h) * 5) * 2, 1, k % 3 ? '#472b57' : '#5f3a6b'); }
    R(0, 117, 320, 63, '#4f7a4a'); for (let i = 0; i < 260; i++) R(r() * 320, 118 + r() * 60, 1 + (i % 3 === 0 ? 1 : 0), 1, i % 2 ? '#6f9a52' : '#3b6146');
    // kandang
    const bx = 18, by = 70; R(bx, by, 78, 52, '#a5483a'); for (let x = 0; x < 78; x += 6) R(bx + x, by, 1, 52, '#7d3035'); R(bx, by + 48, 78, 4, '#5f2430');
    for (let k = 0; k < 24; k++) R(bx - 7 + k * 1.9, by - k, 92 - k * 3.8, 1, k % 4 ? '#5a3350' : '#7a4862');
    R(bx + 28, by + 20, 24, 32, '#2b1628'); R(bx + 26, by + 18, 28, 2, '#ffdf8a'); R(bx + 26, by + 18, 2, 34, '#ffdf8a'); R(bx + 52, by + 18, 2, 34, '#ffdf8a'); R(bx + 8, by + 22, 12, 11, F % 30 < 27 ? '#ffd76b' : '#f7a55f'); R(bx + 13, by + 22, 1, 11, '#7d3035'); R(bx + 8, by + 27, 12, 1, '#7d3035'); R(bx + 62, by - 26, 7, 18, '#7d3035');
    for (let i = 0; i < 6; i++) { const u = (T * 2 + i / 6) % 1, s = 2 + Math.floor(u * 6); R(bx + 64 + Math.sin(u * 6 + 1) * 5 + u * 14, by - 30 - u * 40, s, s, u > 0.75 ? '#c9657a' : '#f3c1ae'); }
    R(100, 126, 34, 9, '#e9b44c'); R(102, 123, 30, 4, '#f7d06b'); R(100, 130, 34, 1, '#b97f35'); R(116, 123, 1, 12, '#8d5a2c');
    const fence = (y: number, s: number) => { for (let x = 0; x < 320; x += 24) { R(x, y - 12 * s, 3, 15 * s, '#c98a5a'); R(x + 2, y - 12 * s, 1, 15 * s, '#7d4a3a'); R(x, y - 13 * s, 3, 1, '#ffd9a0'); } R(0, y - 9 * s, 320, 2, '#d99a66'); R(0, y - 4 * s, 320, 2, '#a86a4a'); };
    fence(132, 1);
    const goat = (x: number, y: number, p: number, fr: number, fl = false, eat = 0) => { R(x + 2, y - 1, 28, 2, '#335640'); [...GOAT, ...LEGS[fr]].forEach((l, j) => [...l].forEach((q, i) => { if (q !== '.') R(fl ? x + 30 - i * 2 : x + i * 2, y - 30 + j * 2 + (i > 9 && j < 8 ? eat * 2 : 0), 2, 2, PAL[p][q]); })); };
    const go = (sp: number, x0: number) => ((x0 + T * 380 * sp) % 380) - 40;
    goat(128, 152, 1, 0, false, F % 24 < 12 ? 1 : 3); goat(196, 146, 2, 0, true, F % 40 < 20 ? 0 : 1);
    // palang lompat
    const lx = go(2, 60), jx = 214, d = (lx + 12 - jx) / 44, up = Math.abs(d) < 1 ? Math.round((1 - d * d) * 34) : 0;
    R(jx - 1, 148, 3, 22, '#8d5a2c'); R(jx + 14, 151, 3, 22, '#8d5a2c'); for (let i = 0; i < 14; i++) R(jx + i, 153 + Math.round(i * 0.2), 2, 3, i % 4 < 2 ? '#fdf1dc' : '#db6a68');
    goat(lx, 166 - up, 0, up ? 1 : Math.floor(F / 2) % 3); if (up > 99) R(lx + 6, 166 - up - 20, 2, 2, '#ffd76b');
    const l2 = 320 - go(1, 200); goat(l2, 174, 2, Math.floor(F / 4) % 3, true);
    for (let i = 0; i < 26; i++) { const x = (i * 41) % 320, y = 168 + (i * 7) % 12, s = (F + i * 9) % 30 < 15 ? 0 : 1; R(x + s, y - 3, 1, 2, '#8fbf5a'); R(x, y - 1, 1, 3, '#6f9a52'); if (i % 3 === 0) R(x + s, y - 5, 2, 2, ['#ffd76b', '#ff9aa0', '#fdf1dc'][i % 4 % 3]); }
    for (let i = 0; i < 9; i++) { const u = (T + i / 9) % 1; if (Math.floor(u * 20 + i) % 3) R((i * 37 + u * 60) % 320, 120 + Math.sin(u * TAU * 2 + i) * 18 + 10, 1, 1, '#fff2a8'); }
  };
  return <AbsoluteFill><Cv w={320} h={180} q={1} draw={draw} style={{imageRendering: 'pixelated', width: 2560, height: 1440, left: -96, top: -360}} /></AbsoluteFill>;
};
