import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, useT, W, H} from '../lib';

/** Pixel art 384×216: cangkuk kren menyusun krat sayur atas palet, sawat membawa palet penuh pergi; dok waktu malam. */
const PW = 384, PH = 216, sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
const VEG = [['#e2483a', '#ff8a6a'], ['#f29a2e', '#ffd070'], ['#5cb356', '#a6e27a'], ['#a35bc4', '#d79af0'], ['#f2d64a', '#fff3a0'], ['#e2483a', '#ff8a6a']];
const R = mulberry32(482), STAR = Array.from({length: 70}, () => [Math.floor(R() * PW), Math.floor(R() * 96), R(), 1 + Math.floor(R() * 3)]), WIN = Array.from({length: 90}, () => [R(), 1 + Math.floor(R() * 2), R()]);
const SLOT: [number, number][] = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];
const PX = 214, GY = 178, CWD = 26, CHT = 19;

export const F482CratePixel: React.FC = () => {
  const t = (useT() + 0.7) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; const r = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    ['#1a1240', '#241850', '#321f63', '#452a78', '#5e3789', '#7d4793', '#a05a95'].forEach((f, i) => { r(0, i * 20, PW, 21, f); for (let x = 0; x < PW; x += 2) r(x + (i % 2), i * 20 - 1, 1, 1, f); }); r(0, 140, PW, 80, '#c97394');
    for (const [x, y, p, k] of STAR) { const b = Math.sin(6.2832 * (k * t + p)); if (b > -0.4) r(x, y, 1, 1, b > 0.5 ? '#fff6d8' : '#a99ad6'); if (b > 0.93) { r(x - 1, y, 3, 1, '#d9ceff'); r(x, y - 1, 1, 3, '#d9ceff'); } }
    // bandar jauh
    let q = 0; for (let i = 0; i < 17; i++) { const h = 22 + ((i * 37) % 38), x = i * 24 - 6; r(x, 150 - h, 21, h + 20, i % 2 ? '#3a2468' : '#46307a'); for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(h / 9); b++) { const w = WIN[q++ % 90]; r(x + 3 + a * 6, 153 - h + b * 8, 3, 4, w[0] > 0.45 && Math.sin(6.2832 * (w[1] * t + w[2])) > -0.75 ? '#ffd27a' : '#2b1a54'); } }
    // gudang kiri
    r(0, 92, 118, 90, '#2a1c4e'); r(0, 86, 124, 8, '#5a3f94'); r(0, 86, 124, 2, '#8d6cd0'); for (let i = 0; i < 15; i++) r(i * 8, 96, 1, 84, '#352560');
    [[12, '#ffb347'], [66, '#ffb347']].forEach(([x, f], i) => { r(x as number, 118, 42, 62, '#160e30'); r((x as number) + 2, 120, 38, 60, '#3d2a16'); r((x as number) + 2, 132, 38, 48, f as string); r((x as number) + 2, 120, 38, 12, '#6f5f8f'); for (let j = 0; j < 4; j++) r((x as number) + 2, 121 + j * 3, 38, 1, '#8f7fb0'); [0, 1, 2].forEach((j) => { r((x as number) + 5 + j * 12, 168, 10, 10, '#a3602c'); r((x as number) + 5 + j * 12, 168, 10, 2, VEG[(i * 3 + j) % 5][0]); r((x as number) + 5 + j * 12, 172, 10, 1, '#6b3a18'); }); });
    // lampu dok
    for (const x of [60, 346]) { r(x, 100 - (x > 200 ? 10 : 0), 2, x > 200 ? 90 : 10, '#120b28'); r(x - 5, 98 - (x > 200 ? 10 : 0), 12, 3, '#120b28'); r(x - 4, 101 - (x > 200 ? 10 : 0), 10, 2, '#fff3b0'); c.globalAlpha = 0.1 + 0.02 * Math.round(Math.sin(6.2832 * t * 3)); for (let j = 0; j < 38; j++) r(x - 5 - j / 2, 103 + j * 2 - (x > 200 ? 10 : 0), 12 + j, 2, '#fff3b0'); c.globalAlpha = 1; }
    // lantai + sawat
    r(0, GY + 2, PW, 40, '#2c1d4c'); r(0, GY + 2, PW, 2, '#7a5bb8'); for (let i = 0; i < 24; i++) r(i * 17 + 4, GY + 14 + ((i * 7) % 16), 8, 1, '#3d2a66');
    const k = t * 7.2, idx = Math.min(5, Math.floor(k)), u = k < 6 ? k - idx : 1, out = sm((k - 6) / 1.2) * 200, bx = Math.round(out);
    r(128, GY - 4, 256, 7, '#120b28'); r(128, GY - 4, 256, 2, '#6f86a8'); for (let i = 0; i < 34; i++) r(128 + ((i * 8 + bx) % 256), GY - 2, 4, 2, '#3f5372'); for (let i = 0; i < 8; i++) { r(134 + i * 33, GY + 3, 4, 8, '#120b28'); }
    const crate = (x: number, y: number, v: number) => { r(x + 2, y - 4, CWD - 6, 5, VEG[v][0]); for (let j = 0; j < 4; j++) { r(x + 3 + j * 5, y - 6, 4, 3, VEG[v][0]); r(x + 4 + j * 5, y - 6, 1, 1, VEG[v][1]); } r(x, y, CWD - 1, CHT - 6, '#c77d3b'); r(x, y, CWD - 1, 2, '#f0b06a'); r(x, y + 5, CWD - 1, 1, '#7a4218'); r(x, y + 9, CWD - 1, 1, '#7a4218'); r(x, y, 2, CHT - 6, '#8d5222'); r(x + CWD - 3, y, 2, CHT - 6, '#8d5222'); r(x + 11, y + 6, 3, 2, '#fff3d0'); };
    const pal = (x: number, n: number) => { r(x - 2, GY - 9, 84, 2, '#d99a5a'); for (const j of [0, 38, 76]) r(x - 1 + j, GY - 7, 6, 3, '#8d5222'); SLOT.slice(0, n).forEach(([a, b], i) => crate(x + a * 27, GY - 22 - b * CHT, i)); };
    const drop = 0.58, set = k >= 6 ? 6 : idx + (u >= drop ? 1 : 0);
    c.save(); c.beginPath(); c.rect(126, 0, 300, PH); c.clip(); pal(PX + bx, set); pal(PX - 200 + bx, 0); c.restore();
    r(100, GY - 22, 28, 26, '#1f143c'); r(100, GY - 24, 30, 3, '#8d6cd0'); r(104, GY - 18, 20, 18, '#0d0820'); // rumah sawat menutup palet masuk
    // kren
    r(128, 26, 256, 7, '#120b28'); r(128, 26, 256, 2, '#ffb347'); for (let i = 0; i < 32; i++) { r(130 + i * 8, 28, 3, 3, i % 2 ? '#ffb347' : '#4a2f1a'); }
    for (const x of [134, 374]) { r(x, 33, 7, GY - 34, '#120b28'); r(x, 33, 2, GY - 34, '#ffb347'); for (let j = 0; j < 15; j++) r(x + 2, 40 + j * 9, 5, 1, '#6b4a24'); }
    const s = k < 6 ? SLOT[idx] : SLOT[0], sp = (i: number) => PX + SLOT[i % 6][0] * 27 + 12, home = 158;
    const tgt = sp(idx), low = GY - 22 - s[1] * CHT - 12, up = 48;
    const mv = k < 6 ? (u < 0.28 ? home + (tgt - home) * sm(u / 0.28) : u < 0.76 ? tgt : tgt + (home - tgt) * sm((u - 0.76) / 0.24)) : home;
    const hy = k < 6 ? up + (low - up) * (sm((u - 0.28) / 0.28) - sm((u - 0.6) / 0.18)) : up, X = Math.round(mv), Y = Math.round(hy);
    r(X - 8, 31, 17, 5, '#e2483a'); r(X - 8, 31, 17, 1, '#ff8a6a'); r(X - 6, 36, 3, 2, '#120b28'); r(X + 4, 36, 3, 2, '#120b28'); for (let y = 37; y < Y; y++) r(X, y, 1, 1, y % 2 ? '#d9ceff' : '#6f5f9f');
    r(X - 2, Y, 5, 3, '#ffb347'); r(X - 12, Y + 3, 25, 2, '#ffd27a'); r(X - 12, Y + 5, 2, 5, '#ffb347'); r(X + 11, Y + 5, 2, 5, '#ffb347');
    if (k < 6 && u < drop) crate(X - 12, Y + 12, idx); else if (k >= 6 || u > 0.85) { /* krat baru muncul dari pelongsor semasa balik */ }
    if (k < 6 && u > drop && u < drop + 0.1) for (const d of [-1, 1]) for (let j = 0; j < 3; j++) r(tgt + d * (14 + j * 3 + (u - drop) * 40), GY - 10 - s[1] * CHT - j * 2, 2, 2, '#d9ceff');
    // menara pemuat: krat baru diambil di dalam
    r(141, 38, 36, 50, '#120b28'); r(142, 38, 34, 49, '#3b2a72'); r(142, 38, 34, 2, '#8d6cd0'); r(142, 38, 2, 49, '#5a3f94'); for (let i = 0; i < 6; i++) r(146, 46 + i * 5, 26, 2, '#2a1c4e'); r(146, 78, 26, 5, '#ffb347'); for (let i = 0; i < 4; i++) r(147 + i * 7, 78, 3, 5, '#120b28'); r(156, 41, 6, 3, u < 0.3 && k < 6 ? '#7dff9a' : '#e2483a'); r(150, 34, 2, 4, '#120b28'); r(166, 34, 2, 4, '#120b28');
    // tangki air hujan & tong tepi
    r(352, GY - 14, 14, 16, '#2f6f7a'); r(352, GY - 14, 14, 2, '#7fd0d0'); r(352, GY - 8, 14, 1, '#1a4450'); r(368, GY - 20, 14, 22, '#a3602c'); r(368, GY - 20, 14, 2, '#f0b06a'); r(368, GY - 10, 14, 1, '#6b3a18');
  });
  return <AbsoluteFill style={{background: '#1a1240'}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
