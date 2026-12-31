import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pixel art: bilik arkib hangat, siling bocor menitiskan data ke baldi sementara kucing tidur. 240x135 petak. */
const PW = 240, PH = 135;
const C = {bg: '#3a2a3f', w1: '#4b3650', w2: '#55405a', fl: '#7a4a35', fl2: '#8f5a3e', sh: '#5b3527', sh2: '#3a2220', b1: '#d98a3d', b2: '#c4512e', b3: '#e9b85a', b4: '#4f8a8b', b5: '#7aa35c', cr: '#f6e4bd', cy: '#6fe0df', cy2: '#b9fff6', dk: '#231823', gr: '#8b93a5', gr2: '#c4ccd8', gd: '#ffd977', or: '#e8843c', wd: '#a8683f'};
const R = mulberry32(233);
const BOX = Array.from({length: 3}, (_, r) => { const o: {x: number; w: number; h: number; c: string}[] = []; let x = 4; while (x < 86) { const w = 7 + Math.floor(R() * 9); o.push({x, w: Math.min(w, 90 - x), h: 12 + Math.floor(R() * 7), c: [C.b1, C.b2, C.b3, C.b4, C.b5][Math.floor(R() * 5)]}); x += w + 1; } return o; });
const DOTS = Array.from({length: 26}, () => ({x: Math.floor(R() * 150) + 85, y: Math.floor(R() * 90) + 5, p: R()}));

export const Y233PixelCeilingDrip: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), q = Math.floor(t * 120) / 120; // 12 fps gerak piksel
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.imageSmoothingEnabled = false;
    const r = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const S = (k: number, p = 0) => Math.sin(6.28318 * (k * q + p));
    r(0, 0, PW, PH, C.w1);
    for (let y = 0; y < 100; y += 10) for (let x = (y / 10) % 2 ? -8 : 0; x < PW; x += 16) r(x, y, 15, 9, (x * 7 + y * 3) % 5 < 2 ? C.w2 : C.w1);
    r(0, 0, PW, 5, C.sh2); r(0, 5, PW, 1, C.sh); for (let x = 20; x < PW; x += 44) r(x, 0, 5, 9, C.sh2);
    // tingkap malam
    r(104, 22, 34, 34, C.sh2); r(106, 24, 30, 30, '#1d2550'); for (const [x, y, p] of [[110, 28, 0], [120, 34, 0.3], [130, 27, 0.6], [115, 43, 0.8], [128, 46, 0.45]]) r(x, y, 1, 1, S(2, p) > 0 ? '#fff' : '#6b78b8'); r(124, 37, 6, 6, C.cr); r(122, 36, 5, 5, '#1d2550'); r(120, 24, 2, 30, C.sh2); r(106, 38, 30, 2, C.sh2); r(102, 56, 38, 3, C.wd);
    // lantai
    r(0, 100, PW, 35, C.fl); for (let y = 100; y < 135; y += 7) { r(0, y, PW, 1, C.sh); for (let x = (y * 5) % 34; x < PW; x += 34) r(x, y, 1, 7, C.sh); } for (let i = 0; i < 20; i++) r((i * 37) % PW, 103 + ((i * 11) % 28), 6, 1, C.fl2);
    // rak
    r(2, 14, 92, 90, C.sh); r(4, 16, 88, 86, C.sh2); [44, 73, 102].forEach((y, k) => { BOX[k].forEach((b) => { r(b.x, y - b.h, b.w, b.h, b.c); r(b.x, y - b.h, b.w, 1, C.cr); r(b.x + b.w - 1, y - b.h, 1, b.h, C.dk); r(b.x + 2, y - b.h + 4, Math.max(2, b.w - 5), 3, C.cr); }); r(2, y, 92, 3, C.wd); r(2, y + 2, 92, 1, C.sh); });
    // lampu ayun kecil + cahaya
    const lx = 190 + Math.round(S(1) * 3); g.globalAlpha = 0.1; for (let i = 0; i < 8; i++) { r(lx - 9 - i * 5, 40 + i * 8, 19 + i * 10, 8, C.gd); } g.globalAlpha = 1;
    for (let y = 5; y < 30; y++) r(190 + Math.round((S(1) * 3 * (y - 5)) / 25), y, 1, 1, C.dk); r(lx - 3, 29, 7, 2, C.b2); r(lx - 6, 31, 13, 3, C.b2); r(lx - 8, 34, 17, 3, C.or); r(lx - 3, 37, 7, 2, '#fff6c8');
    // meja + kucing
    r(172, 88, 52, 4, C.wd); r(172, 92, 52, 1, C.sh); r(175, 93, 4, 20, C.sh); r(217, 93, 4, 20, C.sh); const br = S(3) > 0 ? 1 : 0;
    r(184, 82 - br, 22, 6 + br, C.or); r(187, 80 - br, 16, 3, C.or); for (const x of [189, 193, 197]) r(x, 80 - br, 2, 3, C.b2); r(203, 79, 9, 8, C.or); r(203, 77, 2, 3, C.or); r(210, 77, 2, 3, C.or); r(205, 83, 2, 1, C.dk); r(209, 83, 2, 1, C.dk); r(207, 85, 2, 1, C.b2); r(204, 86, 7, 2, C.cr);
    const tl = [[183, 86], [181, 87], [179, 88], [177, 89], [176, 91 + Math.round(S(2))], [175, 93 + Math.round(S(2) * 1.6)]]; tl.forEach(([x, y]) => r(x, y, 3, 2, C.or));
    const z = (q * 4) % 1; r(214 + z * 6, 74 - z * 16, 2, 2, z < 0.85 ? C.cr : C.w1);
    // siling retak + lopak basah
    r(140, 5, 26, 3, '#2d4a5c'); r(144, 8, 18, 2, '#2d4a5c'); r(148, 10, 10, 1, '#2d4a5c'); r(147, 3, 1, 5, C.dk); r(152, 2, 1, 7, C.dk); r(158, 4, 1, 4, C.dk); r(150, 6, 6, 2, C.cy);
    // titisan
    const drop = (x: number, ph: number, k: number, y1: number) => { const u = (q * k + ph) % 1; if (u < 0.35) { const s = Math.floor(u / 0.12); r(x - (s > 1 ? 1 : 0), 10, 1 + (s > 0 ? 1 : 0) + (s > 1 ? 1 : 0), 2 + s, C.cy); } else if (u < 0.75) { const v = (u - 0.35) / 0.4, y = 13 + (y1 - 13) * v * v; r(x - 1, y, 3, 4, C.cy); r(x, y - 1, 1, 1, C.cy); r(x - 1, y + 1, 1, 1, C.cy2); } else { const v = (u - 0.75) / 0.25; for (const d of [-1, 1]) { r(x + d * (3 + v * 9), y1 - Math.sin(v * 3.14) * 9, 2, 2, C.cy2); r(x + d * (1 + v * 4), y1 - Math.sin(v * 3.14) * 13, 1, 1, C.cy2); } } };
    // baldi
    g.globalAlpha = 0.35; r(136, 118, 36, 3, C.dk); g.globalAlpha = 1;
    for (let i = 0; i < 20; i++) { const w = 13 - Math.floor(i / 5); r(153 - w, 98 + i, w * 2, 1, C.gr); r(153 - w, 98 + i, 4, 1, C.gr2); r(153 + w - 4, 98 + i, 4, 1, '#5d6478'); } r(139, 96, 29, 3, C.gr2); r(141, 97, 25, 2, C.cy); for (let i = 0; i < 4; i++) r(142 + ((i * 7 + Math.floor(q * 22)) % 22), 97, 3, 1, C.cy2); r(140, 106, 25, 1, '#5d6478');
    drop(153, 0, 5, 95); drop(147, 0.4, 5, 95); drop(159, 0.72, 5, 95);
    // kotak atas lantai + helaian
    r(98, 102, 26, 16, C.b1); r(96, 99, 30, 5, C.b3); r(106, 107, 10, 2, C.dk); r(101, 95, 8, 4, C.cr); r(111, 94, 9, 5, C.cr); r(103, 97, 4, 1, C.b4); r(113, 96, 5, 1, C.b2); r(178, 122, 12, 7, C.cr); r(180, 124, 8, 1, C.b4); r(180, 126, 5, 1, C.b2);
    r(212, 108, 16, 14, C.b4); r(211, 106, 18, 3, C.cy); r(217, 112, 6, 2, C.dk);
    DOTS.forEach((d) => { if (S(2, d.p) > 0.55) { g.globalAlpha = 0.5; r(d.x, d.y + Math.round(S(1, d.p) * 2), 1, 1, C.gd); g.globalAlpha = 1; } });
  }, [q]);
  return <AbsoluteFill style={{background: C.bg}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
