import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Kanvas piksel 8 px: empat lapisan parallax dengan ulangan lebar penuh, kereta golf melantun, bendera tiga bingkai. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
const PX = 8, GW = 240, GH = 135;

export const P0184PixelLinks: React.FC = () => {
  const t = useT();
  const F = Math.floor(t * 600), fr3 = Math.floor(F / 10) % 3;
  return (
    <AbsoluteFill style={{background: '#7cc8f8'}}>
      <Cv d={(c) => {
        const p = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * PX, Math.round(y) * PX, Math.round(w) * PX, Math.round(h) * PX); }, L = (n: number, per: number) => Math.floor(t * n * per);
        ['#5fb4f0', '#70c0f5', '#84cdf9', '#9cdafb', '#b9e7fc', '#d6f2fb'].forEach((k, i) => p(0, i * 15, GW, 15, k)); p(190, 14, 18, 18, '#fff3a8'); p(188, 17, 22, 12, '#fff3a8'); p(193, 12, 12, 22, '#fff3a8'); p(193, 17, 12, 12, '#ffe15a');
        const s1 = L(1, 240); for (let k = 0; k < 2; k++) for (const [x, y, w] of [[20, 20, 26], [88, 34, 20], [150, 12, 30], [205, 44, 18]]) { const X = x - s1 + k * 240; p(X, y, w, 5, '#fff'); p(X + 4, y - 3, w - 10, 3, '#fff'); p(X + 8, y - 5, w - 18, 2, '#fff'); p(X + 2, y + 5, w - 6, 1, '#cfe8f5'); }
        for (let x = 0; x < GW; x++) { const X = x + s1, h = Math.round((14 * Math.sin((TAU * X * 2) / 240) + 8 * Math.sin((TAU * X * 5) / 240 + 1)) / 2) * 2; p(x, 66 - h, 1, 60, '#8fb5e0'); if (h > 12) p(x, 66 - h, 1, 3, '#f4faff'); } const s2 = L(2, 240); for (let x = 0; x < GW; x++) { const X = x + s2, h = Math.round(7 * Math.sin((TAU * X * 3) / 240) + 4 * Math.sin((TAU * X * 7) / 240)); p(x, 84 - h, 1, 50, '#4fa868'); p(x, 84 - h, 1, 2, '#7cd088'); }
        const tree = (X: number, y: number, k: number) => { if (k) { p(X + 6, y - 6, 3, 6, '#8a5a34'); for (let i = 0; i < 5; i++) { p(X + 6 - i * 1.4, y - 26 + i * 4, 3 + i * 2.8, 4, i % 2 ? '#1f7a48' : '#2f9a58'); } } else { p(X + 6, y - 9, 3, 9, '#8a5a34'); p(X + 1, y - 22, 13, 12, '#3aa84f'); p(X - 1, y - 19, 17, 7, '#3aa84f'); p(X + 3, y - 24, 9, 3, '#3aa84f'); p(X + 3, y - 21, 4, 3, '#8fe07a'); p(X + 8, y - 13, 6, 3, '#257a3a'); } };
        const s3 = L(3, 240); for (let k = 0; k < 2; k++) for (const [x, q] of [[10, 0], [34, 1], [52, 0], [96, 1], [112, 1], [150, 0], [186, 1], [214, 0]]) tree(x - (s3 % 240) + k * 240, 100, q);
        p(0, 100, GW, 35, '#6fc84a'); p(0, 100, GW, 2, '#a5ee6a'); const s4 = L(5, 240) % 240; for (let k = -1; k < 2; k++) { const o = k * 240 - s4 + 240 * 0; for (let i = 0; i < 15; i++) { p(o + i * 16, 104, 8, 8, '#7cd655'); p(o + i * 16 + 8, 112, 8, 8, '#7cd655'); } p(o + 60, 103, 44, 7, '#4fb4f0'); p(o + 64, 102, 36, 9, '#4fb4f0'); p(o + 70, 105, 12, 1, '#d6f4ff'); p(o + 84, 107, 9, 1, '#d6f4ff'); p(o + 176, 103, 34, 6, '#ffe6a0'); p(o + 180, 102, 26, 8, '#ffe6a0'); p(o + 184, 104, 3, 1, '#d9b56a'); p(o + 194, 106, 3, 1, '#d9b56a'); for (const fx of [140, 22]) { p(o + fx, 70, 1, 33, '#fff'); p(o + fx - 4, 102, 9, 2, '#3f8a34'); const q = [[0, 0, 0], [0, 1, 1], [1, 0, -1]][fr3]; p(o + fx + 1, 70, 5, 8, '#f0442e'); p(o + fx + 6, 71 + q[0], 5, 6, '#f0442e'); p(o + fx + 11, 73 + q[1], 3, 3, '#f0442e'); p(o + fx + 2, 71, 3, 2, '#ff8a70'); } }
        const by = Math.floor(F / 12) % 2, cx = 96, cy = 96 - by; p(cx - 2, 124, 46, 2, '#4f9a34'); p(cx, cy + 14, 42, 9, '#ffffff'); p(cx + 26, cy + 10, 16, 5, '#ffffff'); p(cx + 40, cy + 15, 3, 6, '#dfe6ee'); p(cx, cy + 20, 42, 3, '#2f6fe0'); p(cx + 8, cy + 9, 12, 5, '#8a5a34'); p(cx + 6, cy + 1, 3, 13, '#8a5a34'); p(cx - 1, cy - 11, 38, 3, '#ffffff'); p(cx - 1, cy - 8, 38, 1, '#b9c6d6'); p(cx + 1, cy - 8, 2, 22, '#3a4658'); p(cx + 33, cy - 8, 2, 18, '#3a4658'); p(cx + 24, cy + 6, 2, 5, '#3a4658'); p(cx + 22, cy + 5, 5, 1, '#3a4658'); p(cx - 6, cy + 2, 7, 18, '#f0442e'); p(cx - 6, cy + 9, 7, 2, '#ffd23f'); for (let i = 0; i < 3; i++) { p(cx - 6 + i * 3, cy - 7 - (i % 2) * 2, 1, 10, '#c9d3dd'); p(cx - 7 + i * 3, cy - 9 - (i % 2) * 2, 3, 2, '#3a4658'); } p(cx + 39, cy + 16, 3, 2, '#ffe15a');
        for (const wx of [cx + 4, cx + 30]) { p(wx, 115, 9, 9, '#2a2f3a'); p(wx + 1, 114, 7, 11, '#2a2f3a'); p(wx + 3, 117, 3, 3, '#c9d3dd'); const q = Math.floor(F / 6) % 4; p(wx + [2, 6, 6, 2][q], [116, 116, 121, 121][q], 1, 1, '#fff'); } for (let i = 0; i < 4; i++) { const u = fr(t * 15 + i / 4); p(cx - 8 - u * 16, 120 - u * 7 - (i % 2) * 2, 3 - u * 2 + 1, 3 - u * 2 + 1, '#e9f5d0'); }
        for (let k = -1; k < 2; k++) { const o = k * 240 - (L(7, 240) % 240); for (let i = 0; i < 20; i++) { const x = o + i * 12 + ((i * 7) % 5); p(x, 131 - (i % 3), 1, 6, '#3f9a34'); p(x + 2, 129 + (i % 2), 1, 7, '#57b53f'); if (i % 4 === 0) { p(x + 5, 128, 3, 3, i % 8 ? '#ff8fc0' : '#fff'); p(x + 6, 129, 1, 1, '#ffd23f'); p(x + 6, 131, 1, 4, '#3f9a34'); } } }
      }} />
    </AbsoluteFill>
  );
};
