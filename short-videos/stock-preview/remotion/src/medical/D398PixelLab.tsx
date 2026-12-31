import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Pixel art 240×135: makmal pada waktu malam; kelalang menggelegak, mikroskop, pelayan LED, monitor heliks, hujan di tingkap, robot kecil lalu. */
const PW = 240, PH = 135;

export const D398PixelLab: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(16, 0, 0, 16, 0, 0);
    const q = (n: number) => Math.floor(t * n), P = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }, S = (a: string[], x: number, y: number, m: Record<string, string>) => a.forEach((l, j) => [...l].forEach((c, i) => { if (m[c]) P(x + i, y + j, 1, 1, m[c]); }));
    P(0, 0, PW, 100, '#1d3f6e'); for (let i = 0; i < 12; i++) P(i * 20, 0, 19, 100, i % 2 ? '#204677' : '#1b3b68'); P(0, 97, PW, 3, '#14294c'); P(0, 100, PW, 35, '#2c5c5f'); for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) P(i * 16 + (j % 2) * 8 - 8, 100 + j * 9, 15, 8, (i + j) % 2 ? '#2f6568' : '#295558');
    // tingkap: bandar + bulan + hujan
    P(10, 12, 74, 48, '#0c1c38'); P(12, 14, 70, 44, '#132a55'); P(64, 18, 9, 9, '#f4e9b8'); P(63, 20, 11, 5, '#f4e9b8'); P(66, 17, 5, 11, '#f4e9b8'); [[12, 20], [21, 26], [31, 16], [39, 30], [50, 20], [58, 25], [70, 18]].forEach(([x, h], i) => { P(x, 58 - h, i === 6 ? 12 : 9, h, i % 2 ? '#0d1f40' : '#0a1831'); for (let k = 0; k < 6; k++) if (Math.sin(k * 7.3 + i * 3.1 + TAU * Math.floor(t * 5 + k * 0.4) * 0.2) > 0.1) P(x + 2 + (k % 2) * 4, 60 - h + 2 + Math.floor(k / 2) * 5, 2, 2, '#ffd86b'); }); for (let i = 0; i < 26; i++) { const y = ((i * 0.618 + t * (4 + (i % 2))) % 1) * 44; P(12 + ((i * 29) % 70), 14 + y, 1, Math.min(3, 44 - y), '#7fb2e6'); } P(46, 12, 2, 48, '#3a6aa8'); P(10, 35, 74, 2, '#3a6aa8'); P(8, 60, 78, 3, '#4f86c6'); P(8, 10, 78, 2, '#4f86c6'); P(8, 10, 2, 52, '#4f86c6'); P(84, 10, 2, 52, '#4f86c6');
    // rak atas dengan botol
    P(98, 34, 62, 3, '#8a5a3c'); P(98, 37, 62, 1, '#5f3b28'); [['#ff7f6b', 8], ['#6be0c8', 11], ['#ffd86b', 7], ['#b58cff', 10], ['#7fd0ff', 8], ['#8cff9b', 12]].forEach(([c, h], i) => { const x = 101 + i * 10, hh = h as number; P(x, 34 - hh, 6, hh, '#d8f0ff'); P(x + 1, 34 - hh + 3 + (q(6) + i) % 2, 4, hh - 4 - (q(6) + i) % 2, c as string); P(x + 1, 32 - hh, 4, 2, '#3a4a6e'); P(x + 1, 34 - hh + 1, 1, hh - 2, '#fff'); });
    // monitor heliks
    P(98, 46, 50, 34, '#0a1426'); P(100, 48, 46, 28, '#0d2b2a'); for (let i = 0; i < 22; i++) { const a = i * 0.52 - TAU * t * 3, y1 = 62 + Math.round(9 * Math.sin(a)), y2 = 62 - Math.round(9 * Math.sin(a)), x = 102 + i * 2; if (i % 2 === 0) P(x, Math.min(y1, y2), 1, Math.abs(y1 - y2), '#1f6a58'); P(x, y1, 2, 2, Math.cos(a) > 0 ? '#8cffcf' : '#3fae8c'); P(x, y2, 2, 2, Math.cos(a) > 0 ? '#2f8f9f' : '#7fe9ff'); } P(118, 80, 10, 3, '#33466a'); P(112, 83, 22, 2, '#33466a');
    // pelayan LED kanan
    P(196, 30, 36, 67, '#111d36'); P(198, 32, 32, 63, '#1b2c50'); for (let j = 0; j < 8; j++) { P(200, 34 + j * 7.6, 28, 6, '#0d1830'); for (let i = 0; i < 6; i++) { const v = Math.sin(TAU * (Math.floor(t * 20) / 20 * 2 + i * 0.19 + j * 0.31)); P(202 + i * 3, 36 + j * 7.6, 2, 2, v > 0.2 ? (i % 3 === 0 ? '#ff7f6b' : '#6bffb0') : '#1f3a52'); } P(222, 36 + j * 7.6, 4, 2, '#4f6a96'); }
    // meja
    P(4, 85, 186, 4, '#dbe7f2'); P(4, 89, 186, 2, '#93a9c4'); P(8, 91, 4, 26, '#6f86a6'); P(182, 91, 4, 26, '#6f86a6'); P(60, 91, 40, 20, '#4a6288'); P(62, 93, 36, 8, '#5f7aa4'); P(62, 102, 36, 8, '#5f7aa4'); P(77, 96, 6, 1, '#dbe7f2'); P(77, 105, 6, 1, '#dbe7f2');
    // kelalang mendidih atas pemanas
    P(22, 80, 22, 5, '#33466a'); P(24, 82, 18, 1, q(12) % 2 ? '#ff9f5a' : '#ff6f4a'); S(['....wwww....', '....w..w....', '....w..w....', '....w..w....', '...ww..ww...', '...w....w...', '..w......w..', '..wggggggw..', '.wggggggggw.', '.wggggggggw.', 'wggggggggggw', 'wggggggggggw', 'wwwwwwwwwwww'], 27, 67, {w: '#e6f7ff', g: '#5fe08a'}); for (let i = 0; i < 6; i++) { const u = (t * 4 + i / 6) % 1; P(30 + ((i * 5) % 7), 78 - u * 6, 1, 1, '#d5ffe0'); } for (let i = 0; i < 5; i++) { const u = (t * 3 + i / 5) % 1, s = u < 0.5 ? 2 : 3; if (u < 0.86) P(31 + 2 * Math.sin(u * 7 + i) + (i % 2), 65 - u * 24, s, s, u < 0.5 ? '#a8e6bc' : '#6f9fb0'); }
    // rak tiub
    P(50, 76, 24, 2, '#a86f45'); P(50, 83, 24, 2, '#8a5a3c'); ['#ff7f6b', '#ffd86b', '#7fd0ff', '#b58cff'].forEach((c, i) => { const h = 6 + Math.round(3 * Math.sin(TAU * (t * 2 + i / 4))); P(52 + i * 6, 68, 3, 16, '#d8f0ff'); P(52 + i * 6, 84 - h, 3, h, c); });
    // mikroskop
    S(['...ddd......', '...dwd......', '....ddd.....', '.....ddd....', '......wwd...', '.......wwd..', '.....d..ww..', '....ddd..ww.', '.....d...ww.', '..bbbbbb.ww.', '....y....ww.', '...dddddwww.', '.wwwwwwwwww.', 'wwwwwwwwwwww'], 80, 71, {d: '#33466a', w: '#f0f6ff', b: '#5f7aa4', y: q(8) % 2 ? '#fff6a8' : '#ffd86b'});
    // centrifuge kecil
    P(150, 72, 26, 13, '#f0f6ff'); P(150, 82, 26, 3, '#a9bcd4'); P(153, 69, 20, 3, '#7fd0ff'); P(155, 76, 8, 4, '#0d2b2a'); P(156 + (q(24) % 3) * 2, 77, 2, 2, '#8cffcf'); P(168, 76, 4, 4, '#ff7f6b'); P(168 + (q(16) % 2), 70, 2, 1, '#fff');
    // robot kecil lalu di lantai: pergi balik
    const u = t < 0.5 ? t * 2 : 2 - t * 2, e = u * u * (3 - 2 * u), rx = 26 + e * 140, dr = t < 0.5 ? 1 : -1, b = q(20) % 2; P(rx - 9, 127, 20, 2, '#1c3f42'); P(rx - 8, 109 + b, 17, 14, '#f0f6ff'); P(rx - 8, 120 + b, 17, 3, '#a9bcd4'); P(rx - 5 + dr, 112 + b, 11, 5, '#0a1426'); if (q(10) % 7 !== 3) { P(rx - 3 + dr * 2, 113 + b, 2, 3, '#7fe9ff'); P(rx + 2 + dr * 2, 113 + b, 2, 3, '#7fe9ff'); } P(rx, 105 + b, 1, 4, '#33466a'); P(rx - 1, 103 + b, 3, 2, q(8) % 2 ? '#ff7f6b' : '#ffd86b'); P(rx - 7, 123, 4, 4, '#33466a'); P(rx + 4, 123, 4, 4, '#33466a'); P(rx - 6 + (q(24) % 2), 124, 1, 1, '#fff'); P(rx + 5 + (q(24) % 2), 124, 1, 1, '#fff'); P(rx + dr * 10, 117, 4, 1, '#a9bcd4'); P(rx + dr * 11, 111, 3, 6, '#d8f0ff'); P(rx + dr * 11, 114, 3, 3, '#5fe08a');
    // lampu siling + cahaya
    P(110, 0, 50, 3, '#dbe7f2'); P(114, 3, 42, 1, '#fffbe0'); g.fillStyle = 'rgba(255,251,224,.05)'; for (let i = 0; i < 20; i++) g.fillRect(114 - i * 2, 4 + i * 4, 42 + i * 4, 4);
    // pokok pasu
    P(218, 118, 14, 11, '#c96f4a'); P(217, 116, 16, 3, '#e08a5f'); [[222, 104, 3, 12], [226, 100, 3, 16], [218, 108, 3, 8], [230, 106, 3, 10]].forEach(([x, y, w, h], i) => P(x + Math.round(Math.sin(TAU * (t + i * 0.2)) * 0.6), y, w, h, i % 2 ? '#3fae6b' : '#2f8a55'));
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
void TAU;
