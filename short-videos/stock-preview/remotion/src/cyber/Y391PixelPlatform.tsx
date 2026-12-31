import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art platform metro: tren sampai dan pergi, pintu skrin rosak membuka menutup, lampu berkelip bergilir. Grid 320x180. */
const GW = 320, GH = 180;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const DUST = (() => { const r = mulberry32(3); return Array.from({length: 26}, () => [r() * GW, 60 + r() * 100, r(), 1 + Math.floor(r() * 2)]); })();
const TILE = (() => { const r = mulberry32(19); return Array.from({length: 400}, () => r()); })();
export const Y391PixelPlatform: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), off = useRef<HTMLCanvasElement | null>(null);
  useLayoutEffect(() => {
    if (!off.current) { off.current = document.createElement('canvas'); off.current.width = GW; off.current.height = GH; }
    const c = off.current.getContext('2d', {willReadFrequently: true})!, R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    // kitar: sampai 0.1-0.34, henti, pergi 0.66-0.9
    const tx = 380 * (1 - ss(0.08, 0.36, t)) - 700 * ss(0.66, 0.94, t), stop = t > 0.36 && t < 0.66, bad = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.36) / 0.3)))), dark = stop && Math.floor(t * 40) % 5 === 0;
    R(0, 0, GW, GH, '#3b3550'); for (let y = 0; y < 60; y += 6) for (let x = 0; x < GW; x += 12) { const k = TILE[(x / 12 + (y / 6) * 27) % 400]; R(x + ((y / 6) % 2 ? 6 : 0), y, 11, 5, k > 0.8 ? '#4b4466' : k > 0.4 ? '#443d5c' : '#403957'); }
    // siling + rasuk
    R(0, 0, GW, 9, '#272338'); R(0, 9, GW, 2, '#5b5379'); for (let i = 0; i < 6; i++) R(i * 60 + 8, 11, 5, 5, '#272338');
    // lampu siling
    for (let i = 0; i < 5; i++) { const f = Math.sin(TAU * (t * 7 + i * 0.21)) > -0.75, fl = stop ? Math.floor(t * 60 + i * 3) % 4 !== 0 && (i % 2 === 0 || bad < 0.5) : f || i !== 3; R(22 + i * 60, 16, 36, 4, fl ? '#ffe9b0' : '#6d6486'); R(22 + i * 60, 15, 36, 1, '#1e1a2c'); if (fl) { c.globalAlpha = 0.1; c.fillStyle = '#ffd98a'; for (let k = 0; k < 9; k++) c.fillRect(22 + i * 60 - k * 2, 20 + k * 6, 36 + k * 4, 6); c.globalAlpha = 1; } }
    // terowong
    R(0, 62, GW, 68, '#17141f'); for (let i = 0; i < 9; i++) { R(i * 38 + 5, 62, 3, 68, '#241f31'); const on = Math.floor(t * 20 + i) % 9 === 0; R(i * 38 + 22, 78, 4, 3, on ? '#46e0d0' : '#2b5a5c'); }
    // tren
    for (let k = 0; k < 2; k++) { const x = tx + k * 340 - 10; R(x, 68, 334, 58, '#d5d9e6'); R(x, 68, 334, 4, '#f4f6fb'); R(x, 108, 334, 8, '#ff8a3c'); R(x, 116, 334, 3, '#2bb5b0'); R(x, 119, 334, 7, '#8f94ab'); R(x + 334, 80, 6, 40, '#22202e');
      for (let j = 0; j < 4; j++) { const dx = x + 38 + j * 80, o = stop ? Math.round(9 * Math.min(1, bad * 1.6)) : 0; R(dx, 78, 26, 41, '#22202e'); R(dx, 78, 26, 41, dark ? '#4a3b2a' : '#ffd98a'); R(dx + 11, 78, 4, 41, dark ? '#3a2d20' : '#e8b860'); R(dx - o, 78, 13, 41, '#aeb4c8'); R(dx + 13 + o, 78, 13, 41, '#aeb4c8'); R(dx + 3 - o, 82, 7, 18, dark ? '#4c506a' : '#7fd8e0'); R(dx + 16 + o, 82, 7, 18, dark ? '#4c506a' : '#7fd8e0'); if (j < 3) { R(dx + 32, 81, 42, 21, '#22202e'); R(dx + 34, 83, 38, 17, dark ? '#3a3a52' : '#8fe3e8'); if (!dark) { R(dx + 38, 83, 5, 17, '#c9f5f4'); R(dx + 46, 83, 2, 17, '#c9f5f4'); } } }
      R(x + 4, 82, 24, 18, '#22202e'); R(x + 6, 84, 20, 14, dark ? '#3a3a52' : '#8fe3e8'); }
    // pintu skrin platform
    R(0, 62, GW, 5, '#6d6486'); R(0, 67, GW, 1, '#a79fc4');
    for (let j = 0; j < 4; j++) { const dx = 28 + j * 80, ph = Math.floor((Math.sin(TAU * (t * 6 + j * 0.27)) * 0.5 + 0.5) * 6), wild = t < 0.3 || t > 0.72, o = wild ? (j === 2 || j === 1 ? ph * 2 : 0) : Math.round(12 * Math.min(1, bad * 1.8)); const col = (x: number, w: number) => { c.globalAlpha = 0.35; R(x, 68, w, 62, '#7fd8e0'); c.globalAlpha = 0.6; R(x + 2, 70, 2, 56, '#ffffff'); c.globalAlpha = 1; R(x, 68, 1, 62, '#a79fc4'); R(x + w - 1, 68, 1, 62, '#a79fc4'); R(x, 128, w, 2, '#a79fc4'); };
      col(dx - o, 13); col(dx + 13 + o, 13); col(dx + 40, 26); R(dx - 14, 62, 5, 68, '#544c70'); R(dx + 35, 62, 5, 68, '#544c70'); const er = wild ? o > 0 : bad > 0.2; R(dx + 10, 63, 6, 3, er && Math.floor(t * 40) % 2 === 0 ? '#ff4a3c' : er ? '#7a2430' : '#46e0a0'); }
    // platform
    R(0, 130, GW, 50, '#7d7596'); R(0, 130, GW, 2, '#c9c2dd'); for (let i = 0; i < 40; i++) { R(i * 8, 134, 6, 4, '#ffb52e'); R(i * 8 + 1, 135, 1, 1, '#c97f14'); R(i * 8 + 4, 135, 1, 1, '#c97f14'); }
    for (let y = 0; y < 5; y++) for (let x = -1; x < 14; x++) { const k = TILE[(x + 1 + y * 17) % 400]; R(x * 26 + (y % 2) * 13, 142 + y * 8, 25, 7, k > 0.7 ? '#8a82a4' : k > 0.35 ? '#827a9b' : '#776f90'); }
    // pantulan cahaya tren
    if (tx > -350 && tx < 300) { c.globalAlpha = 0.17; for (let j = 0; j < 4; j++) R(tx + 28 + j * 80, 142, 26, 26, dark ? '#443' : '#ffd98a'); c.globalAlpha = 1; }
    // tiang, bangku, tong, mesin
    [[98, 0], [258, 1]].forEach(([x]) => { R(x, 11, 14, 142, '#5a5278'); R(x, 11, 3, 142, '#7a719c'); R(x + 11, 11, 3, 142, '#3b3550'); R(x - 2, 149, 18, 6, '#3b3550'); R(x, 100, 14, 4, '#ff8a3c'); R(x, 106, 14, 2, '#2bb5b0'); });
    [[136], [30]].forEach(([x]) => { R(x, 146, 48, 4, '#2bb5b0'); R(x, 150, 48, 1, '#1c7a7c'); R(x + 1, 138, 46, 3, '#2bb5b0'); R(x + 5, 141, 2, 17, '#3b3550'); R(x + 41, 141, 2, 17, '#3b3550'); });
    R(284, 116, 24, 44, '#ff8a3c'); R(284, 116, 24, 2, '#ffc08a'); R(305, 118, 3, 42, '#c25f1e'); R(288, 122, 14, 12, '#1e1a2c'); { const b = Math.floor(t * 30) % 6; for (let i = 0; i < 4; i++) R(290 + i * 3, 131 - ((b + i * 2) % 6), 2, 1 + ((b + i * 2) % 6), stop ? '#ff4a3c' : '#46e0a0'); } R(289, 138, 10, 2, '#7a3a10'); R(289, 143, 5, 5, '#ffe9b0'); R(296, 143, 5, 5, '#ffe9b0'); R(289, 152, 13, 4, '#1e1a2c');
    R(212, 142, 10, 14, '#544c70'); R(211, 140, 12, 3, '#a79fc4');
    // lampu amaran berputar
    [66, 226].forEach((x, i) => { const f = Math.floor(t * 20 + i) % 2 === 0; R(x, 24, 8, 3, '#1e1a2c'); R(x + 1, 27, 6, 4, stop && f ? '#ff4a3c' : '#7a2430'); if (stop && f) { c.globalAlpha = 0.22; for (let k = 1; k < 6; k++) R(x + 1 - k * 3, 31 + k * 3, 6 + k * 6, 3, '#ff4a3c'); c.globalAlpha = 1; } });
    DUST.forEach(([x, y, p, k]) => { const q = (t * k + p) % 1; c.globalAlpha = 0.5 * Math.sin(Math.PI * q); R(x + q * 26, y - q * 16, 1, 1, '#ffe9b0'); }); c.globalAlpha = 1;
    const m = ref.current!.getContext('2d', {willReadFrequently: true})!; m.imageSmoothingEnabled = false; m.drawImage(off.current, 0, 0, W * 2, H * 2);
  }, [t]);
  return <AbsoluteFill style={{background: '#3b3550'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
