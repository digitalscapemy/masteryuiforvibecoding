import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Pixel art: benteng batu dengan tiga meriam menembak barisan pepijat magenta di padang. 240x135 petak. */
const PW = 240, PH = 135, R = mulberry32(263);
const TUFT = Array.from({length: 60}, () => [Math.floor(R() * PW), 96 + Math.floor(R() * 38), Math.floor(R() * 3)]);
const STN = Array.from({length: 60}, (_, i) => R());
const BUG = ['0010000100', '0001001000', '0011111100', '0110110110', '1111111111', '1011111101', '1010000101', '0001001000'];
const BUG2 = ['0010000100', '1001001001', '1011111101', '1110110111', '1111111111', '0111111110', '0010000100', '0100000010'];
// 3 meriam, setiap satu menembak 2 kali; bola mengenai pepijat pada fasa tetap
const SHOT = Array.from({length: 6}, (_, i) => ({p: i / 6, c: i % 3, tx: 150 + ((i * 29) % 56), row: i % 3}));

export const Y263PixelRampart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), q = Math.floor(t * 150) / 150;
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.imageSmoothingEnabled = false;
    const r = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const S = (k: number, p = 0) => Math.sin(6.28318 * (k * q + p));
    ['#4a6fd4', '#5c86e2', '#76a3ee', '#97c2f5', '#bcdcf8', '#dcefF9'].forEach((c, i) => r(0, i * 15, PW, 15, c)); for (let i = 1; i < 6; i++) for (let x = 0; x < PW; x += 4) r(x + (i % 2) * 2, i * 15 - 1, 2, 1, ['', '#5c86e2', '#76a3ee', '#97c2f5', '#bcdcf8', '#dcefF9'][i]);
    r(202, 12, 14, 18, '#ffe9a0'); r(200, 14, 18, 14, '#ffe9a0'); r(204, 14, 10, 14, '#fff7d2');
    // awan bergerak satu lebar setiap loop
    for (const [x0, y, w] of [[20, 14, 26], [96, 26, 20], [160, 8, 30], [210, 34, 18]]) { const x = ((x0 + q * PW * 1 + 40) % (PW + 60)) * (PW + 60 > 0 ? 1 : 1) - 40; const xx = (x0 + Math.round(4 * S(1, x0 / 90))); void x; r(xx, y + 3, w, 5, '#fff'); r(xx + 4, y, w - 12, 4, '#fff'); r(xx + w * 0.4, y - 3, w * 0.3, 4, '#fff'); r(xx, y + 7, w, 1, '#c4dcf4'); }
    // gunung
    for (let i = 0; i < 6; i++) { const cx = 96 + i * 30, h = 22 + ((i * 13) % 14); for (let k = 0; k < h; k++) { r(cx - k, 96 - h + k, k * 2 + 1, 1, '#6f8fc0'); r(cx, 96 - h + k, k + 1, 1, '#5a78a8'); if (k < 6) r(cx - k + (k % 2), 96 - h + k, Math.max(1, k * 2 - (k % 2)), 1, '#e6f2fc'); } }
    for (let x = 80; x < PW; x += 6) { const h = 5 + ((x * 7) % 5); r(x, 92 - h, 5, h + 4, '#3f7a4c'); r(x + 1, 91 - h, 3, 1, '#5a9a5c'); }
    // padang
    r(0, 94, PW, 41, '#6db04a'); r(0, 94, PW, 2, '#8fd05e'); for (const y of [104, 113, 124]) { r(80, y, 160, 5, '#c2a162'); r(80, y, 160, 1, '#dcc084'); r(80, y + 4, 160, 1, '#9c7c44'); } TUFT.forEach(([x, y, k]) => { r(x, y, 1, 2, k ? '#4f8f38' : '#9fdc6c'); r(x + 2, y + 1, 1, 1, '#4f8f38'); });
    // pepijat berbaris ke kiri dalam 3 lorong
    const bug = (x: number, y: number, c: string, d: string, fr: number) => { (fr ? BUG : BUG2).forEach((row, j) => { for (let i = 0; i < 10; i++) if (row[i] === '1') r(x + i, y + j, 1, 1, j > 4 ? d : c); }); r(x + 2, y + 3, 1, 1, '#fff'); r(x + 6, y + 3, 1, 1, '#fff'); };
    const rowY = [96, 105, 116];
    SHOT.forEach((s, i) => { const u = (((q * 1 - s.p) % 1) + 1) % 1; // pepijat bergerak dari kanan, kena pada u=0.62
      if (u < 0.62) { const x = PW + 4 - (PW + 4 - s.tx) * (u / 0.62); bug(x, rowY[s.row], i % 2 ? '#ff4fa8' : '#c94bff', i % 2 ? '#b0246f' : '#7a22b8', Math.floor(q * 50 + i) % 2); }
      else if (u < 0.74) { const k = Math.floor((u - 0.62) / 0.03), cx = s.tx + 5, cy = rowY[s.row] + 4; const e = 3 + k * 3; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { r(cx + a * e - 1, cy + b * e * 0.8 - 1, 4 - k, 4 - k, k < 2 ? '#ffe08a' : '#ff8a3c'); } if (k < 2) { r(cx - 4, cy - 4, 9, 9, '#ffb13d'); r(cx - 2, cy - 2, 5, 5, '#fff7d2'); } }
      const f = (u - 0.44) / 0.18, cy = [40, 61, 82][s.c]; // bola meriam
      if (f > 0 && f < 1) { const x = 88 + (s.tx - 84) * f, y = cy + (rowY[s.row] + 3 - cy) * f - 34 * Math.sin(Math.PI * f) * (1 - f * 0.2); r(x, y, 4, 4, '#2b2f3f'); r(x + 1, y - 1, 2, 6, '#2b2f3f'); r(x - 1, y + 1, 6, 2, '#2b2f3f'); r(x + 1, y + 1, 1, 1, '#c4ccd8'); }
      if (f > -0.1 && f < 0.5) { const k = Math.floor((f + 0.1) * 10); r(90 + k * 2, cy - 3 - k, 5, 5, k < 1 ? '#ffe08a' : '#e9eef4'); r(94 + k * 2, cy + 1 - k * 0.5, 4, 4, k < 1 ? '#ff8a3c' : '#cfd8e2'); if (k < 3) r(88 + k, cy - 5 - k, 3, 3, '#fff'); } });
    // menara benteng
    r(0, 34, 78, 92, '#8d94a6'); for (let y = 34, j = 0; y < 126; y += 7, j++) for (let x = j % 2 ? -6 : 0, i = 0; x < 78; x += 12, i++) { const k = STN[(j * 7 + i) % 60]; r(Math.max(0, x), y, Math.min(11, 78 - x) - (x < 0 ? -x : 0), 6, k > 0.7 ? '#a5adbd' : k > 0.3 ? '#959db0' : '#848b9e'); } for (let y = 40; y < 126; y += 7) r(0, y, 78, 1, '#6a7186'); r(72, 34, 6, 92, 'rgba(50,56,76,0.45)'); r(0, 34, 3, 92, 'rgba(255,255,255,0.18)');
    r(-2, 27, 84, 8, '#a5adbd'); r(-2, 27, 84, 1, '#d3d9e4'); r(-2, 34, 84, 1, '#5d647a'); for (let x = 0; x < 82; x += 14) { r(x, 17, 9, 10, '#a5adbd'); r(x, 17, 9, 1, '#d3d9e4'); r(x + 8, 17, 1, 10, '#6a7186'); r(x, 26, 9, 1, '#848b9e'); }
    // perisai pada dinding
    r(24, 56, 26, 20, '#2b4fa8'); r(26, 76, 22, 5, '#2b4fa8'); r(29, 81, 16, 4, '#2b4fa8'); r(33, 85, 8, 3, '#2b4fa8'); r(26, 58, 22, 17, '#4f82e8'); r(28, 75, 18, 5, '#4f82e8'); r(31, 80, 12, 4, '#4f82e8'); [[31, 68], [33, 70], [35, 72], [37, 70], [39, 67], [41, 64], [42, 62]].forEach(([x, y]) => r(x, y, 3, 4, '#fff'));
    // pintu
    r(22, 104, 30, 22, '#4a2f22'); r(25, 101, 24, 4, '#4a2f22'); r(24, 105, 26, 21, '#7a4e30'); for (const x of [30, 37, 44]) r(x, 103, 1, 23, '#4a2f22'); r(24, 110, 26, 2, '#c4ccd8'); r(24, 119, 26, 2, '#c4ccd8');
    // meriam: jongkang undur bila tembak
    [40, 61, 82].forEach((y, c) => { let k = 0; SHOT.forEach((s) => { if (s.c === c) { const u = (((q - s.p) % 1) + 1) % 1, f = (u - 0.44) / 0.05; if (f > 0 && f < 1) k = Math.round(4 * (1 - f)); } }); r(62, y - 6, 16, 14, '#3a3f54'); r(63, y - 5, 14, 12, '#1d2030'); r(66 - k, y - 3, 20, 8, '#3f4660'); r(66 - k, y - 3, 20, 2, '#7a84a8'); r(84 - k, y - 4, 4, 10, '#2b2f3f'); r(84 - k, y - 4, 4, 2, '#8f9ac0'); r(70 - k, y - 4, 2, 10, '#e9b640'); });
    // panji kosong berkibar
    r(38, -1, 2, 19, '#7a4e30'); for (let i = 0; i < 24; i++) { const y = 1 + Math.round(1.6 * S(4, -i / 16)); r(40 + i, y, 1, 11 - (i > 18 ? (i - 18) : 0), i % 8 < 4 ? '#3fc4b0' : '#36b0a0'); r(40 + i, y, 1, 1, '#8ff0de'); }
    // depan
    r(0, 126, PW, 9, '#4f8f38'); for (let x = 0; x < PW; x += 5) r(x + ((x * 3) % 3), 124 + ((x * 7) % 3) + (S(2, x / 60) > 0.4 ? 1 : 0), 2, 4, x % 2 ? '#6db04a' : '#3f7a2c');
  }, [q]);
  return <AbsoluteFill style={{background: '#76a3ee'}}><canvas ref={ref} width={PW} height={PH} style={{width: W, height: H, imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
