import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Pixel art grid 8px pada kanvas 240x135: putter mengetuk, bola masuk, bendera naik, bintang meletus. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const S = 8, NW = 240, NH = 135;
const TREE = ['....11....', '...1221...', '..122221..', '.12222231.', '1222222331', '1222223331', '.12233331.', '..111111..', '....44....', '....45....', '....45....'];
const CLD = ['.....1111.......', '...11222211.....', '..1222222221111.', '.122222222222221', '1222222222222222', '.33333333333333.'];

export const P0092PixelPutt: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#6fc7f0'}}>
      <Cv d={(c) => {
        const st = Math.floor(fr(t) * 120) / 120, u = fr(st + 0.45), px = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * S, Math.round(y) * S, w * S, h * S); }, spr = (m: string[], x: number, y: number, p: Record<string, string>) => m.forEach((row, j) => [...row].forEach((q, i) => p[q] && px(x + i, y + j, 1, 1, p[q])));
        ['#4fa8e8', '#63b8f0', '#7cc8f4', '#9ad8f6', '#bce8f4', '#def5ee'].forEach((f, i) => px(0, i * 15, NW, 15, f)); px(184, 14, 20, 20, '#fff3b0'); px(188, 10, 12, 28, '#fff3b0'); px(180, 18, 28, 12, '#fff3b0'); px(188, 16, 12, 16, '#ffe066');
        for (const [p, y] of [[0, 18], [0.35, 34], [0.7, 10]]) { const x = Math.floor(fr(p + st) * 272) - 16; spr(CLD, x, y, {1: '#ffffff', 2: '#ffffff', 3: '#c3e6f4'}); }
        for (let x = 0; x < NW; x++) { const h = Math.round(9 + 6 * Math.sin(x / 19) + 4 * Math.sin(x / 7.5)); px(x, 90 - h, 1, h, '#5fb88a'); px(x, 90 - h, 1, 2, '#7fd0a0'); } for (let i = 0; i < 11; i++) spr(TREE, i * 23 + (i % 3) * 3 - 4, 78 - (i % 2) * 2, {1: '#1f6b45', 2: '#43b05c', 3: '#2c8a4c', 4: '#7a4a2c', 5: '#5a3420'});
        px(0, 88, NW, 47, '#4fb84f'); for (let i = 0; i < 15; i++) px(i * 16, 88, 8, 47, '#5fc85a'); px(0, 88, NW, 2, '#8fe87a'); px(0, 116, NW, 19, '#a8683c'); for (let i = 0; i < 60; i++) px((i * 37) % NW, 118 + ((i * 13) % 16), 2, 1, i % 2 ? '#c98a54' : '#7a4a2c'); for (let i = 0; i < 48; i++) px(i * 5, 115, 3, 2 + (i % 3), '#3f9f45');
        px(168, 104, 12, 2, '#123a24'); px(167, 103, 1, 2, '#fff'); px(180, 103, 1, 2, '#fff'); const up = Math.round(26 * ss(0.56, 0.68, u) * (1 - ss(0.94, 1, u))), fy = 76 - up; px(173, 36, 2, 69, '#f4f4f4'); px(174, 36, 1, 69, '#b9c3cc'); const w = Math.floor(st * 16) % 2; px(175, fy, 14, 9, '#e8402f'); px(175, fy, 14, 3, '#ff6b55'); px(189, fy + 1 + w, 4, 7, '#e8402f'); px(175, fy + 8, 14, 1, '#a82a22');
        const a = u < 0.1 ? -6 * (u / 0.1) : u < 0.14 ? lp(-6, 4, (u - 0.1) / 0.04) : 4 * (1 - ss(0.3, 0.5, u)), hx = 52 + Math.round(a); px(hx - 2, 100, 9, 4, '#7a828c'); px(hx - 2, 100, 9, 1, '#c3cbd4'); for (let i = 0; i < 48; i++) px(Math.round(lp(54, hx, i / 48)) + 1, 52 + i, 1, 1, i < 14 ? '#2c2f3a' : '#d9dfe6');
        const k = cl((u - 0.13) / 0.4), bx = Math.round(lp(61, 172, 1 - (1 - k) ** 1.7)), by = u > 0.53 ? 101 + Math.round(ss(0.53, 0.57, u) * 6) : 100; if (u < 0.555) { px(bx, by - 1, 4, 6, '#ffffff'); px(bx - 1, by, 6, 4, '#ffffff'); px(bx, by + 4, 4, 1, '#b9c9d4'); px(bx + 3 - (Math.floor(k * 30) % 3), by + 1, 1, 1, '#9fb3c0'); px(bx, by + 5, 5, 1, '#2f8a3f'); } if (u > 0.96) { px(61, 99, 4, 6, '#ffffff'); px(60, 100, 6, 4, '#ffffff'); px(61, 104, 4, 1, '#b9c9d4'); }
        for (let i = 0; i < 14; i++) { const q = (u - 0.58) / 0.3, g = (i / 14) * TAU; if (q > 0 && q < 1) { const x = 174 + Math.cos(g) * 40 * q, y = 92 + Math.sin(g) * 34 * q - 14 * q, f = ['#ffe14a', '#ffffff', '#ff8ad0', '#7fe8ff'][i % 4]; px(x, y - 1, 1, 3, f); px(x - 1, y, 3, 1, f); } } for (let i = 0; i < 9; i++) { const on = Math.floor(st * 24 + i) % 6; if (on < 2) px(12 + i * 26, 106 + (i % 3) * 2, 1, 2, '#c8ffb0'); }
      }} />
    </AbsoluteFill>
  );
};
