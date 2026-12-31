import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 240x135: hospital pekan kecil, air pancut, pokok, kereta, awan dan burung. Gerakan melompat piksel. Ruang teks langit. */
const CW = 240, CH = 135;
export const D441PixelHospital: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useMemo(() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c; }, []);
  useLayoutEffect(() => {
    const g = off.getContext('2d', {willReadFrequently: true})!, R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }, f = Math.floor(t * 80);
    const sp = (x: number, y: number, rows: string[], pal: Record<string, string>) => rows.forEach((r, j) => [...r].forEach((k, i) => pal[k] && R(x + i, y + j, 1, 1, pal[k])));
    // langit berjalur dither
    const sk = ['#4fa3e8', '#66b4ee', '#7fc5f3', '#9cd6f7', '#bfe7fa', '#e2f4f7']; sk.forEach((c, i) => R(0, i * 16, CW, 16 + (i === 5 ? 20 : 0), c)); for (let i = 1; i < 6; i++) for (let x = 0; x < CW; x++) if ((x + i) % 2) { R(x, i * 16 - 1, 1, 1, sk[i]); if (x % 4 === 1) R(x, i * 16 - 2, 1, 1, sk[i]); }
    // matahari
    for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const d = x * x + y * y; if (d < 66) R(34 + x, 24 + y, 1, 1, d < 40 ? '#fff3a8' : '#ffd94a'); } for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + (f % 2 ? 0.1 : 0), l = 12 + ((f + i) >> 2) % 2; R(34 + Math.cos(a) * l, 24 + Math.sin(a) * l, 2, 2, '#ffd94a'); }
    // awan (pusingan penuh)
    [[20, 14, 1], [120, 30, 1], [190, 10, 1], [250, 38, 1]].forEach(([x, y, k]) => { const px = (((x + t * 280 * k) % 280) + 280) % 280 - 36; R(px + 6, y - 4, 14, 4, '#fff'); R(px + 2, y, 28, 5, '#fff'); R(px, y + 3, 34, 4, '#fff'); R(px + 2, y + 7, 30, 1, '#c9e6f5'); R(px + 4, y + 5, 12, 1, '#dff1fa'); });
    // bukit & bandar jauh
    for (let x = 0; x < CW; x++) { const h = Math.round(9 + 6 * Math.sin(x / 26) + 3 * Math.sin(x / 9)); R(x, 98 - h, 1, h + 4, '#8fd0a0'); const h2 = Math.round(4 + 4 * Math.sin(x / 17 + 2)); R(x, 100 - h2, 1, h2 + 4, '#6bbd85'); }
    // rumah kecil
    const house = (x: number, w: number, h: number, c: string, d: string, rf: string) => { R(x, 104 - h, w, h, c); R(x + w - 3, 104 - h, 3, h, d); for (let i = 0; i < 7; i++) R(x - 2 + i, 104 - h - 1 - i, w + 4 - i * 2, 1, rf); for (let i = 0; i < Math.floor(w / 8); i++) { R(x + 3 + i * 8, 108 - h, 4, 5, (f + i * 7 + x) % 40 < 26 ? '#ffe27a' : '#4b6fa8'); } R(x + w / 2 - 2, 97, 5, 7, '#7a4a33'); }; house(8, 26, 20, '#ffb3a0', '#e88f7e', '#c2483c'); house(40, 22, 26, '#fff0c4', '#e6cf96', '#3f7fc0'); house(204, 28, 22, '#c9b6f2', '#a894dc', '#7a55b8');
    // hospital
    R(80, 46, 84, 58, '#f4f8fb'); R(156, 46, 8, 58, '#c7d5e3'); R(78, 43, 88, 4, '#e8604c'); R(78, 46, 88, 1, '#b8432f'); R(66, 66, 16, 38, '#dfe9f1'); R(162, 66, 18, 38, '#dfe9f1'); R(174, 66, 6, 38, '#b9c9d9'); R(64, 64, 20, 3, '#e8604c'); R(160, 64, 22, 3, '#e8604c');
    R(112, 26, 20, 18, '#1f9d78'); R(112, 42, 20, 2, '#14735a'); R(119, 29, 6, 12, '#fff'); R(116, 32, 12, 6, '#fff'); if (f % 10 < 5) { R(110, 24, 2, 2, '#b9ffe0'); R(132, 24, 2, 2, '#b9ffe0'); }
    const rw = mulberry32(5); for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const x = 85 + i * 10, y = 52 + j * 12, k = rw(), on = (f + Math.floor(k * 80)) % 80 < 50; R(x, y, 6, 7, '#33507f'); R(x + 1, y + 1, 4, 5, on ? '#ffe27a' : '#5b86bf'); if (on) R(x + 1, y + 1, 4, 1, '#fff6c9'); else R(x + 1, y + 1, 1, 3, '#a9cbee'); } for (const bx of [69, 76, 166, 172]) for (let j = 0; j < 3; j++) { R(bx, 71 + j * 10, 4, 5, (f + bx * 3 + j * 20) % 80 < 44 ? '#ffe27a' : '#5b86bf'); }
    // pintu gelongsor
    const o = [0, 1, 2, 3, 4, 5, 5, 5, 5, 4, 3, 2, 1, 0][Math.min(13, f % 40)] ?? 0, op = f % 40 < 14 ? o : 0; R(110, 88, 24, 16, '#33507f'); R(112, 90, 20, 14, '#ffd98a'); R(119, 98, 6, 6, '#a86a3a'); R(112 - 0, 90, 10 - op, 14, '#9fd8ec'); R(122 + op, 90, 10 - op, 14, '#9fd8ec'); R(113, 91, 1, 8, '#fff'); R(106, 84, 32, 3, '#e8604c'); R(107, 87, 2, 17, '#fff'); R(135, 87, 2, 17, '#fff');
    // tanah
    R(0, 104, CW, 6, '#5fb85a'); for (let x = 0; x < CW; x += 3) R(x, 104, 1, 1, '#86d678'); R(108, 104, 28, 6, '#e9d9b0'); R(0, 110, CW, 3, '#d9dde3'); for (let x = 0; x < CW; x += 8) R(x, 110, 1, 3, '#b3bac4'); R(0, 113, CW, 22, '#4a4f63'); R(0, 113, CW, 1, '#343849'); for (let x = 0; x < CW; x += 16) R(x, 123, 8, 1, '#f3e6a4');
    // pokok
    const tree = (x: number, y: number, k: number) => { const s = Math.round(Math.sin(t * TAU * 2 + k)); R(x - 1, y - 8, 3, 8, '#7a4a33'); R(x - 7 + s, y - 20, 15, 8, '#2f8a4c'); R(x - 5 + s, y - 25, 11, 17, '#2f8a4c'); R(x - 4 + s, y - 24, 6, 5, '#5fb85a'); R(x - 6 + s, y - 18, 3, 3, '#5fb85a'); R(x + 2 + s, y - 14, 3, 2, '#1f6b3a'); if (k % 2) { R(x - 2 + s, y - 17, 2, 2, '#ff6b5b'); R(x + 4 + s, y - 20, 2, 2, '#ff6b5b'); } }; tree(60, 106, 1); tree(188, 106, 2); tree(4, 107, 3); tree(236, 107, 5);
    // air pancut
    R(142, 104, 26, 4, '#b9c4d2'); R(144, 104, 22, 2, '#4fb8e8'); R(153, 96, 4, 9, '#d5dde8'); R(149, 95, 12, 2, '#b9c4d2'); for (let i = 0; i < 16; i++) { const u = ((f + i * 5) % 20) / 20, s = i % 2 ? 1 : -1; R(155 + s * u * (6 + (i % 4)), 94 - 26 * u * (1 - u) * (0.8 + (i % 3) * 0.2) + u * 9, 1, 2, i % 3 ? '#e9faff' : '#8fdcf7'); }
    // bangku & lampu & bunga
    R(90, 101, 12, 2, '#a86a3a'); R(91, 103, 1, 3, '#5a3a28'); R(100, 103, 1, 3, '#5a3a28'); for (const x of [104, 138]) { R(x, 92, 1, 13, '#343849'); R(x - 1, 89, 3, 3, '#ffe27a'); } for (let i = 0; i < 26; i++) { const x = (i * 37) % CW; if (x > 104 && x < 140) continue; R(x, 107 + (i % 2), 1, 1, ['#ff6b5b', '#ffe27a', '#fff', '#ff9fd0'][i % 4]); }
    // kereta: satu ke kanan, satu ke kiri
    const car = (x: number, y: number, c: string, d: string, fl: boolean) => { const q = (dx: number, w: number) => (fl ? x + 24 - dx - w : x + dx); R(q(0, 24), y + 4, 24, 6, c); R(q(4, 14), y, 14, 5, c); R(q(6, 5), y + 1, 5, 3, '#bfe9f7'); R(q(12, 5), y + 1, 5, 3, '#bfe9f7'); R(q(0, 24), y + 9, 24, 1, d); R(q(22, 2), y + 5, 2, 2, '#fff3a8'); R(q(0, 2), y + 5, 2, 2, '#ff6b5b'); for (const w of [4, 16]) { R(q(w, 5), y + 8, 5, 4, '#20222e'); R(q(w + 1 + (f % 2), 2), y + 9, 2, 2, '#c9d2dc'); } }; car(-30 + t * 300, 111, '#ffb52e', '#c9821a', false); car(260 - ((t + 0.45) % 1) * 300, 122, '#5a8fe8', '#3767b8', true);
    // burung
    for (let i = 0; i < 3; i++) { const x = 250 - ((t + i * 0.06 + 0.3) % 1) * 280, y = 44 + i * 5 + Math.round(Math.sin(t * TAU * 2 + i) * 2), w = (f + i) % 4 < 2; sp(x, y, w ? ['k...k', '.k.k.', '..k..'] : ['.....', 'kkkkk', '..k..'], {k: '#33507f'}); }
    const c = ref.current!.getContext('2d')!; c.imageSmoothingEnabled = false; c.drawImage(off, 0, 0, W * 2, H * 2);
  }, [t, off]);
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
