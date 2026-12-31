import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT} from '../lib';

/** Pixel art: kursor melompat ke butang log masuk yang rupa-rupanya pintu perangkap. */
const PW = 320, PH = 180, S = 12;
const r0 = mulberry32(117);
const STARS = Array.from({length: 46}, () => [Math.floor(r0() * PW), Math.floor(r0() * 100), r0()]);
const CUR = ['X.......', 'XX......', 'XoX.....', 'XooX....', 'XoooX...', 'XooooX..', 'XoooooX.', 'XooooooX', 'XooooXXX', 'XoXooX..', 'XX.XooX.', 'X..XooX.', '....XX..'];
// lompatan: [x0, y0, x1, y1] kaki kursor
const HOPS = [[-14, 118, 34, 118], [34, 118, 78, 104], [78, 104, 122, 118], [122, 118, 166, 104], [166, 104, 222, 112]] as const;

export const Y117LoginTrapdoor: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(S, 0, 0, S, 0, 0);
    const R = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const bands = ['#10264a', '#12345c', '#14466e', '#17607f', '#1b7c8c'];
    bands.forEach((c, i) => R(0, i * 26, PW, 60, c));
    for (let i = 0; i < 5; i++) for (let x = i % 2; x < PW; x += 2) if (i) R(x, i * 26 - 1, 1, 1, bands[i]);
    STARS.forEach(([x, y, p]) => { const b = Math.sin(TAU * (t * 2 + p)); R(x, y, 1, 1, b > 0 ? '#ffffff' : '#5f9fc0'); if (b > 0.8) { R(x - 1, y, 3, 1, '#ffffff'); R(x, y - 1, 1, 3, '#ffffff'); } });
    // awan
    [[20, 26, 1], [150, 18, 1], [262, 40, 1]].forEach(([x, y]) => { const X = ((x + t * (PW + 60)) % (PW + 60)) - 50; [[0, 6, 40, 6], [6, 2, 24, 4], [12, -2, 12, 4]].forEach(([a, b, w, h]) => R(X + a, y + b, w, h, '#3f8ea6')); R(X + 6, y + 2, 20, 1, '#8fd4d8'); });
    // bangunan belakang
    for (let i = 0; i < 14; i++) { const h = 24 + ((i * 37) % 34); R(i * 24, 122 - h, 22, h + 10, '#123a58'); for (let k = 0; k < 6; k++) if ((i * 5 + k * 3) % 4 < 2) R(i * 24 + 4 + (k % 3) * 6, 122 - h + 6 + Math.floor(k / 3) * 8, 3, 4, (i + k) % 5 === Math.floor(t * 5 + 0.5) % 5 ? '#ffe07a' : '#2a6480'); }
    const block = (x: number, y: number, w: number, h: number) => { R(x, y, w, h, '#c22f7e'); R(x, y, w, 3, '#ff7fc0'); R(x, y + 3, w, 1, '#7c1a58'); for (let a = 0; a < w; a += 10) { R(x + a, y + 4, 1, h, '#8f2063'); R(x + a + 4, y + 7 + ((a * 3) % 5), 3, 2, '#e0529c'); } R(x, y + h - 2, w, 2, '#6b174b'); };
    const fallPit = [206, 238];
    block(0, 131, fallPit[0], 49); block(fallPit[1], 131, PW - fallPit[1], 49); R(fallPit[0], 131, 32, 49, '#22061c');
    for (let k = 0; k < 4; k++) { R(fallPit[0] + 2 + k * 8, 166, 5, 14, '#c9d6de'); R(fallPit[0] + 3 + k * 8, 160, 3, 6, '#ffffff'); R(fallPit[0] + 4 + k * 8, 157, 1, 3, '#ffffff'); }
    block(66, 117, 26, 9); block(154, 117, 26, 9);
    // tetingkap log masuk
    R(188, 34, 74, 64, '#0a1730'); R(186, 32, 74, 64, '#0a1730'); R(188, 34, 70, 60, '#eef6f2'); R(188, 34, 70, 9, '#17a2a6'); [191, 197, 203].forEach((x, i) => R(x, 37, 3, 3, ['#ff6b9f', '#ffe07a', '#fff'][i]));
    R(196, 49, 54, 9, '#0a1730'); R(197, 50, 52, 7, '#fff'); R(200, 53, 22, 2, '#7da5b5'); R(196, 63, 54, 9, '#0a1730'); R(197, 64, 52, 7, '#fff');
    for (let k = 0; k < 6; k++) if ((t * 14) % 7 > k) R(200 + k * 6, 66, 3, 3, '#0a1730');
    R(222, 97, 4, 3, '#0a1730'); [-1, 0, 1].forEach((k) => { const b = Math.floor((t * 20 + 0.5) % 4); R(222 - Math.abs(k) + (k + 1) * 2, 101 + b, 3, 2, '#ffe07a'); }); R(221, 104 + Math.floor((t * 20 + 0.5) % 4), 5, 1, '#ffe07a');
    // butang pintu perangkap
    const hopT = 0.105, T0 = 0.06, land = T0 + hopT * HOPS.length, op = Math.max(0, Math.min(1, (t - land - 0.05) / 0.035)) - Math.max(0, Math.min(1, (t - 0.86) / 0.05));
    const press = t > land && t < land + 0.05 ? 2 : 0;
    if (op < 0.35) { R(204, 123 + press, 36, 9, '#0a1730'); R(205, 124 + press, 34, 7, '#26c281'); R(205, 124 + press, 34, 2, '#8df0bd'); R(213, 127 + press, 18, 2, '#fff'); }
    else { const h = op > 0.7 ? 20 : 11; R(203, 128, 5, h, '#0a1730'); R(204, 129, 3, h - 2, '#26c281'); R(236, 128, 5, h, '#0a1730'); R(237, 129, 3, h - 2, '#26c281'); }
    // kursor
    let x = -30, y = 118, sq = 0;
    const k = (t - T0) / hopT;
    if (k >= 0 && k < HOPS.length) { const i = Math.floor(k), f = k - i, m = Math.max(0, (f - 0.2) / 0.8), [a, b, c, d] = HOPS[i]; x = a + (c - a) * m; y = b + (d - b) * m - Math.sin(Math.PI * m) * 26; sq = f < 0.2 ? 1 : 0; }
    else if (k >= HOPS.length) { const u = Math.max(0, t - land - 0.06); x = 222; y = 112 + press + u * u * 9000; sq = press ? 1 : 0; }
    if (y < 175) CUR.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') R(x - 3 + i, y + j + sq + (y > 118 ? 0 : 0), 1, 1, ch === 'X' ? '#0a1730' : '#ffffff'); }));
    if (y >= 126) { R(206, 149, 32, 31, '#22061c'); for (let q = 0; q < 4; q++) { R(208 + q * 8, 166, 5, 14, '#c9d6de'); R(209 + q * 8, 160, 3, 6, '#ffffff'); R(210 + q * 8, 157, 1, 3, '#ffffff'); } if (y < 150) CUR.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') R(219 + i, y + j, 1, 1, ch === 'X' ? '#0a1730' : '#fff'); })); }
    const boom = t - land - 0.12; if (boom > 0 && boom < 0.12) for (let q = 0; q < 12; q++) { const a = -Math.PI * (0.12 + (q / 11) * 0.76), d = 6 + boom * 330 * (0.6 + (q % 3) * 0.25); R(222 + Math.cos(a) * d, 142 + Math.sin(a) * d + boom * boom * 1800, 2, 2, q % 2 ? '#ffe07a' : '#ff7fc0'); }
  }, [t]);
  return <AbsoluteFill style={{background: '#10264a'}}><canvas ref={ref} width={PW * S} height={PH * S} style={{width: 1920, height: 1080, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
